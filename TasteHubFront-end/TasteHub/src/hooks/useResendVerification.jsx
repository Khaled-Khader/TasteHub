import { useMutation } from "@tanstack/react-query";
import { SendVerificationEmail } from "../utils/http";

export default  function useResendVerification(){
    return useMutation({
        mutationFn:(id)=>SendVerificationEmail(id),
        mutationKey:["verify-email"],
    })
}