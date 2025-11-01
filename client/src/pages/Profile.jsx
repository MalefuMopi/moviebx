import React, { useEffect, useState } from 'react';
import { Container, Row, Col, Card, Button, Badge, Modal, Form } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';

export default function Profile() {
  const navigate = useNavigate();
  const [reviews, setReviews] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [currentReview, setCurrentReview] = useState(null);

  // Form states for modal (edit/create)
  const [restaurant, setRestaurant] = useState('');
  const [title, setTitle] = useState('');
  const [rating, setRating] = useState(5);
  const [reviewText, setReviewText] = useState('');
  const [category, setCategory] = useState('');
  const [price, setPrice] = useState('');
  const [image, setImage] = useState('');

  // Load reviews from localStorage
  useEffect(() => {
    const allReviews = JSON.parse(localStorage.getItem('userReviews')) || [];
    setReviews(allReviews);
  }, []);

  const openModal = (review = null) => {
    setCurrentReview(review);
    if (review) {
      setRestaurant(review.restaurant);
      setTitle(review.title);
      setRating(review.rating);
      setReviewText(review.review);
      setCategory(review.category || '');
      setPrice(review.price || '');
      setImage(review.image || '');
    } else {
      setRestaurant('');
      setTitle('');
      setRating(5);
      setReviewText('');
      setCategory('');
      setPrice('');
      setImage('');
    }
    setShowModal(true);
  };

  const closeModal = () => setShowModal(false);

  const saveReview = () => {
    if (!restaurant || !title || !reviewText) {
      alert('Please fill in all required fields.');
      return;
    }

    let allReviews = [...reviews];
    if (currentReview) {
      // Update existing review
      allReviews = allReviews.map(r =>
        r.id === currentReview.id ? { ...currentReview, restaurant, title, rating, review: reviewText, category, price, image } : r
      );
    } else {
      // Add new review
      const newReview = {
        id: Date.now(),
        restaurantId: Date.now(),
        restaurant,
        title,
        rating,
        review: reviewText,
        category,
        price,
        image
      };
      allReviews.push(newReview);
    }

    setReviews(allReviews);
    localStorage.setItem('userReviews', JSON.stringify(allReviews));
    closeModal();
  };

  const deleteReview = (id) => {
    if (!window.confirm('Are you sure you want to delete this review?')) return;
    const updated = reviews.filter(r => r.id !== id);
    setReviews(updated);
    localStorage.setItem('userReviews', JSON.stringify(updated));
  };

  return (
    <Container className="mt-4">
      <h2>Your Profile & Reviews</h2>
      <Button className="mb-3" onClick={() => openModal()}>Create New Review</Button>

      {reviews.length === 0 && <p>You have not submitted any reviews yet.</p>}

      <Row>
        {reviews.map(r => (
          <Col sm={12} md={6} lg={4} key={r.id} className="mb-4">
            <Card>
              {r.image && (
                <Card.Img
                  variant="top"
                  src={r.image}
                  style={{ height: '200px', objectFit: 'cover', cursor: 'pointer' }}
                  onClick={() => navigate(`/restaurant/${r.restaurantId}`)}
                />
              )}
              <Card.Body>
                <Card.Title
                  style={{ cursor: 'pointer' }}
                  onClick={() => navigate(`/restaurant/${r.restaurantId}`)}
                >
                  {r.restaurant} {r.category && <Badge bg="info">{r.category}</Badge>}
                  {r.price && <Badge bg="secondary" className="ms-1">${r.price}</Badge>}
                </Card.Title>
                <Card.Subtitle className="mb-2 text-muted">Rating: {'⭐'.repeat(r.rating)}</Card.Subtitle>
                <Card.Text>
                  <strong>{r.title}</strong>
                  <br />
                  {r.review}
                </Card.Text>
                <Button variant="primary" size="sm" className="me-2" onClick={() => openModal(r)}>Edit</Button>
                <Button variant="danger" size="sm" onClick={() => deleteReview(r.id)}>Delete</Button>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>

      {/* Modal for Create/Edit Review */}
      <Modal show={showModal} onHide={closeModal}>
        <Modal.Header closeButton>
          <Modal.Title>{currentReview ? 'Edit Review' : 'Create Review'}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Restaurant Name</Form.Label>
              <Form.Control
                type="text"
                value={restaurant}
                onChange={(e) => setRestaurant(e.target.value)}
                placeholder="Enter restaurant name"
                required
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Category</Form.Label>
              <Form.Control
                type="text"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                placeholder="e.g., Pizza, Sushi"
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Price</Form.Label>
              <Form.Control
                type="number"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="Enter price if applicable"
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Image URL</Form.Label>
              <Form.Control
                type="text"
                value={image}
                onChange={(e) => setImage(e.target.value)}
                placeholder="Paste image URL"
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Review Title</Form.Label>
              <Form.Control
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Enter review title"
                required
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Rating</Form.Label>
              <Form.Select value={rating} onChange={(e) => setRating(Number(e.target.value))}>
                {[1,2,3,4,5].map(r => <option key={r} value={r}>{r} Star{r>1?'s':''}</option>)}
              </Form.Select>
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Review Content</Form.Label>
              <Form.Control
                as="textarea"
                rows={4}
                value={reviewText}
                onChange={(e) => setReviewText(e.target.value)}
                placeholder="Write your review..."
                required
              />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={closeModal}>Cancel</Button>
          <Button variant="primary" onClick={saveReview}>{currentReview ? 'Update' : 'Submit'}</Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
}
