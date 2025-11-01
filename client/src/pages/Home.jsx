import React from 'react';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';

// Example images (you can replace these URLs with real images or local assets)
const demoImages = {
  browse: 'https://images.unsplash.com/photo-1600891964599-f61ba0e24092?auto=format&fit=crop&w=800&q=80',
  review: 'https://images.unsplash.com/photo-1551782450-a2132b4ba21d?auto=format&fit=crop&w=800&q=80',
  favorites: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=800&q=80'
};

export default function Home() {
  const navigate = useNavigate();

  return (
    <Container className="mt-4">
      <h2 className="mb-3">Welcome to the Restaurant Review Platform 🍴</h2>
      <p>
        Discover, review, and rate your favorite restaurants. Browse restaurants, read reviews, 
        create your own, and save favorites for easy access!
      </p>

      <Row className="mt-4">
        <Col md={4} className="mb-3">
          <Card className="h-100">
            <Card.Img variant="top" src={demoImages.browse} />
            <Card.Body>
              <Card.Title>Browse Restaurants</Card.Title>
              <Card.Text>Search for restaurants and explore reviews from other users.</Card.Text>
              <Button variant="primary" onClick={() => navigate('/browse')}>Browse</Button>
            </Card.Body>
          </Card>
        </Col>

        <Col md={4} className="mb-3">
          <Card className="h-100">
            <Card.Img variant="top" src={demoImages.review} />
            <Card.Body>
              <Card.Title>Write Reviews</Card.Title>
              <Card.Text>Create, update, and delete your own restaurant reviews.</Card.Text>
              <Button variant="primary" onClick={() => navigate('/browse')}>Add Review</Button>
            </Card.Body>
          </Card>
        </Col>

        <Col md={4} className="mb-3">
          <Card className="h-100">
            <Card.Img variant="top" src={demoImages.favorites} />
            <Card.Body>
              <Card.Title>Favorites</Card.Title>
              <Card.Text>Save restaurants you love and view them anytime.</Card.Text>
              <Button variant="primary" onClick={() => navigate('/favorites')}>View Favorites</Button>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}
