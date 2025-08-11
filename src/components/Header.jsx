import "./style.css";
import { Link } from "react-router";

function Header(){
    return(
        <>
            <div className="header-bar">
                <ul>
                    <Link to="/">
                        <li>Home</li>
                    </Link>
                    <Link to="/browse">
                        <li>Browse</li>
                    </Link>
                    <Link to="/addbook">
                        <li>Add Book</li>
                    </Link>
                </ul>
            </div>
        </>
    );
}

export default Header;