

        const meals = [
    { id: 1, name: "Custom Burger 1", price: 8.99, chef: "Chef Marco", image: "https://images.unsplash.com/photo-1550547660-d9450f859349?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=MnwxMjA3fDB8MHxzZWFyY2h8Mnx8YnVyZ2VyfGVufDB8fDB8fA&ixlib=rb-4.0.3&q=80&w=400" },
    { id: 2, name: "Custom Burger 2", price: 9.49, chef: "Chef Luigi", image: "https://images.unsplash.com/photo-1550547660-d9450f859349?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=MnwxMjA3fDB8MHxzZWFyY2h8Mnx8YnVyZ2VyfGVufDB8fDB8fA&ixlib=rb-4.0.3&q=80&w=400" },
    { id: 3, name: "Custom Burger 3", price: 10.0, chef: "Chef Sara", image: "https://images.unsplash.com/photo-1550547660-d9450f859349?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=MnwxMjA3fDB8MHxzZWFyY2h8Mnx8YnVyZ2VyfGVufDB8fDB8fA&ixlib=rb-4.0.3&q=80&w=400" },
    { id: 4, name: "Custom Burger 4", price: 8.75, chef: "Chef Anna", image: "https://images.unsplash.com/photo-1550547660-d9450f859349?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=MnwxMjA3fDB8MHxzZWFyY2h8Mnx8YnVyZ2VyfGVufDB8fDB8fA&ixlib=rb-4.0.3&q=80&w=400" },
    { id: 5, name: "Custom Burger 5", price: 9.25, chef: "Chef Mario", image: "https://images.unsplash.com/photo-1550547660-d9450f859349?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=MnwxMjA3fDB8MHxzZWFyY2h8Mnx8YnVyZ2VyfGVufDB8fDB8fA&ixlib=rb-4.0.3&q=80&w=400" },
    { id: 6, name: "Custom Burger 6", price: 10.5, chef: "Chef Lisa", image: "https://images.unsplash.com/photo-1550547660-d9450f859349?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=MnwxMjA3fDB8MHxzZWFyY2h8Mnx8YnVyZ2VyfGVufDB8fDB8fA&ixlib=rb-4.0.3&q=80&w=400" },
    { id: 7, name: "Custom Burger 7", price: 8.99, chef: "Chef Tom", image: "https://images.unsplash.com/photo-1550547660-d9450f859349?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=MnwxMjA3fDB8MHxzZWFyY2h8Mnx8YnVyZ2VyfGVufDB8fDB8fA&ixlib=rb-4.0.3&q=80&w=400" },
    { id: 8, name: "Custom Burger 8", price: 9.99, chef: "Chef Nina", image: "https://images.unsplash.com/photo-1550547660-d9450f859349?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=MnwxMjA3fDB8MHxzZWFyY2h8Mnx8YnVyZ2VyfGVufDB8fDB8fA&ixlib=rb-4.0.3&q=80&w=400" },
    { id: 9, name: "Custom Burger 9", price: 10.25, chef: "Chef Paul", image: "https://images.unsplash.com/photo-1550547660-d9450f859349?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=MnwxMjA3fDB8MHxzZWFyY2h8Mnx8YnVyZ2VyfGVufDB8fDB8fA&ixlib=rb-4.0.3&q=80&w=400" },
    { id: 10, name: "Custom Burger 10", price: 8.5, chef: "Chef Emma", image: "https://images.unsplash.com/photo-1550547660-d9450f859349?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=MnwxMjA3fDB8MHxzZWFyY2VyfGVufDB8fDB8fA&ixlib=rb-4.0.3&q=80&w=400" },
    { id: 11, name: "Custom Burger 11", price: 9.0, chef: "Chef Marco", image: "https://images.unsplash.com/photo-1550547660-d9450f859349?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=MnwxMjA3fDB8MHxzZWFyY2VyfGVufDB8fDB8fA&ixlib=rb-4.0.3&q=80&w=400" },
    { id: 12, name: "Custom Burger 12", price: 9.75, chef: "Chef Luigi", image: "https://images.unsplash.com/photo-1550547660-d9450f859349?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=MnwxMjA3fDB8MHxzZWFyY2VyfGVufDB8fDB8fA&ixlib=rb-4.0.3&q=80&w=400" },
    { id: 13, name: "Custom Burger 13", price: 10.0, chef: "Chef Sara", image: "https://images.unsplash.com/photo-1550547660-d9450f859349?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=MnwxMjA3fDB8MHxzZWFyY2VyfGVufDB8fDB8fA&ixlib=rb-4.0.3&q=80&w=400" },
    { id: 14, name: "Custom Burger 14", price: 8.8, chef: "Chef Anna", image: "https://images.unsplash.com/photo-1550547660-d9450f859349?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=MnwxMjA3fDB8MHxzZWFyY2VyfGVufDB8fDB8fA&ixlib=rb-4.0.3&q=80&w=400" },
    { id: 15, name: "Custom Burger 15", price: 9.2, chef: "Chef Mario", image: "https://images.unsplash.com/photo-1550547660-d9450f859349?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=MnwxMjA3fDB8MHxzZWFyY2VyfGVufDB8fDB8fA&ixlib=rb-4.0.3&q=80&w=400" },
    { id: 16, name: "Custom Burger 16", price: 10.5, chef: "Chef Lisa", image: "https://images.unsplash.com/photo-1550547660-d9450f859349?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=MnwxMjA3fDB8MHxzZWFyY2VyfGVufDB8fDB8fA&ixlib=rb-4.0.3&q=80&w=400" },
    { id: 17, name: "Custom Burger 17", price: 8.99, chef: "Chef Tom", image: "https://images.unsplash.com/photo-1550547660-d9450f859349?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=MnwxMjA3fDB8MHxzZWFyY2VyfGVufDB8fDB8fA&ixlib=rb-4.0.3&q=80&w=400" },
    { id: 18, name: "Custom Burger 18", price: 9.99, chef: "Chef Nina", image: "https://images.unsplash.com/photo-1550547660-d9450f859349?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=MnwxMjA3fDB8MHxzZWFyY2VyfGVufDB8fDB8fA&ixlib=rb-4.0.3&q=80&w=400" },
    { id: 19, name: "Custom Burger 19", price: 10.25, chef: "Chef Paul", image: "https://images.unsplash.com/photo-1550547660-d9450f859349?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=MnwxMjA3fDB8MHxzZWFyY2VyfGVufDB8fDB8fA&ixlib=rb-4.0.3&q=80&w=400" },
    { id: 20, name: "Custom Burger 20", price: 8.5, chef: "Chef Emma", image: "https://images.unsplash.com/photo-1550547660-d9450f859349?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=MnwxMjA3fDB8MHxzZWFyY2VyfGVufDB8fDB8fA&ixlib=rb-4.0.3&q=80&w=400" },
    ];


    import { FiSearch } from "react-icons/fi";
    import { useNavigate } from "react-router-dom";
    import { useState } from "react";
    
    export default function MainPageComponent() {
    const navigate = useNavigate();
    const [dropdownOpen, setDropdownOpen] = useState(false);

    const toggleDropdown = () => setDropdownOpen(!dropdownOpen);

    const handleOptionClick = (option) => {
        setDropdownOpen(false);
        switch(option) {
        case "profile": navigate("/profile"); break;
        case "settings": navigate("/settings"); break;
        case "favorites": navigate("/favorites"); break;
        case "logout": alert("Logging out..."); break; // replace with logout logic
        default: break;
        }
    }

    return (
        <div style={{ background: "#FFF9F0", minHeight: "100vh" }}>
        
        {/* Header */}
        <header style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "15px 30px",
            background: "#FF6B00",
            color: "white",
            position: "sticky",
            top: 0,
            zIndex: 10
        }}>
            <h1 style={{ fontWeight: "bold", fontSize: "1.5rem" }}>TasteHub</h1>
            
            {/* Account Circle */}
            <div style={{ position: "relative" }}>
            <div
                onClick={toggleDropdown}
                style={{
                width: "40px",
                height: "40px",
                borderRadius: "50%",
                backgroundColor: "#fff",
                color: "#FF6B00",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontWeight: "bold",
                cursor: "pointer",
                userSelect: "none"
                }}
            >
                JD {/* Account initials */}
            </div>

            {/* Dropdown */}
            {dropdownOpen && (
                <div style={{
                position: "absolute",
                right: 0,
                marginTop: "10px",
                background: "white",
                color: "#111",
                borderRadius: "10px",
                boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
                overflow: "hidden",
                minWidth: "150px"
                }}>
                <div
                    style={{ padding: "10px 15px", cursor: "pointer", borderBottom: "1px solid #eee" }}
                    onClick={() => handleOptionClick("profile")}
                >
                    Profile
                </div>
                <div
                    style={{ padding: "10px 15px", cursor: "pointer", borderBottom: "1px solid #eee" }}
                    onClick={() => handleOptionClick("settings")}
                >
                    Settings
                </div>
                <div
                    style={{ padding: "10px 15px", cursor: "pointer", borderBottom: "1px solid #eee" }}
                    onClick={() => handleOptionClick("favorites")}
                >
                    Favorites
                </div>
                <div
                    style={{ padding: "10px 15px", cursor: "pointer" }}
                    onClick={() => handleOptionClick("logout")}
                >
                    Log Out
                </div>
                </div>
            )}
            </div>
        </header>

        <div style={{ padding: "40px 20px", maxWidth: "1200px", margin: "0 auto" }}>
            
            {/* Hero */}
            <div style={{ textAlign: "center", marginBottom: "40px" }}>
            <h1 style={{ fontSize: "2.5rem", fontWeight: "bold", color: "#FF6B00", marginBottom: "10px" }}>
                Discover Delicious Meals
            </h1>
            <p style={{ fontSize: "1.125rem", color: "#111" }}>
                Homemade food crafted by talented local chefs 🍽️
            </p>
            </div>

            {/* Search */}
            <div style={{ marginBottom: "40px", textAlign: "center" }}>
            <div style={{ position: "relative", display: "inline-block", width: "100%", maxWidth: "500px" }}>
                <FiSearch 
                style={{ position: "absolute", left: "10px", top: "50%", transform: "translateY(-50%)", color: "#999" }} 
                />
                <input
                type="text"
                placeholder="Search meals..."
                style={{
                    width: "100%",
                    padding: "10px 10px 10px 35px",
                    fontSize: "16px",
                    borderRadius: "15px",
                    border: "1px solid #ccc",
                    boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
                    outline: "none"
                }}
                />
            </div>
            </div>

            {/* Meals Grid */}
            <div
            style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
                gap: "20px"
            }}
            >
            {meals.map((meal) => (
                <div
                key={meal.id}
                style={{
                    background: "white",
                    borderRadius: "20px",
                    overflow: "hidden",
                    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                    transition: "all 0.3s",
                    cursor: "pointer"
                }}
                onClick={() => navigate(`/meals/${meal.id}`)}
                >
                <img
                    src={meal.image}
                    alt={meal.name}
                    style={{
                    width: "100%",
                    height: "220px",
                    objectFit: "cover",
                    transition: "transform 0.3s"
                    }}
                    onMouseOver={(e) => e.currentTarget.style.transform = "scale(1.05)"}
                    onMouseOut={(e) => e.currentTarget.style.transform = "scale(1)"}
                />
                <div style={{ padding: "20px" }}>
                    <h2 style={{ fontSize: "1.25rem", fontWeight: "600", color: "#111", marginBottom: "10px" }}>
                    {meal.name}
                    </h2>

                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "15px" }}>
                    <span style={{
                        backgroundColor: "#2A9D8F",
                        color: "white",
                        padding: "5px 10px",
                        borderRadius: "999px",
                        fontSize: "0.875rem"
                    }}>
                        {meal.chef}
                    </span>
                    <span style={{ fontWeight: "bold", fontSize: "1rem", color: "#FF6B00" }}>
                        ${meal.price}
                    </span>
                    </div>

                    <button
                    style={{
                        width: "100%",
                        backgroundColor: "#D62828",
                        color: "white",
                        padding: "10px",
                        border: "none",
                        borderRadius: "15px",
                        fontSize: "1rem",
                        fontWeight: "600",
                        cursor: "pointer",
                        transition: "all 0.3s"
                    }}
                    onMouseOver={(e) => {
                        e.currentTarget.style.backgroundColor = "#b71f1f";
                        e.currentTarget.style.transform = "translateY(-2px)";
                    }}
                    onMouseOut={(e) => {
                        e.currentTarget.style.backgroundColor = "#D62828";
                        e.currentTarget.style.transform = "translateY(0)";
                    }}
                    onClick={() => navigate(`/meals/${meal.id}`)}
                    >
                    View Details
                    </button>
                </div>
                </div>
            ))}
            </div>
        </div>
        </div>
    );
    }