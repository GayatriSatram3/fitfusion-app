// src/components/Navbar.js
import React from 'react';
import { Navbar, Nav, Container } from 'react-bootstrap';
import { LinkContainer } from 'react-router-bootstrap';

const AppNavbar = () => {
  return (
    <Navbar bg="dark" variant="dark" expand="lg" fixed="top">
      <Container>
        <LinkContainer to="/">
          <Navbar.Brand>🏋️ FitFusion</Navbar.Brand>
        </LinkContainer>
        <Navbar.Toggle aria-controls="fitfusion-navbar" />
        <Navbar.Collapse id="fitfusion-navbar">
          <Nav className="ms-auto">
            <LinkContainer to="/workout">
              <Nav.Link>Workout</Nav.Link>
            </LinkContainer>
            <LinkContainer to="/meal">
              <Nav.Link>Meal Plan</Nav.Link>
            </LinkContainer>
            <LinkContainer to="/progress">
              <Nav.Link>Progress</Nav.Link>
            </LinkContainer>
            <LinkContainer to="/trainer">
              <Nav.Link>Trainer</Nav.Link>
            </LinkContainer>
            <LinkContainer to="/blog">
              <Nav.Link>Blog</Nav.Link>
            </LinkContainer>
            <LinkContainer to="/testimonials">
              <Nav.Link>Testimonials</Nav.Link>
            </LinkContainer>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default AppNavbar;
