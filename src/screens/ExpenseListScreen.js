"use client"

import { useNavigation } from "@react-navigation/native"
import { useEffect } from "react"
import { Alert, FlatList, RefreshControl, StyleSheet, Text, TouchableOpacity, View } from "react-native"
import LinearGradient from "react-native-linear-gradient"
import Icon from "react-native-vector-icons/MaterialIcons"
import ExpenseTile from "../components/ExpenseTile"
import Screen from "../components/Screen"
import { CURRENCY } from "../constants/appConstants"
import { AppColors } from "../constants/colors"
import { useAuth } from "../context/AuthContext"
import { useExpense } from "../context/ExpenseContext"

export default function ExpenseListScreen() {
  const navigation = useNavigation()
  const { logout } = useAuth()
  const { expenses, isLoading, totalExpenses, fetchExpenses, clearForm, setEditingExpenseData, deleteExpense } =
    useExpense()

  useEffect(() => {
    fetchExpenses()
  }, [])

  const handleAddExpense = () => {
    clearForm()
    navigation.navigate("AddEditExpense")
  }

  const handleEditExpense = (expense) => {
    setEditingExpenseData(expense)
    navigation.navigate("AddEditExpense")
  }

  const handleDeleteExpense = (id) => {
    Alert.alert("Delete Expense", "Are you sure you want to delete this expense?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: () => deleteExpense(id),
      },
    ])
  }

  const renderEmpty = () => (
    <View style={styles.emptyContainer}>
      <Icon name="receipt-long" size={64} color={`${AppColors.textMuted}80`} />
      <Text style={styles.emptyTitle}>No expenses yet</Text>
      <Text style={styles.emptySubtitle}>Tap + to add your first expense</Text>
    </View>
  )

  return (
    <Screen>
    <View style={styles.container}>
      <View style={styles.appBar}>
        <Text style={styles.appBarTitle}>My Expenses</Text>
        <TouchableOpacity onPress={logout}>
          <Icon name="logout" size={24} color={AppColors.textSecondary} />
        </TouchableOpacity>
      </View>

      <FlatList
        data={expenses}
        keyExtractor={(item) => item._id || item.id}
        renderItem={({ item }) => (
          <ExpenseTile
            expense={item}
            onEdit={() => handleEditExpense(item)}
            onDelete={() => handleDeleteExpense(item._id || item.id)}
          />
        )}
        ListHeaderComponent={
          <>
            <LinearGradient
              colors={[AppColors.primary, AppColors.primaryDark]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.summaryCard}
            >
              <Text style={styles.summaryLabel}>Total Expenses</Text>
              <Text style={styles.summaryAmount}>
                {CURRENCY}
                {totalExpenses.toFixed(2)}
              </Text>
              <Text style={styles.summaryCount}>{expenses.length} transactions</Text>
            </LinearGradient>

            <Text style={styles.sectionTitle}>Recent Transactions</Text>
          </>
        }
        ListEmptyComponent={!isLoading ? renderEmpty : null}
        contentContainerStyle={styles.listContent}
        refreshControl={
          <RefreshControl
            refreshing={isLoading}
            onRefresh={fetchExpenses}
            colors={[AppColors.primary]}
            tintColor={AppColors.primary}
          />
        }
      />

      <TouchableOpacity style={styles.fab} onPress={handleAddExpense} activeOpacity={0.8}>
        <Icon name="add" size={28} color={AppColors.white} />
      </TouchableOpacity>
    </View>
  </Screen>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: AppColors.background,
  },
  appBar: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  appBarTitle: {
    fontSize: 22,
    fontWeight: "bold",
    color: AppColors.textPrimary,
  },
  listContent: {
    paddingHorizontal: 20,
    paddingBottom: 100,
  },
  summaryCard: {
    padding: 24,
    borderRadius: 20,
    marginBottom: 24,
    shadowColor: AppColors.primary,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 8,
  },
  summaryLabel: {
    fontSize: 16,
    color: "rgba(255, 255, 255, 0.7)",
  },
  summaryAmount: {
    fontSize: 36,
    fontWeight: "bold",
    color: AppColors.white,
    marginTop: 8,
    letterSpacing: -1,
  },
  summaryCount: {
    fontSize: 14,
    color: "rgba(255, 255, 255, 0.7)",
    marginTop: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: AppColors.textPrimary,
    marginBottom: 16,
  },
  emptyContainer: {
    alignItems: "center",
    justifyContent: "center",
    paddingTop: 80,
  },
  emptyTitle: {
    fontSize: 18,
    color: AppColors.textSecondary,
    marginTop: 16,
  },
  emptySubtitle: {
    fontSize: 14,
    color: AppColors.textMuted,
    marginTop: 8,
  },
  fab: {
    position: "absolute",
    bottom: 24,
    right: 24,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: AppColors.primary,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: AppColors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
})
