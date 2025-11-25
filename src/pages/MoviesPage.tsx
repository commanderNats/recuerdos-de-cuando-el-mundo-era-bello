import ProfileCard from '../components/big_components/ProfileCard';
import MovieDisplayRow from '../components/big_components/MovieDisplayRow';

function MoviePage(){
    return(
    <div style={{gap:"100px"}}>        
      <div id="root" style={{padding:"20px", display:"flex", justifyContent:"center", rowGap:"100px"}}>     
        <div  className="d-flex align-items-start gap-5">
          
          <div style={{ display:"flex", flexDirection:"column", gap:"20px", transform: "scale(0.7)", transformOrigin: "top left",flex:"1 1 auto", minWidth:"300px"  }}>
            <MovieDisplayRow title="My Wishlist"/>
            <MovieDisplayRow title="Movies Watched"/>
            <MovieDisplayRow title="THE GOATS!!!uwu"/>
          </div>
          <ProfileCard/>
        </div>

        
      </div>
    </div>
    );

}

export default MoviePage;