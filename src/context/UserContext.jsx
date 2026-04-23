import React, { createContext } from 'react';
export const DataContext = createContext();
const UserContext = ({ children }) => {
  const username = "Naman"
  //ab ye username ka data apne pure application me jitne bhi components bnege sb tk phonchana chahta hu. To mujhe pehle puri application ko wrap krna pdega UserContext se. Go to main.jsx.

  //Ab App ke andar jo bhi hai that is not visible, so agr aap App component ko dikhana chahte ho jo ki ab UserContext ka child hai. So aap yaha UserContext me props pass kr skte hai.
  //App is child visually, but UserContext(the parent wrapper) gets App through the special 'children' prop automatically passed by React.
  //React sends:
  // props = {
  //   children: <App />
  // }
  // to UserContext

  //Continuing with data passing->create components_context folder and import the files made in it in App. Ab mujhe ye username data sabhi components ko pass krna chahta hu. Pehle is file me uper DataContext bnao using createContext. Ab agr mai koi data is DataContext ke through pass krna chahta hu, to niche jo {children} tha use DataContext.Provider me daal do. Now I can use this username in children that is App.jsx and all its other child components.  
  const userData = {
    username: "Naman Bagoria",
    age: 69,
    city: "Jalandhar"
  }
  return (
    <div>
      <DataContext.Provider value={userData}>
        {children}
      </DataContext.Provider>
    </div>

    //   <div>
    //       <DataContext.Provider value={username}>
    //           {children}
    //       </DataContext.Provider>
    // </div>
    // <div>
    //     <h1>{children}</h1> 
    // </div>
  );
};

export default UserContext;