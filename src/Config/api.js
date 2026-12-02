// CHANGE THIS:
// export const API_BASE_URL = "http://127.0.0.1:8000";

// TO THIS (use your actual SnapDeploy backend URL):
export const API_BASE_URL = "https://e-commerce-backend-dcdd1.containers.snapdeploy.app/";
export const ENDPOINTS = {
    AUTH: {
        SIGNUP: "/auth/signup",
        LOGIN: "/auth/login",
        REFRESH: "/auth/refresh",
        PROFILES: "/auth/profiles",
        ADMIN_USERS: "/auth/admin/users"
    },
    PRODUCTS: {
        BASE: "/auth/products",           // CORRECTED
        VIEW_ALL: "/auth/productview",    // CORRECTED
        SEARCH: "/auth/products/search",  // CORRECTED
        BY_ID: (id) => `/auth/products/${id}` // CORRECTED
    },
    MEMOS: {
        BASE: "/auth/memos",
        BY_ID: (id) => `/auth/memos/${id}`
    },
    ORDERS: {
        CHECKOUT: "/orders/cart",
        HISTORY: "/orders/" // Note: your backend has @router.get("/")
    },
    TEST_PRODUCTS: {
        BASE: "/auth/testproducts",
        VIEW_ALL: "/auth/testproducts/view",
        BY_ID: (id) => `/auth/testproducts/${id}`
    }
};

export function authHeaders(extra = {}) {
    const token = localStorage.getItem('user_session_token');
    return token
        ? { ...extra, Authorization: `Bearer ${token}` }
        : { ...extra };
}