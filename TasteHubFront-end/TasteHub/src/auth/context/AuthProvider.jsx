
import { AuthContext } from "./AuthContext"
import useCheck from "../../hooks/useCheck"


export default function AuthProvider({children}){

    
    const {data,isLoading,isError}=useCheck()
    
    const value={
        user:data,
        isAuthenticated:!!data && !isError,
        isLoading
    }

    return(
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    )
}