import { Routes, Route } from 'react-router-dom';
import Home from './Pages/Home';
import Authentication from './Pages/Authentication';
import Checkout from './Pages/Checkout';
import Navbar from './Components/Navbar';
import ProductsCard from './Components/ProductsCard';


export default function App() {
  return <>
<div className="flex flex-col min-h-screen">
  <Navbar />
  
  
  
  <main className="flex-grow pt-24">
<Routes>
   <Route path="/products/:id" element={<ProductsCard />} />
   <Route path="/" element={<Home />} />
   <Route path="/auth" element={<Authentication />} />
   <Route path="/checkout" element={<Checkout />} />


  </Routes>
  


    
  </main>
  </div>
  </>
}
