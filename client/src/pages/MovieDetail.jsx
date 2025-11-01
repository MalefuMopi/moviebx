import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Container, Card, Button, ListGroup, Form, Modal, Badge } from 'react-bootstrap';

export default function RestaurantDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [restaurant, setRestaurant] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [showAddReview, setShowAddReview] = useState(false);
  const [reviewTitle, setReviewTitle] = useState('');
  const [reviewRating, setReviewRating] = useState(5);

  // Load restaurant info and reviews from localStorage
  useEffect(() => {
    const allRestaurants = JSON.parse(localStorage.getItem('allRestaurants')) || [];
    const favRestaurant = allRestaurants.find(r => r.id === parseInt(id));
    setRestaurant(favRestaurant || { name: 'Restaurant not found' });

    const allReviews = JSON.parse(localStorage.getItem('userReviews')) || [];
    const restaurantReviews = allReviews.filter(r => r.restaurantId === parseInt(id));
    setReviews(restaurantReviews);
  }, [id]);

  const addReview = () => {
    if (!reviewTitle.trim()) return alert('Please enter a review title');
    const allReviews = JSON.parse(localStorage.getItem('userReviews')) || [];
    const newReview = {
      id: Date.now(),
      restaurantId: parseInt(id),
      restaurant: restaurant.name,
      title: reviewTitle,
      rating: reviewRating,
    };
    const updatedReviews = [...allReviews, newReview];
    localStorage.setItem('userReviews', JSON.stringify(updatedReviews));
    setReviews([...reviews, newReview]);
    setShowAddReview(false);
    setReviewTitle('');
    setReviewRating(5);
  };

  const deleteReview = (reviewId) => {
    const updated = reviews.filter(r => r.id !== reviewId);
    setReviews(updated);
    const allReviews = JSON.parse(localStorage.getItem('userReviews')) || [];
    localStorage.setItem('userReviews', JSON.stringify(allReviews.filter(r => r.id !== reviewId)));
  };

  if (!restaurant) return <Container className="mt-4">Loading...</Container>;

  return (
    <Container className="mt-4">
      <Card className="mb-4">
        {restaurant.image && <Card.Img variant="top" src={restaurant.image} style={{ maxHeight: '300px', objectFit: 'cover' }} />}
        <Card.Body>
          <Card.Title>{restaurant.name}</Card.Title>
          {restaurant.category && <Badge bg="info" className="me-2">{restaurant.category}</Badge>}
          {restaurant.price && <span className="me-2">${restaurant.price}</span>}
          {restaurant.rating && <span>⭐{restaurant.rating}</span>}
          <Card.Text className="mt-3">{restaurant.description || 'No description available.'}</Card.Text>
          <Button variant="success" onClick={() => setShowAddReview(true)}>Add Review</Button>
          <Button variant="secondary" className="ms-2" onClick={() => navigate('/browse')}>Back to Browse</Button>
        </Card.Body>
      </Card>

      <h4>Reviews</h4>
      {reviews.length === 0 && <p>No reviews yet. Be the first to add one!</p>}
      <ListGroup>
        {reviews.map(r => (
          <ListGroup.Item key={r.id} className="d-flex justify-content-between align-items-center">
            <div>
              {r.title} ({'⭐'.repeat(r.rating)})
            </div>
            <Button size="sm" variant="danger" onClick={() => deleteReview(r.id)}>Delete</Button>
          </ListGroup.Item>
        ))}
      </ListGroup>

      {/* Add Review Modal */}
      <Modal show={showAddReview} onHide={() => setShowAddReview(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Add Review for {restaurant.name}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Review Title</Form.Label>
              <Form.Control value={reviewTitle} onChange={(e) => setReviewTitle(e.target.value)} />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Rating (1-5)</Form.Label>
              <Form.Select value={reviewRating} onChange={(e) => setReviewRating(parseInt(e.target.value))}>
                {[1,2,3,4,5].map(n => <option key={n} value={n}>{n}</option>)}
              </Form.Select>
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowAddReview(false)}>Cancel</Button>
          <Button variant="primary" onClick={addReview}>Submit</Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
}
