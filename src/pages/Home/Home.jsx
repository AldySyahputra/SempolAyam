import React from 'react';
import Hero from '../../components/Hero/Hero';
import Product from '../../components/Product/Product';
import TopProduct from '../../components/TopProduct/TopProduct';
import Banner from '../../components/Banner/Banner';
import Testimonials from '../../components/Testimonials/Testimonials';

const Home = () => {
  return (
    <>
      <Hero />
      <Product />
      <TopProduct />
      <Banner />
      <Testimonials />
    </>
  );
};

export default Home;
