// src/components/FeaturesPage.js
import React from "react";
import { Container, Row, Col, Button, Dropdown } from "react-bootstrap";
import Workout from "./Workout";
import MealPlanner from "./MealPlanner";
import ProgressTracker from "./ProgressTracker";
import TrainerBooking from "./TrainerBooking";
import Blog from "./Blog";
import Testimonials from "./Testimonials";

const FeaturesPage = ({ activeSection, setActiveSection, user, setUser, progress, setProgress }) => {
  return (
    <div>
      {/* Header */}
      <div className="d-flex justify-content-end p-3 bg-light shadow-sm align-items-center">
        {user ? (
          <Dropdown align="end">
            <Dropdown.Toggle
              variant="secondary"
              className="rounded-circle"
              style={{ width: "40px", height: "40px", padding: 0, display: "flex", justifyContent: "center", alignItems: "center" }}
            >
              {user.name?.[0].toUpperCase() || user.email[0].toUpperCase()}
            </Dropdown.Toggle>
            <Dropdown.Menu>
              <Dropdown.ItemText>{user.email}</Dropdown.ItemText>
              <Dropdown.Divider />
              <Dropdown.Item
                onClick={() => {
                  setUser(null);
                  setActiveSection("features");
                }}
              >
                Logout
              </Dropdown.Item>
            </Dropdown.Menu>
          </Dropdown>
        ) : (
          <>
            <Button variant="outline-primary" className="me-2" onClick={() => setActiveSection("signup")}>Sign Up</Button>
            <Button variant="primary" onClick={() => setActiveSection("login")}>Login</Button>
          </>
        )}
      </div>

      {/* Features Buttons */}
      <Container className="py-5">
        <h2 className="text-center mb-5">✨ Explore All FitFusion Features</h2>
        <Row className="text-center">
          <Col>
            <Button variant="primary" className="m-2" onClick={() => setActiveSection("workout")}>🎯 AI Workout Generator</Button>
            <Button variant="success" className="m-2" onClick={() => setActiveSection("meal")}>🥗 AI Meal Planner</Button>
            <Button variant="info" className="m-2" onClick={() => setActiveSection("progress")}>📈 Progress Tracker</Button>
            <Button variant="warning" className="m-2" onClick={() => setActiveSection("trainer")}>📅 Book a Trainer</Button>
            <Button variant="dark" className="m-2" onClick={() => setActiveSection("blog")}>📰 FitFusion Blog</Button>
            <Button variant="secondary" className="m-2" onClick={() => setActiveSection("testimonials")}>💬 Testimonials</Button>
          </Col>
        </Row>

        {/* Render Sections */}
        <Row className="mt-5">
          <Col>
            {activeSection === "workout" && <Workout progress={progress} setProgress={setProgress} back={() => setActiveSection("features")} />}
            {activeSection === "meal" && <MealPlanner progress={progress} setProgress={setProgress} back={() => setActiveSection("features")} />}
            {activeSection === "progress" && <ProgressTracker progress={progress} setProgress={setProgress} back={() => setActiveSection("features")} />}
            {activeSection === "trainer" && <TrainerBooking back={() => setActiveSection("features")} />}
            {activeSection === "blog" && <Blog back={() => setActiveSection("features")} />}
            {activeSection === "testimonials" && <Testimonials back={() => setActiveSection("features")} />}
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default FeaturesPage;
