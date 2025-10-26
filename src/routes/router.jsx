import { createBrowserRouter } from "react-router-dom";
import Home from "../Pages/Home";
import HomeLayout from "../Layouts/HomeLayout";
import Programs from "../Component/Programs";
import Login from "../Component/Login";
import Dashboard from "../Component/Dashboard";

const isAuthenticated = () => {
  return localStorage.getItem("isLoggedIn") === "true";
};

const router = createBrowserRouter([
    {
        path:"/",
        element: <HomeLayout></HomeLayout>,
        children:[
            {
                path:"/",
                element:<Home></Home>
            },
            {
                path:"/login",
                element:<Login></Login>
            },
            {
                path:"/dashboard",
                element:<Dashboard></Dashboard>
            },
            {
                path: "/all-programs",
                element: <Programs></Programs>,
                loader: () => fetch("http://puc.ac.bd:8016/api/Basic/get_all_programs")
            }
     
         
        ]
    },
    {
        path:"*",
        element:<Error></Error>
    }

])

export default router