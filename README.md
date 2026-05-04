# Star Wars App – Offline Support

## Overview

This project is a React Native (Expo) application that displays Star Wars data (Planets, Films, and Starships) using an external API.

The purpose of this assignment is to ensure the application behaves correctly when the network is unavailable.

---

## Features

* Detects network connection using NetInfo
* Fetches data from the Star Wars API
* Displays:

  * Planets
  * Films
  * Starships
* Shows a clear message when there is no internet connection
* Prevents crashes when offline

---

## Offline Behavior

When the device is not connected to the internet, the application displays the following message:

"No internet connection. Please try again."

---

## Technologies Used

* React Native (Expo)
* JavaScript
* NetInfo
* SWAPI API
* React Native Gesture Handler
* React Native Reanimated

---

## How to Run

1. Install dependencies:
   npm install

2. Start the app:
   npx expo start

3. Open the app using Expo Go or an emulator

---

## Testing

* Turn ON internet:
  The app loads and displays Star Wars data

* Turn OFF internet:
  The app shows the offline message and does not crash

---

## Author

Ismail Babani
