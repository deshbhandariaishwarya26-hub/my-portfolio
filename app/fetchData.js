// "use client"
// import { useEffect, useState } from "react"
// export default function FetchData() {
//   const [count, setCount] = useState(0)
//   useEffect(() => {
//     console.log("Hello")
//   }, [])
//   return (
//     <div>
//       <p>Count: {count}</p>
//       <button onClick={() => setCount(count + 1)}>
//         Increment
//       </button>
//     </div>
//   )
// }


// "use client"
// import { useState,useEffect } from "react"

// export default function Home(){
//   const [users,setUsers]=useState([])
//   useEffect(()=>{
//     async function fetchUsers(){
//       try{
// const response=await fetch("https://jsonplaceholder.typicode.com/users")
// const data=await response.json()
// setUsers(data)
       
//       }
//       catch(error){
//         console.log(error);
//       }
//     }
//     fetchUsers()
//   },[])
//   console.log(users) 
//   return(<>
//       {users.map((user)=>{
//         return(
//           <div key={user.id}>
//             <p>{user.name}</p>
//             <p>{user.email}</p>
//           </div>
//         )
//       })}
  
  
//   </>)
// }



