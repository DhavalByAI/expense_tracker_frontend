"use client"
import { useNavigation } from "@react-navigation/native"
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native"
import Icon from "react-native-vector-icons/MaterialIcons"
import InputField from "../components/InputField"
import PrimaryButton from "../components/PrimaryButton"
import Screen from "../components/Screen"
import { AppColors } from "../constants/colors"
import { useAuth } from "../context/AuthContext"

export default function RegisterScreen() {
  const navigation = useNavigation()
  const {
    isLoading,
    errorMessage,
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
    clearFields,
    register,
  } = useAuth()

  const handleRegister = async () => {
    const success = await register()
    if (success) {
      navigation.navigate("Login")
    }
  }

  const handleNavigateToLogin = () => {
    clearFields()
    navigation.goBack()
  }

  return (
    <Screen>
    <View style={styles.container}>
      <View style={styles.appBar}>
        <TouchableOpacity onPress={handleNavigateToLogin} style={styles.backButton}>
          <Icon name="arrow-back-ios" size={20} color={AppColors.textPrimary} />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Text style={styles.title}>Create Account</Text>
          <Text style={styles.subtitle}>Sign up to start tracking your expenses</Text>
        </View>

        <View style={styles.form}>
          <InputField
            label="Full Name"
            placeholder="Enter your full name"
            value={name}
            onChangeText={setName}
            iconName="person"
          />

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
            placeholder="Create a password"
            value={password}
            onChangeText={setPassword}
            secureTextEntry={obscurePassword}
            iconName="lock"
            showPasswordToggle
            onTogglePassword={togglePasswordVisibility}
            passwordVisible={!obscurePassword}
          />

          <InputField
            label="Confirm Password"
            placeholder="Confirm your password"
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            secureTextEntry={obscureConfirmPassword}
            iconName="lock"
            showPasswordToggle
            onTogglePassword={toggleConfirmPasswordVisibility}
            passwordVisible={!obscureConfirmPassword}
          />

          {errorMessage ? (
            <View style={styles.errorContainer}>
              <Icon name="error-outline" size={20} color={AppColors.error} />
              <Text style={styles.errorText}>{errorMessage}</Text>
            </View>
          ) : null}

          <PrimaryButton text="Create Account" onPress={handleRegister} isLoading={isLoading} style={styles.button} />

          <View style={styles.signinContainer}>
            <Text style={styles.signinText}>Already have an account? </Text>
            <TouchableOpacity onPress={handleNavigateToLogin}>
              <Text style={styles.signinLink}>Sign In</Text>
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
  appBar: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: "center",
  },
  scrollContent: {
    padding: 24,
  },
  header: {
    marginBottom: 40,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: AppColors.textPrimary,
  },
  subtitle: {
    fontSize: 16,
    color: AppColors.textSecondary,
    marginTop: 8,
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
  signinContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 4,
  },
  signinText: {
    color: AppColors.textSecondary,
    fontSize: 15,
  },
  signinLink: {
    color: AppColors.primary,
    fontSize: 15,
    fontWeight: "600",
  },
})
