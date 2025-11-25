import {ExampleUser} from "../ExampleData/ExampleUser";
import ProfilePicture_Smol from "./ProfilePicture_Smol";


function UserProfileThing()
{
    return(

        <div className="d-flex align-items-start mb-4" style={{backgroundColor:"#07A0C3", borderRadius: "20px", boxShadow: "0 5px 10px rgba(0,0,0,0.4)"}}>
          <div className="d-flex align-items-center ">
            <ProfilePicture_Smol/>                  
            <h5 className="card-title mb-0 ms-2" style={{fontSize:"28px",color:"#FFFFFF"}}>{ExampleUser.username}</h5> 
          </div>
        </div>
    );
}

export default UserProfileThing;
