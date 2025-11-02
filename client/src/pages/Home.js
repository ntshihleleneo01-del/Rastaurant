import React from 'react';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <Container>
      <div className="home-hero text-center">
        <h1 className="display-4 mb-4">Find & Review Restaurants</h1>
        <p className="lead mb-4">Discover great places to eat and share your experiences with others.</p>
        <Link to="/restaurants">
          <Button variant="primary" size="lg">Find Restaurants</Button>
        </Link>
      </div>

      <Row className="mb-5">
        <Col md={4}>
          <Card className="feature-card">
            <Card.Body>
              <div className="feature-icon">🔍</div>
              <Card.Title>Search Restaurants</Card.Title>
              <Card.Text>
                Find restaurants near you from multiple sources including Google, Yelp, and Foursquare.
              </Card.Text>
              <Link to="/restaurants">
                <Button variant="outline-primary">Search Now</Button>
              </Link>
            </Card.Body>
          </Card>
        </Col>
        <Col md={4}>
          <Card className="feature-card">
            <Card.Body>
              <div className="feature-icon">⭐</div>
              <Card.Title>Read Reviews</Card.Title>
              <Card.Text>
                See what others are saying about restaurants and make informed decisions.
              </Card.Text>
              <Link to="/reviews">
                <Button variant="outline-primary">View Reviews</Button>
              </Link>
            </Card.Body>
          </Card>
        </Col>
        <Col md={4}>
          <Card className="feature-card">
            <Card.Body>
              <div className="feature-icon">✍️</div>
              <Card.Title>Write Reviews</Card.Title>
              <Card.Text>
                Share your dining experiences and help others discover great places.
              </Card.Text>
              <Link to="/reviews">
                <Button variant="outline-primary">Write a Review</Button>
              </Link>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}
