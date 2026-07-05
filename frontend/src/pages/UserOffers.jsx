// // // // // // import { useEffect, useState } from "react";
// // // // // // import axios from "axios";

// // // // // // function UserOffers() {

// // // // // //   const [offers, setOffers] = useState([]);

// // // // // //   const fetchOffers = async () => {

// // // // // //     try {

// // // // // //       const res = await axios.get("http://127.0.0.1:8000/offers/");

// // // // // //       console.log("User offers:", res.data);

// // // // // //       setOffers(res.data.offers || []);

// // // // // //     } catch (error) {

// // // // // //       console.error("Error loading offers", error);

// // // // // //     }

// // // // // //   };

// // // // // //   useEffect(() => {
// // // // // //     fetchOffers();
// // // // // //   }, []);

// // // // // //   return (

// // // // // //     <div className="dashboard-container">

// // // // // //       <h2>🎁 Special Offers For You</h2>

// // // // // //       {offers.length === 0 ? (

// // // // // //         <p>No offers available right now</p>

// // // // // //       ) : (

// // // // // //         offers.map((offer, index) => (

// // // // // //           <div key={index} className="offer-card">

// // // // // //             <h3>{offer.title}</h3>

// // // // // //             <p>{offer.description}</p>

// // // // // //             <span className="offer-tag">
// // // // // //               {offer.discount}
// // // // // //             </span>

// // // // // //           </div>

// // // // // //         ))

// // // // // //       )}

// // // // // //     </div>

// // // // // //   );

// // // // // // }

// // // // // // export default UserOffers;




// // // // // import { useEffect, useState } from "react";
// // // // // import axios from "axios";

// // // // // function UserOffers() {

// // // // //   const [offers, setOffers] = useState([]);

// // // // //   const fetchOffers = async () => {

// // // // //     try {

// // // // //       const res = await axios.get("http://127.0.0.1:8000/offers/");

// // // // //       console.log("API response:", res.data);

// // // // //       // FIX
// // // // //       const data = res.data.offers || [];

// // // // //       // show only active offers
// // // // //       const activeOffers = data.filter((offer) => offer.active !== false);

// // // // //       setOffers(activeOffers);

// // // // //     } catch (error) {

// // // // //       console.error("Error loading offers:", error);

// // // // //     }

// // // // //   };

// // // // //   useEffect(() => {
// // // // //     fetchOffers();
// // // // //   }, []);

// // // // //   return (

// // // // //     <div className="offers-page">

// // // // //       <h2>🎁 Special Offers For You</h2>

// // // // //       {offers.length === 0 ? (

// // // // //         <p>No offers available right now</p>

// // // // //       ) : (

// // // // //         offers.map((offer, index) => (

// // // // //           <div key={index} className="offer-card">

// // // // //             <h3>{offer.title}</h3>

// // // // //             <p>{offer.description}</p>

// // // // //             <span className="offer-tag">
// // // // //               {offer.discount}
// // // // //             </span>

// // // // //           </div>

// // // // //         ))

// // // // //       )}

// // // // //     </div>

// // // // //   );

// // // // // }

// // // // // export default UserOffers;


// // // // // main offers page with better styling and error handling

// // // // import { useEffect, useState } from "react";
// // // // import axios from "axios";

// // // // function UserOffers() {

// // // //   const [offers, setOffers] = useState([]);

// // // //   useEffect(() => {

// // // //     const fetchOffers = async () => {

// // // //       try {

// // // //         const res = await axios.get("http://127.0.0.1:8000/offers/");

// // // //         console.log("Offers API:", res.data);

// // // //         // FIX
// // // //         setOffers(res.data.offers || []);

// // // //       } catch (error) {

// // // //         console.error("Error fetching offers:", error);

// // // //       }

// // // //     };

// // // //     fetchOffers();

// // // //   }, []);

// // // //   return (

// // // //     <div style={{padding:"30px"}}>

// // // //       <h2>🎁 Special Offers For You</h2>

// // // //       {offers.length === 0 ? (

// // // //         <p>No offers available right now</p>

// // // //       ) : (

// // // //         offers.map((offer, index) => (

// // // //           <div
// // // //             key={index}
// // // //             style={{
// // // //               background:"#0a1a2f",
// // // //               padding:"20px",
// // // //               marginTop:"20px",
// // // //               borderRadius:"10px"
// // // //             }}
// // // //           >

// // // //             <h3>{offer.title}</h3>

// // // //             <p>{offer.description}</p>

// // // //             <strong>{offer.discount}</strong>

// // // //           </div>

// // // //         ))

// // // //       )}

// // // //     </div>

// // // //   );

// // // // }

// // // // export default UserOffers;




// // // import { useEffect, useState } from "react";
// // // import axios from "axios";

// // // function UserOffers() {

// // //   const [offers, setOffers] = useState([]);

// // //   useEffect(() => {

// // //     const fetchOffers = async () => {

// // //       try {

// // //         const res = await axios.get("http://127.0.0.1:8000/offers/");

// // //         console.log("Offers API:", res.data);

// // //         // FIX
// // //         setOffers(res.data.offers || []);

// // //       } catch (error) {

// // //         console.error("Error fetching offers:", error);

// // //       }

// // //     };

// // //     fetchOffers();

// // //   }, []);

// // //   return (

// // //     <div style={{padding:"30px"}}>

// // //       <h2>🎁 Special Offers For You</h2>

// // //       {offers.length === 0 ? (

// // //         <p>No offers available right now</p>

// // //       ) : (

// // //         offers.map((offer, index) => (

// // //           <div
// // //             key={index}
// // //             style={{
// // //               background:"#0a1a2f",
// // //               padding:"20px",
// // //               marginTop:"20px",
// // //               borderRadius:"10px"
// // //             }}
// // //           >

// // //             <h3>{offer.title}</h3>

// // //             <p>{offer.description}</p>

// // //             <strong>{offer.discount}</strong>

// // //           </div>

// // //         ))

// // //       )}

// // //     </div>

// // //   );

// // // }

// // // export default UserOffers; 





// // import { useEffect, useState } from "react";
// // import axios from "axios";

// // function UserOffers() {

// //   const [offers, setOffers] = useState([]);
// //   const [loadingId, setLoadingId] = useState(null);

// //   useEffect(() => {

// //     const fetchOffers = async () => {

// //       try {

// //         const res = await axios.get("http://127.0.0.1:8000/offers/");

// //         console.log("Offers API:", res.data);

// //         setOffers(res.data.offers || []);

// //       } catch (error) {

// //         console.error("Error fetching offers:", error);

// //       }

// //     };

// //     fetchOffers();

// //   }, []);


// //   // =========================
// //   // Redeem Offer
// //   // =========================

// //   const redeemOffer = async (offerId) => {

// //     try {

// //       const token = localStorage.getItem("token");

// //       setLoadingId(offerId);

// //       await axios.post(
// //         `http://127.0.0.1:8000/offers/redeem/${offerId}`,
// //         {},
// //         {
// //           headers: {
// //             Authorization: `Bearer ${token}`
// //           }
// //         }
// //       );

// //       alert("🎉 Offer Redeemed Successfully!");

// //       setLoadingId(null);

// //     } catch (error) {

// //       console.error("Redeem error:", error);

// //       alert("Failed to redeem offer");

// //       setLoadingId(null);

// //     }

// //   };


// //   return (

// //     <div style={{padding:"30px"}}>

// //       <h2>🎁 Special Offers For You</h2>

// //       {offers.length === 0 ? (

// //         <p>No offers available right now</p>

// //       ) : (

// //         offers.map((offer, index) => (

// //           <div
// //             key={index}
// //             style={{
// //               background:"#0a1a2f",
// //               padding:"20px",
// //               marginTop:"20px",
// //               borderRadius:"10px",
// //               color:"white",
// //               boxShadow:"0 0 10px rgba(0,0,0,0.4)"
// //             }}
// //           >

// //             <h3>{offer.title}</h3>

// //             <p>{offer.description}</p>

// //             <strong>{offer.discount}</strong>

// //             {/* Redeem Button */}

// //             <div style={{marginTop:"15px"}}>

// //               <button
// //                 onClick={() => redeemOffer(offer._id)}
// //                 disabled={loadingId === offer._id}
// //                 style={{
// //                   background:"#22c55e",
// //                   border:"none",
// //                   padding:"10px 18px",
// //                   borderRadius:"6px",
// //                   color:"white",
// //                   cursor:"pointer",
// //                   fontWeight:"bold"
// //                 }}
// //               >
// //                 {loadingId === offer._id ? "Redeeming..." : "Redeem Offer"}
// //               </button>

// //             </div>

// //           </div>

// //         ))

// //       )}

// //     </div>

// //   );

// // }

// // export default UserOffers;













// import { useEffect, useState } from "react";
// import axios from "axios";

// function UserOffers() {

//   const [offers, setOffers] = useState([]);
//   const [loadingId, setLoadingId] = useState(null);
//   const [redeemedOffers, setRedeemedOffers] = useState([]);

//   useEffect(() => {

//     const fetchOffers = async () => {

//       try {

//         const res = await axios.get("http://127.0.0.1:8000/offers/");

//         console.log("Offers API:", res.data);

//         setOffers(res.data.offers || []);

//       } catch (error) {

//         console.error("Error fetching offers:", error);

//       }

//     };

//     fetchOffers();

//   }, []);


//   // =========================
//   // Redeem Offer
//   // =========================

//   const redeemOffer = async (offerId) => {

//     try {

//       const token = localStorage.getItem("token");

//       setLoadingId(offerId);

//       await axios.post(
//         `http://127.0.0.1:8000/offers/redeem/${offerId}`,
//         {},
//         {
//           headers: {
//             Authorization: `Bearer ${token}`
//           }
//         }
//       );

//       alert("🎉 Offer Redeemed Successfully!");

//       // add to redeemed list
//       setRedeemedOffers(prev => [...prev, offerId]);

//       setLoadingId(null);

//     } catch (error) {

//       console.error("Redeem error:", error);

//       if (error.response?.data?.detail === "Offer already redeemed") {

//         setRedeemedOffers(prev => [...prev, offerId]);

//         alert("You already redeemed this offer");

//       } else {

//         alert("Failed to redeem offer");

//       }

//       setLoadingId(null);

//     }

//   };


//   return (

//     <div style={{padding:"30px"}}>

//       <h2>🎁 Special Offers For You</h2>

//       {offers.length === 0 ? (

//         <p>No offers available right now</p>

//       ) : (

//         offers.map((offer, index) => {

//           const isRedeemed = redeemedOffers.includes(offer._id);

//           return (

//             <div
//               key={index}
//               style={{
//                 background:"#0a1a2f",
//                 padding:"20px",
//                 marginTop:"20px",
//                 borderRadius:"10px",
//                 color:"white",
//                 boxShadow:"0 0 10px rgba(0,0,0,0.4)"
//               }}
//             >

//               <h3>{offer.title}</h3>

//               <p>{offer.description}</p>

//               <strong>{offer.discount}</strong>

//               <div style={{marginTop:"15px"}}>

//                 <button
//                   onClick={() => redeemOffer(offer._id)}
//                   disabled={loadingId === offer._id || isRedeemed}
//                   style={{
//                     background: isRedeemed ? "#64748b" : "#22c55e",
//                     border:"none",
//                     padding:"10px 18px",
//                     borderRadius:"6px",
//                     color:"white",
//                     cursor: isRedeemed ? "not-allowed" : "pointer",
//                     fontWeight:"bold"
//                   }}
//                 >
//                   {loadingId === offer._id
//                     ? "Redeeming..."
//                     : isRedeemed
//                     ? "Redeemed"
//                     : "Redeem Offer"}
//                 </button>

//               </div>

//             </div>

//           );

//         })

//       )}

//     </div>

//   );

// }

// export default UserOffers;
















import { useEffect, useState } from "react";
import axios from "axios";

function UserOffers() {

  const [offers, setOffers] = useState([]);
  const [loadingId, setLoadingId] = useState(null);
  const [redeemedOffers, setRedeemedOffers] = useState([]);

  useEffect(() => {

    const fetchOffers = async () => {

      try {

        const token = localStorage.getItem("token");

        const res = await axios.get(
          "http://127.0.0.1:8000/offers/",
          {
            headers:{
              Authorization:`Bearer ${token}`
            }
          }
        );

        console.log("Offers API:", res.data);

        setOffers(res.data.offers || []);
        setRedeemedOffers(res.data.redeemed || []);

      } catch (error) {

        console.error("Error fetching offers:", error);

      }

    };

    fetchOffers();

  }, []);


  const redeemOffer = async (offerId) => {

    try {

      const token = localStorage.getItem("token");

      setLoadingId(offerId);

      await axios.post(
        `http://127.0.0.1:8000/offers/redeem/${offerId}`,
        {},
        {
          headers:{
            Authorization:`Bearer ${token}`
          }
        }
      );

      alert("🎉 Offer Redeemed Successfully!");

      setRedeemedOffers(prev => [...prev, offerId]);

      setLoadingId(null);

    } catch (error) {

      if(error.response?.data?.detail === "Offer already redeemed"){
        setRedeemedOffers(prev => [...prev, offerId]);
      }

      alert(error.response?.data?.detail || "Redeem failed");

      setLoadingId(null);

    }

  };


  return (

    <div style={{padding:"30px"}}>

      <h2>🎁 Special Offers For You</h2>

      {offers.length === 0 ? (

        <p>No offers available right now</p>

      ) : (

        offers.map((offer) => {

          const isRedeemed = redeemedOffers.includes(offer._id);

          return (

            <div
              key={offer._id}
              style={{
                background:"#0a1a2f",
                padding:"20px",
                marginTop:"20px",
                borderRadius:"10px",
                color:"white",
                boxShadow:"0 0 10px rgba(0,0,0,0.4)"
              }}
            >

              <h3>{offer.title}</h3>
              <p>{offer.description}</p>
              <strong>{offer.discount}</strong>

              <div style={{marginTop:"15px"}}>

                <button
                  onClick={() => redeemOffer(offer._id)}
                  disabled={loadingId === offer._id || isRedeemed}
                  style={{
                    background:isRedeemed ? "#64748b" : "#22c55e",
                    border:"none",
                    padding:"10px 18px",
                    borderRadius:"6px",
                    color:"white",
                    cursor:isRedeemed ? "not-allowed" : "pointer",
                    fontWeight:"bold"
                  }}
                >
                  {loadingId === offer._id
                    ? "Redeeming..."
                    : isRedeemed
                    ? "Redeemed"
                    : "Redeem Offer"}
                </button>

              </div>

            </div>

          );

        })

      )}

    </div>

  );

}

export default UserOffers;