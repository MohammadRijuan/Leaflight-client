import React, { use, useEffect, useState } from 'react';
import { AuthContext } from '../contexts/AuthContext';
import axios from 'axios';
import { Pie, PieChart, Tooltip } from 'recharts';

const MyProfile = () => {
  const { user } = use(AuthContext);

  useEffect(() => {
            if (location.pathname.includes('profile')) {
                document.title = "My Profile"
            }
        }, [location.pathname])
  // console.log(user)

  const [books, setBooks] = useState([]);

  const fetchBooks = async () => {
    const res = await axios.get('https://leaflight-server.vercel.app/books',{
      withCredentials: 'include'
    });
    const userBooks = res.data.filter(book => book.user_email === user?.email);
    setBooks(userBooks);

  };

  useEffect(() => {
    fetchBooks();
  }, [user?.email]);
  

  const categoryData = [
  { name: 'Fiction', value: books.filter(book => book.book_category === 'Fiction').length },
  { name: 'Non-Fiction', value: books.filter(book => book.book_category === 'Non-Fiction').length },
  { name: 'Fantasy', value: books.filter(book => book.book_category === 'Fantasy').length }
];

// console.log(categoryData)




  return (
    <div className='w-11/12 mx-auto'>

      <div className="max-w-md mx-auto my-10 p-6 rounded-2xl shadow-xl bg-white border border-gray-200">
        <div className="flex flex-col items-center">
          <img
            src={user?.photoURL || '/avatar.jpg'}
            alt="Profile"
            className="w-32 h-32 rounded-full border-4  object-cover"
          />
          <h2 className="text-2xl font-semibold mt-4">{user?.displayName}</h2>
          <p className="text-gray-600">{user?.email}</p>
        </div>

        <div className="mt-6 text-left w-full">
          <h3 className="text-lg font-bold text-green-600 mb-2">Profile Details</h3>
          <div className="space-y-2 text-sm text-gray-700">
            <div>
              <strong>Name:</strong> <span>{user?.displayName}</span>
            </div>
            <div>
              <strong>Email:</strong> <span>{user?.email}</span>
            </div>
          </div>
        </div>
      </div>


      <div className='text-center'>
        <h1 className='text-2xl font-bold ' > <span className='text-green-600'>Total Books You have uploaded:</span> {books?.length}</h1>

        <div className="flex justify-center items-center">
  <PieChart width={400} height={400}>
    <Pie
      dataKey="value"
      isAnimationActive={false}
      data={categoryData}
      cx="50%"
      cy="50%"
      outerRadius={80}
      fill="#8884d8"
      label
    />
    <Tooltip />
  </PieChart>
</div>

        <div className="overflow-x-auto shadow-lg rounded-box border border-base-content/5 bg-base-100">
  <table className="table">
    {/* head */}
    <thead>
      <tr className='text-green-600'>
        <th>Serial</th>
        <th>Category Name</th>
        <th>Total Uploaded</th>

      </tr>
    </thead>
    <tbody>
      {
        categoryData.map((data,index)=>(
          <tr className='font-bold'>
        <th>{index +1}</th>
        <td>{data.name}</td>
        <td>{data.value || 0}</td>
      </tr>
        ))
      }
     
    </tbody>
  </table>
</div>

        
      

      </div>
    </div>
  );
};

export default MyProfile;
