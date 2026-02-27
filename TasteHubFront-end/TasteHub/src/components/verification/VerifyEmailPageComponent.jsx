    import { useEffect } from "react";
    import { useParams } from "react-router-dom";
    import useVerifyEmail from "../../hooks/useVerifyEmail";
    import useResendVerification from "../../hooks/useResendVerification";
    
    export default function VerifyEmailPageComponent() {
    const { id } = useParams();

    const { data, isLoading, error, isSuccess } = useVerifyEmail(id);
    const resendMutation = useResendVerification();

    
    useEffect(() => {
        if (isSuccess && data === "Email verified successfully") {
        const channel = new BroadcastChannel("email-verification");

        channel.postMessage({
            type: "EMAIL_VERIFIED"
        });

        channel.close();
        
        
        setTimeout(() => {
            window.close();
        }, 5000);
        }
    }, [isSuccess, data, id]);

    
    const errorMessage = error?.response?.data?.error;

    return (
        <div className="min-h-screen flex items-center justify-center bg-background text-text font-body px-4">
        <div className="bg-white shadow-xl rounded-3xl w-full max-w-md p-8 md:p-12 text-center">

            <h1 className="text-3xl font-bold mb-4">
            Verifying Your <span className="text-primary">Tasty</span> Account
            </h1>

            {isLoading && (
            <>
                <p className="text-gray-600 mb-6">
                Please wait while we confirm your email.
                </p>

                <div className="animate-spin h-12 w-12 border-4 border-primary border-t-transparent rounded-full mx-auto" />
            </>
            )}

            
            {isSuccess && data === "Email verified successfully" && (
            <p className="text-green-600 font-semibold">
                ✅ Email verified successfully! You can close this tab.
            </p>
            )}

            
            {error && (
            <>
                <p className="text-red-600 font-semibold mb-4">
                {errorMessage}
                </p>

                <button
                onClick={() => resendMutation.mutate(id)}
                className="bg-primary text-white px-6 py-2 rounded-xl hover:opacity-90 transition"
                >
                {resendMutation.isLoading
                    ? "Sending..."
                    : "Send New Verification Email"}
                </button>

                {resendMutation.isSuccess && (
                <p className="text-green-600 mt-4">
                    📩 New verification email sent!
                </p>
                )}
            </>
            )}
        </div>
        </div>
    );
    }
