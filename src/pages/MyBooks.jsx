import { useEffect, useState, useContext } from 'react';
import { AuthContext } from '../contexts/AuthContext';
import axios from 'axios';
import Swal from 'sweetalert2';
import UpdateBook from './UpdateBook';
import Loading from '../components/Loading';

const MyBooks = () => {


  useEffect(() => {
    if (location.pathname.includes('my-books')) {
      document.title = "My Books"
    }
  }, [location.pathname])


  const { user } = useContext(AuthContext);
  // console.log(user, loading)
  const [books, setBooks] = useState([]);
  const [editingbook, seteditingBooks] = useState([]);

  const fetchBooks = async () => {

    const res = await axios.get(`https://leaflight-server.vercel.app/my-books?email=${user?.email}`, {
      withCredentials: true
    })
    const userBooks = res.data.filter(book => book.user_email === user?.email);
    setBooks(userBooks);

  };

  console.log(books)

  useEffect(() => {
  
    fetchBooks();
  }, [user?.email]);


  const handleEdit = (book) => {
    seteditingBooks(book)
    document.getElementById('my_modal_4').showModal()
  }

  const handleDelete = (book_id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!"
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          await axios.delete(`https://leaflight-server.vercel.app/books/${book_id}`, {
            withCredentials: true
          });
          Swal.fire("Deleted!", "Your book has been deleted.", "success");
          fetchBooks();
          // setloading(true);
          // navigate('/my-books')
        } catch (err) {
          console.error("Failed to delete", err);
          Swal.fire("Error", "Failed to delete the book", "error");
        }
      }
    });
  };

 

  return (
    <div className="w-11/12 shadow-lg rounded overflow-x-auto p-4 mx-auto">
      <table className="table">
        <thead>
          <tr className='text-green-600'>
            <th>Author</th>
            <th>Title</th>
            <th>Category</th>
            <th>Action</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {books.length === 0 ? (
            <tr>
              <td colSpan="5" className="text-center text-gray-500">
                No books found.
              </td>
            </tr>
          ) : (
            books.map((book) => (
              <tr key={book._id}>
                <td>
                  <div className="font-bold">{book.book_author}</div>
                </td>
                <td>{book.book_title}</td>
                <td>{book.book_category}</td>
                <td>

                  <button className="btn btn-secondary" onClick={() => handleEdit(book)}>Edit</button>
                  <UpdateBook book_id={editingbook} fetchBooks={fetchBooks} />

                </td>
                <td>
                  <button
                    onClick={() => handleDelete(book._id)}
                    className="btn btn-neutral"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default MyBooks;
