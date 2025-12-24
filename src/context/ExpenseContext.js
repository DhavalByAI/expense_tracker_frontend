"use client"

import { createContext, useState, useContext } from "react"
import { apiGet, apiPost, apiPut, apiDelete } from "../services/api"
import { API_ENDPOINTS, CATEGORIES } from "../constants/appConstants"
import { showToast } from "../utils/toast"
import { launchImageLibrary } from "react-native-image-picker"

const ExpenseContext = createContext()

export const useExpense = () => {
  const context = useContext(ExpenseContext)
  if (!context) {
    throw new Error("useExpense must be used within ExpenseProvider")
  }
  return context
}

export const ExpenseProvider = ({ children }) => {
  const [expenses, setExpenses] = useState([])
  const [isLoading, setIsLoading] = useState(false)
  const [errorMessage, setErrorMessage] = useState("")
  const [selectedCategory, setSelectedCategory] = useState(CATEGORIES[0])
  const [selectedDate, setSelectedDate] = useState(new Date())
  const [editingExpense, setEditingExpense] = useState(null)
  const [images, setImages] = useState([])


  const [amount, setAmount] = useState("")
  const [notes, setNotes] = useState("")

  const clearForm = () => {
    setAmount("")
    setNotes("")
    setSelectedCategory(CATEGORIES[0])
    setSelectedDate(new Date())
    setEditingExpense(null)
    setErrorMessage("")
  }

  const pickImages = async () => {
    const result = await launchImageLibrary({
      mediaType: "photo",
      selectionLimit: 5, // backend allows 5
    })

    if (!result.didCancel && result.assets) {
      setImages(result.assets)
    }
  }

  const setEditingExpenseData = (expense) => {
    setEditingExpense(expense)
    setAmount(expense.amount.toFixed(2))
    setNotes(expense.notes || "")
    setSelectedCategory(expense.category)
    setSelectedDate(new Date(expense.date))
  }

  const fetchExpenses = async () => {
    setIsLoading(true)
    setErrorMessage("")

    const response = await apiGet(API_ENDPOINTS.expenses, null, false)

    setIsLoading(false)

    if (response && response.status === 200) {
      const data = response.data
      let expensesList = []

      if (Array.isArray(data)) {
        expensesList = data
      } else if (data.expenses && Array.isArray(data.expenses)) {
        expensesList = data.expenses
      }

      expensesList.sort((a, b) => new Date(b.date) - new Date(a.date))
      setExpenses(expensesList)
    } else {
      setErrorMessage("Failed to fetch expenses")
    }
  }

  const addExpense = async () => {
    const amountText = amount.trim()

    if (!amountText) {
      setErrorMessage("Please enter an amount")
      return false
    }

    const parsedAmount = Number.parseFloat(amountText)
    if (isNaN(parsedAmount) || parsedAmount <= 0) {
      setErrorMessage("Please enter a valid amount")
      return false
    }

    const formData = new FormData()
    formData.append("amount", parsedAmount.toString())
    formData.append("category", selectedCategory)
    formData.append("date", selectedDate.toISOString())
    formData.append("notes", notes || "")

    images.forEach((img, index) => {
      formData.append("images", {
        uri: img.uri,
        type: img.type || "image/jpeg",
        name: img.fileName || `image_${index}.jpg`,
      })
    })

    const response = await apiPost(
      API_ENDPOINTS.expenses,
      formData,
      true,
      true
    )

    if (response?.status === 201) {
      showToast("Expense added successfully")
      setImages([])
      clearForm()
      await fetchExpenses()
      return true
    }

    setErrorMessage("Failed to add expense")
    return false
  }

  // const addExpense = async () => {
  //   const amountText = amount.trim()

  //   if (!amountText) {
  //     setErrorMessage("Please enter an amount")
  //     return false
  //   }

  //   const parsedAmount = Number.parseFloat(amountText)
  //   if (isNaN(parsedAmount) || parsedAmount <= 0) {
  //     setErrorMessage("Please enter a valid amount")
  //     return false
  //   }

  //   setErrorMessage("")

  //   const response = await apiPost(API_ENDPOINTS.expenses, {
  //     amount: parsedAmount,
  //     category: selectedCategory,
  //     date: selectedDate.toISOString(),
  //     notes: notes.trim() || null,
  //   })

  //   if (response && (response.status === 200 || response.status === 201)) {
  //     showToast("Expense added successfully")
  //     clearForm()
  //     await fetchExpenses()
  //     return true
  //   } else {
  //     setErrorMessage("Failed to add expense")
  //     return false
  //   }
  // }

  const updateExpense = async () => {
    if (!editingExpense) return false

    const amountText = amount.trim()

    if (!amountText) {
      setErrorMessage("Please enter an amount")
      return false
    }

    const parsedAmount = Number.parseFloat(amountText)
    if (isNaN(parsedAmount) || parsedAmount <= 0) {
      setErrorMessage("Please enter a valid amount")
      return false
    }

    setErrorMessage("")

    const response = await apiPut(API_ENDPOINTS.expenseById(editingExpense._id || editingExpense.id), {
      amount: parsedAmount,
      category: selectedCategory,
      date: selectedDate.toISOString(),
      notes: notes.trim() || null,
    })

    if (response && response.status === 200) {
      showToast("Expense updated successfully")
      clearForm()
      await fetchExpenses()
      return true
    } else {
      setErrorMessage("Failed to update expense")
      return false
    }
  }

  const deleteExpense = async (id) => {
    const response = await apiDelete(API_ENDPOINTS.expenseById(id))

    if (response && response.status === 200) {
      showToast("Expense deleted successfully")
      setExpenses((prev) => prev.filter((e) => (e._id || e.id) !== id))
    } else {
      showToast("Failed to delete expense")
    }
  }

  const totalExpenses = expenses.reduce((sum, expense) => sum + expense.amount, 0)

  const expensesByCategory = CATEGORIES.reduce((acc, category) => {
    acc[category] = expenses.filter((e) => e.category === category).reduce((sum, e) => sum + e.amount, 0)
    return acc
  }, {})

  const value = {
    expenses,
    images,
    pickImages,
    setImages,
    isLoading,
    errorMessage,
    selectedCategory,
    setSelectedCategory,
    selectedDate,
    setSelectedDate,
    editingExpense,
    amount,
    setAmount,
    notes,
    setNotes,
    clearForm,
    setEditingExpenseData,
    fetchExpenses,
    addExpense,
    updateExpense,
    deleteExpense,
    totalExpenses,
    expensesByCategory,
  }

  return <ExpenseContext.Provider value={value}>{children}</ExpenseContext.Provider>
}
