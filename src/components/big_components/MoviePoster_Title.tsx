import uhoh_pic from "../../assets/Poster_not_available.jpg";


interface MoviePosterProps {
  src?: string;   // optional string (poster path)
  alt?: string;
  title?:string; 
}

function MoviePoster_Title({ src, alt, title }: MoviePosterProps){
    return(
        <div className="d-flex flex-column" style={{ width: "180px", textAlign: "left", backgroundColor:"#7AB6F5", borderRadius: "10px", padding:"10px", marginTop:"10px", boxShadow: "0 5px 10px rgba(0,0,0,0.4)"}}>
            <img src={src||uhoh_pic} 
                style={{ width: "100%", height: "270px", objectFit: "cover",display: "block"}}
                alt={alt||"Movie poster"}   
            />
            <h5 
                style={{
                    fontSize:"16px", 
                    width: "100%", 
                    margin:"5px",
                    display: "-webkit-box",
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: "vertical",
                    overflow: "hidden", 
                    textOverflow: "ellipsis",
                    color:"#FFFFFF"
                }}>{title|| "Title not available"}</h5>
        </div>
        
    );
}

export default MoviePoster_Title;