// src/components/Testimonials.js
import React from 'react';
import { Card, Row, Col, Button } from 'react-bootstrap';
import { StarFill } from 'react-bootstrap-icons';

const Testimonials = ({ theme, back }) => {
  const testimonials = [
    {
      name: 'Anjali Sharma', 
      role: 'Fitness Enthusiast',
      feedback: 'FitFusion helped me lose 10 kgs in 3 months with its custom workout and meal plans!',
      rating: 5
    },
    {
      name: 'Rahul Mehra',
      role: 'Personal Trainer',
      feedback: 'As a trainer, I find FitFusion’s platform extremely efficient and client-friendly.',
      rating: 4
    },
    {
      name: 'Sneha Reddy',
      role: 'Yoga Practitioner',
      feedback: 'The flexibility workouts and progress tracker keep me motivated every day!',
      rating: 5
    }
  ];

  return (
    <div className={`p-4 bg-${theme} text-${theme === 'dark' ? 'light' : 'dark'}`}>
      {/* Back Button */}
      {back && (
        <Button variant="secondary" className="mb-3" onClick={back}>
          ← Back
        </Button>
      )}

      <h2 className="mb-4">💬 Testimonials</h2>
      <Row>
        {testimonials.map((t, idx) => (
          <Col md={4} key={idx} className="mb-4">
            <Card className="h-100 shadow">
              <Card.Body>
                <Card.Title>{t.name}</Card.Title>
                <Card.Subtitle className="mb-2 text-muted">{t.role}</Card.Subtitle>
                <Card.Text>"{t.feedback}"</Card.Text>
                <div>
                  {[...Array(t.rating)].map((_, i) => (
                    <StarFill key={i} color="gold" className="me-1" />
                  ))}
                </div>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </div>
  );
};

export default Testimonials;
