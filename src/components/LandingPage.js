// src/components/LandingPage.js
import React from "react";
import { Container, Row, Col, Button, Card } from "react-bootstrap";
import fitnessImage from "../assets/fitness.webp"; // make sure the image is inside src/assets

const LandingPage = ({ setActiveSection }) => {
  return (
    <div className="landing-page bg-light text-dark">
      {/* Hero Section */}
      <div className="hero-section text-center py-5">
        <Container>
          <Row className="align-items-center">
            <Col md={6} className="text-md-start text-center">
              <h1 className="display-4 fw-bold text-primary">Welcome to FitFusion</h1>
              <p className="lead mt-3">
                Your all-in-one AI-powered fitness & wellness companion.  
                Achieve your goals with smart workouts, personalized meals, and expert guidance.
              </p>
              <div className="mt-4">
                <Button
                       variant="primary"
                       size="lg"
                       className="me-3"
                       onClick={() => setActiveSection("features")}
                     >
                       Explore Features
                     </Button>

                <Button
                  variant="outline-dark"
                  size="lg"
                  onClick={() => setActiveSection("meal")}
                >
                  Get Started
                </Button>
              </div>
            </Col>
            <Col md={6} className="text-center">
              <img
                src={fitnessImage}
                alt="Fitness"
                className="img-fluid rounded shadow"
              />
            </Col>
          </Row>
        </Container>
      </div>

      {/* Features Section */}
      <div className="features-section py-5 bg-white">
        <Container>
          <h2 className="text-center mb-5 fw-bold">✨ Why Choose FitFusion?</h2>
          <Row>
            <Col md={4} className="mb-4">
              <Card className="shadow h-100 text-center p-3">
                <h4>🏋️ AI Workout Generator</h4>
                <p>Create custom workout plans based on your goals & fitness level.</p>
              </Card>
            </Col>
            <Col md={4} className="mb-4">
              <Card className="shadow h-100 text-center p-3">
                <h4>🥗 Smart Meal Planner</h4>
                <p>Balanced meal suggestions tailored for weight loss or muscle gain.</p>
              </Card>
            </Col>
            <Col md={4} className="mb-4">
              <Card className="shadow h-100 text-center p-3">
                <h4>📊 Progress Tracker</h4>
                <p>Track your progress with charts & stay motivated every day.</p>
              </Card>
            </Col>
            <Col md={4} className="mb-4">
              <Card className="shadow h-100 text-center p-3">
                <h4>🤝 Trainer Booking</h4>
                <p>Book professional trainers for 1-on-1 sessions at your convenience.</p>
              </Card>
            </Col>
            <Col md={4} className="mb-4">
              <Card className="shadow h-100 text-center p-3">
                <h4>📝 Wellness Blog</h4>
                <p>Read expert tips, motivation, and stories to inspire your journey.</p>
              </Card>
            </Col>
            <Col md={4} className="mb-4">
              <Card className="shadow h-100 text-center p-3">
                <h4>🌟 Testimonials</h4>
                <p>See how FitFusion has transformed the lives of our happy users.</p>
              </Card>
            </Col>
          </Row>
        </Container>
      </div>

      {/* CTA Section */}
      <div className="cta-section text-center py-5 bg-primary text-light">
        <Container>
          <h2 className="fw-bold">🚀 Ready to Transform Your Fitness Journey?</h2>
          <p className="lead">Join FitFusion today and unlock your potential.</p>
          <Button
  variant="light"
  size="lg"
  onClick={() => setActiveSection("signup")}
>
  Join Now
</Button>

        </Container>
      </div>
    </div>
  );
};

export default LandingPage;


