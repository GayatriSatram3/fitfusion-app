// src/components/ExploreFeatures.js
import React from 'react';
import WorkoutGenerator from './workoutgenerator';
import MealPlanner from './MealPlanner';
import ProgressTracker from './ProgressTracker';
import TrainerBooking from './TrainerBooking';

const ExploreFeatures = () => {
  return (
    <div>
      <h1>Explore FitFusion Features</h1>
      <WorkoutGenerator />
      <MealPlanner />
      <ProgressTracker />
      <TrainerBooking />
    </div>
  );
};

export default ExploreFeatures;
