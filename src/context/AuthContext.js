"use client"

import { createContext, useState, useContext, useEffect } from "react"
import { apiPost } from "../services/api"
import { API_ENDPOINTS } from "../constants/appConstants"
import { saveToken, saveUserId, clearStorage, isLoggedIn as checkIsLoggedIn } from "../services/storage"
import { showToast } from "../utils/toast"
import { isValidEmail, isValidPassword } from "../utils/validators"

const AuthContext = createContext()

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider")
  }
  return context
}

export const AuthProvider = ({ children }) => {
  const [isLoading, setIsLoading] = useState(false)
  const [errorMessage, setErrorMessage] = useState("")
  const [currentUser, setCurrentUser] = useState(null)
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  // Form state
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [obscurePassword, setObscurePassword] = useState(true)
  const [obscureConfirmPassword, setObscureConfirmPassword] = useState(true)

  useEffect(() => {
    checkAuthStatus()
  }, [])

  const checkAuthStatus = async () => {
    const loggedIn = await checkIsLoggedIn()
    setIsAuthenticated(loggedIn)
  }

  const togglePasswordVisibility = () => {
    setObscurePassword(!obscurePassword)
  }

  const toggleConfirmPasswordVisibility = () => {
    setObscureConfirmPassword(!obscureConfirmPassword)
  }

  const clearError = () => {
    setErrorMessage("")
  }

  const clearFields = () => {
    setName("")
    setEmail("")
    setPassword("")
    setConfirmPassword("")
    setErrorMessage("")
  }

  const login = async () => {
    const trimmedEmail = email.trim()
    const trimmedPassword = password

    if (!trimmedEmail || !trimmedPassword) {
      setErrorMessage("Please fill in all fields")
      return false
    }

    if (!isValidEmail(trimmedEmail)) {
      setErrorMessage("Please enter a valid email")
      return false
    }

    setIsLoading(true)
    setErrorMessage("")

    const response = await apiPost(API_ENDPOINTS.login, {
      email: trimmedEmail,
      password: trimmedPassword,
    })

    setIsLoading(false)

    if (response && response.status === 200) {
      const data = response.data
      const token = data.token

      if (token) {
        await saveToken(token)

        if (data.user) {
          setCurrentUser(data.user)
          await saveUserId(data.user._id || data.user.id)
        }

        clearFields()
        setIsAuthenticated(true)
        return true
      }
    } else {
      setErrorMessage("Login failed. Please check your credentials.")
      return false
    }
  }

  const register = async () => {
    const trimmedName = name.trim()
    const trimmedEmail = email.trim()
    const trimmedPassword = password
    const trimmedConfirmPassword = confirmPassword

    if (!trimmedName || !trimmedEmail || !trimmedPassword || !trimmedConfirmPassword) {
      setErrorMessage("Please fill in all fields")
      return false
    }

    if (!isValidEmail(trimmedEmail)) {
      setErrorMessage("Please enter a valid email")
      return false
    }

    if (!isValidPassword(trimmedPassword)) {
      setErrorMessage("Password must be at least 6 characters")
      return false
    }

    if (trimmedPassword !== trimmedConfirmPassword) {
      setErrorMessage("Passwords do not match")
      return false
    }

    setIsLoading(true)
    setErrorMessage("")

    const response = await apiPost(API_ENDPOINTS.register, {
      name: trimmedName,
      email: trimmedEmail,
      password: trimmedPassword,
    })

    setIsLoading(false)

    if (response && response.status === 201) {
      showToast("Registration successful! Please login.")
      clearFields()
      return true
    } else {
      setErrorMessage("Registration failed. Please try again.")
      return false
    }
  }

  const logout = async () => {
    await clearStorage()
    setCurrentUser(null)
    clearFields()
    setIsAuthenticated(false)
  }

  const value = {
    isLoading,
    errorMessage,
    currentUser,
    isAuthenticated,
    name,
    setName,
    email,
    setEmail,
    password,
    setPassword,
    confirmPassword,
    setConfirmPassword,
    obscurePassword,
    obscureConfirmPassword,
    togglePasswordVisibility,
    toggleConfirmPasswordVisibility,
    clearError,
    clearFields,
    login,
    register,
    logout,
    checkAuthStatus,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
