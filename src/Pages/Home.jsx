import React from 'react';

import HeroCarousel from '../components/Home/Carousel/HeroCarousel';
import Features from '../components/Features';
import Product from '../components/Products/Product';
import DiscountSection from '../components/Home/Discount/DiscountSection';
import Category from '../components/Home/Category/Category';



const Home = () => {
    return (
        <div>
           <HeroCarousel/>
           <Features></Features>
           <Category/>
           <Product></Product>
           <DiscountSection></DiscountSection>
        </div>
    );
};

export default Home;