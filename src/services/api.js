import NetInfo from "@react-native-community/netinfo"
import axios from "axios"
import { API_BASE_URL } from "../constants/appConstants"
import { showToast } from "../utils/toast"
import { clearStorage, getToken } from "./storage"

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000,
  headers: {
    "Content-Type": "application/json",
  },
})

// Request interceptor - Add JWT token
api.interceptors.request.use(
  async (config) => {
    const token = await getToken()
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  },
)

// Response interceptor - Handle errors
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response?.status === 401) {
      await clearStorage()
      showToast("Session expired. Please login again.")
    }
    return Promise.reject(error)
  },
)

// Check internet connectivity
const checkConnectivity = async () => {
  const state = await NetInfo.fetch()
  if (!state.isConnected) {
    showToast("No internet connection")
    return false
  }
  return true
}

// GET request
export const apiGet = async (endpoint, params = null, showLoader = true) => {
  if (!(await checkConnectivity())) return null

  try {
    const response = await api.get(endpoint, { params })
    return response
  } catch (error) {
    handleError(error)
    return null
  }
}

// POST request
export const apiPost = async (endpoint, data = null, showLoader = true , isMultipart = false) => {
  if (!(await checkConnectivity())) return null

  try {
    const response = await api.post(endpoint, data, {
      headers: isMultipart
        ? { "Content-Type": "multipart/form-data" }
        : {},
    })
    return response
  } catch (error) {
    handleError(error)
    return null
  }
}

// PUT request
export const apiPut = async (endpoint, data = null, showLoader = true , isMultipart = false) => {
  if (!(await checkConnectivity())) return null

  try {
    const response = await api.put(endpoint, data, {
      headers: isMultipart
        ? { "Content-Type": "multipart/form-data" }
        : {},
    })
    return response
  } catch (error) {
    handleError(error)
    return null
  }
}

// DELETE request
export const apiDelete = async (endpoint, showLoader = true) => {
  if (!(await checkConnectivity())) return null

  try {
    const response = await api.delete(endpoint)
    return response
  } catch (error) {
    handleError(error)
    return null
  }
}

// Error handler
const handleError = (error) => {
  let message = "Something went wrong"

  if (error.response) {
    const data = error.response.data
    if (data?.message) {
      message = data.message
    } else {
      switch (error.response.status) {
        case 400:
          message = "Bad request"
          break
        case 401:
          message = "Unauthorized"
          break
        case 403:
          message = "Forbidden"
          break
        case 404:
          message = "Not found"
          break
        case 500:
          message = "Server error"
          break
      }
    }
  } else if (error.code === "ECONNABORTED") {
    message = "Connection timeout"
  }

  showToast(message)
  console.error("API Error:", error)
}

export default api
