// import Image from "next/image";

// export default function Home() {
//   return (
//     <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
//       <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
//         <Image
//           className="dark:invert h-5 w-[100px]"
//           src="/next.svg"
//           alt="Next.js logo"
//           width={100}
//           height={20}
//           priority
//         />
//         <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
//           <h1 className="max-w-xs text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
//             To get started, edit the{" "}
//             <code className="rounded bg-black/[.06] px-1.5 py-0.5 font-mono text-[0.9em] dark:bg-white/[.08]">
//               page.js
//             </code>{" "}
//             file.
//           </h1>
//           <p className="max-w-md text-lg leading-8 text-zinc-600 dark:text-zinc-400">
//             Looking for a starting point or more instructions? Head over to{" "}
//             <a
//               href="https://vercel.com/templates?framework=next.js&utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
//               className="font-medium text-zinc-950 dark:text-zinc-50"
//             >
//               Templates
//             </a>{" "}
//             or the{" "}
//             <a
//               href="https://nextjs.org/learn?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
//               className="font-medium text-zinc-950 dark:text-zinc-50"
//             >
//               Learning
//             </a>{" "}
//             center.
//           </p>
//         </div>
//         <div className="flex flex-col gap-4 text-base font-medium sm:flex-row">
//           <a
//             className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-foreground px-5 text-background transition-colors hover:bg-[#383838] dark:hover:bg-[#ccc] md:w-[158px]"
//             href="https://vercel.com/new?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
//             target="_blank"
//             rel="noopener noreferrer"
//           >
//             <Image
//               className="dark:invert h-[14px] w-4"
//               src="/vercel.svg"
//               alt="Vercel logomark"
//               width={16}
//               height={14}
//             />
//             Deploy Now
//           </a>
//           <a
//             className="flex h-12 w-full items-center justify-center rounded-full border border-solid border-black/[.08] px-5 transition-colors hover:border-transparent hover:bg-black/[.04] dark:border-white/[.145] dark:hover:bg-[#1a1a1a] md:w-[158px]"
//             href="https://nextjs.org/docs?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
//             target="_blank"
//             rel="noopener noreferrer"
//           >
//             Documentation
//           </a>
//         </div>
//       </main>
//     </div>
//   );
// }


// function About(){
//   return (
//     <h1>Hi!!! I am  Aishwarya</h1>
//   )
// }

// function Footer(){
//   return (
//     <h1>Footer</h1>
//   )
// }

// export default function Home() {
//   const name = "Aishwarya!!!"; 
//   const price = 50;
//   const quantity = 4;

//   return (
//     <div>
//     <h1>Helloooo {name}</h1>
//     <h2>Maths: {2+3+8}  </h2>
//     <h2>Price: ${price}  </h2>
//     <h2>Total: ${price * quantity}  </h2>
//     <h2>quantity: {quantity}</h2>
//     </div>
//   )
// }
// export default function Home() 
// {
//   let name="abc"
//   let age=20
//   return(
//     <div>
      
//       <h3>Hello {name}</h3>
//       <h5>Age: {age}</h5>
//       <Header/>
//     </div>

//   )
// }

// function Header() {
//   return (
//     <h1>I am header</h1>
//   )
// }

// function About() {
//   return (
//     <h2>I am about</h2>
//   )
// }

// function Footer() {
//   return (
//     <h3>I am footer</h3>
//   )
// }

// export default function Page() {
//   const name = "Aishwarya";
//   const age = 10;

//   return (
//     <div className="Box">
//       <img
//         src="https://play-lh.googleusercontent.com/L9e8DjRXOOTfF2NI3vVWVW9cNPieUnpqoMPxYdbqrO2OIZ8VqZn6n7bYMpiL1oI9_QKuC2oS2oCP5uO2sATLrw"
//         height="100"
//         width="100"
//         alt="Amazon"
//       />

//       <Header />
//       <About />

//       <h3>Hello {name}</h3>
//       <h5>Age: {age}</h5>

//       <Footer />
//     </div>
//   );
// }


// compt struct
// jsx : js + html 
// Next.js + react

// Js -> HTML : Jsx
// import / export
// export function About(){
//   return(
//     <>
//      <h3>Hi I'm Aishu.</h3>
//     </>
//   )
// }
// function Footer(){
//   return(
//     <>
//      <h3>footer</h3>
//     </>
//   )
// }
// // jsx: js + html
// function Header(){
//   return(
//     <h6>Header compt</h6>
//   )
// }



// function User(){
//   return(
//     <div>
//     <h1>Name : name</h1>
//     <h2>USN : usn</h2>
//     <h2>Age : age</h2>
//     </div>
//   )
// }

// function User1(){
//   return(
//     <div>
//     <h1>Name : name</h1>
//     <h2>USN : usn</h2>
//     <h2>Age : age</h2>
//     </div>
//   )
// }
// export default function Home(){
//   return(
//     <div>
//       <User/>
//       <User1/>
//     </div>
//   )
// }
// jsx: js +  html
// export default function Page(){
//   return (
//     <div>
//       //call Header compt 
//       <h3>hello</h3>
//     </div>
//   )
// }










// const price = 50;
// const quantity = 4;
// ------------ display-------------
// Price: ₹50
// Quantity: 4
// Total: ₹200








// function Product(props) {
//   return (
//     <div className="card">

//       <h4>{props.seller}</h4>

//       <img
//         src={props.image}
//         width="200"
//         height="200"
//         alt={props.name}
//       />

//       <h2>{props.name}</h2>

//       <p>{props.shipping}</p>

//       <h3>{props.price}</h3>

//       <button>Add Cart</button>
//       <button>Buy</button>

//     </div>
//   )
// }

// export default function Home() {
//   return (
//     <div className="container">

//       <Product
//         seller="Nearest Seller"
//         image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ1zc86eb8oIu4eOwyIRNcCoPuxNAWf-W1EHw9y5Ro0ew&s=10"
//         name="Wireless bluetooth headset"
//         shipping="Shipped in 3-4 days"
//         price="$35.99"
//       />

//       <Product
//         seller="Nearest Seller"
//         image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ1zc86eb8oIu4eOwyIRNcCoPuxNAWf-W1EHw9y5Ro0ew&s=10"
//         name="Wireless bluetooth headset"
//         shipping="Shipped in 3-4 days"
//         price="$35.99"
//       />

//     </div>
//   )
// }


// export default function Page() {
//   const students=
//   [
//     { id: 1, name: "ABC", age: 20 },
//     { id: 2, name: "DEF", age: 22 },
//     { id: 3, name: "GHI", age: 21 }
//   ];
//   return (
//     <div>
//       {students.map((student) => (
//         <div key={student.id}>
//           <h3>Name: {student.name}</h3>
//           <p>Age: {student.age}</p>
//         </div>
//       ))}
//     </div>
//   );
// }





// "use client";

// const conferenceData = {
//   name: "React Summit 2026",
//   maxCapacity: 5,
//   attendees: [
//     {
//       id: 1,
//       name: "Shekar",
//       role: "Speaker",
//       isCheckedIn: true,
//       isVIP: true,
//     },
//     {
//       id: 2,
//       name: "Ashish",
//       role: "Attendee",
//       isCheckedIn: false,
//       isVIP: false,
//     },
//     {
//       id: 3,
//       name: "Poorvi",
//       role: "Volunteer",
//       isCheckedIn: true,
//       isVIP: false,
//     },
//     {
//       id: 4,
//       name: "Kirti",
//       role: "Speaker",
//       isCheckedIn: false,
//       isVIP: true,
//     },
//     {
//       id: 5,
//       name: "Sakshi",
//       role: "Attendee",
//       isCheckedIn: true,
//       isVIP: false,
//     },
//   ],
// };


// function ParticipantCard({ name, role, isVIP, isCheckedIn }) {
//   return (
//     <div className="card">
//       <h3>
//         {name}
//         {isVIP && <span className="vip-badge"> ⭐ VIP</span>}
//       </h3>

//       <p>Role: {role}</p>

//       <p className={isCheckedIn ? "checked-in" : "not-arrived"}>
//         {isCheckedIn ? "🟢 Checked In" : "🔴 Not Arrived"}
//       </p>
//     </div>
//   );
// }


// export default function Home() {
//   const isAtCapacity =
//     conferenceData.attendees.length > conferenceData.maxCapacity;

//   return (
//     <div className="app">
//       <h1>{conferenceData.name} Dashboard</h1>

      
//       <p><strong>Total Attendees: {conferenceData.attendees.length}</strong></p>
      
//       {isAtCapacity && (
//         <div className="warning">
//           Warning: Event is at capacity!
//         </div>
//       )}


//       <div className="attendee-list">
//         {conferenceData.attendees.map((attendee) => (
//           <ParticipantCard
//             key={attendee.id}
//             {...attendee}
//           />
//         ))}
//       </div>
//     </div>
//   );
// }
 
// import State from "./State"
// export default function Home()
// {
//   return (
//     <div>
//       <State />
//     </div>
//   )
// }

// import State from "./State";

// export default function Home() {
//   return (
//     <main>
//       <State />
//     </main>
//   );
// }


// import FetchData from "./fetchData";
// export default function Home() {
//   return (
//     <div>
//       <FetchData />
//     </div>
//   )
// }



"use client";

import { useState } from "react";

export default function Home() {
  const [activeTab, setActiveTab] = useState("About");

  return (
    <main>
      <nav className="navbar">
        <h2>MyPortfolio</h2>
        <div>
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <section className="hero" id="home">
        <div>
          <p className="welcome">WELCOME TO MY PORTFOLIO</p>
          <h1>Hello, I'm <span>Aishwarya</span></h1>
          <h2>Student | Web Developer</h2>
          <a className="btn" href="#contact">Contact Me</a>
        </div>

        <div className="profile">
          <div className="avatar">A</div>
        </div>
      </section>

      <section className="section" id="about">
        <h2>About Me</h2>
        <p>
          I am a college student interested in web development
          and software development.
        </p>
      </section>

      <section className="section skills" id="skills">
        <h2>My Skills</h2>
        <div className="cards">
          <div className="card">HTML</div>
          <div className="card">CSS</div>
          <div className="card">JavaScript</div>
          <div className="card">Java</div>
          <div className="card">C Programming</div>
        </div>
      </section>

      <section className="section" id="projects">
        <h2>My Projects</h2>
        <div className="cards">
          <div className="project-card">
            <h3>UPI Scam Reporting Portal</h3>
            <p>A website to report and manage UPI fraud complaints.</p>
          </div>

          <div className="project-card">
            <h3>Gemini Chatbot</h3>
            <p>An AI chatbot project using the Gemini API.</p>
          </div>

          
        </div>
      </section>

      <section className="section contact" id="contact">
        <h2>Contact Me</h2>
        <p>Email: aishwarya@gmail.com</p>
        <p>GitHub: https://github.com/aishwarya</p>
        <p>LinkedIn: https://linkedin.com/in/aishwarya</p>
      </section>

      <footer>
        <p>© 2026 Aishwarya | My Portfolio</p>
      </footer>
    </main>
  );
}
