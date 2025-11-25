import ProfilePicture_Biggie from '../components/ProfilePicture_Biggie';
import { ExampleUser } from '../ExampleData/ExampleUser';
import MovieDisplayRow from '../components/big_components/MovieDisplayRow';


function HomePage(){
    return(
    <div style={{gap:"100px"}}>        
      
      <div id="root" style={{padding:"20px", display:"flex", justifyContent:"center", rowGap:"100px"}}>     
       
        <div  className="d-flex" style={{ flexDirection: "column", gap: "20px" }}>
           <div className="d-flex  mb-4" style={{alignItems: "center", flexDirection: "column", gap:"20px", backgroundColor:"#07A0C3", borderRadius: "20px", padding:"15px", boxShadow: "0 5px 10px rgba(0,0,0,0.4)"}}>
                <ProfilePicture_Biggie/>                  
                <h5 className="card-title mb-0 ms-2" style={{fontSize:"40px",color:"#FFFFFF"}}> Welcome back, {ExampleUser.username}!</h5>
            </div>
          <div style={{ display:"flex", flexDirection:"column", gap:"20px", flex:"1 1 auto", minWidth:"300px"  }}>
            <MovieDisplayRow title="My Wishlist"/>
            <MovieDisplayRow title="Movies Watched"/>
            <MovieDisplayRow title="THE GOATS!!!uwu"/>
          </div>
        </div>

        
      </div>
    </div>
    );

}

export default HomePage;