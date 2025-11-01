import React, { useState } from 'react';
import { Container, Form, Button } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';

export default function CreateReview() {
  const navigate = useNavigate();

  const [restaurant, setRestaurant] = useState('');
  const [title, setTitle] = useState('');
  const [rating, setRating] = useState(5);
  const [review, setReview] = useState('');
  const [category, setCategory] = useState('');
  const [price, setPrice] = useState('');
  const [image, setImage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!restaurant || !title || !review) {
      alert('Please fill in all required fields.');
      return;
    }

    // Load existing reviews from localStorage
    const allReviews = JSON.parse(localStorage.getItem('userReviews')) || [];

    const newReview = {
      id: Date.now(),
      restaurantId: Date.now(), // unique restaurant id (can be improved if integrating with Browse)
      restaurant,
      title,
      rating,
      review,
      category,
      price,
      image
    };

    // Save review
    localStorage.setItem('userReviews', JSON.stringify([...allReviews, newReview]));

    // Optionally, save restaurant to allRestaurants for Browse & Profile
    const allRestaurants = JSON.parse(localStorage.getItem('allRestaurants')) || [];
    const exists = allRestaurants.find(r => r.name === restaurant);
    if (!exists) {
      allRestaurants.push({
        id: newReview.restaurantId,
        name: restaurant,
        category,
        price,
        image,
        rating
      });
      localStorage.setItem('allRestaurants', JSON.stringify(allRestaurants));
    }

    alert('Review submitted successfully!');

    // Clear form
    setRestaurant('');
    setTitle('');
    setRating(5);
    setReview('');
    setCategory('');
    setPrice('');
    setImage('');

    // Redirect to Profile page
    navigate('/profile');
  };

  return (
    <Container className="mt-4">
      <h2>Create Review</h2>
      <Form onSubmit={handleSubmit}>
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
          <Form.Label>Price (optional)</Form.Label>
          <Form.Control
            type="number"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            placeholder="Enter price if applicable"
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Image URL (optional)</Form.Label>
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
            {[1, 2, 3, 4, 5].map((r) => (
              <option key={r} value={r}>{r} Star{r > 1 ? 's' : ''}</option>
            ))}
          </Form.Select>
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Review</Form.Label>
          <Form.Control
            as="textarea"
            rows={4}
            value={review}
            onChange={(e) => setReview(e.target.value)}
            placeholder="Write your review..."
            required
          />
        </Form.Group>

        <Button type="submit" className="me-2">Submit</Button>
        <Button
          type="button"
          variant="secondary"
          onClick={() => {
            setRestaurant('');
            setTitle('');
            setRating(5);
            setReview('');
            setCategory('');
            setPrice('');
            setImage('');
          }}
        >
          Clear
        </Button>
      </Form>
    </Container>
  );
}
