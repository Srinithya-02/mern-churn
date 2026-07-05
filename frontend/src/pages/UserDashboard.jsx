// // // import { useMemo } from "react";
// // // import { useNavigate } from "react-router-dom";
// // // import "../App.css";
// // // import { useAuth } from "../context/AuthContext";

// // // function UserDashboard() {
// // //   const navigate = useNavigate();
// // //   const { logout } = useAuth();

// // //   const movies = useMemo(
// // //     () => [
// // //       {
// // //         title: "Neon Nights",
// // //         genre: "Sci‑Fi",
// // //         rating: 4.6,
// // //         poster: "https://placehold.co/300x450/0f172a/94a3b8?text=Poster",
// // //       },
// // //       {
// // //         title: "Crimson Heist",
// // //         genre: "Action",
// // //         rating: 4.2,
// // //         poster: "https://placehold.co/300x450/0f172a/94a3b8?text=Poster",
// // //       },
// // //       {
// // //         title: "The Last Signal",
// // //         genre: "Thriller",
// // //         rating: 4.4,
// // //         poster: "https://placehold.co/300x450/0f172a/94a3b8?text=Poster",
// // //       },
// // //       {
// // //         title: "Moonlit Letters",
// // //         genre: "Romance",
// // //         rating: 4.1,
// // //         poster: "https://placehold.co/300x450/0f172a/94a3b8?text=Poster",
// // //       },
// // //       {
// // //         title: "Laugh Track Live",
// // //         genre: "Comedy",
// // //         rating: 4.0,
// // //         poster: "https://placehold.co/300x450/0f172a/94a3b8?text=Poster",
// // //       },
// // //       {
// // //         title: "Deep Blue Mystery",
// // //         genre: "Drama",
// // //         rating: 4.3,
// // //         poster: "https://placehold.co/300x450/0f172a/94a3b8?text=Poster",
// // //       },
// // //     ],
// // //     []
// // //   );

// // //   return (
// // //     <div className="user-page">
// // //       <header className="page-header">
// // //         <div className="page-title">
// // //           <div className="page-kicker">User Dashboard</div>
// // //           <h2>Welcome back</h2>
// // //         </div>

// // //         <div className="header-actions">
// // //           <button
// // //             className="btn btn-secondary"
// // //             onClick={() => navigate("/user/profile")}
// // //           >
// // //             Profile
// // //           </button>
// // //           <button
// // //             className="btn btn-primary"
// // //             onClick={() => navigate("/user/feedback")}
// // //           >
// // //             Submit Feedback
// // //           </button>
// // //           <button
// // //               onClick={() => navigate("/offers")}
// // //               className="btn btn-primary"
// // //             >
// // //               🎁 View Available Offers
// // //           </button>
// // //           <button
// // //             className="btn btn-danger"
// // //             onClick={() => {
// // //               logout();
// // //               navigate("/login", { replace: true });
// // //             }}
// // //           >
// // //             Logout
// // //           </button>


// // //           {/* <button
// // //               onClick={() => navigate("/offers")}
// // //               className="btn btn-primary"
// // //             >
// // //               🎁 View Available Offers
// // //           </button> */}
// // //         </div>
// // //       </header>

// // //       <section className="movies-section">
// // //         <div className="section-header">
// // //           <h3>Trending movies</h3>
// // //           <span className="section-subtitle">Pick one and rate it anytime</span>
// // //         </div>

// // //         <div className="movie-grid">
// // //           {movies.map((m) => (
// // //             <div key={m.title} className="movie-card">
// // //               <div className="movie-poster-wrap">
// // //                 <img className="movie-poster" src={m.poster} alt={m.title} />
// // //                 <span className="rating-badge">{m.rating.toFixed(1)}</span>
// // //               </div>
// // //               <div className="movie-meta">
// // //                 <div className="movie-title">{m.title}</div>
// // //                 <div className="movie-genre">{m.genre}</div>
// // //               </div>
// // //             </div>
// // //           ))}
// // //         </div>
// // //       </section>
// // //     </div>
// // //   );
// // // }

// // // export default UserDashboard;




// // const API_KEY = "c245cf77d384c99e5bbc92d3d6d1aed5";


// // import { useEffect, useState } from "react";
// // import { useNavigate } from "react-router-dom";
// // import axios from "axios";
// // import "../App.css";
// // import { useAuth } from "../context/AuthContext";

// // const API_KEY = "";

// // function UserDashboard() {

// //   const navigate = useNavigate();
// //   const { logout } = useAuth();

// //   const [movies, setMovies] = useState([]);


// //   useEffect(() => {

// //     const fetchMovies = async () => {

// //       try {

// //         const res = await axios.get(
// //           `https://api.themoviedb.org/3/trending/movie/week?api_key=${API_KEY}`
// //         );

// //         setMovies(res.data.results);

// //       } catch (error) {

// //         console.error("Movie fetch error:", error);

// //       }

// //     };

// //     fetchMovies();

// //   }, []);

// //   return (

// //     <div className="user-page">

// //       <header className="page-header">

// //         <div className="page-title">
// //           <div className="page-kicker">User Dashboard</div>
// //           <h2>Welcome back</h2>
// //         </div>

// //         <div className="header-actions">

// //           <button
// //             className="btn btn-secondary"
// //             onClick={() => navigate("/user/profile")}
// //           >
// //             Profile
// //           </button>

// //           <button
// //             className="btn btn-primary"
// //             onClick={() => navigate("/user/feedback")}
// //           >
// //             Submit Feedback
// //           </button>

// //           <button
// //             onClick={() => navigate("/offers")}
// //             className="btn btn-primary"
// //           >
// //             🎁 View Available Offers
// //           </button>

// //           <button
// //             className="btn btn-danger"
// //             onClick={() => {
// //               logout();
// //               navigate("/login", { replace: true });
// //             }}
// //           >
// //             Logout
// //           </button>

// //         </div>

// //       </header>


// //       <section className="movies-section">

// //         <div className="section-header">
// //           <h3>Trending Movies</h3>
// //           <span className="section-subtitle">
// //             Click any movie to see details
// //           </span>
// //         </div>


// //         <div className="movie-grid">

// //           {movies.map((movie) => (

// //             <div
// //               key={movie.id}
// //               className="movie-card"
// //               onClick={() => navigate(`/movie/${movie.id}`)}
// //               style={{ cursor: "pointer" }}
// //             >

// //               <div className="movie-poster-wrap">

// //                 <img
// //                   className="movie-poster"
// //                   src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
// //                   alt={movie.title}
// //                 />

// //                 <span className="rating-badge">
// //                   {movie.vote_average.toFixed(1)}
// //                 </span>

// //               </div>

// //               <div className="movie-meta">

// //                 <div className="movie-title">
// //                   {movie.title}
// //                 </div>

// //                 <div className="movie-genre">
// //                   Release: {movie.release_date}
// //                 </div>

// //               </div>

// //             </div>

// //           ))}

// //         </div>

// //       </section>

// //     </div>

// //   );

// // }

// // export default UserDashboard;


// import { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import axios from "axios";
// import "../App.css";
// import { useAuth } from "../context/AuthContext";

// // const API_KEY = "";
// const API_KEY = "";

// function UserDashboard() {

//   const navigate = useNavigate();
//   const { logout } = useAuth();

//   const [movies, setMovies] = useState([]);


//   useEffect(() => {

//     const fetchMovies = async () => {

//       try {

//         const res = await axios.get(
//           `https://api.themoviedb.org/3/trending/movie/week?api_key=${API_KEY}`
//         );

//         setMovies(res.data.results);

//       } catch (error) {

//         console.error("Movie fetch error:", error);

//       }

//     };

//     fetchMovies();

//   }, []);

//   return (

//     <div className="user-page">

//       <header className="page-header">

//         <div className="page-title">
//           <div className="page-kicker">User Dashboard</div>
//           <h2>Welcome back</h2>
//         </div>

//         <div className="header-actions">

//           <button
//             className="btn btn-secondary"
//             onClick={() => navigate("/user/profile")}
//           >
//             Profile
//           </button>

//           <button
//             className="btn btn-primary"
//             onClick={() => navigate("/user/feedback")}
//           >
//             Submit Feedback
//           </button>

//           <button
//             onClick={() => navigate("/offers")}
//             className="btn btn-primary"
//           >
//             🎁 View Available Offers
//           </button>

//           <button
//             className="btn btn-danger"
//             onClick={() => {
//               logout();
//               navigate("/login", { replace: true });
//             }}
//           >
//             Logout
//           </button>

//         </div>

//       </header>


//       <section className="movies-section">

//         <div className="section-header">
//           <h3>Trending Movies</h3>
//           <span className="section-subtitle">
//             Click any movie to see details
//           </span>
//         </div>


//         <div className="movie-grid">

//           {movies.map((movie) => (

//             <div
//               key={movie.id}
//               className="movie-card"
//               onClick={() => navigate(`/movie/${movie.id}`)}
//               style={{ cursor: "pointer" }}
//             >

//               <div className="movie-poster-wrap">

//                 <img
//                   className="movie-poster"
//                   src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
//                   alt={movie.title}
//                 />

//                 <span className="rating-badge">
//                   {movie.vote_average.toFixed(1)}
//                 </span>

//               </div>

//               <div className="movie-meta">

//                 <div className="movie-title">
//                   {movie.title}
//                 </div>

//                 <div className="movie-genre">
//                   Release: {movie.release_date}
//                 </div>

//               </div>

//             </div>

//           ))}

//         </div>

//       </section>

//     </div>

//   );

// }

// export default UserDashboard;






import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "../App.css";
import { useAuth } from "../context/AuthContext";

const API_KEY = "c245cf77d384c99e5bbc92d3d6d1aed5";

function UserDashboard() {

  const navigate = useNavigate();
  const { logout } = useAuth();

  const [movies, setMovies] = useState([]);
  const [user, setUser] = useState(null);


  // =========================
  // Fetch Movies
  // =========================
  useEffect(() => {

    const fetchMovies = async () => {

      try {

        const res = await axios.get(
          `https://api.themoviedb.org/3/trending/movie/week?api_key=${API_KEY}`
        );

        setMovies(res.data.results);

      } catch (error) {

        console.error("Movie fetch error:", error);

      }

    };

    fetchMovies();

  }, []);


  // =========================
  // Fetch User Profile
  // =========================
  useEffect(() => {

    const fetchProfile = async () => {

      try {

        const token = localStorage.getItem("token");

        const res = await axios.get(
          "http://127.0.0.1:8000/auth/profile",
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        setUser(res.data);

      } catch (error) {

        console.error("Profile fetch error:", error);

      }

    };

    fetchProfile();

  }, []);


  return (

    <div className="user-page">

      <header className="page-header">

        <div className="page-title">

          <div className="page-kicker">
            👋 Welcome, {user?.full_name || "User"}
          </div>

          <h2>Dashboard</h2>

        </div>

        <div className="header-actions">

          <button
            className="btn btn-secondary"
            onClick={() => navigate("/user/profile")}
          >
            Profile
          </button>

          <button
            className="btn btn-primary"
            onClick={() => navigate("/user/feedback")}
          >
            Submit Feedback
          </button>

          <button
            onClick={() => navigate("/offers")}
            className="btn btn-primary"
          >
            🎁 View Available Offers
          </button>

          <button
            className="btn btn-danger"
            onClick={() => {
              logout();
              navigate("/login", { replace: true });
            }}
          >
            Logout
          </button>

        </div>

      </header>


      <section className="movies-section">

        <div className="section-header">
          <h3>Trending Movies</h3>
          <span className="section-subtitle">
            Click any movie to see details
          </span>
        </div>


        <div className="movie-grid">

          {movies.map((movie) => (

            <div
              key={movie.id}
              className="movie-card"
              onClick={() => navigate(`/movie/${movie.id}`)}
              style={{ cursor: "pointer" }}
            >

              <div className="movie-poster-wrap">

                <img
                  className="movie-poster"
                  src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                  alt={movie.title}
                />

                <span className="rating-badge">
                  {movie.vote_average.toFixed(1)}
                </span>

              </div>

              <div className="movie-meta">

                <div className="movie-title">
                  {movie.title}
                </div>

                <div className="movie-genre">
                  Release: {movie.release_date}
                </div>

              </div>

            </div>

          ))}

        </div>

      </section>

    </div>

  );

}

export default UserDashboard;