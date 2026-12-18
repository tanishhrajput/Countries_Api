import { createRoot } from "react-dom/client";

import App from "./app.jsx"
import Contact from "./component/contact.jsx";
import Home from "./component/home.jsx";
import {
    createBrowserRouter,
    RouterProvider,
} from "react-router-dom";
import Error from "./component/error.jsx";
import Detail from "./component/countrydetail.jsx";
let router = createBrowserRouter([
    {
        path: "/",
        element: <App />,
        errorElement: <Error />,
        children: [
            {
                path: "/",
                element: <Home />

            },
            {
                path: "/:country.html",
                element: <Detail />

            },
            {
                path: "/Contact",
                element: <Contact />

            },
        ]
    },
]);

const root = createRoot(document.querySelector("#root"))

root.render(<RouterProvider router={router} />,)