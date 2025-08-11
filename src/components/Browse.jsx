import { useState } from "react";
import { Books } from "../utils/bookList";
import { Link } from "react-router";
import { useSelector } from "react-redux";

function Browse(){
    const [cat, changeCat] = useState("All");
    const updt = useSelector((s)=>s.bookList);
    const filt = cat == "All" ? updt : updt.filter((e)=>e.category.includes(cat)||e.author.toLowerCase().includes(cat.toLowerCase())||e.title.toLowerCase().includes(cat.toLowerCase()));
    // console.log(filt)
    return(
        <>
             <div className="home-container">
                <h2>Scroll below to explore more</h2> 
                    <div className="search-bar">
                        <input type="text" onChange={(e)=>changeCat(e.target.value)} placeholder="Search by title, author"/>
                        <span style={{color:"black"}}>Select Category</span><select name="category" id="1" onChange={(e)=>changeCat(e.target.value)}>
                            <option value="All">All</option>
                            <option value="Fiction">Fiction</option>
                            <option value="Classic">Classic</option>
                            <option value="Romance">Romance</option>
                            <option value="Fantasy">Fantasy</option>
                            <option value="Science Fiction">Science Fiction</option>
                            <option value="Adventure">Adventure</option>
                            <option value="Thriller">Thriller</option>
                        </select>
                    </div>
                <br /><br />
                <div className="book-items">
                    {
                        filt.map((book)=>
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
                        )
                    }
                </div>
            </div>
        </>
    );
}

export default Browse;