import { createBrowserRouter, Navigate } from "react-router-dom";
import ProtectedRoute from "./ProtectedRoute.jsx";
import AuthLayout from "../layouts/AuthLayout/AuthLayout.jsx";
import MainLayout from "../layouts/MainLayout/MainLayout.jsx";
import Welcome from "../pages/Welcome/Welcome.jsx";
import Login from "../pages/Login/Login.jsx";
import Register from "../pages/Register/Register.jsx";
import Dashboard from "../pages/Dashboard/Dashboard.jsx";
import Notes from "../pages/Notes/Notes.jsx";
import CreateNote from "../pages/CreateNote/CreateNote.jsx";
import EditNote from "../pages/EditNote/EditNote.jsx";
import NoteDetails from "../pages/NoteDetails/NoteDetails.jsx";
import Profile from "../pages/Profile/Profile.jsx";
import NotFound from "../pages/NotFound/NotFound.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Welcome />,
  },
  {
    element: <AuthLayout />,
    children: [
      { path: "/login", element: <Login /> },
      { path: "/register", element: <Register /> },
    ],
  },
  {
    element: <ProtectedRoute />,
    children: [
      {
        element: <MainLayout />,
        children: [
          { path: "/dashboard", element: <Dashboard /> },
          { path: "/notes", element: <Notes /> },
          { path: "/notes/new", element: <CreateNote /> },
          { path: "/notes/:id", element: <NoteDetails /> },
          { path: "/notes/:id/edit", element: <EditNote /> },
          { path: "/profile", element: <Profile /> },
        ],
      },
    ],
  },
  {
    path: "*",
    element: <NotFound />,
  },
]);

export default router;
