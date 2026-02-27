
export const nameRules={

    style:{
        type:"text",
        placeholder:"Khaled",
        className:"w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition"
    },
    
    rules:{
        required:"The name is required",

        minLength:{
            value:3,
            message:"name length should be larger than 2"
        },

        maxLength:{
            value:10,
            message:"name length should be smaller than 11"
        }
    },
}

export const emailRules={

    style:{
        type:"email",
        placeholder:"you@example.com",
        className:"w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition"
    },

    rules:{
            required: "Email is required",
            pattern: {
            value: /^[a-zA-Z0-9._%+-]+@gmail\.com$/,
            message: "Email must be a valid Gmail address"
        }
    }
    
}

export const passwordRules={

    style:{
        type:"password",
        className:"w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition"
    },

    rules:{
        required: "Password is required",
    }
}

export const confirmPasswordRules={

    style:{
        type:"password",
        className:"w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition"
    },

    rules:{
        required: "Password is required",
    }
}

export const bioRules={
    style:{
        placeholder:"Tell us something about yourself",
        className:"w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition resize-none"
    },

    rules:{
        maxLength: { value: 200, message: "Max 200 characters" }
    }
}

export const phoneRules={
    style:{
        type:"tel",
        placeholder:"+123 456 7890",
        className:"w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition"
    },

    rules:{
        pattern: {
            value: /^\d+$/,
            message: "Only digits are allowed"
        }
    }
}

export const addressRules={
    style:{
        type:"text",
        placeholder:"123 Main St, City, Country",
        className:"w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition"
    },

    rules:{
        required:"Address is required",
    }
}

export const LoginEmail={
    style:{
        type:"email",
        placeholder:"you@example.com",
        className:"w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition"
    },

    rules:{
        required:"email is required",
    }
}

export const LoginPassword={
    style:{
        type:"password",
        placeholder:"Enter your password",
        className:"w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition"
    },

    rules:{
        required:"password is required",
    }
}

