import { createBrowserRouter } from "react-router-dom";
import RootLayout from "./layouts/RootLayout"
import Home from "./layouts/Home"
import LoginPage from "./layouts/LoginPage"

export const router = createBrowserRouter([{
    path: '/',
    element: <RootLayout />,
    children: [{
        path: '/',
        element: <Home />
    }, {
        path: 'login',
        element: <LoginPage />
    }
]
}])