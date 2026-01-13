// src/components/Blog.js
import React, { useState } from "react";
import { Card, Button, Container, Row, Col } from "react-bootstrap";

const blogPosts = [
  {
    title: "5 Tips for a Healthier Lifestyle",
    preview: "Discover simple ways to improve your daily routine...",
    content:
      "Here are 5 amazing tips to improve your health: 1) Stay hydrated. 2) Get enough sleep. 3) Exercise regularly. 4) Eat balanced meals. 5) Manage stress effectively.",
  },
  {
    title: "The Power of Meal Planning",
    preview: "Why planning your meals can change your fitness journey...",
    content:
      "Meal planning saves time, reduces stress, and ensures you're getting proper nutrition. Start small: plan just dinners for the week, then expand!",
  },
];

const Blog = ({ back }) => {
  const [expandedIndex, setExpandedIndex] = useState(null);

  return (
    <Container className="py-5">
      <Button variant="secondary" className="mb-3" onClick={back}>
        ← Back
      </Button>
      <h2 className="text-center mb-4 text-primary">📝 FitFusion Blog</h2>

      <Row>
        {blogPosts.map((post, index) => (
          <Col md={6} key={index} className="mb-4">
            <Card className="p-3 shadow-lg">
              <h4>{post.title}</h4>
              <p>{post.preview}</p>

              {expandedIndex === index && (
                <p className="text-muted">{post.content}</p>
              )}

              <Button
                variant="info"
                onClick={() =>
                  setExpandedIndex(expandedIndex === index ? null : index)
                }
              >
                {expandedIndex === index ? "Read Less" : "Read More"}
              </Button>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
};

export default Blog;
