import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addBook } from '../utils/storeSlice';
import { Link } from 'react-router';
import './style.css';

const AddBook = () => {
  const dispatch = useDispatch();
  const bookList = useSelector((state) => state.bookList);
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [publish_year, setPbyear] = useState('');
  const [url, setUrl] = useState('');
  const [category, setCat] = useState('');
  const [popularity, setPop] = useState('');
  const [visi,setVisi] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const lastId = bookList.length > 0 ? Math.max(...bookList.map(book => book.id)) : 0;

    const newBook = {
      id: lastId + 1,
      title,
      author,
      publish_year,
      category,
      popularity,
      url,
    };

    dispatch(addBook(newBook));
    setTitle('');
    setAuthor('');
    setPbyear('');
    setCat('');
    setPop('');
    setUrl('');

    setVisi(!visi)
    // alert("book added");
  };


  return (
    <form onSubmit={handleSubmit}>
    <div className='add-form'>
      <input
        type="text"
        placeholder="Book Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />
      <input
        type="text"
        placeholder="Author"
        value={author}
        onChange={(e) => setAuthor(e.target.value)}
        required
      />
      <input
        type="text"
        placeholder="Publish year"
        value={publish_year}
        onChange={(e) => setPbyear(e.target.value)}
        required
      />
      <input
        type="text"
        placeholder="Category"
        value={category}
        onChange={(e) => setCat(e.target.value)}
        required
      />
      <input
        type="text"
        placeholder="Thumbnail Url"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        required
      />
        <button type="submit">Add Book</button>
        <h2 className={visi ? "visible" : "hidden"}>Book Added, Redirect to Browse Page <br /> <Link to={"/browse"}><button>Redirect</button></Link></h2>
        </div>
    </form>
  );
};

export default AddBook;
