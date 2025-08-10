import React from 'react';
import { useLoaderData } from 'react-router';
import CommentBar from '../components/CommentBar';

const BookDetails = () => {
  const singleBook = useLoaderData()
  console.log(singleBook)

  return (
    <div>
      <div className="max-w-4xl mx-auto p-6 bg-white rounded-lg shadow-md ">
        <img
          src={singleBook?.cover_photo}
          alt={singleBook?.book_title}
          className="w-full max-h-[500px] object-contain rounded-lg mb-4"
        />

        <h1 className="text-4xl font-bold mb-4">{singleBook?.book_title}</h1>
        <p className="text-xl text-gray-700 mb-2">
          <strong>Author:</strong> {singleBook?.book_author}
        </p>
        <p className="text-lg text-blue-600 mb-2">
          <strong>Category:</strong> {singleBook?.book_category}
        </p>
        <p className="text-md text-gray-600 mb-4">
          <strong>Overview:</strong> {singleBook?.book_overview}
        </p>
        <p className="text-md text-gray-700 mb-2">
          <strong>Reading Status:</strong> {singleBook?.reading_status}
        </p>
        <p className="text-md text-gray-700 mb-2">
          <strong>Total Pages:</strong> {singleBook?.total_page}
        </p>
      </div>
      <div>
        <CommentBar book_id={singleBook?._id}></CommentBar>
      </div>
    </div>
  );
};

export default BookDetails;