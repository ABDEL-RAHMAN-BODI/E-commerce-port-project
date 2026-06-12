import React from 'react'
import { Link } from 'react-router-dom'

export default function ProductsCard({product}) {
  return <>
  <div className="floating-box rounded-lg p-4 bg-white flex flex-col justify-between"> 

                <div className="w-full aspect-square overflow-hidden rounded-md mb-3 flex items-center justify-center bg-gray-50">
                  <img src={product.image} alt={product.name} className="max-w-full max-h-full object-contain"/>
                    
                </div>
                <h2 className="text-lg font-bold text-black">{product.name}</h2>
                    <p className="text-xl font-bold text-gray-800 ">${product.price.toFixed(2)}</p>
                    <div className="mt-4">
                      <Link to={`/product/${product.id}`} className="bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600 transition-colors text-center">
                        View Details
                      </Link>
                      <button className="bg-green-500 text-white py-2 px-4 rounded hover:bg-green-600 transition-colors ml-3 text-center mt-2 cursor-pointer">
                        Add to Cart
                      </button>
                    </div>
              </div>
  </>
}
