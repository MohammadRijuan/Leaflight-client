import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router';
import axios from 'axios';
import { Link } from 'react-router';
import { motion } from "framer-motion";

const Bookshelf = () => {

    useEffect(() => {
                if (location.pathname.includes('bookshelf')) {
                    document.title = 'Bookshelf'
                }
        
            }, [location.pathname])


    const { category } = useParams();
    const [books, setBooks] = useState([]);
    const [searchText, setSearchText] = useState('');
    const [statusFilter, setStatusFilter] = useState('All');

    const selectedCategory = category || 'all';

    const fetchBooks = async () => {

        const res = await axios.get('https://leaflight-server.vercel.app/books',{
            withCredentials: 'include'
        });
        let filtered = selectedCategory.toLocaleLowerCase() === 'all' ? res.data : res.data.filter(book=> book.book_category.toLowerCase() === selectedCategory.toLowerCase())
        setBooks(filtered)
    };

    useEffect(() => {
        fetchBooks();
    }, [selectedCategory]);


    const filteredBooks = books.filter(book => {
        const matchSearch = book.book_title.toLowerCase().includes(searchText.toLowerCase()) ||
            book.book_author.toLowerCase().includes(searchText.toLowerCase());

        const matchesStatus = statusFilter === 'All' || book.reading_status === statusFilter;

        return matchSearch && matchesStatus;
    });

    return (
        <div className="w-11/12 mx-auto mt-6">
            <h1 className="text-3xl font-bold mb-6 text-center text-green-700">
                Books in {selectedCategory} Category
            </h1>

            <div className="flex flex-col md:flex-row justify-between gap-4 mb-10">
                <input
                    type="text"
                    placeholder="Search by title or author..."
                    className="input input-bordered w-full md:w-1/2"
                    value={searchText}
                    onChange={(e) => setSearchText(e.target.value)}
                />

                <select
                    className="select select-bordered w-full md:w-1/4"
                    value={statusFilter}
                    onChange={e => setStatusFilter(e.target.value)}
                >
                    <option value="All">All Status</option>
                    <option value="Read">Read</option>
                    <option value="Reading">Reading</option>
                    <option value="Want-to-Read">Want-to-Read</option>
                </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                {filteredBooks.map((book) => (
                    <motion.div whileHover={{ scale: 1.05 }}
                        key={book._id}
                        className="bg-white hover:shadow-2xl border border-green-800 transition rounded-2xl p-4"
                    >
                        <img
                            src={book.cover_photo}
                            alt={book.book_title}
                            className="w-full h-80 object-cover rounded-xl mb-4"
                        />
                        <h2 className="text-xl text-green-700 font-semibold mb-1">{book.book_title}</h2>
                        <p className="text-gray-600">👨‍💼 {book.book_author}</p>
                        <p className="text-sm text-blue-600 font-medium">{book.book_category}</p>
                        <p className="text-xs text-gray-500 italic">Published Date: {book.date_added}</p>
                        <div className="text-center mt-2">
                            <Link to={`/book-details/${book._id}`}>
                                <motion.button
                className="py-2 px-3 bg-green-600 rounded-lg text-white font-bold"
                whileHover={{
                  scale: 1.1,
                  backgroundColor: "pasteyellow",
                  color: "#fff",
                }}
                transition={{ type: "spring", stiffness: 300 }}
              >Details</motion.button>
                            </Link>
                        </div>
                    </motion.div>
                ))}
            </div>

            {filteredBooks.length === 0 && (
                <p className="text-center text-gray-500 mt-10">No books found matching your filters.</p>
            )}
        </div>
    );
};

export default Bookshelf;
