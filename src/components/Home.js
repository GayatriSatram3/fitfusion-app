// src/components/Home.js
import React from 'react';
import { Container, Button, Row, Col } from 'react-bootstrap';

const Home = () => {
  return (
    <div
      className="d-flex align-items-center"
      style={{
        background: 'linear-gradient(to right, #f0f4f8, #d9e2ec)',
        minHeight: '100vh',
        paddingTop: '60px'
      }}
    >
      <Container>
        <Row className="align-items-center">
          {/* Text Content */}
          <Col md={6} className="text-center text-md-start">
            <h1 className="display-4 fw-bold text-primary mb-3">
              Welcome to <span className="text-success">FitFusion</span>
            </h1>
            <p className="lead text-secondary mb-4">
              Your AI-powered companion for fitness, wellness, and healthy living.
            </p>
            <div className="d-flex justify-content-center justify-content-md-start gap-3">
              <Button variant="success" size="lg" href="#workout">Get Started</Button>
              <Button variant="outline-primary" size="lg" href="#features">Explore Features</Button>
            </div>
          </Col>

          {/* Hero Image */}
          <Col md={6} className="text-center mt-4 mt-md-0">
            <img
              src={heroImage}
              alt="FitFusion Hero"
              className="img-fluid"
              style={{ maxHeight: '400px' }}
            />
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default Home;