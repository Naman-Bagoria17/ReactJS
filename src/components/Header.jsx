import React from 'react';
import { Link } from 'react-router-dom';

const Header = () => {
  return (
    <div className="py-4 px-4 bg-sky-500 text-white flex items-center justify-between">
      <h2 className="text-2xl m-0">Naman <input type="text" className='text-xl' /></h2>
      {/* Anchor tags se jaise app pages pe shift kr rahe ho, page reload ho raha hai. Hume isse bhi bachna hai */}
      {/* <div className="flex gap-3">
        <a className="text-3xl text-white underline mr-3" href="/">Home</a>
        <a className="text-3xl text-white underline mr-3" href="/about">About</a>
        <a className="text-3xl text-white underline mr-3" href="/contact">Contact</a>
        <a className="text-3xl text-white underline" href="/product">Product</a>
      </div> */}
      <div className='flex gap-5 text-3xl underline'>
        <Link className="text-white mr-3" to='/'>Home</Link>
        <Link className="text-white mr-3" to='/about'>About</Link>
        <Link className="text-white mr-3" to='/product'>Product</Link>
        <Link className="text-white mr-3" to='/contact'>Contact</Link>
      </div>
    </div>
  );
};

export default Header;