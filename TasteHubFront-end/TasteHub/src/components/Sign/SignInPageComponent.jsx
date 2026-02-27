    import { Link } from "react-router-dom";
    import { useForm } from "react-hook-form";
    import useLogin from "../../hooks/useLogin";
    import { LoginEmail,LoginPassword } from "../../utils/ReactHookFormsRules";
    export default function SignInPageComponent() {

    const mutate=useLogin()

    const {
        register,
        handleSubmit
    }=useForm()

    function onSubmit(dataForm){
        mutate.mutate(dataForm)
    }

    return (
        <div className="bg-background text-text font-body min-h-screen flex items-center justify-center px-6 md:px-16">

        
        <div className="bg-white shadow-xl rounded-3xl w-full max-w-md p-8 md:p-12">

            
            <div className="flex justify-center mb-8">
            <img
                src="/TasteHubLogo.png"
                alt="Taste Hub Logo"
                className="w-32 md:w-40 object-contain"
            />
            </div>

            
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-center mb-6">
            Sign In to TasteHub
            </h2>

            
            <form className="flex flex-col gap-4" onSubmit={handleSubmit(onSubmit)}>

            
            <div>
                <label className="block text-sm font-medium mb-1" htmlFor="email">
                Email
                </label>
                <input
                {...register("email",{...LoginEmail.rules})}
                {...LoginEmail.style}
                />
            </div>

            
            <div>
                <label className="block text-sm font-medium mb-1" htmlFor="password">
                Password
                </label>
                <input
                {...register("password",{...LoginPassword.rules})}
                {...LoginPassword.style}
                />
            </div>

            
            <div className="text-right text-sm">
                <a href="#" className="text-primary hover:underline">
                Forgot password?
                </a>
            </div>

            
            <button
                type="submit"
                className="mt-4 w-full bg-primary text-white py-3 rounded-xl font-semibold hover:opacity-90 transition"
            >
                Sign In
            </button>
            </form>

            
            <div className="flex items-center my-6">
            <hr className="flex-grow border-gray-300" />
            <span className="px-4 text-gray-400 text-sm">or</span>
            <hr className="flex-grow border-gray-300" />
            </div>

            
            <p className="text-center text-sm text-gray-600">
            Don’t have an account?{' '}
            <Link to="/role" className="text-primary font-medium hover:underline">
                Sign Up
            </Link>
            </p>

        </div>
        </div>
    );
    }
