import React from 'react';

const Reviews = () => {
  

  return (
    <section className="max-w-6xl mx-auto px-4 py-12">
      <h2 className="text-3xl font-bold text-center mb-10 text-green-800">What Readers Say</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
          <div  className="bg-white shadow-lg rounded-xl p-6 border border-green-100 hover:shadow-2xl transition">
            <div className="text-lg font-semibold text-green-700 mb-2">Ayesha Rahman</div>
            <p className="text-gray-600 mb-4">- "Leaflight helped me rediscover my love for books. The UI is beautiful and I love the reading status tracker!"</p>
            <div className="text-yellow-500 text-sm">
              {'★'.repeat(5)}{'☆'.repeat(5 -5)}
            </div>
          </div>

          <div  className="bg-white shadow-lg rounded-xl p-6 border border-green-100 hover:shadow-2xl transition">
            <div className="text-lg font-semibold text-green-700 mb-2">Zahin Ahmed</div>
            <p className="text-gray-600 mb-4">- "A must-have app for readers. Adding books and keeping notes has never been this easy!"</p>
            <div className="text-yellow-500 text-sm">
              {'★'.repeat(4)}{'☆'.repeat(5 - 4)}
            </div>
          </div>

          <div  className="bg-white shadow-lg rounded-xl p-6 border border-green-100 hover:shadow-2xl transition">
            <div className="text-lg font-semibold text-green-700 mb-2">Farhana Kabir</div>
            <p className="text-gray-600 mb-4">- "Fantastic design, smooth experience. I use it daily to manage my reading goals."</p>
            <div className="text-yellow-500 text-sm">
              {'★'.repeat(5)}{'☆'.repeat(5 - 4)}
            </div>
          </div>
    
      </div>
    </section>
  );
};

export default Reviews;
