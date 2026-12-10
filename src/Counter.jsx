  import {useState} from 'react';


  function init(){
   console.log("init was execute");
   
   return Math.random()
  }
 export default function Counter(){



let [count , SetCount]=useState(init);
console.log("compoment is  render");
// console.log(`count =${count}`);

 let inCount=()=>{
   SetCount((curCount )=>{
           return curCount + 1;
   });
  
 }

 return(    
    <div>
        <h1>Counter = {count}</h1>
        <button onClick={inCount}>Increase Count</button>
    </div>
 )  

}
