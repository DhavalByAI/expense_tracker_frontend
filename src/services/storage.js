import AsyncStorage from "@react-native-async-storage/async-storage"

const TOKEN_KEY = "jwt_token"
const USER_ID_KEY = "user_id"

// Token methods
export const saveToken = async (token) => {
  try {
    await AsyncStorage.setItem(TOKEN_KEY, token)
  } catch (error) {
    console.error("Error saving token:", error)
  }
}

export const getToken = async () => {
  try {
    return await AsyncStorage.getItem(TOKEN_KEY)
  } catch (error) {
    console.error("Error getting token:", error)
    return null
  }
}

export const deleteToken = async () => {
  try {
    await AsyncStorage.removeItem(TOKEN_KEY)
  } catch (error) {
    console.error("Error deleting token:", error)
  }
}

// User ID methods
export const saveUserId = async (userId) => {
  try {
    await AsyncStorage.setItem(USER_ID_KEY, userId)
  } catch (error) {
    console.error("Error saving user ID:", error)
  }
}

export const getUserId = async () => {
  try {
    return await AsyncStorage.getItem(USER_ID_KEY)
  } catch (error) {
    console.error("Error getting user ID:", error)
    return null
  }
}

// Clear all storage
export const clearStorage = async () => {
  try {
    await AsyncStorage.clear()
  } catch (error) {
    console.error("Error clearing storage:", error)
  }
}

// Check if user is logged in
export const isLoggedIn = async () => {
  try {
    const token = await getToken()
    return token !== null && token.length > 0
  } catch (error) {
    console.error("Error checking login status:", error)
    return false
  }
}
