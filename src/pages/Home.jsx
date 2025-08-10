import React, { Suspense, useEffect } from 'react';
import BooksCard from '../components/BooksCard';
import Banner from '../components/Banner';
import Reviews from '../components/Reviews';
import CounterUp from '../components/CounterUp';
import Categories from '../components/Categories';

const Home = () => {

    useEffect(() => {
            if (location.pathname.includes('/')) {
                document.title = 'Leaflight'
            }
    
        }, [location.pathname])

    return (
        <div>
            <Banner></Banner>

            <BooksCard></BooksCard>
            <Categories></Categories>

            <Reviews></Reviews>
            <CounterUp></CounterUp>


        </div>
    );
};

export default Home;