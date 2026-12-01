import sys
import time
import logging
from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware

# Database & Models
from app.config.database import engine, Base
from app.models.user import User

# Routers
from app.routers import user, order

# Set up clean terminal logging patterns
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger("EcommerceApp")

# 1. Build database tables
Base.metadata.create_all(bind=engine)

# 2. Initialize FastAPI
app = FastAPI(
    title="Asynchronous E-Commerce Engine",
    description="A clean, enterprise-ready architecture utilizing modular routers and ORM models."
)

# 3. CORS Configuration
origins = [
    "http://localhost:3000",  # For local dev
    "https://fastapi-project-dcdd1.containers.snapdeploy.app",  # Your live frontend
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
    # CRITICAL: Allows React to read your custom timer header
    expose_headers=["X-Backend-Execution-Time"],
)

# 4. Custom Logging & Performance Middleware


@app.middleware("http")
async def process_timer_and_logger(request: Request, call_next):
    start_time = time.time()

    logger.info("=================== MIDDLEWARE TRACE ===================")
    logger.info(f"Incoming Route Call: {request.method} {request.url.path}")

    # Security Best Practice: Don't log the full JWT token in production terminal logs!
    # Anyone looking over your shoulder or reading logs can steal the session.
    auth_header = request.headers.get("authorization")
    has_token = "Yes (Hidden for security)" if auth_header else "None"
    logger.info(f"Authorization Header Received: {has_token}")
    logger.info("========================================================")

    response = await call_next(request)

    execution_duration = time.time() - start_time
    response.headers["X-Backend-Execution-Time"] = f"{execution_duration:.4f}s"

    logger.info(
        f"Exit Route: {request.method} {request.url.path} | "
        f"Status: {response.status_code} | "
        f"Time Elapse: {execution_duration:.4f}s"
    )
    return response

# 5. Bind Routers
# Notice we ONLY include user.router ONCE here under /auth
app.include_router(user.router, prefix="/auth",
                   tags=["Authentication & Catalog"])
app.include_router(order.router, prefix="/orders", tags=["Orders"])

# 6. Health Check


@app.get("/health", tags=["System"])
def advanced_system_health():
    return {
        "status": "online",
        "runtime_environment": f"Python {sys.version.split()[0]}",
        "database_engine": "SQLite 3",
        "architecture_framework": "Layered Multi-Directory REST API",
        "active_modules": ["Authentication", "Product Inventory", "Isolated Private Memos", "Order Processing"]
    }
