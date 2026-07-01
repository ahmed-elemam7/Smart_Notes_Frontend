# Frontend

Welcome to the **Frontend** of the Smart Notes Workspace application!

Authored by: **Ahmed Ibrahim Elemam**

This is the user-facing side of the application, designed to provide an intuitive and dynamic experience for managing notes and workspace tasks. Built with modern web technologies, this frontend is fast, responsive, and easy to maintain.

---

## 🛠 Tech Stack

- **Framework:** React 18
- **Build Tool:** Vite 5
- **State Management:** Redux Toolkit
- **Server State Management:** TanStack Query (React Query)
- **Styling:** Bootstrap & React Bootstrap
- **Routing:** React Router DOM

---

## 💡 Key Dependencies Used

- **`react` & `react-dom`:** The core libraries for building the user interface.
- **`react-router-dom`:** Handles seamless navigation between different pages (e.g., Login, Dashboard, Notes).
- **`@reduxjs/toolkit` & `react-redux`:** Manages complex global application state efficiently.
- **`@tanstack/react-query`:** Powerful data synchronization, caching, and background updates for server data.
- **`react-hook-form` & `yup`:** Simplifies form handling, validation, and submission.
- **`axios`:** A promise-based HTTP client for making requests to the backend API.

---

## 📂 Folder Structure

```
frontend/
├── public/           # Static assets served directly (e.g., favicon, manifest.json)
├── src/
│   ├── assets/       # Images, fonts, and other static files
│   ├── components/   # Reusable React components (buttons, cards, forms)
│   ├── pages/        # Page-level components (e.g., Login, Dashboard, Settings)
│   ├── redux/        # Redux slices and store configuration
│   ├── App.jsx       # Main application component and route definitions
│   └── main.jsx      # Application entry point and React root setup
├── index.html        # Main HTML file for the Vite build
├── package.json      # Dependencies and scripts
└── vite.config.js    # Vite configuration and plugins
```

---

## 🚀 Development

### Installation

1.  Navigate to the frontend directory:

    ```bash
    cd frontend
    ```

2.  Install the required dependencies:
    ```bash
    npm install
    ```

### Start Development Server

To launch the development server with Hot Module Replacement (HMR):

```bash
npm run dev
```

Your application will typically be available at `http://localhost:5173`.

### Building for Production

To create an optimized production build in the `dist` folder:

```bash
npm run build
```

### Preview Production Build

To locally preview the production build before deploying:

```bash
npm run preview
```

---

## ✅ Included Features

- User registration and login experience
- Protected routes for authenticated users
- Dashboard overview with recent notes
- Notes page with search, filters, sorting, and pagination
- Create, edit, view, and delete notes
- Pin and unpin support for important notes
- Profile page for updating personal details and profile image URL
- Responsive and theme-friendly UI

---

## 🔗 Connecting to the Backend

Ensure the **backend server** is running before starting the frontend. The frontend is configured to communicate with the backend API, typically at `http://localhost:5001`. You may need to update the API base URL in the frontend's environment or configuration files if your backend is running on a different port or host.

---
