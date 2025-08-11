import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router'
import AddBook from './components/AddBook.jsx'
import Browse from './components/Browse.jsx'
import Home from './components/Home.jsx'
import Book from './components/Book.jsx'
import ErrorPage from './components/ErrorPage.jsx'

const route = createBrowserRouter([
  {
    path:"/",
    element:<App/>,
    children:[  
      {
        path: "/",
        element: <Home/>,
      },
      {
        path: "/addbook",
        element: <AddBook/>,
      },
      {
        path: "/browse",
        element: <Browse/>,
      },
      {
        path:"book/:id",
        element: <Book/>
      }
    ],
    errorElement: <ErrorPage/>,
  },
  {
    path: "/addbook",
    element: <AddBook/>,
  },
  {
    path:"/browse",
    element:<Browse/>,
  },]
);
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={route}/>
  </StrictMode>,
)
