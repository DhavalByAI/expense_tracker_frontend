import { Alert, Platform, ToastAndroid } from "react-native"

export const showToast = (message, duration = 3000) => {
  if (Platform.OS === "android") {
    ToastAndroid.show(message, ToastAndroid.SHORT)
  } else {
    Alert.alert("", message)
  }
}
