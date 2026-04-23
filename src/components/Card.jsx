// // ------basic------------
// import React from 'react';

// const Card = (props) => {
//     console.log(props.a);
//     return (
//       <div>
//             <h1 className='text-2xl'>Username is ---- {props.a} and age is {props.b}</h1>
//       </div>
//     );
// };
// export default Card;

// ---------advanced-1--------
// import React from 'react';

// const Card = (props) => {
//   return (
//     <div className="bg-white text-black inline-block p-5 text-center rounded-lg">
//       <img
//         width="128"
//         height="128"
//         className="rounded-full mb-3"
//         src={`https://ui-avatars.com/api/?name=${props.fname}+${props.lname}&background=random&color=000`}
//         alt=""
//       />
//       <h1 className="text-lg font-semibold mb-4">
//         {props.fname} {props.lname}, {props.age}
//       </h1>
//       <h2 className="text-lg">{props.city}</h2>
//       <button className="mt-5 text-white px-4 py-2 rounded-md font-medium bg-[crimson]">
//         Add Friend
//       </button>
//     </div>
//   );
// };

// export default Card;



// //-------advanced-2----------
// import React from 'react';

// const Card = (props) => {
//   return (
//     <div className='mr-5 mb-5 bg-white text-black inline-block p-5 text-center rounded'>
//       <img width="128" height="128" className='rounded-full mb-3 block mx-auto' src={props.profile_photo} alt="" />
//       <h1 className='text-2xl font-semibold mb-4'>{props.fname} {props.lname}, {props.age}</h1>
//       <h5 className='text-blue-500'>{props.profession}</h5>
//       <h2 className='text-lg'>{props.city}</h2>
//       <button className='mt-5 text-white px-4 py-2 rounded font-medium bg-[crimson]'>Add Friend</button>
//     </div>
//   );
// };

// export default Card;