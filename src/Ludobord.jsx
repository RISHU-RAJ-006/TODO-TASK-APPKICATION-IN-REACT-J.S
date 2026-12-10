import { useState } from "react"

// export default function Ludobord() {

//     let [moves,setmoves]=useState({blue:0,Yellow:0,Green:0,Red:0})
//      let [arr,setarr]=useState(["no "]);

//     let upDateblue=()=>{
//         //    setmoves((prevMoves)=>{
//         //     return {...prevMoves,blue:prevMoves.blue+1};
//         //    });

       
//         setarr((prevArr)=>{
//                return [...prevArr,"blue moves"];
                
//         });
//        console.log(arr);

//     }
// let updateyellow=()=>{

//     setmoves((prevMoves)=>{
//         return {...prevMoves,Yellow:prevMoves.Yellow+1};
//     })
// }
//   return (
//     <>
//       <h1>Ludo Board</h1>
//       <div className="board">
//         <p>{arr}</p>
//         <p>Blue Moves ={moves.blue}</p>
//         <button style={{backgroundColor:"blue"}}onClick={upDateblue}>+1</button>

//                 <p>Yellow Moves ={moves.Yellow}</p>
//         <button style={{backgroundColor:"yellow",color:"black"}}onClick={updateyellow}>+1</button>

//                 <p>Green Moves ={moves.Green}</p>
//         <button style={{backgroundColor:"green"}}> +1</button>
        
//                 <p>Red  Moves ={moves.Red}</p>
//         <button style={{backgroundColor:"red"}}>+1</button>

//       </div>
//     </>
//   )
// }

export default function Ludobord(){

  let [move,setmove]=useState({blue:0,yellow:0});
  let [arr,setarr]=useState(["simplearray"]);
    let [arr2,setarr2]=useState(["yellow array"]);

   
  let updatemoves=()=>{
    setmove((prevMoves)=>{
        return {...prevMoves,blue:prevMoves.blue+1};
      
    })
    setarr((prevArr)=>[...prevArr,"blue moves"]);
    console.log(arr);
      
  }
  
  let yellomo=()=>{
    setmove((prevMoves)=>{
        return {...prevMoves,yellow:prevMoves.yellow  +1};
      
    })
      
    setarr2(prevArr2=>[...prevArr2,"yellow array"]);
    console.log(arr2);
    
     
  }



    return(
        <div>
         <p>{arr}</p>
         <p>Blue moves ={move.blue}</p>
         <button style={{backgroundColor:"black"}}onClick={updatemoves}>+1</button>

            <p>{arr2}</p>
          <p>Yellow moves ={move.yellow}</p>
         <button style={{backgroundColor:"black"}}onClick={yellomo}>+1</button>

        </div>
    )

}