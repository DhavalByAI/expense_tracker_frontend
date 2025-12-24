"use client"

import { useEffect, useState } from "react"
import { createStackNavigator } from "@react-navigation/stack"
import { useAuth } from "../context/AuthContext"
import SplashScreen from "../screens/SplashScreen"
import LoginScreen from "../screens/LoginScreen"
import RegisterScreen from "../screens/RegisterScreen"
import ExpenseListScreen from "../screens/ExpenseListScreen"
import AddEditExpenseScreen from "../screens/AddEditExpenseScreen"

const Stack = createStackNavigator()

export default function AppNavigator() {
  const { isAuthenticated } = useAuth()
  const [isCheckingAuth, setIsCheckingAuth] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsCheckingAuth(false)
    }, 2000)

    return () => clearTimeout(timer)
  }, [])

  if (isCheckingAuth) {
    return (
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Splash" component={SplashScreen} />
      </Stack.Navigator>
    )
  }

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {isAuthenticated ? (
        <>
          <Stack.Screen name="ExpenseList" component={ExpenseListScreen} />
          <Stack.Screen name="AddEditExpense" component={AddEditExpenseScreen} />
        </>
      ) : (
        <>
          <Stack.Screen name="Login" component={LoginScreen} />
          <Stack.Screen name="Register" component={RegisterScreen} />
        </>
      )}
    </Stack.Navigator>
  )
}
