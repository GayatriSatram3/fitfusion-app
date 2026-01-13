// src/components/TrainerBooking.js
import React, { useState } from "react";
import { Container, Card, Form, Button } from "react-bootstrap";

const TrainerBooking = ({ back }) => {
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");

  const handleBooking = (e) => {
    e.preventDefault();

    const selectedDateTime = new Date(`${date}T${time}`);
    const now = new Date();

    if (isNaN(selectedDateTime.getTime())) {
      alert("❌ Invalid date or time. Please enter correctly.");
      return;
    }

    if (selectedDateTime <= now) {
      alert("❌ Please select a future date and time for booking.");
      return;
    }

    // ✅ Success
    alert(`✅ Booking confirmed for ${selectedDateTime.toLocaleString()}`);
    setDate("");
    setTime("");
  };

  // For disabling past dates
  const today = new Date().toISOString().split("T")[0];

  return (
    <div className="py-5" style={{ minHeight: "100vh", background: "#f2f2f2" }}>
      <Container>
        <Button variant="secondary" className="mb-3" onClick={back}>
          ← Back
        </Button>

        <Card className="p-4 shadow-lg">
          <h2 className="text-center mb-4 text-success">🏋️ Book a Trainer</h2>

          <Form onSubmit={handleBooking}>
            <Form.Group className="mb-3">
              <Form.Label>📅 Date</Form.Label>
              <Form.Control
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                required
                min={today} // disables past dates
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>⏰ Time</Form.Label>
              <Form.Control
                type="time"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                required
              />
            </Form.Group>

            <Button type="submit" className="w-100" variant="success">
              Confirm Booking
            </Button>
          </Form>
        </Card>
      </Container>
    </div>
  );
};

export default TrainerBooking;
