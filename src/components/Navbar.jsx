import React from 'react';
import NavbarPart2 from './NavbarPart2';

const Navbar = () => {
  return (
    <>
      <nav className='bg-sky-800 flex px-5 py-3 items-center justify-between'>
        <h2 className='text-4xl'>Naman</h2>
        <NavbarPart2 />
      </nav>
    </>
  );
};

export default Navbar;