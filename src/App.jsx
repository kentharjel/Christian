import React from 'react';
import Navbar from './components/Navbar'; // Adjust paths as needed
import Footer from './components/Footer';
import { Route, Routes } from 'react-router-dom';
import Home from './pages/Home';
import Engines from './pages/Engines';
import TiresAndWheels from './pages/Tires';
import Exhaust from './pages/Exhaust';
import Lighting from './pages/Lighting';
import Login from './pages/Login';
import Register from './pages/Register';
import AdminDashboard from './Admin';

function App() {
  return (
    <>
      <Navbar />

      {/* The 'main' tag with padding ensures your content doesn't 
          get covered by the fixed-top and fixed-bottom bars.
      */}
      <main style={{ paddingTop: '100px', paddingBottom: '80px', minHeight: '100vh' }}>
        <Routes>
          <Route path='/' element={<Home/>}/>
          <Route path='/engines' element={<Engines/>}/>
          <Route path='/tires' element={<TiresAndWheels/>}/>
          <Route path='/exhaust' element={<Exhaust/>}/>
          <Route path='/lighting' element={<Lighting/>}/>
          <Route path='/login' element={<Login/>}/>
          <Route path='/register' element={<Register/>}/>
          <Route path='/admin/*' element={<AdminDashboard/>}/>
        </Routes>
      </main>

      <Footer />
    </>
  );
}

export default App;