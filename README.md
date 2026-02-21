# Paywall Demo

A React Native app demonstrating in-app purchases and paywall integration using [RevenueCat](https://www.revenuecat.com/) with Expo.

## Tech Stack

- **Expo** ~54
- **React** 19 & **React Native** 0.81
- **expo-router** – file-based routing
- **react-native-purchases** – RevenueCat SDK
- **react-native-purchases-ui** – prebuilt paywall UI
- **EAS Build** – for development and production builds

## Prerequisites

- Node.js 18+
- npm or yarn
- [Expo CLI](https://docs.expo.dev/get-started/installation/)
- [EAS CLI](https://docs.expo.dev/build/setup/) (for building)
- A [RevenueCat](https://app.revenuecat.com/) account with iOS and Android projects set up

## Setup

1. **Clone and install**

   ```bash
   git clone <repository-url>
   cd paywall-demo
   npm install
   ```

2. **Configure environment**

   Create a `.env` file in the project root:

   ```env
   REVENUECAT_IOS_API_KEY=your_ios_api_key
   REVENUECAT_ANDROID_API_KEY=your_android_api_key
   ```

   Get your API keys from the [RevenueCat Dashboard](https://app.revenuecat.com/) under Project Settings → API Keys.

3. **Start the dev server**

   ```bash
   npm start
   ```

## Scripts

| Command          | Description                    |
|------------------|--------------------------------|
| `npm start`      | Start Expo dev server          |
| `npm run ios`    | Run on iOS simulator           |
| `npm run android`| Run on Android emulator        |
| `npm run web`    | Run in web browser             |
| `npm run lint`   | Run ESLint                     |

## Building with EAS

- **Development build** (with dev client):

  ```bash
  eas build --profile development
  ```

- **iOS Simulator** (internal development):

  ```bash
  eas build --profile development-simulator
  ```

- **Production build**:

  ```bash
  eas build --profile production
  ```

## Project Structure

```
paywall-demo/
├── app/
│   ├── _layout.tsx    # Root layout, RevenueCat initialization
│   └── index.tsx      # Main screen
├── assets/
├── app.json
├── eas.json
├── package.json
└── .env               # Not committed; add your API keys here
```

## RevenueCat Integration

The app configures the RevenueCat SDK in `app/_layout.tsx`, using platform-specific API keys from the environment:

- **iOS** – `REVENUECAT_IOS_API_KEY`
- **Android** – `REVENUECAT_ANDROID_API_KEY`

Ensure your RevenueCat project has:

- iOS app configured (App Store Connect)
- Android app configured (Google Play Console)
- Products and entitlements set up as needed

## License

Private
