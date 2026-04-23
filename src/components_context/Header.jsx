import React, { useContext } from 'react';
import { DataContext } from '../context/UserContext';

const Header = () => {
  const data = useContext(DataContext)//Consuming the context
  return (
    <div>
      <h1>Header</h1>
      <h1>This is the data I got from UserContext-----{data.age}</h1>
    </div>
  );
};

export default Header;