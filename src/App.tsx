// import React from 'react';
// import { BrowserRouter, Routes, Route } from 'react-router-dom';
// import { ToastContainer } from 'react-toastify';
// import 'react-toastify/dist/ReactToastify.css';

// import Dashboard from './pages/Dashboard';
// import Products from './pages/Products';
// import Orders from './pages/Orders';
// import Customers from './pages/Customers';
// import Analytics from './pages/Analytics';
// import Settings from './pages/Settings';
// import Inventory from './pages/Inventory';
// import Login from './pages/Login';
// import FunnyProposal from './pages/FunnyProposal';
// import MainLayout from './layouts/MainLayout';
// import AuthLayout from './layouts/AuthLayout';

// function App() {
//   return (
//     <>
//       <BrowserRouter>
//         <Routes>
//           <Route path="/login" element={
//             <AuthLayout>
//               <Login />
//             </AuthLayout>
//           } />
//           <Route path="/" element={<MainLayout />}>
//             <Route index element={<Dashboard />} />
//             <Route path="products" element={<Products />} />
//             <Route path="orders" element={<Orders />} />
//             <Route path="customers" element={<Customers />} />
//             <Route path="analytics" element={<Analytics />} />
//             <Route path="inventory" element={<Inventory />} />
//             <Route path="settings" element={<Settings />} />
//           </Route>
//         </Routes>
//         <Route path="/proposal" element={<FunnyProposal />} />
//       </BrowserRouter>
//       <ToastContainer position="top-right" theme="colored" />
//     </>
//   );
// }

// export default App;


import React, { useState } from "react";

// Dice3D.jsx with Tailwind CSS and natural random rotation before result
export default function Dice3D() {
  const [value, setValue] = useState(1);
  const [rotation, setRotation] = useState({ x: 0, y: 0 });
  const size = 100;
  const half = size / 2;

  const faceRotations = {
    1: { x: 0, y: 0 },
    2: { x: -90, y: 0 },
    3: { x: 0, y: -90 },
    4: { x: 180, y: -90 },
    5: { x: 90, y: -90 },
    6: { x: 0, y: 180 },
  };

  function roll() {
    const v = Math.floor(Math.random() * 6) + 1;
    setValue(v);

    // Step 1: set a quick random orientation for shake effect
    const tempX = Math.floor(Math.random() * 720) - 360;
    const tempY = Math.floor(Math.random() * 720) - 360;
    setRotation({ x: tempX, y: tempY });

    // Step 2: after short delay, set to the actual target orientation + spins
    setTimeout(() => {
      const spinsX = 360 * (2 + Math.floor(Math.random() * 2));
      const spinsY = 360 * (2 + Math.floor(Math.random() * 2));
      const target = faceRotations[v];
      setRotation({ x: target.x + spinsX, y: target.y + spinsY });
    }, 500);
  }

  const cubeStyle = {
    width: `${size}px`,
    height: `${size}px`,
    transform: `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)`,
  };

  return (
    <div className="flex flex-col items-center gap-4 mt-5">
      <div className="[perspective:600px] w-[100px] h-[100px]">
        <div
          className="relative [transform-style:preserve-3d] transition-transform duration-1000 ease-in-out"
          style={cubeStyle}
        >
          <div className="absolute flex items-center justify-center rounded-md shadow-inner bg-gradient-to-b from-white to-gray-200" style={{width:size, height:size, transform:`rotateY(0deg) translateZ(${half}px)`}}>{renderPips(1)}</div>
          <div className="absolute flex items-center justify-center rounded-md shadow-inner bg-gradient-to-b from-white to-gray-200" style={{width:size, height:size, transform:`rotateY(180deg) translateZ(${half}px)`}}>{renderPips(6)}</div>
          <div className="absolute flex items-center justify-center rounded-md shadow-inner bg-gradient-to-b from-white to-gray-200" style={{width:size, height:size, transform:`rotateY(90deg) translateZ(${half}px)`}}>{renderPips(3)}</div>
          <div className="absolute flex items-center justify-center rounded-md shadow-inner bg-gradient-to-b from-white to-gray-200" style={{width:size, height:size, transform:`rotateY(-90deg) translateZ(${half}px)`}}>{renderPips(4)}</div>
          <div className="absolute flex items-center justify-center rounded-md shadow-inner bg-gradient-to-b from-white to-gray-200" style={{width:size, height:size, transform:`rotateX(90deg) translateZ(${half}px)`}}>{renderPips(2)}</div>
          <div className="absolute flex items-center justify-center rounded-md shadow-inner bg-gradient-to-b from-white to-gray-200" style={{width:size, height:size, transform:`rotateX(-90deg) translateZ(${half}px)`}}>{renderPips(5)}</div>
        </div>
      </div>

      <div className="font-semibold">Value: <strong>{value}</strong></div>
      <button
        className="bg-gray-900 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-gray-800 active:translate-y-[1px]"
        onClick={roll}
      >
        Roll
      </button>
    </div>
  );
}

function renderPips(face) {
  const patterns = {
    1: [0,0,0,0,1,0,0,0,0],
    2: [1,0,0,0,0,0,0,0,1],
    3: [1,0,0,0,1,0,0,0,1],
    4: [1,0,1,0,0,0,1,0,1],
    5: [1,0,1,0,1,0,1,0,1],
    6: [1,0,1,1,0,1,1,0,1],
  };
  return (
    <div className="grid grid-cols-3 grid-rows-3 w-4/5 h-4/5 gap-1">
      {patterns[face].map((v,i) => (
        <div key={i} className="flex items-center justify-center">
          {v ? <span className="w-2.5 h-2.5 rounded-full bg-black" /> : null}
        </div>
      ))}
    </div>
  );
}
