import React, { useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { motion, AnimatePresence } from 'framer-motion';
import { Dish } from '../types/dish';
import './DishCard.css';

interface DishCardProps {
  dish: Dish;
}

const DishCard: React.FC<DishCardProps> = ({ dish }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const toggleExpanded = () => {
    setIsExpanded(!isExpanded);
  };

  return (
    <motion.div 
      className="dish-card"
      whileHover={{ 
        scale: 1.02,
        boxShadow: "0 20px 40px rgba(0,0,0,0.3)"
      }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >
      {/* 3D Food Model */}
      <div className="food-model-container">
        <Canvas camera={{ position: [0, 0, 3], fov: 60 }}>
          <ambientLight intensity={0.6} />
          <pointLight position={[10, 10, 10]} intensity={1} />
          <mesh>
            <boxGeometry args={[1, 1, 1]} />
            <meshStandardMaterial 
              color={dish.color} 
              roughness={0.3}
              metalness={0.1}
            />
          </mesh>
        </Canvas>
      </div>

      {/* Dish Header */}
      <div className="dish-header" onClick={toggleExpanded}>
        <h3 className="dish-name">{dish.name}</h3>
        <motion.div 
          className="expand-icon"
          animate={{ rotate: isExpanded ? 180 : 0 }}
          transition={{ duration: 0.3 }}
        >
          ▼
        </motion.div>
      </div>

      {/* Expandable Content */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            className="dish-content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
          >
            {/* Description */}
            <div className="content-section">
              <h4>Description</h4>
              <p>{dish.description}</p>
            </div>

            {/* Ingredients */}
            <div className="content-section">
              <h4>Ingredients</h4>
              <ul>
                {dish.ingredients.map((ingredient, index) => (
                  <li key={index}>{ingredient}</li>
                ))}
              </ul>
            </div>

            {/* Recipe Steps */}
            <div className="content-section">
              <h4>Recipe</h4>
              <ol>
                {dish.recipe.map((step, index) => (
                  <li key={index}>{step}</li>
                ))}
              </ol>
            </div>

            {/* History */}
            <div className="content-section">
              <h4>History</h4>
              <p>{dish.history}</p>
            </div>

            {/* Cultural Significance */}
            <div className="content-section">
              <h4>Cultural Significance</h4>
              <p>{dish.culturalSignificance}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default DishCard;
