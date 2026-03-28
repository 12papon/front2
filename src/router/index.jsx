import { createBrowserRouter } from "react-router";
import MainLayout from "../component/layout/MainLayout";
import Home from "../pages/Home";
import About from "../pages/About";
import Contact from "../pages/Contact";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      { index: true, element: <Home /> },
      { path: "about", element: <About /> },
      { path: "contact", element: <Contact /> },
      { path: "*", element: <h1>404 Not found Nasted route</h1> },
    ],
  },
  {
    path: "*",
    element: <h1>404 Not found</h1>,
  },
]);
