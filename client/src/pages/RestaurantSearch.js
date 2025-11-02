import React, { useState } from 'react';
import { Container, Row, Col, Card, Button, Form, InputGroup, Spinner } from 'react-bootstrap';
import { FaStar, FaPhone, FaDollarSign, FaYelp } from 'react-icons/fa';

export default function RestaurantSearch() {
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [location, setLocation] = useState('');

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!location) {
      setError("Location is required");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      // Use Geoapify endpoint on server. If you have a full Geoapify URL, you can pass it as ?url=FULL_URL
      const response = await fetch(
        `http://localhost:5000/api/external/geoapify?term=${encodeURIComponent(searchTerm)}&location=${encodeURIComponent(location)}&limit=20`
      );

      if (!response.ok) {
        throw new Error('Failed to fetch restaurants');
      }

      const data = await response.json();
      setRestaurants(data.data);
    } catch (err) {
      setError(err.message);
      console.error('Error fetching restaurants:', err);
    } finally {
      setLoading(false);
    }
  };

  const renderRatingStars = (rating) => {
    return [...Array(5)].map((_, index) => (
      <FaStar
        key={index}
        color={index < rating ? "#ffc107" : "#e4e5e9"}
        size={16}
      />
    ));
  };

  return (
    <Container className="py-4">
      <h2 className="mb-4">Search Restaurants</h2>
      
      {error && (
        <div className="alert alert-danger" role="alert">
          {error}
        </div>
      )}

      <Form onSubmit={handleSearch} className="mb-4">
        <Row className="g-3">
          <Col md={5}>
            <Form.Group>
              <InputGroup>
                <Form.Control
                  type="text"
                  placeholder="Search for restaurants, cuisine..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </InputGroup>
            </Form.Group>
          </Col>
          <Col md={5}>
            <Form.Group>
              <InputGroup>
                <Form.Control
                  type="text"
                  placeholder="Location (e.g., New York, NY)"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  required
                />
              </InputGroup>
            </Form.Group>
          </Col>
          <Col md={2}>
            <Button 
              type="submit"
              disabled={loading}
              className="w-100"
            >
              {loading ? (
                <>
                  <Spinner animation="border" size="sm" />
                  <span className="ms-2">Searching...</span>
                </>
              ) : (
                'Search'
              )}
            </Button>
          </Col>
        </Row>
      </Form>

      <Row xs={1} md={2} lg={3} className="g-4">
        {restaurants.map((restaurant) => (
          <Col key={restaurant.id}>
            <Card className="h-100 restaurant-card">
              {restaurant.image_url && (
                <Card.Img 
                  variant="top" 
                  src={restaurant.image_url} 
                  alt={restaurant.name}
                  style={{ height: '200px', objectFit: 'cover' }}
                />
              )}
              <Card.Body>
                <Card.Title className="d-flex justify-content-between align-items-start">
                  {restaurant.name}
                  <span className="text-muted" style={{ fontSize: '0.9rem' }}>
                    {restaurant.price}
                  </span>
                </Card.Title>
                <Card.Text>
                  <div className="mb-2">
                    {renderRatingStars(restaurant.rating)}
                    <span className="ms-2 text-muted">
                      ({restaurant.review_count} reviews)
                    </span>
                  </div>
                  <div className="mb-2">
                    {restaurant.categories?.map(cat => cat.title).join(', ')}
                  </div>
                  <div className="text-muted mb-2">
                    {restaurant.address}
                  </div>
                  {restaurant.phone && (
                    <div className="mb-2">
                      <FaPhone className="me-2" />
                      {restaurant.phone}
                    </div>
                  )}
                </Card.Text>
                <div className="d-flex gap-2">
                  <Button
                    variant="outline-primary"
                    href={restaurant.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    size="sm"
                  >
                    <FaYelp className="me-1" /> View on Yelp
                  </Button>
                </div>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>

      {restaurants.length > 0 && (
        <p className="mt-4 text-muted">
          Found {restaurants.length} restaurants
        </p>
      )}
    </Container>
  );
}
