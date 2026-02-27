    import { Link } from "react-router-dom";
    
    
    
    export default function OpenPageComponent() {
    return (
        <div className="bg-background text-text font-body min-h-screen">

        
        <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-6 md:px-16 py-4 flex items-center justify-between">

                <div className="flex items-center">
                <img
                    src="/TasteHubLogo.png"
                    alt="Taste Hub Logo"
                    className="
                    w-32 sm:w-40 md:w-48 lg:w-56
                    h-auto
                    object-contain
                    transition-transform duration-500
                    hover:scale-110
                    "
                />
                </div>




            
            <div className="hidden md:flex items-center gap-8 font-medium text-gray-700">
            <a href="#" className="hover:text-primary transition duration-300">
                Explore
            </a>
            <a href="#" className="hover:text-primary transition duration-300">
                Chefs
            </a>
            <a href="#" className="hover:text-primary transition duration-300">
                About
            </a>
            </div>


            
            <div className="flex items-center gap-3">
                <Link to="/sign-in" className="px-4 py-2 bg-primary text-white rounded-lg hover:scale-105 hover:shadow-md transition duration-300 text-sm sm:text-base">
                        Sign In
                </Link>
            

            <Link to="/role" className="px-4 py-2 bg-primary text-white rounded-lg hover:scale-105 hover:shadow-md transition duration-300 text-sm sm:text-base">
                    Sign Up
            </Link>
            </div>

        </div>
        </nav>



        
        <section className="flex flex-col md:flex-row items-center justify-between px-6 md:px-16 py-16 gap-10">

            
            <div className="max-w-xl text-center md:text-left">
            <h2 className="text-4xl md:text-5xl font-heading font-bold leading-tight">
                Discover Amazing <span className="text-primary">Flavors</span>
                <br /> Crafted by Top Chefs
            </h2>

            <p className="mt-6 text-lg text-gray-600">
                Customize your meals, explore new tastes, and order from the best
                chefs around you.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                <button className="bg-primary text-white px-8 py-3 rounded-xl font-semibold hover:opacity-90 transition">
                Explore Meals
                </button>

                <button className="border-2 border-primary text-primary px-8 py-3 rounded-xl font-semibold hover:bg-primary hover:text-white transition">
                Become a Chef
                </button>
            </div>
            </div>

            
            <div className="w-full md:w-1/2">
            <img
                src="https://images.unsplash.com/photo-1550547660-d9450f859349"
                alt="Burger"
                className="rounded-3xl shadow-xl w-full object-cover"
            />
            </div>
        </section>


        <section className="px-6 md:px-16 py-16">
            <h3 className="text-3xl font-heading font-bold text-center mb-12">
            Featured Meals
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

            
            <div className="bg-white rounded-3xl shadow-lg overflow-hidden hover:shadow-2xl transition">
                <img
                src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd"
                alt="Meal"
                className="h-52 w-full object-cover"
                />

                <div className="p-6">
                <h4 className="text-xl font-heading font-semibold">
                    Custom Burger
                </h4>
                <p className="text-sm text-gray-500 mt-2">
                    Starting at $8.99
                </p>

                <button className="mt-4 w-full bg-secondary text-white py-2 rounded-xl hover:opacity-90 transition">
                    View Details
                </button>
                </div>
            </div>

            
            <div className="bg-white rounded-3xl shadow-lg overflow-hidden hover:shadow-2xl transition">
                <img
                src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c"
                alt="Meal"
                className="h-52 w-full object-cover"
                />
                <div className="p-6">
                <h4 className="text-xl font-heading font-semibold">
                    Fresh Salad
                </h4>
                <p className="text-sm text-gray-500 mt-2">
                    Starting at $6.50
                </p>
                <button className="mt-4 w-full bg-secondary text-white py-2 rounded-xl hover:opacity-90 transition">
                    View Details
                </button>
                </div>
            </div>

            <div className="bg-white rounded-3xl shadow-lg overflow-hidden hover:shadow-2xl transition">
                <img
                src="https://images.unsplash.com/photo-1604908176997-4317a21f0c0c"
                alt="Meal"
                className="h-52 w-full object-cover"
                />
                <div className="p-6">
                <h4 className="text-xl font-heading font-semibold">
                    Pasta Delight
                </h4>
                <p className="text-sm text-gray-500 mt-2">
                    Starting at $10.99
                </p>
                <button className="mt-4 w-full bg-secondary text-white py-2 rounded-xl hover:opacity-90 transition">
                    View Details
                </button>
                </div>
            </div>

            </div>
        </section>


        
        <section className="bg-primary text-white py-16 px-6 md:px-16 text-center">
            <h3 className="text-3xl font-heading font-bold">
            Why Choose TasteHub?
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mt-12">

            <div>
                <h4 className="text-xl font-semibold">Customizable Meals</h4>
                <p className="mt-3 opacity-90">
                Choose toppings, sides, and special instructions easily.
                </p>
            </div>

            <div>
                <h4 className="text-xl font-semibold">Top Rated Chefs</h4>
                <p className="mt-3 opacity-90">
                Order from verified chefs with excellent reviews.
                </p>
            </div>

            <div>
                <h4 className="text-xl font-semibold">Fast & Secure</h4>
                <p className="mt-3 opacity-90">
                Smooth checkout and secure payment experience.
                </p>
            </div>

            </div>
        </section>


        
        <footer className="text-center py-8 text-sm text-gray-500">
            © {new Date().getFullYear()} TasteHub. All rights reserved.
        </footer>

        </div>
    );
    }
