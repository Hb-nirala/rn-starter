# E-Commerce Mobile App with AI Integration

A modern, cross-platform e-commerce application built with React Native and TypeScript, featuring AI-powered product recommendations and secure payment processing.

## 🚀 Key Features

- **User Authentication** with Firebase Auth
- **Product Catalog** with categories and search
- **Shopping Cart** with persistent storage
- **AI-Powered Recommendations** using Google's Generative AI
- **Secure Payments** with Stripe integration
- **Real-time Updates** with Firebase Firestore
- **3D Product Visualization** with Three.js
- **Multi-language Support** with i18n
- **Offline Support** with Redux Persist

## 🏗 Project Structure

```
src/
├── api/              # API services and configurations
├── assets/           # Static assets (images, fonts, etc.)
├── components/       # Reusable UI components
│   ├── common/       # Shared components
│   └── [feature]/    # Feature-specific components
├── config/           # App configuration
├── context/          # React context providers
├── firebaseApi/      # Firebase service configurations
├── navigators/       # Navigation configurations
├── redux/            # State management
│   └── features/     # Redux slices
├── screens/          # App screens
│   ├── authentication/ # Login/Signup flows
│   ├── cart/         # Shopping cart and checkout
│   ├── home/         # Main screens
│   └── profile/      # User profile and settings
├── shared/           # Shared utilities
│   ├── hooks/        # Custom React hooks
│   └── i18n/         # Internationalization
└── utils/            # Helper functions
    ├── constants/    # App constants
    └── globalFunctions/ # Utility functions
```

## 🛠 Tech Stack

- **Frontend**: React Native 0.81.5 with TypeScript
- **State Management**: Redux Toolkit with Redux Persist
- **Navigation**: React Navigation (Stack, Tabs, Drawer)
- **Backend Services**:
  - Firebase (Authentication, Firestore)
  - Google Generative AI
- **Payments**: Stripe
- **UI Components**:
  - React Native Vector Icons
  - React Native Reanimated
- **3D Visualization**: React Three Fiber

## 🔌 Third-Party Integrations

- **Firebase**: Authentication and real-time database
- **Stripe**: Secure payment processing
- **Google Generative AI**: AI-powered recommendations
- **Socket.IO**: Real-time updates
- **Axios**: HTTP client

## 🚀 Getting Started

### Prerequisites

- Node.js (v20 or later)
- npm or Yarn
- React Native development environment
- Xcode (for iOS development)
- Android Studio (for Android development)
- Firebase project setup
- Stripe account

### Installation

1. Clone the repository:

   ```bash
   git clone [your-repository-url]
   cd Ecom
   ```

2. Install dependencies:

   ```bash
   npm install
   # or
   yarn install
   ```

3. Set up environment variables:

   ```bash
   cp .env.example .env
   # Update the .env file with your Firebase and Stripe credentials
   ```

4. Install iOS dependencies:

   ```bash
   cd ios && pod install && cd ..
   ```

5. Start the development server:

   ```bash
   # For iOS
   npx react-native run-ios

   # For Android
   npx react-native run-android
   ```

## 📦 Available Scripts

- `npm start`: Start Metro bundler
- `npm run android`: Run on Android
- `npm run ios`: Run on iOS
- `npm test`: Run tests
- `npm run lint`: Run linter
- `npm run postinstall`: Apply patches after installation

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 📧 Contact

[Your Name] - [Your Email]

## 🔗 Useful Resources

- [React Native Documentation](https://reactnative.dev/docs/getting-started)
- [Firebase Documentation](https://firebase.google.com/docs)
- [Stripe React Native SDK](https://github.com/stripe/stripe-react-native)
- [React Navigation](https://reactnavigation.org/)
- [Redux Toolkit](https://redux-toolkit.js.org/)

## 🚨 Troubleshooting

If you encounter any issues, please check the following:

1. Make sure all dependencies are installed correctly
2. Verify your environment variables are set up properly
3. Check the console for any error messages
4. Ensure your Firebase and Stripe configurations are correct

### Android build: Ninja missing `libreactnative.so`

If Android build fails with a Ninja error about a missing `libreactnative.so`, run:

```bash
npm run android:clean
npm run android
```
