import { ExampleUser } from "../ExampleData/ExampleUser";

function ProfilePicture_Smol() {

return(
    <img src={ExampleUser.profile_icon} 
        className= "rounded-circle m-2"
        style={{ width: "60px", height: "60px",border:"2px solid #FFFFFF", objectFit: "cover" }}
        alt="Profile">
        
    </img>
);
}

export default ProfilePicture_Smol;