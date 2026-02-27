import {useQuery} from "@tanstack/react-query"
import { VerifyEmail } from "../utils/http"

export default function useVerifyEmail(id){
    return useQuery({
        queryFn:()=>VerifyEmail(id),
        queryKey:['email',id]
    })
}