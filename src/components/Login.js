// src/components/Login.js
import React, { useState } from "react";
import { Button, Form, Card } from "react-bootstrap";

const Login = ({ onBack, onLoginSuccess }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    const users = JSON.parse(localStorage.getItem("users")) || [];
    const user = users.find(
      (u) => u.email === email && u.password === password
    );

    if (user) {
      alert("Login successful!");
      onLoginSuccess(user);
    } else {
      alert("Invalid credentials or user not found. Please sign up first.");
    }
  };

  return (
    <Card className="p-4 shadow-lg">
      <h2 className="text-center mb-4">Login</h2>
      <Form onSubmit={handleLogin}>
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
          Login
        </Button>
        <Button variant="link" onClick={onBack} className="w-100 mt-2">
          Back
        </Button>
      </Form>
    </Card>
  );
};

export default Login;
