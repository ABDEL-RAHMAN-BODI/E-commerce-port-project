import React from 'react'
import getProducts from '../Data/Products';
import { Link } from 'react-router-dom';
import ProductsCard from '../Components/ProductsCard';








export default function Home() {
const products = getProducts();  
  return <>
 <div>
        <div>
          <h1 className="text-center font-bold text-3xl mt-30">Welcome to Tech Hub</h1>
          <p className="text-xl text-center mt-1">Discover the latest in technology at Tech Hub!</p>
        </div>
        <div className="container mx-auto py-8 px-4">
          <h2 className="text-2xl font-semibold text-center my-7">Our Products</h2>
          
          
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {products.map((product) => (
              <ProductsCard key={product.id} product={product} />
            ))}     
          </div> 
        </div>
      </div> 
  </>
}



                