import { useMutation,useQueryClient } from "@tanstack/react-query";
import { logout } from "../utils/http";
import { useNavigate } from "react-router-dom";
export default function useLogout(){

    const query=useQueryClient()
    const navigate=useNavigate()

    return useMutation({
        mutationFn:logout,
        mutationKey:["logout"],
        onSuccess: () => {
            query.setQueryData(['check'], null)
            query.removeQueries({ queryKey: ['check'] })
            navigate("/sign-in", { replace: true })
        }
    })
}