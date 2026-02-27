import axios from "axios";


const BASE_URL="http://localhost:8081/"

let accessToken=null

export const setAccessToken=(token)=>{
        accessToken=token
}

export const getAccessToken=()=>accessToken


const api=axios.create({
        baseURL:BASE_URL,
        withCredentials:true
})

api.interceptors.request.use((config)=>{
        const token=getAccessToken()

        if(token){
                config.headers.Authorization=token
        }

        return config
})

api.interceptors.response.use(
        (response)=>{
        const newToken = response.headers["authorization"];
        if (newToken) {
                setAccessToken(newToken);
        }
        return response;
        },

        (error)=>{
                if (error.response?.status === 401) {
                setAccessToken(null);
        }
        return Promise.reject(error);
        }
)


export async function register(payload) {

        const response = await api.post(`auth/register`,payload)
        return response.data

}

export async function login(payload){

        const response=await api.post(`auth/login`,payload)
        
        const token = response.headers["authorization"];
        if (token) {
                setAccessToken(token);
                
        }
        return response.data

}

export async function check(){

        const response=await api.get(`auth/check`)

        const token = response.headers["authorization"];
        if (token) {
                setAccessToken(token);
        }
        return response.data
}

export async function SendVerificationEmail(id){

        const response =await api.post(`auth/sendVerificationEmail?id=${id}`)
        return response.data

}

export async function VerifyEmail(id) {

        const response =await api.get(`auth/verify?id=${id}`)
        return response.data

}

export async function logout(){

        const response= await api.post("auth/logout")
        setAccessToken(null)
        return response.data

}




