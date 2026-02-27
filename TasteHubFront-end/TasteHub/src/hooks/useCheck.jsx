import { check } from "../utils/http";
import { useQuery } from "@tanstack/react-query";


export default function useCheck(){

    return useQuery({
        queryFn:check,
        queryKey:['check'],
        retry:false,
        refetchOnWindowFocus:false
    })
}