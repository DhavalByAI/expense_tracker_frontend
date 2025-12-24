import { View, Text, StyleSheet, TouchableOpacity } from "react-native"
import Icon from "react-native-vector-icons/MaterialIcons"
import { AppColors } from "../constants/colors"
import { CURRENCY } from "../constants/appConstants"

export default function ExpenseTile({ expense, onEdit, onDelete }) {
  const getCategoryColor = (category) => {
    const colors = {
      Food: AppColors.food,
      Transport: AppColors.transport,
      Shopping: AppColors.shopping,
      Bills: AppColors.bills,
      Other: AppColors.other,
    }
    return colors[category] || AppColors.other
  }

  const getCategoryIcon = (category) => {
    const icons = {
      Food: "restaurant",
      Transport: "directions-car",
      Shopping: "shopping-bag",
      Bills: "receipt-long",
      Other: "category",
    }
    return icons[category] || "category"
  }

  const formatDate = (dateString) => {
    const date = new Date(dateString)
    const options = { year: "numeric", month: "short", day: "numeric" }
    return date.toLocaleDateString("en-US", options)
  }

  const categoryColor = getCategoryColor(expense.category)
  const displayText = expense.notes || formatDate(expense.date)

  return (
    <View style={styles.container}>
      <View style={[styles.iconContainer, { backgroundColor: `${categoryColor}26` }]}>
        <Icon name={getCategoryIcon(expense.category)} size={24} color={categoryColor} />
      </View>

      <View style={styles.details}>
        <Text style={styles.category}>{expense.category}</Text>
        <Text style={styles.info} numberOfLines={1}>
          {displayText}
        </Text>
      </View>

      <View style={styles.rightSection}>
        <Text style={styles.amount}>
          -{CURRENCY}
          {expense.amount.toFixed(2)}
        </Text>
        <View style={styles.actions}>
          <TouchableOpacity onPress={onEdit} style={styles.actionButton}>
            <Icon name="edit" size={18} color={AppColors.textSecondary} />
          </TouchableOpacity>
          <TouchableOpacity onPress={onDelete} style={styles.actionButton}>
            <Icon name="delete" size={18} color={AppColors.error} />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: AppColors.surface,
    padding: 16,
    borderRadius: 16,
    marginBottom: 12,
    shadowColor: AppColors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 2,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  details: {
    flex: 1,
    marginLeft: 16,
  },
  category: {
    fontSize: 16,
    fontWeight: "600",
    color: AppColors.textPrimary,
  },
  info: {
    fontSize: 13,
    color: AppColors.textSecondary,
    marginTop: 4,
  },
  rightSection: {
    alignItems: "flex-end",
  },
  amount: {
    fontSize: 16,
    fontWeight: "bold",
    color: AppColors.expense,
  },
  actions: {
    flexDirection: "row",
    marginTop: 4,
    gap: 8,
  },
  actionButton: {
    padding: 4,
  },
})
