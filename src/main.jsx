import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import { createBrowserRouter, Navigate, RouterProvider } from "react-router";
import Home from "./page/home.jsx";
import About from "./page/About.jsx";
import Users from "./page/Users.jsx";
import NotFound from "./page/NotFound.jsx";
import Login from "./page/Login.jsx";
import Dashboard from "./page/Dashboard.jsx";
import Products from './page/Products.jsx';
import ProtectedRoute from "./components/ProtectedRoute.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />, // Layout Comp
    children: [
      { index: true, element: <Home /> },
      { path: "about", element: <About /> },
      { path: "users/:id", element: <Users /> }, // Dynamic Route
      { path: "login", element: <Login /> },
      { path: "products", element:<Products />},
      {
        path:"dashboard",
        element:(
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        )
      }
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <RouterProvider router={router} />,
);
