import 'bootstrap/dist/css/bootstrap.min.css';
import { Link } from "react-router-dom";
import SearchBar from '../SearchBar';

function NavBar(){
    return(
    <nav
      style={{
        width: "100%",             
        backgroundColor: "#133C55",
        color: "#FFFFFF",
        position: "sticky",
        top: 0,
        zIndex: 1000,
        boxSizing: "border-box",
        boxShadow: "0 5px 10px rgba(0,0,0,0.4)"
        
      }}
    >
      <div
        style={{
          display: "flex",
          width:"100%",
          flexWrap: "wrap",
          justifyContent: "center",
          alignItems: "center",
          gap:"120px",
          maxWidth: "1920px",
          margin: "0 auto",
          padding: "10px 20px",
        }}
      >
        <h2 style={{fontSize: "35px" }}>FlipBook</h2>
        <div style={{ display: "flex", gap: "20px" }}>
          <Link to="/" style={{ fontSize: "20px" }}>Home</Link>
          <Link to="/my-profile" style={{ fontSize: "20px" }}>My Profile</Link>
          <Link to="/movies" style={{ fontSize: "20px" }}>Movies</Link>
          <Link to="/" style={{ fontSize: "20px" }}>Reviews</Link>
          
        </div>
        <SearchBar/>
      </div>
    </nav>

    );
}

export default NavBar;