import useAuth from "../context/useAuth";
import { Navigate } from "react-router-dom";

export default function PublicRouter({children}){
    
    const {isAuthenticated,isLoading}=useAuth()

    if(isLoading){
        return <p>Loading..</p>
    }

    if(isAuthenticated){
        return <Navigate to="/main" />
    }

    return children

}
