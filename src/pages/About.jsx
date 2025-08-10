import React, { useEffect } from 'react';

const About = () => {

    useEffect(() => {
              if (location.pathname.includes('about')) {
                  document.title = "ABout"
              }
          }, [location.pathname])
    
    return (
        <section className="min-h-screen bg-gradient-to-br from-green-200 via-white  py-16 px-6 md:px-20">
            <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                
                <div>
                    <img
                        src="/aboutt.png"
                        alt="Library"
                        className="w-full rounded-xl shadow-xl object-cover"
                    />
                </div>

                <div className="text-gray-800">
                    <h2 className="text-4xl font-bold mb-4 text-green-700">Welcome to LeafLight Library</h2>
                    <p className="text-lg leading-relaxed mb-4">
                        <strong>LeafLight</strong> is your digital sanctuary for discovering and enjoying a world of books. Whether you’re a casual reader, a lifelong learner, or a literary enthusiast, we’re here to help you explore, borrow, and enjoy books — anytime, anywhere.
                    </p>
                    <p className="text-md text-gray-700 mb-6">
                        Our mission is to make reading more accessible, sustainable, and enjoyable. LeafLight blends the timeless joy of books with modern convenience — all while supporting a paperless future.
                    </p>
                    <ul className=" space-y-2 text-gray-700">
                        <li>📚 Browse a growing digital collection of fiction, non-fiction and fantasy</li>
                        <li>🔍 Search and reserve books instantly</li>
                        <li>💾 Add your reading history into your mybooks</li>
                        <li>🌱 Read with a purpose — support green initiatives</li>
                    </ul>
                </div>
            </div>
        </section>
    );
};

export default About;
