# Star Wars Details Page App

## Overview

This project is a React Native mobile application built with Expo that allows users to browse Star Wars data. Users can search through planets, films, and starships, and navigate to a detailed view of a selected item using swipe gestures.

This project was developed as part of a programming assignment focused on implementing navigation, gesture handling, and API integration.

---

## Features

* Browse Star Wars data:

  * Planets
  * Films
  * Starships
* Search functionality for each category
* Swipe gesture interaction on planets list
* Navigation to a dedicated details page
* Dynamic data fetching from API
* Network connectivity detection
* Smooth UI animations

---

## Technologies Used

* React Native
* Expo
* JavaScript (ES6+)
* React Navigation
* react-native-gesture-handler
* react-native-reanimated
* SWAPI (https://www.swapi.tech/)

---

## Installation

Clone the repository:

```bash
git clone https://github.com/IsmaelB47/Star-Wars-Details-Page.git
cd Star-Wars-Details-Page
```

Install dependencies:

```bash
npm install
```

Install Expo-compatible packages:

```bash
npx expo install
```

---

## Running the Application

Start the development server:

```bash
npx expo start
```

Then:

* Press "a" to run on Android emulator
* Press "w" to run in web browser
* Or scan the QR code using Expo Go

---

## Usage

1. Open the application
2. Navigate between Planets, Films, and Ships using the top buttons
3. Use the search bar to filter results
4. On the Planets screen:

   * Swipe left on any item
   * Tap the "View" action
5. The application navigates to the details page displaying full information about the selected planet

---

## Project Structure

```
.
├── App.js
├── index.js
├── babel.config.js
├── package.json
└── assets/
```

---

## Key Implementation Details

* Swipe gestures implemented using react-native-gesture-handler
* Navigation handled with React Navigation (stack navigator)
* API data fetched dynamically from SWAPI
* Details page retrieves additional data using the selected item ID
* Reanimated used for smooth UI transitions

---

## Assignment Requirements Covered

* Implemented swipe gesture with functional navigation
* Created a details page displaying API data
* Applied feature to one screen (Planets) as required
* Maintained existing screens (Films and Ships)
* Ensured application compiles and runs without errors

---

## Future Improvements

* Add details pages for Films and Ships
* Improve UI/UX design
* Add favorites feature
* Implement offline caching
* Enhance animations and transitions

---

## Author

Ismael Ben
GitHub: https://github.com/IsmaelB47
