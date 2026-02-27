import {useMutation} from "@tanstack/react-query"
import { register } from "../utils/http"

export default function useRegister(){
    return useMutation({
        mutationKey:['register'],
        mutationFn:(payload)=> register(payload)
    })
}