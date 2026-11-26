// "use client"
// import { useState } from "react"
 
// export default function State()
// {
//     const [name, setName]=useState("")
//     // function increase(){
//     //     setCount(count+1)
//     // }
//     return (
//         <div>
//             {/* <p>{count}</p>
//             <button onClick={() => setCount(count + 1)}>Increase</button>
//             <button onClick={() => setCount(count - 1)}>Decrease</button>
//             <button onClick={() => setCount(0)}>reset</button> */}
//             <label>Name:</label>
//             <input
//             type="text"
//             placeholder="Enter your name"
//             onChange={(e) => setName(e.target.value)}
//             />

//             <h2>Hi, {name}</h2>
//         </div>
//     )
// }


// "use client";

// import { useState } from "react";

// export default function State() {
//   const [emoji, setEmoji] = useState("");

//   return (
//     <div>
//       <h1>Emoji App</h1>

//       <button onClick={() => setEmoji("😊")}>
//         Happy
//       </button>

//       <button onClick={() => setEmoji("😂")}>
//         Laugh
//       </button>

//       <button onClick={() => setEmoji("😢")}>
//         Sad
//       </button>

//       <h2>{emoji}</h2>
//     </div>
//   );
// }

// State Management in React
// State is data that can change inside the component, and when the state changes, React re-renders the component.

// import { useState } from "react";

// function Counter() {
//   const [count, setCount] = useState(0);

//   return (
//     <div>
//       <h1>Count: {count}</h1>

//       <button onClick={() => setCount(count + 1)}>
//         Increment
//       </button>
//     </div>
//   );
// }

// export default Counter;

// "use client"
// import { useState } from "react"
// export default function State() {
//     const [name , setName] = useState("")
//     const [email , setEmail] = useState("")
//     const [department , setDepartment] = useState("")
//   return (
//     <div>
//         <input 
//         type="text"
//         value={name}
//         placeholder="enter your name"
//         onChange={(e)=>setName(e.target.value)}
//         /> <br />
//         <input 
//         type="text"
//         value={email}
//         placeholder="enter your email"
//         onChange={(e)=>setEmail(e.target.value)}
//         /> <br />
//         <input 
//         type="text"
//         value={department}
//         placeholder="enter your department"
//         onChange={(e)=>setDepartment(e.target.value)}
//         /> <br />  
//         <button>Submit</button>
//     </div>
//   )
// }


"use client";

import { useState } from "react";

export default function State() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    alert("Form submitted successfully!");
  }

  return (
    <div className="container">
      <form className="form" onSubmit={handleSubmit}>
        <label>Name</label>
        <input
          type="text"
          placeholder="Enter your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <label>Email</label>
        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <label>Message</label>
        <textarea
          placeholder="Enter your message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          required
        />

        <button type="submit">Submit</button>
      </form>

      <div className="image">
        <img
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS646y9uLWHsfVG5LeCJ6hGOVfn2xMYijXfWrLKNLllAQ&s=10"
          alt="Professional woman"
        />
      </div>
    </div>
  );
}