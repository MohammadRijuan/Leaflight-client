import React from 'react';
import Navbar from '../components/Navbar';
import { Link, useRouteError } from 'react-router';

const ErrorPages = () => {
    const error = useRouteError()

    return (
        <div>
            <Navbar></Navbar>
            <div className='mx-auto text-center space-y-4'>
                <h1 className='font-bold text-8xl mt-8'>
                    {error?.status || 404}
                </h1>
                <p className='font-bold text-gray-600'>
                    {error?.error?.message || 'Oops! Page not found'}
                </p>


                <Link to='/'>
                <button className='btn btn-primary'>Go to Homepage</button>
                </Link>
            </div>
            
        </div>
    );
};

export default ErrorPages;