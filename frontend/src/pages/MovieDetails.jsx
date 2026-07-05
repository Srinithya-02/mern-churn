
// const API_KEY = "c245cf77d384c99e5bbc92d3d6d1aed5";
// import { useEffect, useState } from "react";
// import { useParams } from "react-router-dom";
// import axios from "axios";

// const API_KEY = "";

// function MovieDetails() {

//   const { id } = useParams();

//   const [movie, setMovie] = useState(null);

//   useEffect(() => {

//     const fetchMovie = async () => {

//       try {

//         const res = await axios.get(
//           `https://api.themoviedb.org/3/movie/${id}?api_key=${API_KEY}`
//         );

//         setMovie(res.data);

//       } catch (err) {

//         console.error(err);

//       }

//     };

//     fetchMovie();

//   }, [id]);

//   if (!movie) return <p style={{color:"white"}}>Loading...</p>;

//   return (

//     <div style={{padding:"40px", color:"white"}}>

//       <h1>{movie.title}</h1>

//       <img
//         src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
//         alt={movie.title}
//         style={{width:"300px", borderRadius:"10px"}}
//       />

//       <p style={{marginTop:"20px"}}>
//         {movie.overview}
//       </p>

//       <p>
//         ⭐ Rating: {movie.vote_average}
//       </p>

//       <p>
//         📅 Release Date: {movie.release_date}
//       </p>

//       <p>
//         ⏱ Runtime: {movie.runtime} minutes
//       </p>

//     </div>

//   );

// }

// export default MovieDetails;





import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import "../App.css";

// const API_KEY = "";
const API_KEY = "c245cf77d384c99e5bbc92d3d6d1aed5";

function MovieDetails() {

  const { id } = useParams();
  const navigate = useNavigate();

  const [movie, setMovie] = useState(null);

  useEffect(() => {

    const fetchMovie = async () => {

      try {

        const res = await axios.get(
          `https://api.themoviedb.org/3/movie/${id}?api_key=${API_KEY}`
        );

        setMovie(res.data);

      } catch (err) {

        console.error("Movie fetch error:", err);

      }

    };

    fetchMovie();

  }, [id]);


  if (!movie) {
    return (
      <div className="movie-loading">
        Loading movie details...
      </div>
    );
  }

  return (

    <div className="movie-details-page">

      {/* BACKDROP */}

      <div
        className="movie-backdrop"
        style={{
          backgroundImage: `url(https://image.tmdb.org/t/p/original${movie.backdrop_path})`
        }}
      >

        <div className="backdrop-overlay"></div>

      </div>


      {/* CONTENT */}

      <div className="movie-details-container">

        {/* <button
          className="btn btn-secondary"
          onClick={() => navigate(-1)}
        >
          ← Back
        </button> */}
        <button
  className="movie-back-btn"
  onClick={() => navigate(-1)}
>
  ← Back
</button>


        <div className="movie-details-grid">

          {/* POSTER */}

          <div className="movie-poster-box">

            <img
              src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
              alt={movie.title}
              className="movie-details-poster"
            />

          </div>


          {/* INFO */}

          <div className="movie-details-info">

            <h1 className="movie-title-large">
              {movie.title}
            </h1>

            <div className="movie-meta-details">

              <span className="rating-pill">
                ⭐ {movie.vote_average?.toFixed(1)}
              </span>

              <span>
                📅 {movie.release_date}
              </span>

              <span>
                ⏱ {movie.runtime} min
              </span>

            </div>


            {/* GENRES */}

            <div className="movie-genres">

              {movie.genres?.map((g) => (
                <span key={g.id} className="genre-tag">
                  {g.name}
                </span>
              ))}

            </div>


            {/* OVERVIEW */}

            <div className="movie-overview-box">

              <h3>Overview</h3>

              <p>
                {movie.overview}
              </p>

            </div>

          </div>

        </div>

      </div>

    </div>

  );

}

export default MovieDetails;