import React from 'react';
import { Container, Row, Col, Card, Badge } from 'react-bootstrap';


const aboutImages = {
  platform: 'https://images.unsplash.com/photo-1600891964599-f61ba0e24092?auto=format&fit=crop&w=800&q=80',
  feature1: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=800&q=80', // Delicious food
  feature2: 'https://images.unsplash.com/photo-1551782450-a2132b4ba21d?auto=format&fit=crop&w=800&q=80', // Rating / review
};

export default function About() {
  return (
    <Container className="mt-4">
      <h2 className="mb-3">About This Project</h2>
      <p>
        Welcome to the Restaurant Review Platform! 🍴 
        
      </p>

      {/* Platform Feature Card */}
      <Row className="mb-4">
        <Col md={12}>
          <Card className="shadow-sm">
            <Card.Img variant="top" src={aboutImages.platform} style={{ height: '300px', objectFit: 'cover' }} />
            <Card.Body>
              <Card.Title>Our Platform</Card.Title>
              <Card.Text>
                Discover restaurants, explore menus, rate your favorite dishes, and connect with food enthusiasts.
         
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Features Section */}
      <h3 className="mb-3">Key Features</h3>
      <Row>
        <Col md={6} className="mb-3">
          <Card className="shadow-sm h-100 text-center">
            <Card.Img variant="top" src={aboutImages.feature1} style={{ height: '250px', objectFit: 'cover' }} />
            <Card.Body>
              <Card.Title>Discover Restaurants</Card.Title>
              <Card.Text>
                Browse a wide variety of restaurants with high-quality FOOD
              </Card.Text>
              <Badge bg="info">Browse</Badge>
            </Card.Body>
          </Card>
        </Col>
        <Col md={6} className="mb-3">
          <Card className="shadow-sm h-100 text-center">
            <Card.Img variant="top" src={aboutImages.feature2} style={{ height: '250px', objectFit: 'cover' }} />
            <Card.Body>
              <Card.Title>Read & Write Reviews</Card.Title>
              <Card.Text>
                Share your experiences and read reviews from other food lovers.
              </Card.Text>
              <Badge bg="warning">Reviews</Badge>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}
