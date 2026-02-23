# 📚 BookExplorer

**BookExplorer** is a modern **React Native / Expo** app that lets you search for books using the Google Books API, browse results, and view detailed book information in a clean and responsive UI.  

This project demonstrates advanced features like **favorites/bookmarks**, **sorting & filtering**, and **dark mode support**, making it a polished, portfolio-ready mobile application.  

---

## ⚡ Tech Stack

- **React Native (Expo)** – Cross-platform mobile development  
- **TypeScript** – Strong typing for maintainable code  
- **React Navigation (Native Stack)** – Smooth screen transitions  
- **Axios** – HTTP requests to fetch book data  
- **AsyncStorage** – Local persistence for favorites  
- **Google Books API** – Source for book data and ratings  

---

## ✨ Features

### Core Features
- **Live Book Search**  
  Search for books and authors dynamically from the Home screen using the Google Books API.

- **Book Details Screen**  
  Large cover image, title, author(s), publication year, rating stars, and detailed description.

### Extra Features
- **Favorites / Bookmarks**  
  - Tap the **heart icon** on any book card to add/remove it from favorites.  
  - Favorites are stored locally using AsyncStorage.  
  - Dedicated **Favorites screen** to view all saved books.  

- **Sorting & Filtering**  
  - Sort search results by **rating** or **publication year**.  
  - Filter by **author** and **genre/category** for faster discovery.

- **Dark Mode Support**  
  - Global light/dark theme support across all screens.  
  - Toggle theme with the **moon/sun icon** in the Home screen header.  

- **Error Handling & Loading States**  
  - Friendly error messages if the API fails or search returns no results.  
  - Loading spinner displayed while fetching data.  

---
# how to run 
### Clone the repository
git clone https://github.com/Hammad-idrees/BookExplorerApp.git

cd BookExplorer

### Install dependencies
npm install

### Start the app
npm start

## 🏗 Project Structure

```text
BookExplorer/
├── App.tsx
├── index.ts
├── src/
│   ├── components/       # Reusable UI components
│   │   └── BookCard.tsx
│   ├── context/          # Global state: Favorites & Theme
│   │   ├── FavoritesContext.tsx
│   │   └── ThemeContext.tsx
│   ├── navigation/       # App navigation stack
│   │   └── AppNavigator.tsx
│   ├── screens/          # Home, Details, Favorites screens
│   │   ├── HomeScreen.tsx
│   │   ├── DetailsScreen.tsx
│   │   └── FavoritesScreen.tsx
│   ├── services/         # API calls
│   │   ├── api.ts
│   │   └── bookService.ts
│   └── types/            # TypeScript types
│       └── book.types.ts
├── package.json
├── tsconfig.json
└── README.md


