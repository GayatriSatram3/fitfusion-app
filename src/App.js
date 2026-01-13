// src/App.js
import React, { useState } from "react";
import FeaturesPage from "./components/FeaturesPage";
import Workout from "./components/Workout";
import MealPlanner from "./components/MealPlanner";
import ProgressTracker from "./components/ProgressTracker";
import TrainerBooking from "./components/TrainerBooking";
import Blog from "./components/Blog";
import SignUp from "./components/SignUp";
import Login from "./components/Login";
import Testimonials from "./components/Testimonials";

function App() {
  const [user, setUser] = useState(null);
  const [activeSection, setActiveSection] = useState("features");

const [progress, setProgress] = useState({
  weight: 70,
  caloriesBurned: 0,
  mealsLogged: 0,
  history: [],
});



  return (
    <div>
      {activeSection === "features" && (
        <FeaturesPage
          user={user}
          setUser={setUser}
          activeSection={activeSection}
          setActiveSection={setActiveSection}
        />
      )}

      <div className="container mt-4">
        {activeSection === "workout" && (
          <Workout progress={progress} setProgress={setProgress} back={() => setActiveSection("features")} />
        )}
        {activeSection === "meal" && (
          <MealPlanner progress={progress} setProgress={setProgress} back={() => setActiveSection("features")} />
        )}
   {activeSection === "progress" && (
  <ProgressTracker progress={progress} setProgress={setProgress} back={() => setActiveSection("features")} />
)}

        {activeSection === "trainer" && <TrainerBooking back={() => setActiveSection("features")} />}
        {activeSection === "blog" && <Blog back={() => setActiveSection("features")} />}
        {activeSection === "testimonials" && <Testimonials back={() => setActiveSection("features")} />}
          {activeSection === "signup" && (
  <SignUp
    onBack={() => setActiveSection("features")}
    onSignUpSuccess={() => {
      setActiveSection("login"); // redirect to login instead of auto-login
    }}
  />
)}

{activeSection === "login" && (
  <Login
    onBack={() => setActiveSection("features")}
    onLoginSuccess={(loggedInUser) => {
      setUser(loggedInUser);
      setActiveSection("features");
    }}
  />
)}

      </div>
    </div>
  );
}

export default App;
