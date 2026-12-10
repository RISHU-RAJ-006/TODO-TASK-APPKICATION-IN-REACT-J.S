
import { useState } from "react";
export default function Likebutton(){

    let [isLike,SetLike]=useState(false);
    let [count , SetCount]=useState(0);
    let toggoleLike=()=>{
        SetLike(!isLike);
        SetCount(count+=1);

    };
 let style={
    color:"red",
    fontSize:"30px"
 }
return(
    <div>
         <p>Clicks = {count}</p>
        <p onClick={toggoleLike}>
           
            {
                isLike ? (<i className="fa-solid fa-heart" style={style}></i> )  : (<i className="fa-regular fa-heart"></i>)
            }
        </p>
    </div>
)

}