// src/components/hero.js
import React from 'react';

const HeroSection = () => {
  return (
    <div className="bg-light text-center py-5">
      <h1 className="display-4 fw-bold">Welcome to FitFusion</h1>
      <p className="lead">Your AI-driven fitness & wellness companion</p>
      <a href="#workout" className="btn btn-primary btn-lg mt-3">Start Your Journey</a>
    </div>
  );
};

export default HeroSection;
