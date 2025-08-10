import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router';
import { motion } from "framer-motion";

// const bookPromise = fetch('https://leaflight-server.vercel.app/books').then(res => res.json());

const BooksCard = () => {
  // const books = use(bookPromise);
  const [bookss, setBooks] = useState([]);

  useEffect(() => {
    axios.get('https://leaflight-server.vercel.app/books')
      .then(res => {
        const Data = res.data
        setBooks(Data)

      })
  }, [])

  const books = bookss.slice(0, 6)

  return (
    <div className="w-11/12 mx-auto py-8">
      <div>
        <h1 className="text-3xl font-bold text-center mb-4 text-green-800">📚 Discover Our Books</h1>
        <p className="text-center font-bold text-gray-400 mb-8">
          Explore a world of knowledge and imagination through our handpicked collection.
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {books.map((book) => (
          <motion.div whileHover={{ scale: 1.05 }} key={book._id} className="bg-white hover:shadow-2xl border border-green-800 transition  rounded-2xl p-4">
            <img
              src={book.cover_photo}
              alt={book.book_title}
              className="w-full h-80 object-cover rounded-xl mb-4"
            />
            <h2 className="text-xl text-green-700 font-semibold mb-1">{book.book_title}</h2>
            <p className="text-gray-600">👨‍💼 {book.book_author}</p>
            <p className="text-sm text-blue-600 font-medium">{book.book_category}</p>
            <div className='text-center'>
              <Link to={`/book-details/${book?._id}`} ><motion.button
                className="py-2 px-3 bg-green-600 rounded-lg text-white font-bold"
                whileHover={{
                  scale: 1.1,
                  backgroundColor: "pasteyellow",
                  color: "#fff",
                }}
                transition={{ type: "spring", stiffness: 300 }}
              >Details</motion.button></Link>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default BooksCard;
