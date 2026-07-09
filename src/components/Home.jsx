import {Link} from "react-router-dom";
import "./Home.css";

function Home(){
     return(
        <div className="home">
<h1> Students Management Students</h1>

<p>Manage Student System</p>

<Link to="/add"> <button style={{padding:"20px"}}>Add Students</button></Link>
<Link to="/view"> <button  style={{padding:"20px"}}>View Students</button></Link>

        </div>
     )
}
export default Home;