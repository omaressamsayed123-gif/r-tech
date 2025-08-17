import React from 'react';
import { motion } from 'framer-motion';

const Home = () => {
  return (
    <div style={{ textAlign: 'center', padding: '2rem' }}>
      <motion.img
        src="/airpods.png"
        alt="AirPods Pro 2"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1 }}
        style={{ width: '200px', marginBottom: '1rem' }}
      />
      <h2>White AirPods Pro 2 - 650 EGP</h2>
      <h2>Black AirPods Pro 2 - 750 EGP</h2>
    </div>
  );
};

export default Home;