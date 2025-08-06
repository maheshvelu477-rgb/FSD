// function About(){
//     return(
//         <div>
//             <h1 className="text-4xl font-bold text-blue-600">About Leadify</h1>

//             <h3 className="">What is Leadify ?</h3>
//             <p>Leadify is a web application designed to showcase and honor great leader across history and culture.It allows users to explore profiles of influential individuals, view their achievements, read inspirational quotes, and  save their favorite leaders for later viewing.</p>

//             <h3>Mission & Vision</h3>
//             <p>Our mission is to inspire and educate people by providing easy access to the stories and achievements of world-renowed leaders.</p>
//             <p> We Believe that learning from the lives of role models can help shape better individuals and communities.</p>

//             <h3>Why ?</h3>
//             <p> Leadify was built to spread moticagtion and make leadership knowledge accessible to everyone.</p>

            // <h3>Technologies Used</h3>
            // <ul>
            //     <li><strong>React</strong>- for building the frontend Interface</li>
            //     <li><strong>Node.js + Express</strong>- for handling the backend API</li>
            //     <li><strong>Tailwind CSS / Bootstrap </strong>- for styling and responsive layout</li>
            //     <li><strong>LocalStorage</strong>- to store user favorites locally</li>
            //     <li><strong>Render</strong>- for deploying the backend</li>

            // </ul>

//             <h3> Creator Information</h3>
               
//                <p>This app was created by Umamaheswari S, a Passionate learner and developer. I'm exploring the world of full-stack developememt and building projects that are useful, educational, and fun. </p>
//                <p>Leadify is a redult of learning , dedication, and love for inspiration</p>


//             <h3>Contact / Feedback</h3>

//               <p>Have suggestions or questions ?
//                 Feel free to reach out at: <a href="mailto:leadify@app.com" className="text-blue-500 underline">Leadify@app.com</a></p>   

//         </div>
//     )

// }export default About;

import React, { useEffect, useState } from "react";

export default function About() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Trigger fade-in animation after mount
    setVisible(true);
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center p-6">
      <div
        className={`max-w-3xl bg-white rounded-lg shadow-lg p-8 transition-opacity duration-1000 ${
          visible ? "opacity-100" : "opacity-0"
        }`}
      >
        <h1 className="text-4xl font-bold mb-6 text-center text-gray-800">
          About Leadify
        </h1>

        {/* Image with hover scale & shadow */}
        <div className="mb-6 flex justify-center">
          <img
            src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=400&q=80"
            alt="Indian leader or symbolic"
            className="rounded-lg shadow-lg transform transition-transform duration-500 hover:scale-105"
          />
        </div>

        <p className="text-gray-700 text-lg leading-relaxed mb-6 transition-transform duration-500 hover:translate-y-[-4px]">
          Leadify is a simple React app designed to help users explore and learn
          about famous Indian leaders. You can search, favorite, and listen to
          information about each leader, all in one convenient place.
        </p>

        <h2 className="text-2xl font-semibold mb-3 text-gray-800">Features</h2>
        <ul className="list-disc list-inside text-gray-700 mb-6 space-y-2">
          {[
            "Browse and search among 50+ famous Indian leaders.",
            "Add leaders to your favorites for quick access.",
            "Listen to leader information with text-to-speech.",
            "User authentication with signup and login.",
            "Responsive UI built with React and Tailwind CSS.",
          ].map((item, idx) => (
            <li
              key={idx}
              className="transition-colors duration-300 hover:text-indigo-600 cursor-pointer"
            >
              {item}
            </li>
          ))}
        </ul>

        <h3 className="text-2xl font-semibold mb-3 text-gray-800 ">Technologies Used</h3>
            <ul>
                <li className="transition-colors duration-300 hover:text-indigo-600 cursor-pointer transition-transform duration-500 hover:translate-y-[-4px]"
                ><strong>React</strong>- for building the frontend Interface</li><br/>

                <li className="transition-colors duration-300 hover:text-indigo-600 cursor-pointer transition-transform duration-500 hover:translate-y-[-4px]"
                ><strong>Node.js + Express</strong>- for handling the backend API</li><br/>

                <li className="transition-colors duration-300 hover:text-indigo-600 cursor-pointer transition-transform duration-500 hover:translate-y-[-4px]"
                ><strong>Tailwind CSS / Bootstrap </strong>- for styling and responsive layout</li><br/>

                <li className="transition-colors duration-300 hover:text-indigo-600 cursor-pointertransition-transform duration-500 hover:translate-y-[-4px]"
                ><strong>LocalStorage</strong>- to store user favorites locally</li><br/>

                <li className="transition-colors duration-300 hover:text-indigo-600 cursor-pointer transition-transform duration-500 hover:translate-y-[-4px]"
                ><strong>Render</strong>- for deploying the backend</li><br/>

                <li className="transition-colors duration-300 hover:text-indigo-600 cursor-pointer transition-transform duration-500 hover:translate-y-[-4px]"
                ><strong>React Icons</strong>- for Heart, Microphone, Search</li><br/>

                <li className="transition-colors duration-300 hover:text-indigo-600 cursor-pointer transition-transform duration-500 hover:translate-y-[-4px]"
                ><strong>Customer Navigation</strong>- Simulated using page state instead of React Router</li><br/>

            </ul>


        <h2 className="text-2xl font-semibold mb-3 text-gray-800">About Me</h2>
        <p className="text-gray-700 text-lg leading-relaxed transition-transform duration-500 hover:translate-y-[-4px]">
          I’m passionate about coding and creating interactive web
          applications. This project helped me learn React hooks, state management,
          and front-end design. Thank you for visiting Leadify!
        </p>
      </div>
    </div>
  );
}
