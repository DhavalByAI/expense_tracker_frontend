import { TouchableOpacity, Text, StyleSheet } from "react-native"
import { AppColors } from "../constants/colors"

export default function CategoryChip({ category, isSelected, onPress }) {
  const getCategoryColor = (cat) => {
    const colors = {
      Food: AppColors.food,
      Transport: AppColors.transport,
      Shopping: AppColors.shopping,
      Bills: AppColors.bills,
      Other: AppColors.other,
    }
    return colors[cat] || AppColors.other
  }

  const color = getCategoryColor(category)

  return (
    <TouchableOpacity
      style={[
        styles.chip,
        {
          backgroundColor: isSelected ? color : AppColors.surface,
          borderColor: isSelected ? color : AppColors.card,
        },
      ]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <Text style={[styles.text, { color: isSelected ? AppColors.white : AppColors.textSecondary }]}>{category}</Text>
    </TouchableOpacity>
  )
}

const styles = StyleSheet.create({
  chip: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 12,
    borderWidth: 1.5,
  },
  text: {
    fontSize: 14,
    fontWeight: "500",
  },
})
