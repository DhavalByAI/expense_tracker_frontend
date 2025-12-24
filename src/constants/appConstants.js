export const APP_NAME = "Expense Tracker"
export const CURRENCY = "$"

export const CATEGORIES = ["Food", "Transport", "Shopping", "Bills", "Other"]

export const API_BASE_URL = "http://192.168.1.14:5000/api"

export const API_ENDPOINTS = {
  login: "/auth/login",
  register: "/auth/register",
  profile: "/auth/profile",
  expenses: "/expenses",
  expenseById: (id) => `/expenses/${id}`,
}
