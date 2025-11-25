import { ExampleUser } from "../ExampleData/ExampleUser";

function ProfilePicture_Biggie() {

return(
    <img src={ExampleUser.profile_icon} 
        className= "rounded-circle"
        style={{ width: "125px", height: "125px",objectFit: "cover",border:"2px solid #FFFFFF" }}
        alt="Profile">
        
    </img>
);
}

export default ProfilePicture_Biggie;