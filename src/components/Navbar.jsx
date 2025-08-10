import React, { use } from 'react';
import { NavLink } from 'react-router';
import { AuthContext } from '../contexts/AuthContext';
import { auth } from '../firebase/firebase.init';
import axios from 'axios';
import './Navbar.css'
import Swal from 'sweetalert2';

const Navbar = () => {

    const { user, SignOutUser, setUser } = use(AuthContext)

    console.log(user)


    const handleSignOut = async () => {
        await axios.post('https://leaflight-server.vercel.app/logout', {}, {
            withCredentials: true
        })
        SignOutUser(auth)
            .then(() => {
                setUser(null)
                Swal.fire({
                    icon: "success",
                    title: "You have logged out successfully",
                    
                })
            })
            .catch((error) => {
                console.log(error.message)

            })
    }

    console.log(user?.photoURL)
    return (
        <div className="w-11/12 mx-auto navbar bg-base-100">
            <div className="navbar-start">

                <NavLink to='/'><img className='w-[100px] h-[80px]' src='/leaflight.png' alt="" /></NavLink>
            </div>
            <div className="navbar-center space-x-8 text-gray-400 font-bold hidden lg:block">
                <NavLink className='p-3 rounded text-green-600 hover:text-white hover:bg-[#4CAF50]' to='/'>Home</NavLink>
                <NavLink className='p-3 rounded text-green-600 hover:text-white hover:bg-[#4CAF50]' to='/bookshelf'>Bookshelf</NavLink>

                {
                    user && <>
                        <NavLink className='p-3 rounded text-green-600 hover:text-white hover:bg-[#4CAF50]' to='/add-book'>Add Book</NavLink>
                        <NavLink className='p-3 rounded text-green-600 hover:text-white hover:bg-[#4CAF50]' to='/my-books'>My Books</NavLink>
                        <NavLink className='p-3 rounded text-green-600 hover:text-white hover:bg-[#4CAF50]' to='/profile'>My Profile</NavLink>
                    </>
                }
                <NavLink className='p-3 rounded text-green-600 hover:text-white hover:bg-[#4CAF50]' to='/about'>About Us</NavLink>
            </div>

            <div className="navbar-end">

                <div className='lg:flex space-x-2 hidden'>
                    {user ? (
                        <>
                            <span><img className='w-10 h-10 mx-auto rounded-full  object-cover' src={user.photoURL || '/avatar.jpg' } alt="" /></span>
                            <a onClick={handleSignOut} className="p-3 font-bold rounded text-green-600 hover:text-white hover:bg-[#4CAF50]">Logout</a>
                        </>
                    ) : (
                        <>
                            <NavLink to="/login" className="p-3 font-bold rounded text-green-600 hover:text-white hover:bg-[#4CAF50]">Login</NavLink>
                            <NavLink to="/register" className="p-3 font-bold rounded text-green-600 hover:text-white hover:bg-[#4CAF50]">Register</NavLink>
                        </>
                    )}
                </div>
                <div className="lg:hidden dropdown right-0">
                    <div tabIndex={0} role="button" className="btn btn-ghost btn-circle">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h7" /> </svg>
                    </div>
                    <ul
                        tabIndex={0}
                        className="menu menu-sm right-0 dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                        <li><NavLink className='p-3 rounded text-green-600 hover:text-white hover:bg-[#4CAF50]' to='/'>Home</NavLink></li>
                        <li><NavLink className='p-3 rounded text-green-600 hover:text-white hover:bg-[#4CAF50]' to='/bookshelf'>Bookshelf</NavLink></li>
                        {
                            user && <>

                                <li><NavLink className='p-3 rounded text-green-600 hover:text-white hover:bg-[#4CAF50]' to='/add-book'>Add Book</NavLink></li>
                                <li><NavLink className='p-3 rounded text-green-600 hover:text-white hover:bg-[#4CAF50]' to='/my-books'>My Books</NavLink></li>
                                <li><NavLink className='p-3 rounded text-green-600 hover:text-white hover:bg-[#4CAF50]' to='/profile'>My Profile</NavLink></li>
                            </>
                        }
                        <li><NavLink className='p-3 rounded text-green-600 hover:text-white hover:bg-[#4CAF50]' to='/about'>About Us</NavLink></li>
                        {user ? (
                            <>
                                <span><img className='w-10 h-10 mx-auto rounded-full  object-cover' src={user?.photoURL || '/avatar.jpg'} alt="" /></span>
                                <li><a onClick={handleSignOut} className="btn hover:text-white hover:bg-primary">Logout</a></li>

                            </>
                        ) : (
                            <>
                                <li><NavLink to="/login" className="p-3 rounded text-green-600 hover:text-white hover:bg-[#4CAF50]">Login</NavLink></li>
                                <li><NavLink to="/register" className="p-3 rounded text-green-600 hover:text-white hover:bg-[#4CAF50]">Register</NavLink></li>
                            </>
                        )}
                    </ul>
                </div>
            </div>
        </div>

    );
};

export default Navbar;