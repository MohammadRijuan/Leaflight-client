import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import { createBrowserRouter, RouterProvider } from 'react-router';
import Home from './pages/Home.jsx';
import Root from './layouts/Root.jsx';
import ErrorPages from './pages/ErrorPages.jsx';
import AuthProvider from './contexts/AuthProvider.jsx';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import AddBook from './pages/AddBook.jsx';
import MyBooks from './pages/MyBooks.jsx';
import MyProfile from './pages/MyProfile.jsx';
import BookDetails from './pages/BookDetails.jsx';
import PrivateRoute from './routes/PrivateRoute.jsx';
import Loading from './components/Loading.jsx';
import Bookshelf from './pages/Bookshelf.jsx';
import About from './pages/About.jsx';


const router = createBrowserRouter([
  {
    path: '/',
    Component: Root,
    errorElement: <ErrorPages></ErrorPages>,
    children: [
      {
        index: true,
        hydrateFallbackElement: <Loading></Loading>,
        Component: Home,
      },
      {
        path:'register',
        Component: Register
      },
      {
        path:'login',
        Component: Login
      },
      {
        path:'about',
        Component: About
      },
      {
        path:'add-book',
        hydrateFallbackElement: <Loading></Loading>,
        Component: AddBook
      },
      {
        path:'my-books',
        element: <PrivateRoute><MyBooks></MyBooks></PrivateRoute>
      },
      {
        path:'bookshelf',
        Component: Bookshelf
      },
      {
        path:'bookshelf/:category',
        Component: Bookshelf
      },
      {
        path:'profile',
        element:<PrivateRoute><MyProfile></MyProfile></PrivateRoute> 
      },
      {
        path:'book-details/:id',
        loader: ({params})=> fetch(`https://leaflight-server.vercel.app/books/${params.id}`),
        element:<PrivateRoute><BookDetails></BookDetails></PrivateRoute> 
      }
    ],
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
    <RouterProvider router={router} />
    </AuthProvider>
  </StrictMode>
);
