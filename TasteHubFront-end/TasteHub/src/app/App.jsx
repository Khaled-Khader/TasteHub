import {createBrowserRouter,RouterProvider} from "react-router-dom"
import { QueryClient,QueryClientProvider } from '@tanstack/react-query'

///pages
import OpenPage from "../pages/OpenPage"
import SignInPage from "../pages/SignInPage"
import SignUpPage from "../pages/SignUpPage"
import RolePage from "../pages/RolePage"
import VerifyEmailPage from "../pages/VerifyEmailPage"
import MainPage from "../pages/MainPage"
import ProtectedRouter from "../auth/routers/ProtectedRouter"
import PublicRouter from "../auth/routers/PublicRouter"
import AuthProvider from "../auth/context/AuthProvider"

export default function App(){

  const client=new QueryClient()

  const router=createBrowserRouter([
    {path:"/",element:
        <PublicRouter>
            <OpenPage/>
        </PublicRouter>},
        {path:"/sign-in",element:<SignInPage/>},
        {path:"/role",element:<RolePage/>},
        {path:"/sign-up/:role",element:<SignUpPage/>},
        {path:"/verify/:id",element:<VerifyEmailPage/>},
        {path:"/main",element:
        <ProtectedRouter>
            <MainPage/>
        </ProtectedRouter>
        }
    ])


    
  return(
    <>
      <QueryClientProvider client={client}>
        <AuthProvider>
          <RouterProvider router={router} />
        </AuthProvider>
      </QueryClientProvider>
    </>
  )
}