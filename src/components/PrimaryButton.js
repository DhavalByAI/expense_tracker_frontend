import { TouchableOpacity, Text, StyleSheet, ActivityIndicator } from "react-native"
import { AppColors } from "../constants/colors"

export default function PrimaryButton({
  text,
  onPress,
  isLoading = false,
  style,
  backgroundColor = AppColors.primary,
  textColor = AppColors.white,
}) {
  return (
    <TouchableOpacity
      style={[styles.button, { backgroundColor: isLoading ? `${backgroundColor}80` : backgroundColor }, style]}
      onPress={onPress}
      disabled={isLoading}
      activeOpacity={0.8}
    >
      {isLoading ? (
        <ActivityIndicator size="small" color={textColor} />
      ) : (
        <Text style={[styles.text, { color: textColor }]}>{text}</Text>
      )}
    </TouchableOpacity>
  )
}

const styles = StyleSheet.create({
  button: {
    height: 56,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  text: {
    fontSize: 16,
    fontWeight: "600",
  },
})
