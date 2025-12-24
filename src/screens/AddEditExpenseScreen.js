"use client"

import DateTimePicker from "@react-native-community/datetimepicker"
import { useNavigation } from "@react-navigation/native"
import { useState } from "react"
import { Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native"
import Icon from "react-native-vector-icons/MaterialIcons"
import CategoryChip from "../components/CategoryChip"
import InputField from "../components/InputField"
import PrimaryButton from "../components/PrimaryButton"
import { CATEGORIES } from "../constants/appConstants"
import { AppColors } from "../constants/colors"
import { useExpense } from "../context/ExpenseContext"
import Screen from "../components/Screen"
import { Image } from "react-native"


export default function AddEditExpenseScreen() {
  const navigation = useNavigation()
  const {
    editingExpense,
    amount,
    setAmount,
    notes,
    setNotes,
    selectedCategory,
    setSelectedCategory,
    selectedDate,
    setSelectedDate,
    errorMessage,
    addExpense,
    updateExpense,
    clearForm,
    images,
    pickImages,
    setImages,
  } = useExpense()

  const [showDatePicker, setShowDatePicker] = useState(false)
  const isEditing = editingExpense !== null

  const handleSave = async () => {
    let success
    if (isEditing) {
      success = await updateExpense()
    } else {
      success = await addExpense()
    }
    if (success) {
      navigation.goBack()
    }
  }

  const handleBack = () => {
    clearForm()
    navigation.goBack()
  }

  const formatDate = (date) => {
    const options = { year: "numeric", month: "short", day: "numeric" }
    return date.toLocaleDateString("en-US", options)
  }

  const handleDateChange = (event, date) => {
    setShowDatePicker(Platform.OS === "ios")
    if (date) {
      setSelectedDate(date)
    }
  }

  return (
    <Screen>
     <View style={styles.container}>
      <View style={styles.appBar}>
        <TouchableOpacity onPress={handleBack} style={styles.backButton}>
          <Icon name="arrow-back-ios" size={20} color={AppColors.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.appBarTitle}>{isEditing ? "Edit Expense" : "Add Expense"}</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <InputField
          label="Amount"
          placeholder="0.00"
          value={amount}
          onChangeText={setAmount}
          keyboardType="decimal-pad"
          iconName="attach-money"
        />

        <View style={styles.section}>
          <Text style={styles.label}>Category</Text>
          <View style={styles.chipContainer}>
            {CATEGORIES.map((category) => (
              <CategoryChip
                key={category}
                category={category}
                isSelected={selectedCategory === category}
                onPress={() => setSelectedCategory(category)}
              />
            ))}
          </View>
        </View>

        <TouchableOpacity onPress={() => setShowDatePicker(true)}>
          <InputField
            label="Date"
            placeholder="Select date"
            value={formatDate(selectedDate)}
            editable={false}
            iconName="calendar-today"
            iconRight="arrow-drop-down"
          />
        </TouchableOpacity>

        {showDatePicker && (
          <DateTimePicker
            value={selectedDate}
            mode="date"
            display={Platform.OS === "ios" ? "spinner" : "default"}
            onChange={handleDateChange}
            maximumDate={new Date()}
            themeVariant="dark"
          />
        )}

        <InputField
          label="Notes (Optional)"
          placeholder="Add a note..."
          value={notes}
          onChangeText={setNotes}
          multiline
          numberOfLines={3}
          iconName="note"
        />

        <View style={styles.section}>
          <Text style={styles.label}>Attachments</Text>

          <TouchableOpacity style={styles.uploadBox} onPress={pickImages}>
            <Icon name="photo-library" size={24} color={AppColors.primary} />
            <Text style={styles.uploadText}>Upload Images</Text>
          </TouchableOpacity>

          <View style={styles.imagePreview}>
            {images.map((img, index) => (
              <View key={index} style={styles.imageWrapper}>
                <Image source={{ uri: img.uri }} style={styles.image} />
                <TouchableOpacity
                  style={styles.removeIcon}
                  onPress={() =>
                    setImages(images.filter((_, i) => i !== index))
                  }
                >
                  <Icon name="close" size={16} color="#fff" />
                </TouchableOpacity>
              </View>
            ))}
          </View>
        </View>

        {errorMessage ? (
          <View style={styles.errorContainer}>
            <Icon name="error-outline" size={20} color={AppColors.error} />
            <Text style={styles.errorText}>{errorMessage}</Text>
          </View>
        ) : null}

        <PrimaryButton text={isEditing ? "Update Expense" : "Add Expense"} onPress={handleSave} style={styles.button} />
      </ScrollView>
      </View>
    </Screen>

  )
}

const styles = StyleSheet.create({
  uploadBox: {
    height: 56,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: AppColors.border,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  uploadText: {
    color: AppColors.primary,
    fontWeight: "500",
  },
  imagePreview: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  imageWrapper: {
    position: "relative",
  },
  image: {
    width: 70,
    height: 70,
    borderRadius: 8,
  },
  removeIcon: {
    position: "absolute",
    top: -6,
    right: -6,
    backgroundColor: "#000",
    borderRadius: 10,
    padding: 2,
  },
  container: {
    flex: 1,
    backgroundColor: AppColors.background,
  },
  appBar: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: "center",
  },
  appBarTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: AppColors.textPrimary,
  },
  scrollContent: {
    padding: 24,
    gap: 28,
  },
  section: {
    gap: 12,
  },
  label: {
    fontSize: 14,
    fontWeight: "500",
    color: AppColors.textSecondary,
  },
  chipContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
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
})
