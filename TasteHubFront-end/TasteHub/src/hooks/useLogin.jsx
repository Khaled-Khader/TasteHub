import { login } from "../utils/http";
import { useMutation,useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";

export default function useLogin(){

    const navigate=useNavigate()
    const query=useQueryClient()
    return useMutation({
        mutationFn:(payload)=>login(payload),
        mutationKey:['login'],
        onSuccess:(data)=>{
            query.setQueryData(['check'],data)
            navigate("/main")
        }
    })
}