# BookExplorer

BookExplorer is a React Native / Expo app that lets you search the Google Books API, browse results, and view a clean book details page with modern UI.

## Tech stack

- React Native (Expo)
- TypeScript
- React Navigation (native stack)
- Axios for HTTP requests
- AsyncStorage for local persistence

## Features

- **Book search**: Live search against the Google Books API from the Home screen.
- **Book details screen**: Large cover image, title/author, publication year, rating stars and overview.
- **Favorites / bookmarks**:
  - Tap the **heart icon** on any book card to add/remove it from favorites.
  - Favorites are stored locally using AsyncStorage.
  - A dedicated **Favorites** screen shows all saved books.
- **Sorting & filtering**:
  - Sort by **rating** or **publication year** using the sort chips above the list.
  - Filter results by **author** and **genre/category** using the two filter inputs.
- **Dark mode**:
  - Global light/dark theme support.
  - Tap the **moon/sun icon** in the Home header to toggle themes.

## Project structure

```text
BookExplorer/
├── App.tsx
├── index.ts
├── src/
│   ├── components/
│   │   └── BookCard.tsx
│   ├── context/
│   │   ├── FavoritesContext.tsx
│   │   └── ThemeContext.tsx
│   ├── navigation/
│   │   └── AppNavigator.tsx
│   ├── screens/
│   │   ├── HomeScreen.tsx
│   │   ├── DetailsScreen.tsx
│   │   └── FavoritesScreen.tsx
│   ├── services/
│   │   ├── api.ts
│   │   └── bookService.ts
│   └── types/
│       └── book.types.ts
├── package.json
├── tsconfig.json
└── README.md
```

## Getting started

1. **Install dependencies**

```bash
npm install
```

2. **Create a `.env` file in the project root**

```bash
EXPO_PUBLIC_GOOGLE_BOOKS_API_KEY=your_google_books_api_key_here
```

3. **Run the app**

```bash
npm start
```

Open the project in Expo Go or a simulator/emulator to start using BookExplorer.

