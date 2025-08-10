import React from 'react';
import CountUp from 'react-countup';

const CounterUp = () => {
    return (
        <div className='w-11/12 mx-auto'>
            <div className='mt-8 text-center space-y-4 mb-4'>
                <h1 className="text-3xl font-bold text-center mb-4 text-green-800">We Provide Best Book Quality</h1>
                <p className='font-bold text-gray-400'>Our platform connects you with verified — all at your convenience</p>
            </div>

            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8'>

                <div className='p-4 border border-green-100 shadow-lg rounded-lg flex flex-col items-center'>
                    <img className='w-[120px]' src="/user.png" />
                    <h1 className='font-bold text-green-700 text-2xl'>
                        <CountUp start={0} end={350} delay={0} duration={10} />+
                    </h1>
                    <p className='font-bold text-gray-400'>Total Users</p>
                </div>

                <div className='p-4 shadow-lg border border-green-100 rounded-lg flex flex-col items-center'>
                    <img className='w-[120px]' src="/Download.png"  />
                    <h1 className='font-bold text-green-700 text-2xl'>
                        <CountUp start={0} end={420} delay={0} duration={10} />+
                    </h1>
                    <p className='font-bold text-gray-400'>Total installation</p>
                </div>

                <div className='p-4 border border-green-100 shadow-lg rounded-lg flex flex-col items-center'>
                    <img className='w-[120px]' src="/Book.png" />
                    <h1 className='font-bold text-green-700 text-2xl'>
                        <CountUp start={0} end={1200} delay={0} duration={10} />+
                    </h1>
                    <p className='font-bold text-gray-400'>Total Books</p>
                </div>

                <div className='p-4 border border-green-100  shadow-lg rounded-lg flex flex-col items-center'>
                    <img className='w-[120px]' src="/Review.png"/>
                    <h1 className='font-bold text-green-700 text-2xl'>
                        <CountUp start={0} end={250} delay={0} duration={10} />+
                    </h1>
                    <p className='font-bold text-gray-400'>Total Reviews</p>
                </div>

            </div>
        </div>
    );
};

export default CounterUp;
