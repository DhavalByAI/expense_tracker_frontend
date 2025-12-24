# Expense Tracker - React Native

A complete React Native expense tracking application converted from Flutter.

## Features

- User authentication (Login & Register)
- Add, edit, and delete expenses
- Categorize expenses (Food, Transport, Shopping, Bills, Other)
- View total expenses and transaction history
- Dark mode fintech-style UI
- Offline storage with AsyncStorage
- JWT authentication
- Pull-to-refresh

## Tech Stack

- **React Native** with Expo
- **React Navigation** for routing
- **Context API + Hooks** for state management
- **Axios** for API calls
- **AsyncStorage** for local storage
- **React Native Vector Icons** for icons
- **Expo Linear Gradient** for gradients

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- Expo CLI (`npm install -g expo-cli`)
- iOS Simulator (Mac only) or Android Studio

### Install Dependencies

```bash
npm install
```

### Running the App

#### Android
```bash
npm run android
```

#### iOS (Mac only)
```bash
npm run ios
```

#### Web
```bash
npm run web
```

#### Development Server
```bash
npm start
```

## Project Structure

```
src/
├── screens/          # All screen components
│   ├── SplashScreen.js
│   ├── LoginScreen.js
│   ├── RegisterScreen.js
│   ├── ExpenseListScreen.js
│   └── AddEditExpenseScreen.js
├── navigation/       # Navigation configuration
│   └── AppNavigator.js
├── context/          # Context API providers
│   ├── AuthContext.js
│   └── ExpenseContext.js
├── services/         # API and storage services
│   ├── api.js
│   └── storage.js
├── components/       # Reusable components
│   ├── InputField.js
│   ├── PrimaryButton.js
│   ├── ExpenseTile.js
│   └── CategoryChip.js
├── constants/        # App constants
│   ├── colors.js
│   └── appConstants.js
└── utils/            # Utility functions
    ├── toast.js
    └── validators.js
```

## API Configuration

Update the API base URL in `src/constants/appConstants.js`:

```javascript
export const API_BASE_URL = 'http://YOUR_IP:5000/api';
```

## Key Conversions from Flutter

| Flutter | React Native |
|---------|-------------|
| GetX Controller | Context API + useState |
| GetBuilder | useContext hook |
| Get.toNamed() | navigation.navigate() |
| Get.offAllNamed() | navigation.reset() |
| TextEditingController | useState |
| Dio | Axios |
| flutter_secure_storage | AsyncStorage |
| EasyLoading | ActivityIndicator |

## State Management

The app uses **Context API with Hooks** for state management:

- **AuthContext**: Handles authentication (login, register, logout)
- **ExpenseContext**: Manages expense CRUD operations

## Navigation Flow

1. **Splash Screen** → Checks authentication
2. **Login Screen** ↔ **Register Screen**
3. **Expense List Screen** → **Add/Edit Expense Screen**
4. **Logout** → **Login Screen**

## Notes

- All colors match the original Flutter app exactly
- UI components reproduce the Flutter design 1:1
- API endpoints and request/response handling preserved
- Token-based authentication implemented
- Error handling and loading states included

## Troubleshooting

If you encounter connection issues:
1. Make sure your device/emulator and API server are on the same network
2. Update `API_BASE_URL` with your computer's IP address
3. For Android emulator, you may need to use `10.0.2.2` instead of `localhost`

## License

Private - Not for public distribution
