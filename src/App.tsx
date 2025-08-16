import React from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Stars } from '@react-three/drei';
import { motion } from 'framer-motion';
import DishCard from './components/DishCard';
import { singaporeanDishes } from './data/dishes';
import './App.css';

function App() {
  return (
    <div className="App">
      {/* Animated Title */}
      <motion.div 
        className="title-container"
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
      >
        <motion.h1 
          className="main-title"
          animate={{ 
            textShadow: [
              "0 0 20px #ff6b6b",
              "0 0 30px #4ecdc4", 
              "0 0 40px #45b7d1",
              "0 0 20px #ff6b6b"
            ]
          }}
          transition={{ 
            duration: 3, 
            repeat: Infinity, 
            ease: "easeInOut" 
          }}
        >
          Soul and Old Foods
        </motion.h1>
        <motion.p 
          className="subtitle"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
        >
          to be finalised by 15 aug 2026 and earn $$ if not it'd cost me usd$40/yr. 
          to add other recipes as well.
        </motion.p>
      </motion.div>

      {/* 3D Background */}
      <div className="canvas-container">
        <Canvas camera={{ position: [0, 0, 5], fov: 75 }}>
          <ambientLight intensity={0.5} />
          <pointLight position={[10, 10, 10]} />
          <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
          <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.5} />
        </Canvas>
      </div>

      {/* Dishes Grid */}
      <motion.div 
        className="dishes-grid"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
      >
        {singaporeanDishes.map((dish, index) => (
          <motion.div
            key={dish.id}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.5 + index * 0.2, duration: 0.8 }}
          >
            <DishCard dish={dish} />
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}

export default App;
