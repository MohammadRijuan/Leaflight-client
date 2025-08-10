import React, { use, useEffect } from 'react';
import { AuthContext } from '../contexts/AuthContext';
import axios from 'axios';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router';
import Swal from 'sweetalert2';
import Loading from '../components/Loading';

const AddBook = () => {

  
  const { user } = use(AuthContext)
 
  const navigate = useNavigate()
  // console.log(user)

  useEffect(() => {
          if (location.pathname.includes('add-book')) {
              document.title = "Add Your Book"
          }
      }, [location.pathname])


  const handleBook = (e) => {
    e.preventDefault()

    const form = e.target
    const formData = new FormData(form)
    const bookData = Object.fromEntries(formData.entries());

    axios.post('https://leaflight-server.vercel.app/books', bookData)
      .then(res => {
      
        Swal.fire({
          title: "You have added book successfully!",
          icon: "success",
          draggable: true
        });
        navigate('/')
        console.log('data added to database successfully', res.data)
      })
      .catch(error => {
        toast.error('Sorry! Failed to add the book')
        console.log(error.message)
      })
  }

  console.log(user?.email)


  return (
    <form onSubmit={handleBook} className="max-w-xl mx-auto space-y-4 p-6 bg-white shadow-lg rounded mt-4">
      <h2 className="text-2xl text-center text-green-600 font-bold mb-4">Add Your Book</h2>

      <input name="book_title"
        placeholder="Book Title" className="input w-full" required />

      <input name="cover_photo"
        placeholder="Cover Photo URL" className="input w-full" required />

      <input type="number" name="total_page"
        placeholder="Total Pages" className="input w-full" required />

      <input name="book_author"
        placeholder="Author" className="input w-full" required />

      <input name="user_email" value={user?.email}
        className="input w-full bg-gray-100 cursor-not-allowed" readOnly />

      <input name="user_name" value={user?.displayName}
        className="input w-full bg-gray-100 cursor-not-allowed" readOnly />

      <select name="book_category"
        className="select w-full">
        <option>Fiction</option>
        <option>Non-Fiction</option>
        <option>Fantasy</option>
      </select>

      <select name="reading_status"
        className="select w-full">
        <option>Read</option>
        <option>Reading</option>
        <option>Want-to-Read</option>
      </select>

      <textarea name="book_overview"
        placeholder="Book Overview" className="textarea w-full" rows={4}></textarea>

      <input
        name="date_added"
        value={new Date().toISOString().split('T')[0]} 
        className="input w-full bg-gray-100 cursor-not-allowed"
        readOnly
      />


      <button type="submit" className="btn rounded text-green-600 text-white bg-[#4CAF50] w-full">Submit Book</button>
    </form>
  );
};

export default AddBook;