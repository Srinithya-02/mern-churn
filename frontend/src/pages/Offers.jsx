// // // // // import { useNavigate } from "react-router-dom";

// // // // // function Offers() {
// // // // //   const navigate = useNavigate();

// // // // //   return (
// // // // //     <div style={{ padding: "32px" }}>
// // // // //       <h2>🎁 Retention Offers (Admin)</h2>

// // // // //       <ul>
// // // // //         <li>50% off for 2 months</li>
// // // // //         <li>Upgrade to Premium at 20% off</li>
// // // // //         <li>Custom discount</li>
// // // // //       </ul>

// // // // //       <button
// // // // //         style={{ marginTop: "20px" }}
// // // // //         onClick={() => navigate("/")}
// // // // //       >
// // // // //         ⬅ Back to Dashboard
// // // // //       </button>
// // // // //     </div>
// // // // //   );
// // // // // }

// // // // // export default Offers;

// // // // import { useState } from "react";
// // // // import { useNavigate } from "react-router-dom";
// // // // import "../App.css";

// // // // function Offers() {
// // // //   const navigate = useNavigate();

// // // //   const [offers, setOffers] = useState([]);
// // // //   const [form, setForm] = useState({
// // // //     discountType: "percentage", // percentage | flat
// // // //     value: "",
// // // //     duration: "",
// // // //     condition: "high", // high | medium | all
// // // //   });

// // // //   const handleChange = (e) => {
// // // //     const { name, value } = e.target;
// // // //     setForm({ ...form, [name]: value });
// // // //   };

// // // //   const addOffer = () => {
// // // //     if (!form.value || !form.duration) {
// // // //       alert("Please fill all fields");
// // // //       return;
// // // //     }

// // // //     // const text =
// // // //     //   form.discountType === "percentage"
// // // //     //     ? `${form.value}% off for ${form.duration}`
// // // //     //     : `₹${form.value} off for ${form.duration}`;

// // // //     const segmentLabel = {
// // // //         high: "High-risk users",
// // // //         medium: "Medium-risk users",
// // // //         low: "Low-risk users",
// // // //         new: "New users",
// // // //         all: "All users",
// // // //       };

// // // //       const text =
// // // //         form.discountType === "percentage"
// // // //           ? `${form.value}% off for ${form.duration} (${segmentLabel[form.condition]})`
// // // //           : `₹${form.value} off for ${form.duration} (${segmentLabel[form.condition]})`;


// // // //     setOffers([
// // // //       ...offers,
// // // //       {
// // // //         id: Date.now(),
// // // //         text,
// // // //         condition: form.condition,
// // // //       },
// // // //     ]);

// // // //     setForm({
// // // //       discountType: "percentage",
// // // //       value: "",
// // // //       duration: "",
// // // //       condition: "high",
// // // //     });
// // // //   };

// // // //   return (
// // // //     <div className="offers-page">
// // // //       <header className="offers-header">
// // // //         <h2>🎁 Retention Offers – Admin Panel</h2>
// // // //         <button className="back-btn" onClick={() => navigate("/")}>
// // // //           ⬅ Back to Dashboard
// // // //         </button>
// // // //       </header>

// // // //       {/* ===== Offer Builder ===== */}
// // // //       <div className="offer-builder">
// // // //         <h3>Create New Offer</h3>

// // // //         <div className="offer-form">
// // // //           <select
// // // //             name="discountType"
// // // //             value={form.discountType}
// // // //             onChange={handleChange}
// // // //           >
// // // //             <option value="percentage">Percentage (%)</option>
// // // //             <option value="flat">Flat Amount (₹)</option>
// // // //           </select>

// // // //           <input
// // // //             type="number"
// // // //             name="value"
// // // //             placeholder="Discount value"
// // // //             value={form.value}
// // // //             onChange={handleChange}
// // // //           />

// // // //           <input
// // // //             type="text"
// // // //             name="duration"
// // // //             placeholder="Duration (e.g. 2 months)"
// // // //             value={form.duration}
// // // //             onChange={handleChange}
// // // //           />

// // // //           <select
// // // //             name="condition"
// // // //             value={form.condition}
// // // //             onChange={handleChange}
// // // //           >
// // // //             <option value="high">High risk users</option>
// // // //             <option value="medium">Medium risk users</option>
// // // //             <option value="low">Low risk users</option>
// // // //             <option value="new">New users</option>
// // // //             <option value="all">All users</option>
// // // //           </select>

// // // //           <button className="add-offer-btn" onClick={addOffer}>
// // // //             ➕ Add Offer
// // // //           </button>
// // // //         </div>
// // // //       </div>

// // // //       {/* ===== Offers List ===== */}
// // // //       <div className="offers-list">
// // // //         <h3>Active Offers</h3>

// // // //         {offers.length === 0 ? (
// // // //           <p className="empty-text">No offers created yet</p>
// // // //         ) : (
// // // //           offers.map((offer) => (
// // // //             <div key={offer.id} className="offer-card">
// // // //               <span className="offer-text">{offer.text}</span>
// // // //               <span className={`offer-tag ${offer.condition}`}>
// // // //                 {offer.condition.toUpperCase()}
// // // //               </span>
// // // //             </div>
// // // //           ))
// // // //         )}
// // // //       </div>
// // // //     </div>
// // // //   );
// // // // }

// // // // export default Offers;





//   // main code for ui 

// // // import { useState } from "react";
// // // import { useNavigate } from "react-router-dom";
// // // import "../App.css";

// // // function Offers() {
// // //   const navigate = useNavigate();

// // //   // ===== Offers state =====
// // //   const [offers, setOffers] = useState([]);

// // //   // ===== Offer form state =====
// // //   const [form, setForm] = useState({
// // //     discountType: "percentage", // percentage | flat
// // //     value: "",
// // //     duration: "",
// // //     condition: "high", // high | medium | low | new | all
// // //   });

// // //   // ===== Handle input change =====
// // //   const handleChange = (e) => {
// // //     const { name, value } = e.target;
// // //     setForm({ ...form, [name]: value });
// // //   };

// // //   // ===== Add offer =====
// // //   const addOffer = () => {
// // //     if (!form.value || !form.duration) {
// // //       alert("Please fill all fields");
// // //       return;
// // //     }

// // //     const segmentLabel = {
// // //       high: "High-risk users",
// // //       medium: "Medium-risk users",
// // //       low: "Low-risk users",
// // //       new: "New users",
// // //       all: "All users",
// // //     };

// // //     const text =
// // //       form.discountType === "percentage"
// // //         ? `${form.value}% off for ${form.duration}`
// // //         : `₹${form.value} off for ${form.duration}`;

// // //     const newOffer = {
// // //       id: Date.now(),
// // //       text: `${text} (${segmentLabel[form.condition]})`,
// // //       condition: form.condition,
// // //     };

// // //     setOffers((prev) => [...prev, newOffer]);

// // //     // reset form
// // //     setForm({
// // //       discountType: "percentage",
// // //       value: "",
// // //       duration: "",
// // //       condition: "high",
// // //     });
// // //   };

// // //   // ===== Remove offer =====
// // //   const removeOffer = (id) => {
// // //     setOffers((prev) => prev.filter((offer) => offer.id !== id));
// // //   };

// // //   return (
// // //     <div className="offers-page">
// // //       {/* ===== HEADER ===== */}
// // //       <header className="offers-header">
// // //         <h2>🎁 Retention Offers – Admin Panel</h2>
// // //         <button
// // //           className="btn btn-secondary"
// // //           onClick={() => navigate("/admin/dashboard")}
// // //         >
// // //           ⬅ Back to Dashboard
// // //         </button>
// // //       </header>

// // //       {/* ===== CREATE OFFER ===== */}
// // //       <section className="offer-builder">
// // //         <h3>Create New Offer</h3>

// // //         <div className="offer-form">
// // //           <select
// // //             name="discountType"
// // //             value={form.discountType}
// // //             onChange={handleChange}
// // //           >
// // //             <option value="percentage">Percentage (%)</option>
// // //             <option value="flat">Flat Amount (₹)</option>
// // //           </select>

// // //           <input
// // //             type="number"
// // //             name="value"
// // //             placeholder="Discount value"
// // //             value={form.value}
// // //             onChange={handleChange}
// // //             min="1"
// // //           />

// // //           <input
// // //             type="text"
// // //             name="duration"
// // //             placeholder="Duration (e.g. 2 months)"
// // //             value={form.duration}
// // //             onChange={handleChange}
// // //           />

// // //           <select
// // //             name="condition"
// // //             value={form.condition}
// // //             onChange={handleChange}
// // //           >
// // //             <option value="high">High risk users</option>
// // //             <option value="medium">Medium risk users</option>
// // //             <option value="low">Low risk users</option>
// // //             <option value="new">New users</option>
// // //             <option value="all">All users</option>
// // //           </select>

// // //           <button className="btn btn-primary" onClick={addOffer}>
// // //             ➕ Add Offer
// // //           </button>
// // //         </div>
// // //       </section>

// // //       {/* ===== ACTIVE OFFERS ===== */}
// // //       <section className="offers-list">
// // //         <h3>Active Offers</h3>

// // //         {offers.length === 0 ? (
// // //           <p className="empty-text">No offers created yet</p>
// // //         ) : (
// // //           offers.map((offer) => (
// // //             <div key={offer.id} className="offer-card">
// // //               <span className="offer-text">{offer.text}</span>

// // //               <div className="offer-actions">
// // //                 <span className={`offer-tag ${offer.condition}`}>
// // //                   {offer.condition.toUpperCase()}
// // //                 </span>

// // //                 <button
// // //                   className="btn btn-danger btn-icon"
// // //                   onClick={() => removeOffer(offer.id)}
// // //                   title="Remove offer"
// // //                 >
// // //                   ✕
// // //                 </button>
// // //               </div>
// // //             </div>
// // //           ))
// // //         )}
// // //       </section>
// // //     </div>
// // //   );
// // // }

// // // export default Offers;




// // import { useState, useEffect } from "react";
// // import { useNavigate } from "react-router-dom";
// // import axios from "axios";
// // import "../App.css";

// // function Offers() {
// //   const navigate = useNavigate();

// //   // ===== Offers state =====
// //   const [offers, setOffers] = useState([]);

// //   // ===== Offer form state =====
// //   const [form, setForm] = useState({
// //     discountType: "percentage",
// //     value: "",
// //     duration: "",
// //     condition: "high",
// //   });

// //   // =========================
// //   // Load offers from backend
// //   // =========================
// //   const fetchOffers = async () => {
// //     try {
// //       const res = await axios.get("http://127.0.0.1:8000/offers/");
// //       setOffers(res.data.offers || []);
// //     } catch (err) {
// //       console.error("Error fetching offers:", err);
// //       setOffers([]);
// //     }
// //   };

// //   useEffect(() => {
// //     fetchOffers();
// //   }, []);

// //   // ===== Handle input change =====
// //   const handleChange = (e) => {
// //     const { name, value } = e.target;

// //     setForm({
// //       ...form,
// //       [name]: value,
// //     });
// //   };

// //   // ===== Add offer =====
// //   const addOffer = async () => {
// //     if (!form.value || !form.duration) {
// //       alert("Please fill all fields");
// //       return;
// //     }

// //     const segmentLabel = {
// //       high: "High-risk users",
// //       medium: "Medium-risk users",
// //       low: "Low-risk users",
// //       new: "New users",
// //       all: "All users",
// //     };

// //     const text =
// //       form.discountType === "percentage"
// //         ? `${form.value}% off for ${form.duration}`
// //         : `₹${form.value} off for ${form.duration}`;

// //     const offerData = {
// //       title: text,
// //       description: `${text} (${segmentLabel[form.condition]})`,
// //       discount:
// //         form.discountType === "percentage"
// //           ? `${form.value}%`
// //           : `₹${form.value}`,
// //     };

// //     try {
// //       const token = localStorage.getItem("token");

// //       await axios.post(
// //         "http://127.0.0.1:8000/offers/",
// //         offerData,
// //         {
// //           headers: {
// //             Authorization: `Bearer ${token}`,
// //           },
// //         }
// //       );

// //       // reload offers from DB
// //       fetchOffers();

// //       // reset form
// //       setForm({
// //         discountType: "percentage",
// //         value: "",
// //         duration: "",
// //         condition: "high",
// //       });
// //     } catch (err) {
// //       console.error("Error adding offer:", err);
// //     }
// //   };

// //   // ===== Remove offer (UI only) =====
// //   const removeOffer = (index) => {
// //     setOffers((prev) => prev.filter((_, i) => i !== index));
// //   };

// //   return (
// //     <div className="offers-page">
// //       {/* ===== HEADER ===== */}
// //       <header className="offers-header">
// //         <h2>🎁 Retention Offers – Admin Panel</h2>

// //         <button
// //           className="btn btn-secondary"
// //           onClick={() => navigate("/admin/dashboard")}
// //         >
// //           ⬅ Back to Dashboard
// //         </button>
// //       </header>

// //       {/* ===== CREATE OFFER ===== */}
// //       <section className="offer-builder">
// //         <h3>Create New Offer</h3>

// //         <div className="offer-form">
// //           <select
// //             name="discountType"
// //             value={form.discountType}
// //             onChange={handleChange}
// //           >
// //             <option value="percentage">Percentage (%)</option>
// //             <option value="flat">Flat Amount (₹)</option>
// //           </select>

// //           <input
// //             type="number"
// //             name="value"
// //             placeholder="Discount value"
// //             value={form.value}
// //             onChange={handleChange}
// //             min="1"
// //           />

// //           <input
// //             type="text"
// //             name="duration"
// //             placeholder="Duration (e.g. 2 months)"
// //             value={form.duration}
// //             onChange={handleChange}
// //           />

// //           <select
// //             name="condition"
// //             value={form.condition}
// //             onChange={handleChange}
// //           >
// //             <option value="high">High risk users</option>
// //             <option value="medium">Medium risk users</option>
// //             <option value="low">Low risk users</option>
// //             <option value="new">New users</option>
// //             <option value="all">All users</option>
// //           </select>

// //           <button className="btn btn-primary" onClick={addOffer}>
// //             ➕ Add Offer
// //           </button>
// //         </div>
// //       </section>

// //       {/* ===== ACTIVE OFFERS ===== */}
// //       <section className="offers-list">
// //         <h3>Active Offers</h3>

// //         {!offers || offers.length === 0 ? (
// //           <p className="empty-text">No offers created yet</p>
// //         ) : (
// //           offers.map((offer, index) => (
// //             <div key={index} className="offer-card">
// //               <span className="offer-text">
// //                 {offer.description}
// //               </span>

// //               <div className="offer-actions">
// //                 <span className="offer-tag">
// //                   {offer.discount}
// //                 </span>

// //                 <button
// //                   className="btn btn-danger btn-icon"
// //                   onClick={() => removeOffer(index)}
// //                 >
// //                   ✕
// //                 </button>
// //               </div>
// //             </div>
// //           ))
// //         )}
// //       </section>
// //     </div>
// //   );
// // }

// // export default Offers;










// // main code 

// import { useState, useEffect } from "react";
// import { useNavigate } from "react-router-dom";
// import axios from "axios";
// import "../App.css";

// function Offers() {
//   const navigate = useNavigate();

//   const [offers, setOffers] = useState([]);
//   const [loading, setLoading] = useState(true);

//   const [form, setForm] = useState({
//     discountType: "percentage",
//     value: "",
//     duration: "",
//     condition: "high",
//   });

//   // =====================
//   // Fetch Offers
//   // =====================
//   const fetchOffers = async () => {
//     try {
//       const res = await axios.get("http://127.0.0.1:8000/offers/");

//       console.log("Offers API:", res.data);

//       if (Array.isArray(res.data)) {
//         setOffers(res.data);
//       } else if (res.data.offers) {
//         setOffers(res.data.offers);
//       } else {
//         setOffers([]);
//       }

//     } catch (err) {
//       console.error("Error fetching offers:", err);
//       setOffers([]);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchOffers();
//   }, []);

//   // =====================
//   // Handle Input
//   // =====================
//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setForm((prev) => ({
//       ...prev,
//       [name]: value,
//     }));
//   };

//   // =====================
//   // Add Offer
//   // =====================
//   const addOffer = async () => {
//     if (!form.value || !form.duration) {
//       alert("Please fill all fields");
//       return;
//     }

//     const segmentLabel = {
//       high: "High-risk users",
//       medium: "Medium-risk users",
//       low: "Low-risk users",
//       new: "New users",
//       all: "All users",
//     };

//     const text =
//       form.discountType === "percentage"
//         ? `${form.value}% off for ${form.duration}`
//         : `₹${form.value} off for ${form.duration}`;

//     const offerData = {
//       title: text,
//       description: `${text} (${segmentLabel[form.condition]})`,
//       discount:
//         form.discountType === "percentage"
//           ? `${form.value}%`
//           : `₹${form.value}`,
//     };

//     try {
//       const token = localStorage.getItem("token");

//       await axios.post(
//         "http://127.0.0.1:8000/offers/",
//         offerData,
//         {
//           headers: {
//             Authorization: `Bearer ${token}`,
//           },
//         }
//       );

//       fetchOffers();

//       setForm({
//         discountType: "percentage",
//         value: "",
//         duration: "",
//         condition: "high",
//       });

//     } catch (err) {
//       console.error("Error adding offer:", err);
//     }
//   };

//   // =====================
//   // Delete Offer
//   // =====================
//   const removeOffer = async (title) => {
//     try {
//       const token = localStorage.getItem("token");

//       await axios.delete(
//         `http://127.0.0.1:8000/offers/${title}`,
//         {
//           headers: {
//             Authorization: `Bearer ${token}`,
//           },
//         }
//       );

//       fetchOffers();

//     } catch (err) {
//       console.error("Error deleting offer:", err);
//     }
//   };

//   return (
//     <div className="offers-page">

//       {/* HEADER */}
//       <header className="offers-header">
//         <h2>🎁 Retention Offers – Admin Panel</h2>

//         <button
//           className="btn btn-secondary"
//           onClick={() => navigate("/admin/dashboard")}
//         >
//           ⬅ Back to Dashboard
//         </button>
//       </header>

//       {/* CREATE OFFER */}
//       <section className="offer-builder">
//         <h3>Create New Offer</h3>

//         <div className="offer-form">

//           <select
//             name="discountType"
//             value={form.discountType}
//             onChange={handleChange}
//           >
//             <option value="percentage">Percentage (%)</option>
//             <option value="flat">Flat Amount (₹)</option>
//           </select>

//           <input
//             type="number"
//             name="value"
//             placeholder="Discount value"
//             value={form.value}
//             onChange={handleChange}
//           />

//           <input
//             type="text"
//             name="duration"
//             placeholder="Duration (e.g. 2 months)"
//             value={form.duration}
//             onChange={handleChange}
//           />

//           <select
//             name="condition"
//             value={form.condition}
//             onChange={handleChange}
//           >
//             <option value="high">High risk users</option>
//             <option value="medium">Medium risk users</option>
//             <option value="low">Low risk users</option>
//             <option value="new">New users</option>
//             <option value="all">All users</option>
//           </select>

//           <button className="btn btn-primary" onClick={addOffer}>
//             ➕ Add Offer
//           </button>

//         </div>
//       </section>

//       {/* ACTIVE OFFERS */}
//       <section className="offers-list">
//         <h3>Active Offers</h3>

//         {loading ? (
//           <p>Loading offers...</p>
//         ) : offers.length === 0 ? (
//           <p className="empty-text">No offers created yet</p>
//         ) : (
//           offers.map((offer) => (
//             <div key={offer.title} className="offer-card">

//               <span className="offer-text">
//                 {offer.description}
//               </span>

//               <div className="offer-actions">

//                 <span className="offer-tag">
//                   {offer.discount}
//                 </span>

//                 <button
//                   className="btn btn-danger btn-icon"
//                   onClick={() => removeOffer(offer.title)}
//                 >
//                   ✕
//                 </button>

//               </div>

//             </div>
//           ))
//         )}
//       </section>

//     </div>
//   );
// }

// export default Offers;











import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "../App.css";

function Offers() {

  const navigate = useNavigate();

  const [offers, setOffers] = useState([]);
  const [loading, setLoading] = useState(true);

  const [form, setForm] = useState({
    discountType: "percentage",
    value: "",
    duration: "",
    condition: "high",
  });

  // =====================
  // Fetch Offers
  // =====================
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

      if (Array.isArray(res.data)) {
        setOffers(res.data);
      } 
      else if (res.data.offers) {
        setOffers(res.data.offers);
      } 
      else {
        setOffers([]);
      }

    } catch (err) {

      console.error("Error fetching offers:", err);
      setOffers([]);

    } finally {

      setLoading(false);

    }

  };

  useEffect(() => {
    fetchOffers();
  }, []);


  // =====================
  // Handle Input
  // =====================
  const handleChange = (e) => {

    const { name, value } = e.target;

    setForm(prev => ({
      ...prev,
      [name]: value
    }));

  };


  // =====================
  // Add Offer
  // =====================
  const addOffer = async () => {

    if (!form.value || !form.duration) {
      alert("Please fill all fields");
      return;
    }

    const segmentLabel = {
      high: "High-risk users",
      medium: "Medium-risk users",
      low: "Low-risk users",
      new: "New users",
      all: "All users",
    };

    const text =
      form.discountType === "percentage"
        ? `${form.value}% off for ${form.duration}`
        : `₹${form.value} off for ${form.duration}`;

    const offerData = {
      title: text,
      description: `${text} (${segmentLabel[form.condition]})`,
      discount:
        form.discountType === "percentage"
          ? `${form.value}%`
          : `₹${form.value}`,
    };

    try {

      const token = localStorage.getItem("token");

      await axios.post(
        "http://127.0.0.1:8000/offers/",
        offerData,
        {
          headers:{
            Authorization:`Bearer ${token}`
          }
        }
      );

      fetchOffers();

      setForm({
        discountType: "percentage",
        value: "",
        duration: "",
        condition: "high",
      });

    } catch (err) {

      console.error("Error adding offer:", err);

    }

  };


  // =====================
  // Delete Offer
  // =====================
  const removeOffer = async (offerId) => {

    try {

      const token = localStorage.getItem("token");

      await axios.delete(
        `http://127.0.0.1:8000/offers/${offerId}`,
        {
          headers:{
            Authorization:`Bearer ${token}`
          }
        }
      );

      // update UI instantly
      setOffers(prev => prev.filter(o => o._id !== offerId));

    } catch (err) {

      console.error("Error deleting offer:", err);
      alert("Failed to delete offer");

    }

  };


  return (

    <div className="offers-page">

      {/* HEADER */}
      <header className="offers-header">

        <h2>🎁 Retention Offers – Admin Panel</h2>

        <button
          className="btn btn-secondary"
          onClick={() => navigate("/admin/dashboard")}
        >
          ⬅ Back to Dashboard
        </button>

      </header>


      {/* CREATE OFFER */}
      <section className="offer-builder">

        <h3>Create New Offer</h3>

        <div className="offer-form">

          <select
            name="discountType"
            value={form.discountType}
            onChange={handleChange}
          >
            <option value="percentage">Percentage (%)</option>
            <option value="flat">Flat Amount (₹)</option>
          </select>


          <input
            type="number"
            name="value"
            placeholder="Discount value"
            value={form.value}
            onChange={handleChange}
          />


          <input
            type="text"
            name="duration"
            placeholder="Duration (e.g. 2 months)"
            value={form.duration}
            onChange={handleChange}
          />


          <select
            name="condition"
            value={form.condition}
            onChange={handleChange}
          >
            <option value="high">High risk users</option>
            <option value="medium">Medium risk users</option>
            <option value="low">Low risk users</option>
            <option value="new">New users</option>
            <option value="all">All users</option>
          </select>


          <button
            className="btn btn-primary"
            onClick={addOffer}
          >
            ➕ Add Offer
          </button>

        </div>

      </section>


      {/* ACTIVE OFFERS */}
      <section className="offers-list">

        <h3>Active Offers</h3>

        {loading ? (
          <p>Loading offers...</p>
        ) : offers.length === 0 ? (
          <p className="empty-text">No offers created yet</p>
        ) : (

          offers.map((offer) => (

            <div key={offer._id} className="offer-card">

              <span className="offer-text">
                {offer.description}
              </span>

              <div className="offer-actions">

                <span className="offer-tag">
                  {offer.discount}
                </span>

                <button
                  className="btn btn-danger btn-icon"
                  onClick={() => removeOffer(offer._id)}
                >
                  ✕
                </button>

              </div>

            </div>

          ))

        )}

      </section>

    </div>

  );

}

export default Offers;