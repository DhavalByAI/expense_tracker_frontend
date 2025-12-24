"use client"
import { useNavigation } from "@react-navigation/native"
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native"
import Icon from "react-native-vector-icons/MaterialIcons"
import InputField from "../components/InputField"
import PrimaryButton from "../components/PrimaryButton"
import Screen from "../components/Screen"
import { AppColors } from "../constants/colors"
import { useAuth } from "../context/AuthContext"

export default function LoginScreen() {
  const navigation = useNavigation()
  const {
    isLoading,
    errorMessage,
    email,
    setEmail,
    password,
    setPassword,
    obscurePassword,
    togglePasswordVisibility,
    clearFields,
    login,
  } = useAuth()

  const handleLogin = async () => {
    const success = await login()
    if (success) {
      // Navigation handled by AppNavigator based on isAuthenticated
    }
  }

  const handleNavigateToRegister = () => {
    clearFields()
    navigation.navigate("Register")
  }

  return (
    <Screen>
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <View style={styles.logoContainer}>
            <Icon name="account-balance-wallet" size={40} color={AppColors.white} />
          </View>
          <Text style={styles.title}>Welcome Back</Text>
          <Text style={styles.subtitle}>Sign in to continue tracking your expenses</Text>
        </View>

        <View style={styles.form}>
          <InputField
            label="Email"
            placeholder="Enter your email"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
            iconName="email"
          />

          <InputField
            label="Password"
            placeholder="Enter your password"
            value={password}
            onChangeText={setPassword}
            secureTextEntry={obscurePassword}
            iconName="lock"
            showPasswordToggle
            onTogglePassword={togglePasswordVisibility}
            passwordVisible={!obscurePassword}
          />

          {errorMessage ? (
            <View style={styles.errorContainer}>
              <Icon name="error-outline" size={20} color={AppColors.error} />
              <Text style={styles.errorText}>{errorMessage}</Text>
            </View>
          ) : null}

          <PrimaryButton text="Sign In" onPress={handleLogin} isLoading={isLoading} style={styles.button} />

          <View style={styles.signupContainer}>
            <Text style={styles.signupText}>Don't have an account? </Text>
            <TouchableOpacity onPress={handleNavigateToRegister}>
              <Text style={styles.signupLink}>Sign Up</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </View>
    </Screen>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: AppColors.background,
  },
  scrollContent: {
    padding: 24,
    paddingTop: 40,
  },
  header: {
    alignItems: "center",
    marginBottom: 48,
  },
  logoContainer: {
    width: 80,
    height: 80,
    backgroundColor: AppColors.primary,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: AppColors.primary,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 6,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: AppColors.textPrimary,
    marginTop: 32,
  },
  subtitle: {
    fontSize: 16,
    color: AppColors.textSecondary,
    marginTop: 8,
    textAlign: "center",
  },
  form: {
    gap: 20,
  },
  errorContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: `${AppColors.error}1A`,
    padding: 12,
    borderRadius: 8,
    gap: 8,
  },
  errorText: {
    flex: 1,
    color: AppColors.error,
    fontSize: 14,
  },
  button: {
    marginTop: 12,
  },
  signupContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 4,
  },
  signupText: {
    color: AppColors.textSecondary,
    fontSize: 15,
  },
  signupLink: {
    color: AppColors.primary,
    fontSize: 15,
    fontWeight: "600",
  },
})
