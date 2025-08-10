import React, { use } from 'react';
import { AuthContext } from '../contexts/AuthContext';
import axios from 'axios';


const UpdateBook = ({book_id,fetchBooks }) => {

  const { user } = use(AuthContext)

  console.log(book_id)
  
  
  console.log(book_id);
  const handleUpdate= async(e)=>{

    e.preventDefault()

    const form = e.target
    const formData = new FormData(form)

    const updated = Object.fromEntries(formData)

    const res =await axios.patch(`https://leaflight-server.vercel.app/books/${book_id._id}`, updated,{
      withCredentials: true
    })
    console.log('updated successfully',res.data)
    fetchBooks()

    document.getElementById('my_modal_4').close()
    
  }

  return (


    <dialog id="my_modal_4" className="modal">
      <div className="modal-box w-11/12 max-w-5xl">
        
        <div className="modal-action">
          <form onSubmit={handleUpdate} className='space-y-2' method="dialog">

            <h2 className="text-2xl text-center font-bold mb-4">Update Book</h2>

            <input name="book_title"
              placeholder="Book Title" defaultValue={book_id.book_title} className="input w-full" required />

            <input name="cover_photo"
              placeholder="Cover Photo URL" defaultValue={book_id.cover_photo} className="input w-full" required />

            <input type="number" name="total_page"
              placeholder="Total Pages" defaultValue={book_id.total_page} className="input w-full" required />

            <input name="book_author"
              placeholder="Author" defaultValue={book_id.book_author} className="input w-full" required />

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

            <select name="reading_status" defaultValue={book_id.reading_status}
              className="select w-full">
              <option>Read</option>
              <option>Reading</option>
              <option>Want-to-Read</option>
            </select>

            <textarea name="book_overview"
              placeholder="Book Overview" defaultValue={book_id.book_overview} className="textarea w-full" rows={4}></textarea>

            <input
              name="date_added"
              value={new Date().toISOString().split('T')[0]}
              className="input w-full bg-gray-100 cursor-not-allowed"
              readOnly
            />

            <button type="submit" className="btn btn-secondary w-full">Update</button>

          </form>
        </div>
      </div>
    </dialog>
  );
};

export default UpdateBook;