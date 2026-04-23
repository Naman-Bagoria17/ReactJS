// // print hello on the click of button
// function App() {
//   // return "Hello from jsx"
//   // return <h1>HELLO FROM JSX</h1>
//   var user = "naman"
//   const abc = () => {//arrow function
//      console.log("Hello")
//   }
//   return <div>
//     <h1>username is {user}</h1>
//     <button onClick={abc}>Change User</button>
//   </div>
// }
// export default App 
// //App() ko export krdiya


// // change the username on the click of button
// import React from 'react';

// const App = () => {
//   var user = "Naman";
//   const changeUser = () => {
//     user="me"
//   }
//   return (
//     <div>
//       <h1>Username is {user}</h1>
//       <button onClick={changeUser}>Change User</button>
//     </div>
//   );
// };
// export default App;

//ab yaar maine sirf button click pe user change kiya. Isse frontend pe koi change ni hua. So react kya kehta jo aapko kaam krwana hai vo mujhse bolo. Agr khud hoshiyaar bnoge to mai kuchh ni krunga. Means jb aap react ke saath kaam kr rahe ho to aap Real DOM se direct interact ni kr sakte. You have to just tell react what to do (declarative approach). Baaki kaam react khud kr lega using Virtual DOM.

// So for change in the front end I have to use-> useState() hook
// Example:
// const [state, setState] = useState(initialState);
// state holds the current state value, and setState is used to update it. 
//like const [cnt,setCnt]=useState(0). If we do inside the button onclick={()=>setCnt(cnt+1)}, then for every click on the button 'cnt' increments on the frontend.

// useState returns a state variable and a setter function. The setter updates the state and causes React to re - render the component. State should not be mutated directly.

// // //Live counter
// import React, { useState } from 'react';
// const App = () => {
//  //cnt is the readable element and setCnt is the setter function.
//   const [cnt, setCnt] = useState(0);
//   return (
//     <div>
//       <h1>Counter: {cnt}</h1>
//       <button onClick={() => { setCnt(cnt + 1) }}>Increment cnt</button>
//     </div>
//   );
// };
// export default App;


// // change the username ON THE FRONTEND on the click of button
// import React, { useState } from 'react';
// const App = () => {
//   const [user, change] = useState("Lobo");
//   const [i, incI] = useState(0);
//   return (
//     <div>
//       <h1>User{i} is {user}</h1>
//       <button onClick={function () {
//         if (i == 0) change("David")
//         else change("Lobo")
//         incI((i + 1) % 2)
//       }}>Change User</button>
//     </div>
//   );
// };
// export default App;


// // Now setup the tailwand.config.js
// import React from 'react';
// const App = () => {
//   return (
//     <div>
//       <h2 className="text-5xl bg-black text-gray-500 border-2 border-gray-500">hello people</h2>
//     </div>
//   );
// };
// export default App;


// import React from 'react';
// const App = () => {
//   return (
//     <div>
//           <h2>Hello people!</h2>
//           <h2>How are you?</h2>
//     </div>
//   );
// };
// export default App;


// //-------------Forms----------------
// import React from 'react';
// // import 'bootstrap/dist/css/bootstrap.min.css';
// const App = () => {
//   // ------default browser behaviours or default event handlers------
//   // Clicking a link (<a>) usually navigates to a new page.
//   // Submitting a form usually reloads the page and sends data to a server.
//   // Right-clicking shows the context menu.
//   // the e stands for event. It’s a common convention in JavaScript and React to name the first parameter of an event handler function as e or event.
//   // What is e exactly?
//   // e is the event object that gets passed automatically by the browser when the event happens.
//   // It contains useful information about the event, like which element triggered it, what type of event it was, and more.
//   // For onChange, it typically contains details about the change in an input element (like an input box, dropdown, checkbox, etc.).
//   // Pressing a key is also an event that might trigger a default browser action.
//   const submitHandler = (e) => {
//     e.preventDefault()//this will prevent the default behaviour of event from happening 
//     console.log("Response Recorded.")
//     e.target.reset()//clear the form. e.target means the form itself(who triggered the event).
//   }
//   return (
//     <div>
//       <form onSubmit={(e) => {
//         submitHandler(e)
//       }}>
//         {/* this is bootstrap */}
//         {/* <input className='fs-4 px-4 rounded py-3 m-5' type="text" placeholder='username' />
//         <button className='fs-4 px-4 text-white py-3 m-5 fw-semibold bg-success rounded'>Submit</button> */}
//         {/* this is tailwind */}
//         <input className="text-lg px-4 py-3 m-5 rounded border-2 border-black" type="text" placeholder="username" />
//         <button className="text-lg px-4 py-3 m-5 rounded font-semibold bg-green-600 text-white">Submit</button>
//       </form>
//     </div>
//   );
// };
// export default App;


//yr uper mai firse Direct DOM ke saath interact kr raha tha qki mai khud form me kuchh likh ke submit kr raha tha. Mujhe ye kaam(likhne + submit krne ka) React se krwana chahiye. So lets see how to do this with react.
// ---------TWO WAY BINDING------
// e refers to the event triggered.
// e.target refers to the DOM element that triggered the event (e.g., an <input> element).
// e.target.value gets the current value of the element that triggered the event. For example, if you type "hello" into an input field, e.target.value will be "hello" because the input field is the element that triggered the event.

// **Two-way binding** means that the UI (usually form inputs) and the component state are kept in sync both directions:
// - When the user types something in the input, the **state updates** to reflect that.
// - When the state updates programmatically, the **input value updates** to reflect the new state.
//So we are not directly saying that what user types goes into input value. Instead, we are saying that what user types goes into username state and then that username state is rendered inside the input value. So this allows React to control the input value.
// This keeps the component’s state and UI in harmony.

// import React, { useState } from 'react';
// const App = () => {
//   const [username, setUsername] = useState('')
//   const submitHandler = (e) => {
//     e.preventDefault();
//     console.log("Response recorded!")
//     setUsername('')
//   }
//   return (
//     <div>
//       <form onSubmit={(e) => {
//         submitHandler(e);
//       }}>
//         <input
//           //two way binding
//           // - `value={username}` means **the input value always reflects the `username` state**.
//           // - `onChange={(e) => setUsername(e.target.value)}` means **when the user types, we update the `username` state**.
//           value={username}
//           onChange={(e) => {
//             //ye setUsername will update the username and thats the value inside input tag.
//             setUsername(e.target.value)
//           }}
//           required className="text-lg px-4 py-3 m-5 rounded" type="text" placeholder="username" />
//         <button className="text-lg px-4 py-3 m-5 text-white font-semibold bg-green-600 rounded">Submit</button>
//       </form>
//     </div>
//   );
// };
// export default App;


//---------COMPONENTS---------
// Reusability: Write once, use everywhere. For eg: see amazon website. The same product cards are used thousands of time. Its just that they contain different images, prices, names, etc. So we can say that the card is a component.
// Modularity: Break UI into manageable parts which enables us to work on different parts of the website independently.
// Maintainability: Easier to update and fix as components are isolated.
// Separation of Concerns: Isolate logic and UI. e.g., a useUsers() hook handles fetching data which is the logic part while a UserList component which uses useUsers() hook only renders the UI.
// Composition: Build complex UIs from simple blocks. e.g., a Navbar component can be composed of smaller components like Logo, NavigationLinks, and SearchBar.
// State & Props: Manage dynamic data and communication. e.g., a UserProfile component can receive user data via props and manage its own local state for things like edit mode.
// Team Collaboration: Work on parts independently. e.g., in a team, one developer can work on the Navbar component while another works on the Footer component without interfering with each other.

// import React from 'react';
// import Navbar from './components/Navbar';
// import Footer from './components/Footer';
// const App = () => {
//   return (
//     <>
//       <Navbar />
//       <Footer/>
//     </>
//   );
// };
// export default App;


// // --------props-----------(basic)
// import React from 'react';
// import Card from './components/Card';

// const App = () => {
//   return (
//     <div>
//       {/*in JSX, {} tell react that we are going to “switch from HTML to JavaScript mode.” and you means react needs to evaluate the expression inside {} and render its result.*/}
//       {/* ye ek html property ki tarah likha hai thats why we call it props. */}
//       <Card a='Ethan' />
//       <Card a='Jacob' b={15} />
//       <Card a='Michael' />
//     </div>
//   );
// };

// export default App;


// // -----------advanced-1------
// import React from 'react';
// import Card from './components/Card';

// const App = () => {
//   return (
//     <>
//       <div className='px-5 py-5 flex gap-5'>
//         <Card fname="Jacob" lname="Smith" city="New York" age="25" />
//         <Card fname="Michael" lname="Johnson" city="Los Angeles" age="30" />
//         <Card fname="Emily" lname="Davis" city="Chicago" age="28" />
//         <Card fname="William" lname="Brown" city="Houston" age="35" />
//         <Card fname="Olivia" lname="Wilson" city="Phoenix" age="22" />
//       </div>
//     </>
//   );
// };
// export default App;


// // -----------advanced-2------
// import React from 'react';
// import Card from './components/Card';

// const App = () => {
//   const users=[
//     {
//       "fname": "Aarav",
//       "lname": "Sharma",
//       "profile_photo": "https://ui-avatars.com/api/?name=Aarav+Sharma&background=0D8ABC&color=fff",
//       "age": 26,
//       "profession": "Software Developer",
//       "city": "Bengaluru"
//     },
//     {
//       "fname": "Priya",
//       "lname": "Verma",
//       "profile_photo": "https://ui-avatars.com/api/?name=Priya+Verma&background=FF5733&color=fff",
//       "age": 30,
//       "profession": "UX Designer",
//       "city": "Mumbai"
//     },
//     {
//       "fname": "Rohan",
//       "lname": "Mehta",
//       "profile_photo": "https://ui-avatars.com/api/?name=Rohan+Mehta&background=28A745&color=fff",
//       "age": 28,
//       "profession": "Marketing Executive",
//       "city": "Delhi"
//     },
//     {
//       "fname": "Sneha",
//       "lname": "Patel",
//       "profile_photo": "https://ui-avatars.com/api/?name=Sneha+Patel&background=6F42C1&color=fff",
//       "age": 24,
//       "profession": "Data Analyst",
//       "city": "Ahmedabad"
//     },
//     {
//       "fname": "Aditya",
//       "lname": "Reddy",
//       "profile_photo": "https://ui-avatars.com/api/?name=Aditya+Reddy&background=FD7E14&color=fff",
//       "age": 31,
//       "profession": "Civil Engineer",
//       "city": "Hyderabad"
//     }
//   ]
//   return (
//     <>
//       <div className='p-5'>
//         {/* <Card /> → one JSX element (like a component) */}
//         {/* [<Card />, <Card />] → a JavaScript array of JSX elements */}
//         {/* { [<Card />, <Card />] } → JSX expression (React will render this array) */}
//         {/* map() returns a JavaScript array of JSX elements (multiple <Card /> components) */}
//         {/* {} is just used to run JavaScript expressions(not statements) inside JSX file and show the result */}
//         {/* Important: {} is NOT only for arrays — it works for any JavaScript (variables, functions, conditions, etc.) */}
//         {/* Remember that each Card component is a JSX element which can be displayed in the browser. */}
//         {users.map(function (ele,idx) {
//           return <Card key={idx} fname={ele.fname} lname={ele.lname} age={ele.age} profile_photo={ele.profile_photo} profession={ele.profession} city={ele.city} />
//         })}
//     </div>
//     </>
//   );
// };
// export default App;


// //----------Props drilling---------
// // Props drilling happens when you pass props through many intermediate components, even though only a deeply nested component actually needs them.
// import React from 'react';
// import Ex from './components/Ex';

// const App = () => {
//   return (
//     <div>
//       <Ex name="Naman"/>
//     </div>
//   );
// };

// export default App;


// //-----------Integrating API(axios)-----------
// //backend se jb frontend pr data lana hota hai,  APIs are commonly used to fetch data from a server and display it on a website without needing to reload the page. Axios help us to fetch data from APIs. It is very similar to fetch API but with more features and better error handling.
// // So its like backend->APIs-> axios->Frontend

// import React, { useState } from 'react';
// import axios from 'axios';

// const App = () => {
//   //call API and get the data
//   //* Why you see "Promise pending": The request has been sent, but... The response hasn't been received yet. Because axios.get se jo data aa raha tha, that was asynchronous because the network request takes time to complete. So vo promises ki form me aayega. So agr data ni hoga, control pehli line ko chhodke aage badh jayega because JavaScript is non-blocking and continues executing the next lines of code without waiting.
// //  So, the promise is still pending. axios.get() returns a Promise immediately, even before the HTTP request finishes.

// // promises 3 tarike se kaam krte hai. Lets say I promised somone for a pizza treat. If i fulfil that Then promise is 'resolved' and us bande ko data mil jayega. Agr mai palat gya then promise ho jayega 'reject'. Aur agr mai roz bol raha hu are koi ni kl khiladuga, then promise is 'pending'. The Promise will eventually settle to either: 'fulfilled' (success), containing the response data, or 'rejected' (failure), containing an error. 
  
// //async, await se jb tk data ni ayega tb tk control line 7 pe hi ruka rahega.

//   const [data, setData] = useState([]);
//   const getData = async () => {
//     const response = await axios.get('https://picsum.photos/v2/list?page=2&limit=10');
//     setData(response.data);
//   }
//   return (
//     <div className='p-5'>
//       <button
//         onClick={() => {
//           getData()
//         }}
//         className='bg-red-600 text-white font-semibold text-2xl px-5 py-3 rounded'
//       >
//         Get Data
//       </button>

//       <div className='p-5 mt-5 bg-blue-900'>
//         {data.map(function (ele, idx) {
//           return (
//             <div
//               key={idx}
//               className='bg-gray-100 text-black flex items-center justify-between w-full px-3 py-3 rounded mb-3'
//             >
//               <img className='h-40' src={ele.download_url} alt="" />
//               <h2 className='p-4'>{ele.author}</h2>
//             </div>
//           );
//         })}
//       </div>
//     </div>
//   );
// };
// export default App;


//--------------yr uper data button ke click pe aaraha tha. Mai chahta hu data automatically apne aap aa jaye.--------
// When React runs your app, there are two key stacks (execution contexts) at play:
// Main Stack:
// This is the normal, synchronous JavaScript call stack where React executes your component’s render functions and hook calls.
// Everything that directly returns JSX and runs hooks happens here.
// This stack must finish quickly to keep the UI responsive.
// Side Stack:
// After the main stack completes rendering, React schedules side effects (things that affect outside React or are asynchronous) to run on a separate queue, which we call the “side stack.”
// These include API calling,network requests, timers, subscriptions, or any DOM manipulations done outside React’s render flow.
// This separation prevents blocking the UI and improves performance.
//Steps:----
/*
--Component renders
React calls your component function.
JSX is returned.
Hooks like useState and useEffect are called.
✅ This all runs on the Main Stack.

--DOM is updated
React updates the real UI in the browser based on the returned JSX.
✅ Still part of the Main Stack.

--React schedules useEffect
After the render/DOM update, React puts your useEffect callback in a queue to run later.
⏳ It does not run during render.
✅ Moved to the Side Stack.

--useEffect runs
React now executes the useEffect code (e.g., fetch data, start timer, etc.).
If there's a cleanup function, it runs before the next effect or unmount.
✅ Happens on the Side Stack, after rendering.
*/

// import React, { useState } from 'react';
// import 'bootstrap/dist/css/bootstrap.min.css';
// import axios from 'axios';
// import { useEffect } from 'react';

// const App = () => {
//   const [data, setData] = useState([]);
//   const getData = async () => {
//     const response = await axios.get('https://picsum.photos/v2/list?page=2&limit=10');
//     setData(response.data);
//   }
//   //So ab ye API calling ka kaam side me chlta rahega useEffect ki help se.
//   //useEffect decides aapka element kb tk hai (lifecycle), kb implement hoga, kitni baar chlega. Aur bhi bhot kaam hote hai iske.
//   useEffect(() => {
//     getData()
//   }, [])
  
//   return (
//     <div className='p-5'>
//       <div className='p-5 mt-5 bg-dark'>
//         {data.map(function (ele,idx) {
//           return <div key={idx} className="bg-light text-black d-flex align-items-center justify-content-between w-100 px-3 py-3 rounded mb-3">
//             <img style={{ height: '10rem' }} src={ele.download_url} alt="" />
//             <h2 className='p-4'>{ele.author}</h2>
//           </div>
//         })}
//       </div>
//     </div>
//   );
// };

// export default App;


// // -----------React Router DOM------------
// // react ke andar jo routing hai(ek page se dusre page pe jaana ) this is not in-built.So we have to use a external library-> react router dom.
// //Make pages folder in src and make some pages in it.
// //react-router-dom helps React by adding navigation and page-like structure to your app (something React doesn't handle by default).
// // react-router-dom is a popular routing library for React that allows you to build single-page applications (SPAs) with navigation, dynamic route matching, and nested routes — all without refreshing the page.
// //React apps usually load a single HTML page, and react-router-dom manages changes in the URL and view without reloading the page.
// // Without it: You’d need to manually show/hide components based on some state
// // With it: You get URL-based navigation like /about, /users/1 etc.
// //When users click a link or navigate using browser buttons (back/forward), react-router-dom updates the React component tree and URL to match.
// //You can build complex apps with deeply nested views and dynamic paths (e.g., /users/:id/posts/:postId).

// //after installing react-router-dom, we have to wrap the 'App' with browser router.
// /*
//   BrowserRouter is a component from React Router (a popular routing library for React)
//   that enables client-side routing using the browser’s History API.

//   Why we wrap <App /> in <BrowserRouter>:
//   - It allows all components inside the app to use routing features like:
//     - <Route> for defining paths and components.
//     - <Link> or useNavigate() for navigation.
//     - URL changes without full page reloads (Single Page Application behavior).
// */
// import React from 'react';
// import { Route, Routes } from 'react-router-dom';
// import 'bootstrap/dist/css/bootstrap.min.css';
// import About from './pages/About';
// import Contact from './pages/Contact';
// import Home from './pages/Home';
// import Product from './pages/Product';
// import Header from './components/Header';
// const App = () => {
//   return (
//     // make this Header component.
//     <div>
//       <Header/>
//       <Routes>
//         {/* //jb mai apne url me /about hit krunga then I will be at About page. */}
//         <Route path='/about' element={<About/>} />
//         <Route path='/contact' element={<Contact/>} />
//         <Route path='/' element={<Home/>} />
//         <Route path='/product' element={<Product/>} />
//       </Routes>
//     </div>
//   );
// };
// export default App;


// --------------------CONTEXT-API(reading comments and navigating through files is important in this part for understanding----------------------
//  The Context API in React lets you share data across components without passing props manually at every level.
// It helps manage global state in a React app efficiently.
// Three main steps: 1) Create Context, 2) Provide Context, 3) Consume Context.
// Real-Life Example: Imagine a house 🏠 with rooms (components) where Wi-Fi 📶 is set once at the router (Provider) and all rooms access it without needing the password each time (no prop drilling).

import React, { useContext } from 'react';
import Header from './components_context/Header';
import Footer from './components_context/Footer';
import Section from './components_context/Section';
import UserContext, { DataContext } from './context/UserContext';

const App = () => {
  //first make a context folder, inside it UserContext.jsx.
  //Now I want to send data from App.jsx to all its children. So I will use DataContext.

  const data = useContext(DataContext)//Consuming context
  return (
    <div>
      <h1>This is App, the child of UserContext i.e. wrapped inside it.</h1>
      <h1>This is the data I got from UserContext-----{data.username}</h1>
      <Header></Header>
      <Footer></Footer>
      <Section> </Section>
    </div>
  );
};

export default App;