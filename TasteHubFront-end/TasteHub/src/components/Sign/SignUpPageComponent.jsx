    import { Link,useParams,useNavigate, replace } from "react-router-dom";
    import {useForm} from "react-hook-form"
    import { useEffect } from "react";
    import { nameRules,emailRules,passwordRules,confirmPasswordRules,
        bioRules,phoneRules,addressRules } from "../../utils/ReactHookFormsRules";
    import useRegister from "../../hooks/useRegister";
    
    export default function SignUpPageComponent() {

        const navigate=useNavigate()

        const param =useParams()

        const {
            register,
            handleSubmit,
            formState:{errors},
            getValues
        }=useForm()

        const mutation=useRegister()

        function onSubmit(data){
            const payload={
                role:param.role,
                name:data.name,
                email:data.email,
                password:data.password,
                bio:data.bio,
                userProfileDTO:{
                    address:data.address,
                    phone:data.phone,
                }
            }
            mutation.mutate(payload)
        }


    useEffect(() => {
        const channel = new BroadcastChannel("email-verification");
        channel.onmessage = async (event) => {
            if (event.data.type === "EMAIL_VERIFIED") {
            navigate("/sign-in", replace)
        }
    };

    return () => channel.close();
}, []);



        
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
            Create Your
                <span className="text-primary">
                    {' '}Tasty{' '}
                </span>
            Account
            </h2>

            
            <form className="flex flex-col gap-4" onSubmit={handleSubmit(onSubmit)}>

            
            <div>
                <label className="block text-sm font-medium mb-1" htmlFor="name">
                    Name
                </label>
                <input
                    {...register("name",{...nameRules.rules})}
                    {...nameRules.style}
                />
            </div>
                {errors.name && <p className="text-sm text-red-600 mt-1 ml-1">{errors.name.message}</p>}
            
            
            
            <div>
                <label className="block text-sm font-medium mb-1" htmlFor="email">
                Email
                </label>
                <input
                    {...register("email",{...emailRules.rules})}
                    {...emailRules.style}
                />
            </div>
                {errors.email && <p className="text-sm text-red-600 mt-1 ml-1">{errors.email.message}</p>}

            
            <div>
                <label className="block text-sm font-medium mb-1" htmlFor="password">
                Password
                </label>
                <input
                    {...register("password",{...passwordRules.rules})}
                    {...passwordRules.style}
                    placeholder="Enter a password"
                />
            </div>
                {errors.password && <p className="text-sm text-red-600 mt-1 ml-1">{errors.password.message}</p>}
            
            <div>
                <label className="block text-sm font-medium mb-1" htmlFor="confirmPassword">
                Confirm Password
                </label>
                <input
                    {...register("confirmPassword",{...confirmPasswordRules.rules,
                        validate:(value)=>value===getValues("password") || "Password does not match"
                    })}
                    {...confirmPasswordRules.style}
                    placeholder="Enter the confirm password"
                />
            </div>
                {errors.confirmPassword && <p className="text-sm text-red-600 mt-1 ml-1">{errors.confirmPassword.message}</p>}

            
            <div>
                <label className="block text-sm font-medium mb-1" htmlFor="bio">
                Bio
                </label>
                <textarea
                    {...register("bio",{...bioRules.rules})}
                    {...bioRules.style}
                    rows={3}
                />
            </div>
                {errors.bio && <p className="text-sm text-red-600 mt-1 ml-1">{errors.bio.message}</p>}

            
            <div>
                <label className="block text-sm font-medium mb-1" htmlFor="phone">
                Phone Number
                </label>
                <input
                    {...register("phone",{...phoneRules.rules})}
                    {...phoneRules.style}
                />
            </div>
                {errors.phone && <p className="text-sm text-red-600 mt-1 ml-1">{errors.phone.message}</p>}

            
            <div>
                <label className="block text-sm font-medium mb-1" htmlFor="address">
                Address
                </label>
                <input
                    {...register("address",{...addressRules.rules})}
                    {...addressRules.style}
                />
            </div>
                {errors.address && <p className="text-sm text-red-600 mt-1 ml-1">{errors.address.message}</p>}

            
            <button
                type="submit"
                className="mt-4 w-full bg-primary text-white py-3 rounded-xl font-semibold hover:opacity-90 transition"
            >
                Sign Up
            </button>
            </form>

            {mutation.isSuccess && (
                <p className="mt-2 text-primary text-sm font-medium text-center">
                    {mutation.data}
                </p>
            )}

            
            <div className="flex items-center my-6">
            <hr className="flex-grow border-gray-300" />
            <span className="px-4 text-gray-400 text-sm">or</span>
            <hr className="flex-grow border-gray-300" />
            </div>

            
            <p className="text-center text-sm text-gray-600 mb-2">
            Already have an account?{' '}
            <Link to="/Sign-in" className="text-primary font-medium hover:underline">
                Sign In
            </Link>
            </p>

            <p className="text-center text-sm text-gray-600">
            Change your role?{' '}
            <Link to="/role" className="text-primary font-medium hover:underline">
                Role
            </Link>
            </p>

        </div>
        </div>
    );
    }
