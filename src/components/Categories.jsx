import { useNavigate } from 'react-router';
import { motion } from "framer-motion";

const Categories = () => {


  const navigate = useNavigate()

  const handleCategoryClick = (category) => {
    if (category === 'All') {
      navigate('/bookshelf');
    } else {
      navigate(`/bookshelf/${category}`);
    }
  };



  const categories = ['All', 'Fiction', 'Non-Fiction', 'Fantasy']

  return (
    <div className='w-11/12 mx-auto mt-4 text-center space-y-4'>
      <h1 className='font-bold text-3xl text-green-800'>Explore Categories</h1>
      <p className='font-bold text-gray-400'>Browse through different categories to find books that match your interests</p>

      <div className='grid grid-cols-1 lg:grid-cols-4 space-x-4 pt-4'>
        {categories.map(category => (
          <motion.div
            whileHover={{ scale: 1.05 }}
            key={category}
            onClick={() => handleCategoryClick(category)}
            className='p-4 border rounded hover:shadow-lg hover:bg-green-200 cursor-pointer'
          >
            <p className='font-bold'>{category}</p>
          </motion.div>
        ))}
      </div>

    </div>
  );
};

export default Categories;
