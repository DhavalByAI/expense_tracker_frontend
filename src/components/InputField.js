import { View, Text, TextInput, StyleSheet, TouchableOpacity } from "react-native"
import Icon from "react-native-vector-icons/MaterialIcons"
import { AppColors } from "../constants/colors"

export default function InputField({
  label,
  placeholder,
  value,
  onChangeText,
  secureTextEntry,
  keyboardType = "default",
  autoCapitalize = "sentences",
  iconName,
  iconRight,
  showPasswordToggle,
  onTogglePassword,
  passwordVisible,
  multiline = false,
  numberOfLines = 1,
  editable = true,
}) {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      <View style={styles.inputContainer}>
        {iconName && <Icon name={iconName} size={20} color={AppColors.textMuted} style={styles.iconLeft} />}
        <TextInput
          style={[
            styles.input,
            iconName && styles.inputWithIconLeft,
            (showPasswordToggle || iconRight) && styles.inputWithIconRight,
            multiline && styles.inputMultiline,
          ]}
          placeholder={placeholder}
          placeholderTextColor={AppColors.textMuted}
          value={value}
          onChangeText={onChangeText}
          secureTextEntry={secureTextEntry}
          keyboardType={keyboardType}
          autoCapitalize={autoCapitalize}
          multiline={multiline}
          numberOfLines={numberOfLines}
          editable={editable}
        />
        {showPasswordToggle && (
          <TouchableOpacity onPress={onTogglePassword} style={styles.iconRight}>
            <Icon name={passwordVisible ? "visibility" : "visibility-off"} size={20} color={AppColors.textMuted} />
          </TouchableOpacity>
        )}
        {iconRight && !showPasswordToggle && (
          <Icon name={iconRight} size={20} color={AppColors.textMuted} style={styles.iconRight} />
        )}
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    gap: 8,
  },
  label: {
    fontSize: 14,
    fontWeight: "500",
    color: AppColors.textSecondary,
  },
  inputContainer: {
    position: "relative",
  },
  input: {
    backgroundColor: AppColors.surface,
    borderWidth: 1,
    borderColor: AppColors.card,
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    color: AppColors.textPrimary,
  },
  inputWithIconLeft: {
    paddingLeft: 48,
  },
  inputWithIconRight: {
    paddingRight: 48,
  },
  inputMultiline: {
    height: 100,
    textAlignVertical: "top",
  },
  iconLeft: {
    position: "absolute",
    left: 16,
    top: 18,
    zIndex: 1,
  },
  iconRight: {
    position: "absolute",
    right: 16,
    top: 18,
    zIndex: 1,
  },
})
