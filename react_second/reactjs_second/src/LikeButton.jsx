// import {useState} from "react" 
// import './LikeButton.css'

// export default function LikeButton(){
//     const [isLiked , setisLiked] = useState(false)
//     let styles = {
//         color : isLiked ? "red" : "white",
//         border : "black"
//     }

//     function handleClick(){
//         setisLiked(!isLiked)
//     }

//     function IsLikedFunction(){
//         return (
//             <>
//                 <h1>Unlike This</h1>
//                 <i className="fa-solid fa-heart icon" style={styles}></i>
//             </>
//         )
//     }

//     function IsUnlikedFunction(){
//         return (
//             <>
//                 <h1>Like This</h1>
//                 <i className="fa-solid fa-heart icon" style={styles}></i>
//             </>
//         )
//     }

//     return (
//         <div>
//             <p onClick={handleClick}>
//                 {isLiked ? <IsLikedFunction/> : <IsUnlikedFunction/>}
//             </p> 
//         </div>
//     )
// }

import { useState } from "react";
import './LikeButton.css';

export default function LikeButton() {
  const [isLiked, setIsLiked] = useState(false);

  let styles = {color: "red" };

  function handleClick() {
    setIsLiked(!isLiked);
  }

  return (
    <div onClick={handleClick} style={{ cursor: "pointer" }}>
      <h1>{isLiked ? "Unlike This" : "Like This"}</h1>
      <h1>
        {isLiked ? <i className="fa-solid fa-heart icon" style={styles}></i> : <i className="fa-regular fa-heart icon"></i>}
      </h1>
    </div>
  );
}
