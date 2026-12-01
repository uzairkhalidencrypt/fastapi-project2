from fastapi import APIRouter, Depends, HTTPException, status, BackgroundTasks
from sqlalchemy.orm import Session
import asyncio

from app.config.database import get_db
from app.models.user import User, Product, Memo
from app.config.security import (
    create_access_token,
    create_refresh_token,
    verify_refresh_token,
    get_current_user,
    require_admin,
    hash_password,
    verify_password
)
from app.schemas.user import (
    UserCreate, UserLogin, UserResponse, TokenResponse,
    ProductCreate, ProductResponse,
    MemoCreate, MemoResponse
)

router = APIRouter()

# ==========================================
# 1. AUTHENTICATION ENDPOINTS
# ==========================================


@router.post("/signup", response_model=UserResponse, status_code=status.HTTP_201_CREATED)
def signup_user(user: UserCreate, db: Session = Depends(get_db)):
    if db.query(User).filter(User.email == user.email).first():
        raise HTTPException(status_code=400, detail="Email already registered")

    new_user = User(
        first_name=user.first_name,
        last_name=user.last_name,
        email=user.email,
        hashed_password=hash_password(user.password),  # SECURED
        country=user.country
    )
    db.add(new_user)
    db.commit()
    db.refresh(new_user)
    return new_user


@router.post("/login", response_model=TokenResponse)
def login_user(login_data: UserLogin, db: Session = Depends(get_db)):
    db_user = db.query(User).filter(User.email == login_data.email).first()

    # Verify with bcrypt (supports legacy plain-text fallback if you have old users)
    if not db_user or not verify_password(login_data.password, db_user.hashed_password):
        # Optional: Lazy migration for existing plain-text users
        if db_user and db_user.hashed_password == login_data.password:
            db_user.hashed_password = hash_password(login_data.password)
            db.commit()
        else:
            raise HTTPException(
                status_code=400, detail="Invalid email or password")

    token_payload = {"user_id": db_user.id, "email": db_user.email}

    return {
        "access_token": create_access_token(token_payload),
        "refresh_token": create_refresh_token(token_payload),
        "token_type": "bearer",
        "user": db_user
    }


@router.post("/refresh")
def refresh_session_token(payload: dict, db: Session = Depends(get_db)):
    refresh_token_string = payload.get("refresh_token")
    if not refresh_token_string:
        raise HTTPException(status_code=400, detail="Missing refresh token")

    token_data = verify_refresh_token(refresh_token_string)
    user_id = token_data.get("user_id")  # FIXED: lowercase 'u'

    if user_id is None:
        raise HTTPException(status_code=401, detail="Invalid refresh payload")

    db_user = db.query(User).filter(User.id == user_id).first()
    if not db_user:
        raise HTTPException(status_code=401, detail="User no longer exists")

    new_payload = {"user_id": db_user.id, "email": db_user.email}
    return {
        "access_token": create_access_token(new_payload),
        "refresh_token": create_refresh_token(new_payload),  # Rotate token
        "token_type": "bearer",
        "user": db_user
    }


@router.get("/me", response_model=UserResponse)
def get_me(db: Session = Depends(get_db), current_user: dict = Depends(get_current_user)):
    user = db.query(User).filter(User.id == current_user["user_id"]).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    return user


# ==========================================
# 2. USER DIRECTORY (ADMIN ONLY)
# ==========================================

@router.get("/profiles", response_model=list[UserResponse])
def view_all_saved_profiles(
    db: Session = Depends(get_db),
    current_user: dict = Depends(require_admin)  # SECURED
):
    return db.query(User).all()


# ==========================================
# 3. PRODUCT MANAGEMENT
# ==========================================

@router.post("/products", response_model=ProductResponse, status_code=status.HTTP_201_CREATED)
def create_product(
    product: ProductCreate,
    db: Session = Depends(get_db),
    current_user: dict = Depends(require_admin)  # SECURED
):
    new_product = Product(
        name=product.name, price=product.price, stock=product.stock)
    db.add(new_product)
    db.commit()
    db.refresh(new_product)
    return new_product


@router.get("/productview", response_model=list[ProductResponse], status_code=status.HTTP_200_OK)
def view_all_products(db: Session = Depends(get_db)):
    return db.query(Product).all()


@router.get("/products/search", response_model=list[ProductResponse])
def search_product(name: str, db: Session = Depends(get_db)):
    return db.query(Product).filter(Product.name.ilike(f"%{name}%")).all()


@router.put("/products/{product_id}", response_model=ProductResponse)
def update_product(
    product_id: int,
    product: ProductCreate,
    db: Session = Depends(get_db),
    current_user: dict = Depends(require_admin)  # SECURED
):
    db_product = db.query(Product).filter(Product.id == product_id).first()
    if not db_product:
        raise HTTPException(status_code=404, detail="Product not found")

    db_product.name = product.name
    db_product.price = product.price
    db_product.stock = product.stock

    db.commit()
    db.refresh(db_product)
    return db_product


@router.delete("/products/{product_id}", status_code=status.HTTP_204_NO_CONTENT, tags=["Products"])
def delete_product(
    product_id: int,
    db: Session = Depends(get_db),
    current_user: dict = Depends(require_admin)  # SECURED
):
    product = db.query(Product).filter(Product.id == product_id).first()
    if not product:
        raise HTTPException(status_code=404, detail="Product not found")

    db.delete(product)
    db.commit()
    return None


# ==========================================
# 4. PRIVATE MEMOS
# ==========================================

@router.post("/memos", response_model=MemoResponse, status_code=status.HTTP_201_CREATED)
def create_memo(memo_data: MemoCreate, current_user: dict = Depends(get_current_user), db: Session = Depends(get_db)):
    new_memo = Memo(
        title=memo_data.title,
        content=memo_data.content,
        owner_id=current_user.get("user_id")
    )
    db.add(new_memo)
    db.commit()
    db.refresh(new_memo)
    return new_memo


@router.get("/memos", response_model=list[MemoResponse])
def view_memo(db: Session = Depends(get_db), current_user: dict = Depends(get_current_user)):
    return db.query(Memo).filter(Memo.owner_id == current_user.get("user_id")).all()


@router.delete("/memos/{memo_id}")
def delete_my_memo(memo_id: int, db: Session = Depends(get_db), current_user: dict = Depends(get_current_user)):
    db_memo = db.query(Memo).filter(Memo.id == memo_id).first()
    if not db_memo:
        raise HTTPException(status_code=404, detail="Memo not found")
    if db_memo.owner_id != current_user.get("user_id"):
        raise HTTPException(
            status_code=403, detail="Not authorized to delete this memo")

    db.delete(db_memo)
    db.commit()
    return {"status": "Success", "message": f"Memo ID {memo_id} successfully deleted."}
