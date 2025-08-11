import { useRouteError } from "react-router";
import { Link } from "react-router";

function ErrorPage(){
    const err = useRouteError(); 
    console.log(err)
    return(
        <>
            <h1>Ooops... {err.status}</h1>
            <h2>{err.data}</h2>
            <h2>Try Again...</h2>
            <Link to={"/"}>
                Goto Home
            </Link>
        </>
    );
}
export default ErrorPage;