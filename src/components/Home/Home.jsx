import React from 'react';
import LatestProducts from '../LatestProducts/LatestProducts';


const LatestProductsPromise = fetch("http://localhost:3000/latest-product").
then(res => res.json());

const Home = () => {
    return (
        <div>
            <h3 className='bg-primary'>Banner will be here</h3>
            <LatestProducts LatestProductsPromise={LatestProductsPromise}></LatestProducts>
        </div>
    );
};

export default Home;