    import { Link } from "react-router-dom";
    
    
    export default function RolePageComponent() {
    return (
        <div className="bg-background text-text font-body min-h-screen flex flex-col items-center justify-center px-6 md:px-16 py-16">

        
        <h2 className="text-4xl md:text-5xl font-heading font-bold mb-12 text-center">
            Who are you?
        </h2>

        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-10 w-full max-w-4xl">

            
            <Link to={`/sign-up/CHIEF`}>
                <div className="flex flex-col items-center bg-white rounded-3xl shadow-lg p-6 hover:shadow-2xl transition cursor-pointer">
                    <img
                        src="https://images.unsplash.com/photo-1600891964599-f61ba0e24092?auto=format&fit=crop&w=500&q=80"
                        alt="Chef"
                        className="w-48 h-48 md:w-56 md:h-56 object-cover rounded-2xl mb-6"
                    />
                    <h3 className="text-2xl font-semibold text-primary">Chef</h3>
                </div>
            </Link>
            

            <Link to={`/sign-up/CUSTOMER`}>
                <div className="flex flex-col items-center bg-white rounded-3xl shadow-lg p-6 hover:shadow-2xl transition cursor-pointer">
                    <img
                        src="https://images.pexels.com/photos/6127326/pexels-photo-6127326.jpeg?auto=compress&cs=tinysrgb&w=600"
                        alt="Customer"
                        className="w-48 h-48 md:w-56 md:h-56 object-cover rounded-2xl mb-6"
                    />
                <h3 className="text-2xl font-semibold text-primary">Customer</h3>
            </div>
            </Link>
            

        </div>
        </div>
    );
    }
