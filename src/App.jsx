/* Projekt TaskCard */

import { createBrowserRouter, RouterProvider } from "react-router";
import Layout from "./Layout";
import BoardSeite from "./seiten/BoardSeite";
import InfoSeite from "./seiten/InfoSeite";

const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: BoardSeite },
      { path: "info", Component: InfoSeite },
    ],
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;

//{ /* KOMMENTAR IN JSX-Struktur (Hier: Innerhalb von return(...)) />*/ }
