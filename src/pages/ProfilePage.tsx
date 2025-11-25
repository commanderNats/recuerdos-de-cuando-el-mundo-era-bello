import ProfileCard from '../components/big_components/ProfileCard';
import MovieDisplayRow from '../components/big_components/MovieDisplayRow';

function ProfilePage() {
  return (
    <div >    

      <div id="root"   style={{paddingTop:"30px", display:"flex", justifyContent:"center", rowGap:"100px",marginLeft:"200px"}}>

        <div   style={{ display:"flex", flexDirection:"row", gap:"50px" }} >
          <div >
            <ProfileCard/>
          </div>
          
          <div style={{ display:"flex", flexDirection:"column", gap:"20px", transform: "scale(0.7)", transformOrigin: "top left",flex:"1 1 auto", minWidth:"300px"  }}>
            <MovieDisplayRow title="My Wishlist"/>
            <MovieDisplayRow title="Movies Watched"/>
            <MovieDisplayRow title="THE GOATS!!!uwu"/>
          </div>
        </div>

        
      </div>
    </div>

  )
}

export default ProfilePage;

