import {ExampleUser} from "../../ExampleData/ExampleUser"
import MoviePoster_Title from "./MoviePoster_Title";
import UserProfileThing from "../UserProfileThing";

function ProfileCard() {
  return (
    <div className="card p-1" style={{ width: "500px",boxShadow: "0 5px 10px rgba(0,0,0,0.4)", backgroundColor:"#F2F4FF"}}>

      <div className="card-body text-start ">

        <UserProfileThing/>
        <h5 >About me</h5>
        <div className= "p-2 mb-3" style= {{backgroundColor:"#FCDEE0", borderRadius: "20px"}}>

            <p className="card-text" style={{color:"#4f4f4fff"}}>
                {ExampleUser.bio}
            </p>

        </div>
        <h5 style={{fontSize:"16px"}}>Joined Flipbook since: {ExampleUser.join_date}</h5>
        <h5 style={{fontSize:"16px"}}>Movies watched: {ExampleUser.movies_watched}</h5>
        <h5 style={{fontSize:"16px"}}>Movies reviewed: {ExampleUser.movies_reviewed}</h5>

        <div className="d-flex align-items-center gap-3">
             <MoviePoster_Title src={ExampleUser.fave_movie.poster} title={ExampleUser.fave_movie.title}/>
             <MoviePoster_Title src={ExampleUser.hate_movie.poster} title={ExampleUser.hate_movie.title}/>

        </div>
       
      </div>
    </div>
  );
}

export default ProfileCard;

