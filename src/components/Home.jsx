import { Books } from "../utils/bookList";
import { Link } from "react-router";
import "./style.css";

function Home(){
    return(
        <>
            <div className="home-container">
                <h2>Welcome to book library system scroll below to explore more</h2>

                <div className="book-items">
                    {
                        Books.map((book)=> book.popularity > 90 ?
                        <div className="Item" key={book.id}>
                            <Link to={`/book/${book.id}`}>
                                <div className="img-box">
                                <img src={book.url} width="100%" height="100%"/>
                                </div>
                                <div className="content">
                                    
                                    <p className="title"> <b>Title: {book.title}</b></p>
                                    <p className="det"> Author: {book.author}</p>
                                    <p className="det"> Year: {book.publish_year}</p>
                                    <p className="more">View details...</p>

                                </div>
                            </Link>
                            </div>
                        : null)
                    }
                </div>
            </div>
        </>
    );
}

export default Home;