import MoviePoster_Title from "./MoviePoster_Title";
import { ExampleMovies } from "../../ExampleData/ExampleMovies";

interface DisplayDatas {
     title?:string; 
}

function MovieDisplayRow({title}:DisplayDatas){

  

    return(
        <>
        <div className="d-flex align-items-center  flex-wrap" style={{backgroundColor:"#EDF6F9", color:"#FFFFFF",borderRadius: "20px", padding:"15px"}}>
        <h2 style={{backgroundColor:"#386FA4", fontSize:"16px",borderRadius: "20px", textAlign: "left", padding:"8px",width: "100%", boxSizing: "border-box"}}> {title||"Untitled list"}</h2>
         <div className="d-flex align-items-center gap-3">
            {Object.values(ExampleMovies).map((movie, index) => (
                <MoviePoster_Title
                key={index}
                src={movie.poster}
                alt={movie.title}
                title={movie.title}
                />
            ))}
        </div>
        </div>
        </>

    );
}

export default MovieDisplayRow;