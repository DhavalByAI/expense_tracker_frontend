import { View, Text, StyleSheet, ActivityIndicator } from "react-native"
import Icon from "react-native-vector-icons/MaterialIcons"
import { AppColors } from "../constants/colors"

export default function SplashScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.logoContainer}>
        <Icon name="account-balance-wallet" size={48} color={AppColors.white} />
      </View>
      <Text style={styles.appName}>Expense Tracker</Text>
      <Text style={styles.tagline}>Manage your finances wisely</Text>
      <ActivityIndicator size="large" color={AppColors.primary} style={styles.loader} />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: AppColors.background,
    alignItems: "center",
    justifyContent: "center",
  },
  logoContainer: {
    width: 100,
    height: 100,
    backgroundColor: AppColors.primary,
    borderRadius: 24,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: AppColors.primary,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 24,
    elevation: 8,
  },
  appName: {
    fontSize: 28,
    fontWeight: "bold",
    color: AppColors.textPrimary,
    marginTop: 24,
    letterSpacing: -0.5,
  },
  tagline: {
    fontSize: 16,
    color: AppColors.textSecondary,
    marginTop: 8,
  },
  loader: {
    marginTop: 48,
  },
})
