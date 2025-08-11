import { useParams } from "react-router";
import { Books } from "../utils/bookList";
import { Link } from "react-router";
import { useSelector } from "react-redux";
import './style.css';

function Book(){
    const param = useParams();
    const select = useSelector((s)=>s.bookList);
    console.log(select)
    return (
        <>
            <div className="book-box">
                <div className="book-cover">
                    <img src={select[param.id-1].url}/>
                </div>
                <div className="book-details">
                    <h1>{select[param.id-1].title}</h1>
                    <h2>Written by: {select[param.id-1].author}</h2>
                    <h3>Publish Year: {select[param.id-1].publish_year}</h3>
                    <Link to={"/browse"}>
                        <p className="more">Go to browse</p>
                    </Link>
                </div>
            </div>
        </>
    );
}

export default Book;