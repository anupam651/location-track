// import React, { useState } from "react";

// function Counters() {
//     let count = 0;  // Regular variable (no re-render)
    
//     function increment() {
//         count += 1;
//         console.log(count); // Updates value but doesn't update UI
//     }

//     return (
//         <div>
//             <p>Count: {count}</p>
//             <button onClick={increment}>Increment</button>
//         </div>
//     );
// }



// function Counterss() {
//   const [count, setCount] = useState(0);

//   function increment() {
//       setCount(count + 1); // Triggers re-render
//   }

//   return (
//       <div>
//           <p>Count: {count}</p>
//           <button onClick={increment}>Increment</button>
//       </div>
//   );
// }
