// src/components/Workout.js
import React, { useState } from 'react';
import { Form, Button, Card, Row, Col, Container } from 'react-bootstrap';

const Workout = ({ progress, setProgress, back }) => {
  const [goal, setGoal] = useState('');
  const [duration, setDuration] = useState('');
  const [level, setLevel] = useState('');
  const [plan, setPlan] = useState(null);

  // ✅ Update progress when workout is completed
  const handleCompleteWorkout = (caloriesBurned) => {
    setProgress((prev) => ({
      ...prev,
      caloriesBurned: prev.caloriesBurned + caloriesBurned,
      weight: prev.weight - 0.2, // example effect
      history: [
        ...prev.history,
        { type: "Workout", caloriesBurned, date: new Date().toLocaleString() },
      ],
    }));
  };

  const handleGenerate = () => {
    const samplePlan = {
      "Weight Loss": ['Jumping Jacks', 'Burpees', 'Mountain Climbers'],
      "Muscle Gain": ['Push-ups', 'Squats', 'Deadlifts'],
      "Flexibility": ['Yoga', 'Stretching', 'Plank Holds']
    };

    const chosenPlan = samplePlan[goal] || ['Rest Day 😄'];
    setPlan({ goal, duration, level, exercises: chosenPlan });
  };

  return (
    <div className="py-5" style={{ background: 'linear-gradient(to right, #f7f8fc, #e2e6ec)', minHeight: '100vh' }}>
      <Container className="pt-5">
        {/* Back Button */}
        <Button variant="secondary" className="mb-3" onClick={back}>
          ← Back
        </Button>

        <Card className="shadow-lg border-0 px-4 py-5">
          <h2 className="text-center mb-4 text-primary">🎯 AI Workout Generator</h2>

          <Row>
            <Col md={4}>
              <Form.Group className="mb-3">
                <Form.Label>🏆 Fitness Goal</Form.Label>
                <Form.Select value={goal} onChange={(e) => setGoal(e.target.value)}>
                  <option value="">Select</option>
                  <option value="Weight Loss">Weight Loss</option>
                  <option value="Muscle Gain">Muscle Gain</option>
                  <option value="Flexibility">Flexibility</option>
                </Form.Select>
              </Form.Group>
            </Col>

            <Col md={4}>
              <Form.Group className="mb-3">
                <Form.Label>⏱ Duration</Form.Label>
                <Form.Select value={duration} onChange={(e) => setDuration(e.target.value)}>
                  <option value="">Select</option>
                  <option value="15 mins">15 mins</option>
                  <option value="30 mins">30 mins</option>
                  <option value="45 mins">45 mins</option>
                </Form.Select>
              </Form.Group>
            </Col>

            <Col md={4}>
              <Form.Group className="mb-3">
                <Form.Label>💪 Fitness Level</Form.Label>
                <Form.Select value={level} onChange={(e) => setLevel(e.target.value)}>
                  <option value="">Select</option>
                  <option value="Beginner">Beginner</option>
                  <option value="Intermediate">Intermediate</option>
                  <option value="Advanced">Advanced</option>
                </Form.Select>
              </Form.Group>
            </Col>
          </Row>

          <div className="text-center">
            <Button variant="success" size="lg" onClick={handleGenerate}>
              Generate Workout 💥
            </Button>
          </div>

          {plan && (
            <Card className="mt-5 p-4 bg-light border-0">
              <h4 className="text-primary mb-3">📋 Your {plan.goal} Plan</h4>
              <p><strong>Duration:</strong> {plan.duration}</p>
              <p><strong>Level:</strong> {plan.level}</p>
              <ul className="list-unstyled">
                {plan.exercises.map((ex, idx) => (
                  <li key={idx}>
                    ✅ {ex}{" "}
                    <Button
                      size="sm"
                      variant="outline-success"
                      onClick={() => handleCompleteWorkout(50)} // example: 50 calories per exercise
                      className="ms-2"
                    >
                      Complete
                    </Button>
                  </li>
                ))}
              </ul>
            </Card>
          )}
        </Card>
      </Container>
    </div>
  );
};

export default Workout;
