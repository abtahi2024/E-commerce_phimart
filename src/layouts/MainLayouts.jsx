import React from 'react';
import Navber from './Navber';
import { Outlet } from 'react-router';
import Footer from './Footer';

const MainLayouts = () => {
    return (
        <>
          <Navber></Navber>
          <Outlet></Outlet>
          <Footer></Footer>  
        </>
    );
};

export default MainLayouts;