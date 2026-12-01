import { API_BASE_URL, ENDPOINTS } from "../Config/api";

//SIGNUP
export async function signup(userData) {
    try {
        const res = await fetch(`${API_BASE_URL}${ENDPOINTS.AUTH.SIGNUP}`, {
            method: 'POST',
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(userData)
        });
        if (!res.ok) {
            const errorData = await res.json();
            throw new Error(errorData.detail || "Failed to signup");
        }
        return await res.json();
    } catch (error) {
        console.error("Signup Error", error);
        throw error;
    }
}
//LOGIN 
export async function login(loginData) {
    try {
        const res = await fetch(`${API_BASE_URL}${ENDPOINTS.AUTH.LOGIN}`, {
            method: 'POST',
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(loginData)
        });
        if (!res.ok) {
            const errorData = await res.json();
            throw new Error(errorData.detail || "Invalid credentials");
        }
        return await res.json();
    } catch (error) {
        console.error("Login Error", error);
        throw error;
    }
}
export async function get_all_profiles() {
    try {
        const token = localStorage.getItem("access_token")
        const res = await fetch(`${API_BASE_URL}${ENDPOINTS.AUTH.PROFILES}`, {
            method: 'GET'
        })
    } catch (error) {

    }
}