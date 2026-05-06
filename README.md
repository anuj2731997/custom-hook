# Custom Hooks Demo

A React + Vite demo project showcasing reusable custom hooks.

## What you will find here

- `useCounter` — a custom hook to manage counter state with increment, decrement, and reset actions.
- `useDocumentTitle` — a hook for updating the browser tab title.
- `useFetchAPI` — a data fetching hook with loading and error handling.
- `useLocalStorage` — a hook for saving and reading values from local storage.
- `useDebounce` — a hook that debounces user input for search-like behavior.

## Features

- Counter UI with increment / decrement / reset controls.
- Dynamic document title updates.
- Fetch API demo using JSONPlaceholder.
- Local storage form saving and display.
- Debounced input example.

## Installation

```bash
cd custom-hook
npm install
```

## Run locally

```bash
npm run dev
```

Open the local Vite URL shown in the terminal to interact with the demo.

## Project structure

- `src/App.jsx` — demo page that uses all custom hooks.
- `src/hooks/counter.js` — counter hook.
- `src/hooks/documentTittle.js` — document title hook.
- `src/hooks/fetchAPI.js` — fetch API hook.
- `src/hooks/localStorage.js` — local storage hook.
- `src/hooks/debounce.js` — debounce hook.

## Notes

This project is meant for learning and experimentation with React custom hooks. Customize or extend the hooks to explore reusable logic patterns.
