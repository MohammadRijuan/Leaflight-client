import axios from 'axios';
import React, { useEffect, useState } from 'react';
import PostComment from './PostComment';
import Comment from './Comment';

const CommentBar = ({book_id}) => {
     const [comments, setComments] = useState([]);

  const fetchComments = async () => {
    try {
      const res = await axios.get(`https://leaflight-server.vercel.app/comments/${book_id}`);
      setComments(res.data);
    } catch (error) {
      console.error("Failed to load comments", error);
    }
  };

  useEffect(() => {
    fetchComments();
  }, [book_id]);

  return (
    <div className="w-11/12 mx-auto mt-6">
      <h2 className="text-lg font-semibold mb-2">Comments</h2>

      <PostComment book_id={book_id} onCommentPosted={fetchComments} />

      {comments.length === 0 ? (
        <p className="text-sm text-gray-500">No comments yet.</p>
      ) : (
        comments.map((comment) => (
          <Comment
            key={comment._id}
            comment={comment}
            articleId={book_id}
            onCommentPosted={fetchComments}
          />
        ))
      )}
    </div>
  );
};

export default CommentBar;