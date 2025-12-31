import { createRoot } from "react-dom/client";
import App from "./App";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Contact from "./components/Contact";
import Home from "./components/Home";
import Error from "./components/Error";
import CountryDetails from "./components/CountryDetails";
import HomePageloading from "./components/HomePageloading";
import DetailsPageloading from "./components/DetailsPageloading";

const Root = createRoot(document.querySelector("#root"));

let router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    errorElement: <Error />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "contact",
        element: <Contact />,
      },
      {
        path: ":country",
        element: <CountryDetails />,
      },
      {
        path: "Homeloading",
        element: <HomePageloading />,
      },
      {
        path: "Detailsloading",
        element: <DetailsPageloading/>,
      },
    ],
  },
]);

Root.render(<RouterProvider router={router} />);
