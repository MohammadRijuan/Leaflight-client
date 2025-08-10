import React, { use, useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router';
import { sendPasswordResetEmail } from 'firebase/auth';
import { auth } from '../firebase/firebase.init';
import toast from 'react-hot-toast';
import { AuthContext } from '../contexts/AuthContext';
import axios from 'axios';
import Swal from 'sweetalert2';


const Login = () => {

    const { SigninUser, GoogleSignIn } = use(AuthContext)
    const navigate = useNavigate()
    const location = useLocation()
    const [errorMessage, SetErrorMessage] = useState('')

    useEffect(() => {
        if (location.pathname.includes('login')) {
            document.title = "Login"
        }
    }, [location.pathname])



    const handleSignin = (e) => {
        e.preventDefault()

        const email = e.target.email.value
        const password = e.target.password.value

        SigninUser(email, password)
            .then(result => {
                console.log(result.user)
                navigate(location.state || '/')
                Swal.fire({
                    icon: "success",
                    title: "You have logged in successfully",
                });

                const SiginInfo = {
                    email,
                    lastSignInTime: result.user?.metadata?.lastSignInTime
                }

                axios.patch('https://leaflight-server.vercel.app/users', SiginInfo)
                    .then(res => {
                        console.log('updated successfully last signintime', res.data)
                    }
                    )
            })
            .catch(error => {
                Swal.fire({
                    icon: "warning",
                    title: "Invalid user",
                    text: "please check your password again",
                })
                SetErrorMessage(error.message)
            })
    }

    const handleGoogle = () => {
        GoogleSignIn()
            .then(result => {
                console.log(result.user)
                navigate(location.state || '/')
            })
            .catch(error => {
                console.log(error.message)
            })
    }


    const emailRef = useRef()


    const handleForgetPassword = () => {

        const email = emailRef.current.value

        sendPasswordResetEmail(auth, email)
            .then(() => {
                alert('please check your email to set your password')
            })
            .catch((error) => {
                console.log(error.message)
            })

    }

    return (
        <div className="card mt-4 bg-green-200 mx-auto w-full max-w-sm shrink-0 shadow-lg">
            <h1 className="text-3xl pt-4 text-center font-bold">Login Form</h1>
            <div className="card-body text-left">
                <form onSubmit={handleSignin} className="form space-y-2">
                    <label className="label font-bold text-gray-700">Email</label>
                    <input type="email" className="input" ref={emailRef} name='email' placeholder="Email" />
                    <label className="label font-bold text-gray-700">Password</label>
                    <input type="password" className="input" name='password' placeholder="Password" />
                    <div><a onClick={handleForgetPassword} className="link font-bold link-hover">Forgot password?</a></div>
                    <div className='text-center'>
                        <button className="btn w-full btn-neutral mt-4">Login</button>
                    </div>
                    {
                        errorMessage && <p className='text-danger-500'>{errorMessage}</p>
                    }
                    <p>Don't you have an account? Please <Link to='/register' className='text-blue-500 underline'>Register</Link> </p>

                </form>
                {/* Google */}
                <button onClick={handleGoogle} className="btn bg-white text-black border-[#e5e5e5]">
                    <svg aria-label="Google logo" width="16" height="16" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><g><path d="m0 0H512V512H0" fill="#fff"></path><path fill="#34a853" d="M153 292c30 82 118 95 171 60h62v48A192 192 0 0190 341"></path><path fill="#4285f4" d="m386 400a140 175 0 0053-179H260v74h102q-7 37-38 57"></path><path fill="#fbbc02" d="m90 341a208 200 0 010-171l63 49q-12 37 0 73"></path><path fill="#ea4335" d="m153 219c22-69 116-109 179-50l55-54c-78-75-230-72-297 55"></path></g></svg>
                    Login with Google
                </button>
            </div>
        </div>
    );
};

export default Login;