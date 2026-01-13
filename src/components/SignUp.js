// src/components/SignUp.js
import React, { useState } from "react";
import { Button, Form, Card } from "react-bootstrap";

const SignUp = ({ onBack, onSignUpSuccess }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSignUp = (e) => {
    e.preventDefault();

    // Save new user in localStorage
    const existingUsers = JSON.parse(localStorage.getItem("users")) || [];
    const userExists = existingUsers.find((u) => u.email === email);

    if (userExists) {
      alert("User already exists! Please login.");
      return;
    }

    const newUser = { email, password };
    existingUsers.push(newUser);
    localStorage.setItem("users", JSON.stringify(existingUsers));

    alert("Signup successful! Please login.");
    onSignUpSuccess(newUser); // still calls success (optional)
    onBack(); // go back to features (or you can redirect to login)
  };

  return (
    <Card className="p-4 shadow-lg">
      <h2 className="text-center mb-4">Sign Up</h2>
      <Form onSubmit={handleSignUp}>
        <Form.Group className="mb-3">
          <Form.Label>Email</Form.Label>
          <Form.Control
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </Form.Group>
        <Form.Group className="mb-3">
          <Form.Label>Password</Form.Label>
          <Form.Control
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </Form.Group>
        <Button type="submit" className="w-100" variant="primary">
          Sign Up
        </Button>
        <Button variant="link" onClick={onBack} className="w-100 mt-2">
          Back
        </Button>
      </Form>
    </Card>
  );
};

export default SignUp;
