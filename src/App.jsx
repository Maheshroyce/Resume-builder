import { useState } from 'react';
import './App.css';
import { RouterProvider, createBrowserRouter } from 'react-router-dom'; 
import Login from './Components-login/Login';
import ForgotPassword from './Components-login/Forgotpassword';
import Signup from './Components-login/Signup';
import CreatePassword from './Components-login/CreatePassword';
import EmailVerification from './Components-login/EmailVerification';
import OtpVerification from './Components-login/OtpVerification';
import LoginSuccess from './Components-login/LoginSuccess';
import LandingPage from './LandingPage';
import UserRegister from './components-usermanagement/user-register';
import Dashboard from "./Dashboard";
import ProfilePage from "./ProfilePage";

const router = createBrowserRouter(
  [
    {
      path: '/Resume-builder',
      element: <LandingPage />,
    },
     {
      path: '/Resume-builder/dashboard',
      element: <Dashboard />,
    },
     {
      path: "/Resume-builder/profile",
      element: <ProfilePage />,
    },
    {
      path: '/Resume-builder/signup',
      element: <Signup />,
    },
    {
      path: '/Resume-builder/signup/userregister',
      element: <UserRegister />,
    },
    {
      path: '/Resume-builder/login', 
      element: <Login />,
    },
    {
      path: '/Resume-builder/login/forgotpassword',
      element: <ForgotPassword />,  
    },
   
    {
      path: '/Resume-builder/login/createpassword',
      element: <CreatePassword />
    },
    {
      path: '/Resume-builder/login/emailverification',
      element: <EmailVerification /> 
    },
    {
      path: '/Resume-builder/login/emailverification/otpverification',
      element: <OtpVerification /> 
    },
    {
      path: '/Resume-builder/login/loginsuccess',
      element: <LoginSuccess /> 
    }

  ],
);

function App() {
  return (
    <>
      <RouterProvider router={router} />
    </>
  );
}

export default App;