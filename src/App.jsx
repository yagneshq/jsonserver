import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from "./components/Home";
import View from "./components/View";
import Formy from "./components/Formy";

import "./App.css";

function App() {
  let router = createBrowserRouter([
    {
      path: "/",
      element: <Home />,
    },
    {
      path: "/view",
      element: <View />,
    },
    {
      path: "/form",
      element: <Formy />,
    },
  ]);
  return <RouterProvider router={router} />;
}

export default App;
