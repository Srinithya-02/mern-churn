// import { useMemo, useState } from "react";
// import axios from "axios";
// import { useNavigate } from "react-router-dom";
// import "../App.css";

// function decodeEmailFromToken(token) {
//   if (!token) return "";
//   try {
//     const payload = JSON.parse(atob(token.split(".")[1]));
//     return payload?.email || "";
//   } catch {
//     return "";
//   }
// }

// function StarRating({ value, onChange }) {
//   return (
//     <div className="stars">
//       {[1, 2, 3, 4, 5].map((n) => (
//         <button
//           key={n}
//           type="button"
//           className={`star ${n <= value ? "active" : ""}`}
//           onClick={() => onChange(n)}
//           aria-label={`${n} star`}
//         >
//           ★
//         </button>
//       ))}
//     </div>
//   );
// }

// function UserFeedback() {
//   const navigate = useNavigate();
//   const [ratings, setRatings] = useState({});
//   const [status, setStatus] = useState({}); // title -> { loading, error, ok }

//   const movies = useMemo(
//     () => [
//       { title: "Neon Nights", genre: "Sci‑Fi" },
//       { title: "Crimson Heist", genre: "Action" },
//       { title: "The Last Signal", genre: "Thriller" },
//       { title: "Moonlit Letters", genre: "Romance" },
//       { title: "Laugh Track Live", genre: "Comedy" },
//       { title: "Deep Blue Mystery", genre: "Drama" },
//     ],
//     []
//   );

//   const submitRating = async (movieTitle) => {
//     const token = localStorage.getItem("token");
//     const user_email = decodeEmailFromToken(token);
//     const rating = Number(ratings[movieTitle] || 0);

//     if (!rating || rating < 1 || rating > 5) {
//       setStatus((s) => ({
//         ...s,
//         [movieTitle]: { loading: false, ok: false, error: "Pick 1–5 stars" },
//       }));
//       return;
//     }

//     try {
//       setStatus((s) => ({ ...s, [movieTitle]: { loading: true } }));
//       await axios.post(
//         "http://127.0.0.1:8000/feedback",
//         { user_email, movie_title: movieTitle, rating },
//         { headers: { Authorization: `Bearer ${token}` } }
//       );
//       setStatus((s) => ({
//         ...s,
//         [movieTitle]: { loading: false, ok: true, error: "" },
//       }));
//     } catch (err) {
//       const detail = err.response?.data?.detail;
//       setStatus((s) => ({
//         ...s,
//         [movieTitle]: {
//           loading: false,
//           ok: false,
//           error: detail || "Failed to submit rating",
//         },
//       }));
//     }
//   };

//   return (
//     <div className="user-page">
//       <header className="page-header">
//         <div className="page-title">
//           <div className="page-kicker">Feedback</div>
//           <h2>Rate movies</h2>
//         </div>
//         <div className="header-actions">
//           <button
//             className="btn btn-secondary"
//             onClick={() => navigate("/user/dashboard")}
//           >
//             Back to Dashboard
//           </button>
//         </div>
//       </header>

//       <div className="feedback-list">
//         {movies.map((m) => {
//           const current = Number(ratings[m.title] || 0);
//           const st = status[m.title] || {};
//           return (
//             <div key={m.title} className="feedback-card">
//               <div className="feedback-main">
//                 <div>
//                   <div className="movie-title">{m.title}</div>
//                   <div className="movie-genre">{m.genre}</div>
//                 </div>
//                 <StarRating
//                   value={current}
//                   onChange={(n) =>
//                     setRatings((r) => ({ ...r, [m.title]: n }))
//                   }
//                 />
//               </div>

//               {st.error && <div className="alert alert-danger">{st.error}</div>}
//               {st.ok && <div className="alert alert-success">Saved</div>}

//               <div className="feedback-actions">
//                 <button
//                   className="btn btn-primary"
//                   onClick={() => submitRating(m.title)}
//                   disabled={!!st.loading}
//                 >
//                   {st.loading ? "Submitting..." : "Submit Rating"}
//                 </button>
//               </div>
//             </div>
//           );
//         })}
//       </div>
//     </div>
//   );
// }

// export default UserFeedback;




import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "../App.css";

const API_KEY = "c245cf77d384c99e5bbc92d3d6d1aed5";

function decodeEmailFromToken(token) {
  if (!token) return "";
  try {
    const payload = JSON.parse(atob(token.split(".")[1]));
    return payload?.email || "";
  } catch {
    return "";
  }
}

function StarRating({ value, onChange }) {
  return (
    <div className="stars">
      {[1,2,3,4,5].map((n)=>(
        <button
          key={n}
          className={`star ${n <= value ? "active" : ""}`}
          onClick={()=>onChange(n)}
        >
          ★
        </button>
      ))}
    </div>
  );
}

function UserFeedback(){

  const navigate = useNavigate();

  const [movies,setMovies] = useState([]);
  const [ratings,setRatings] = useState({});
  const [status,setStatus] = useState({});

  // ======================
  // Fetch TMDB Movies
  // ======================

  useEffect(()=>{

    const fetchMovies = async()=>{

      try{

        const res = await axios.get(
          `https://api.themoviedb.org/3/trending/movie/week?api_key=${API_KEY}`
        );

        setMovies(res.data.results.slice(0,8));

      }catch(err){

        console.error("Movie fetch error:",err);

      }

    };

    fetchMovies();

  },[]);


  // ======================
  // Submit Rating
  // ======================

  const submitRating = async(movie)=>{

    const token = localStorage.getItem("token");

    const user_email = decodeEmailFromToken(token);

    const rating = Number(ratings[movie.id] || 0);

    if(!rating){

      setStatus(s=>({
        ...s,
        [movie.id]:{error:"Pick 1-5 stars"}
      }));

      return;

    }

    try{

      setStatus(s=>({
        ...s,
        [movie.id]:{loading:true}
      }));

      await axios.post(
        "http://127.0.0.1:8000/feedback",
        {
          user_email,
          movie_id: movie.id,
          movie_title: movie.title,
          rating
        },
        {
          headers:{
            Authorization:`Bearer ${token}`
          }
        }
      );

      setStatus(s=>({
        ...s,
        [movie.id]:{ok:true}
      }));

    }catch(err){

      setStatus(s=>({
        ...s,
        [movie.id]:{
          error:err.response?.data?.detail || "Failed to submit"
        }
      }));

    }

  };



  return(

    <div className="user-page">

      <header className="page-header">

        <div className="page-title">
          <div className="page-kicker">Feedback</div>
          <h2>Rate Movies</h2>
        </div>

        <div className="header-actions">
          <button
            className="btn btn-secondary"
            onClick={()=>navigate("/user/dashboard")}
          >
            Back to Dashboard
          </button>
        </div>

      </header>


      <div className="feedback-list">

        {movies.map((movie)=>{

          const current = Number(ratings[movie.id] || 0);

          const st = status[movie.id] || {};

          return(

            <div key={movie.id} className="feedback-card">

              <div className="feedback-main">

                <div>

                  <div className="movie-title">
                    {movie.title}
                  </div>

                  <div className="movie-genre">
                    ⭐ {movie.vote_average}
                  </div>

                </div>

                <StarRating
                  value={current}
                  onChange={(n)=>
                    setRatings(r=>({...r,[movie.id]:n}))
                  }
                />

              </div>


              {st.error && (
                <div className="alert alert-danger">
                  {st.error}
                </div>
              )}

              {st.ok && (
                <div className="alert alert-success">
                  Saved
                </div>
              )}

              <div className="feedback-actions">

                <button
                  className="btn btn-primary"
                  onClick={()=>submitRating(movie)}
                  disabled={st.loading}
                >
                  {st.loading ? "Submitting..." : "Submit Rating"}
                </button>

              </div>

            </div>

          );

        })}

      </div>

    </div>

  );

}

export default UserFeedback;

