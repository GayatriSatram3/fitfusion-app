// src/components/MealPlanner.js
import React, { useState } from "react";
import { Card, Container, Row, Col, Form, Button } from "react-bootstrap";

const sampleMeals = {
  "Weight Loss": {
    Breakfast: ["Oatmeal with fruits", "Green smoothie"],
    Lunch: ["Grilled chicken salad", "Quinoa bowl with veggies"],
    Dinner: ["Steamed fish with veggies", "Lentil soup"],
    Snack: ["Carrot sticks", "Apple slices"],
  },
  "Muscle Gain": {
    Breakfast: ["Egg omelette with toast", "Protein smoothie"],
    Lunch: ["Grilled chicken with rice", "Salmon with quinoa"],
    Dinner: ["Steak with sweet potato", "Tuna salad"],
    Snack: ["Protein bar", "Greek yogurt"],
  },
  Maintenance: {
    Breakfast: ["Greek yogurt with granola", "Fruits and nuts"],
    Lunch: ["Vegetable sandwich", "Chicken salad wrap"],
    Dinner: ["Rice with vegetable curry", "Grilled fish with veggies"],
    Snack: ["Mixed nuts", "Fruit smoothie"],
  },
};

const MealPlanner = ({ progress, setProgress, back }) => {
  const [goal, setGoal] = useState("");
  const [mealType, setMealType] = useState("");
  const [calories, setCalories] = useState("");
  const [meals, setMeals] = useState([]);

  const handleMealLogged = (caloriesConsumed) => {
    setProgress((prev) => ({
      ...prev,
      mealsLogged: prev.mealsLogged + 1,
      history: [
        ...prev.history,
        {
          type: "Meal",
          caloriesBurned: caloriesConsumed || 0, // using calories for chart
          weight: prev.weight,
          date: new Date().toLocaleString(),
        },
      ],
    }));
  };

  // ✅ Add the missing function
  const handleGenerateMeals = () => {
    if (!goal || !mealType) {
      alert("Please select goal and meal type");
      return;
    }

    const suggested = sampleMeals[goal]?.[mealType] || ["No meals available"];
    setMeals(suggested);

    // Log meal to progress
    handleMealLogged(Number(calories));
  };

  return (
    <div className="py-5" style={{ minHeight: "100vh", background: "#f2f2f2" }}>
      <Container>
        <Button variant="secondary" className="mb-3" onClick={back}>
          ← Back
        </Button>

        <Card className="p-4 shadow-lg">
          <h2 className="text-center mb-4 text-primary">🥗 AI Meal Planner</h2>

          <Row>
            <Col md={4}>
              <Form.Group className="mb-3">
                <Form.Label>🎯 Fitness Goal</Form.Label>
                <Form.Select value={goal} onChange={(e) => setGoal(e.target.value)}>
                  <option value="">Select</option>
                  <option value="Weight Loss">Weight Loss</option>
                  <option value="Muscle Gain">Muscle Gain</option>
                  <option value="Maintenance">Maintenance</option>
                </Form.Select>
              </Form.Group>
            </Col>

            <Col md={4}>
              <Form.Group className="mb-3">
                <Form.Label>🍳 Meal Type</Form.Label>
                <Form.Select value={mealType} onChange={(e) => setMealType(e.target.value)}>
                  <option value="">Select</option>
                  <option value="Breakfast">Breakfast</option>
                  <option value="Lunch">Lunch</option>
                  <option value="Dinner">Dinner</option>
                  <option value="Snack">Snack</option>
                </Form.Select>
              </Form.Group>
            </Col>

            <Col md={4}>
              <Form.Group className="mb-3">
                <Form.Label>🔥 Calories (optional)</Form.Label>
                <Form.Control
                  type="number"
                  placeholder="e.g., 500"
                  value={calories}
                  onChange={(e) => setCalories(e.target.value)}
                />
              </Form.Group>
            </Col>
          </Row>

          <div className="text-center">
            <Button variant="success" size="lg" onClick={handleGenerateMeals}>
              Generate Meals 🍽
            </Button>
          </div>

          {meals.length > 0 && (
            <Card className="mt-4 p-3 bg-light border-0">
              <h4 className="text-primary mb-3">📋 Suggested {mealType} Meals</h4>
              <ul className="list-unstyled">
                {meals.map((meal, idx) => (
                  <li key={idx}>✅ {meal}</li>
                ))}
              </ul>
            </Card>
          )}
        </Card>
      </Container>
    </div>
  );
};

export default MealPlanner;
