import useAuth from "../context/useAuth";
import { Navigate } from "react-router-dom";
export default function ProtectedRouter({children}){

    const {isAuthenticated,isLoading}=useAuth()

    if(isLoading){
        return <p>Loading...</p>
    }

    if(!isAuthenticated){
        return <Navigate to="/" />
    }

    return children
}