// src/components/Footer.js
import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { Envelope, Github, Linkedin } from 'react-bootstrap-icons';

const Footer = ({ theme }) => {
  return (
    <footer className={`mt-5 py-4 bg-${theme === 'dark' ? 'secondary' : 'light'} text-${theme === 'dark' ? 'light' : 'dark'}`}>
      <Container>
        <Row>
          <Col md={6} className="mb-3">
            <h5>Contact Me</h5>
            <p><Envelope className="me-2" />satramgayatri326@gmail.com</p>
            <p>
              <a href="https://github.com/GayatriSatram3" target="_blank" rel="noopener noreferrer" className="me-3 text-decoration-none text-reset">
                <Github className="me-1" />GitHub
              </a>
              <a href="https://www.linkedin.com/in/satram-gayatri-ba3445288" target="_blank" rel="noopener noreferrer" className="text-decoration-none text-reset">
                <Linkedin className="me-1" />LinkedIn
              </a>
            </p>
          </Col>
          <Col md={6} className="text-md-end">
            <h5>FitFusion</h5>
            <p>&copy; {new Date().getFullYear()} Built by Gayatri with ❤️</p>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default Footer;
