import { RouterProvider } from "react-router-dom";
import router from "./routes/AppRoutes.jsx";
import { ToastContainer } from "./components/Toast/ToastContainer.jsx";

export default function App() {
  return (
    <>
      <RouterProvider router={router} />
      <ToastContainer />
    </>
  );
}
