import React from 'react';
import { Card, Button, Badge } from 'react-bootstrap';
import { FaStar, FaRegStar, FaHeart, FaRegHeart } from 'react-icons/fa';

export default function RestaurantCard({
  restaurant,
  toggleFavorite,
  isFavorite,
  showImage = true,
  showRating = true,
  showPrice = true,
  showCategoryBadge = true
}) {
  // Helper to display star rating
  const renderStars = (rating = 0) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      if (i <= rating) stars.push(<FaStar key={i} color="#ffc107" />);
      else stars.push(<FaRegStar key={i} color="#ffc107" />);
    }
    return stars;
  };

  // Helper for price display
  const renderPrice = (price = 0) => {
    if (price <= 1) return '$';
    else if (price === 2) return '$$';
    else return '$$$';
  };

  return (
    <Card className="h-100 shadow-sm">
      {showImage && restaurant.image && (
        <Card.Img
          variant="top"
          src={restaurant.image}
          style={{ height: '180px', objectFit: 'cover' }}
        />
      )}
      <Card.Body className="d-flex flex-column">
        <Card.Title className="d-flex justify-content-between align-items-center">
          {restaurant.name}
          <span onClick={toggleFavorite} style={{ cursor: 'pointer' }}>
            {isFavorite ? <FaHeart color="red" /> : <FaRegHeart />}
          </span>
        </Card.Title>

        {showCategoryBadge && restaurant.category && (
          <Badge bg="info" className="mb-2">{restaurant.category}</Badge>
        )}

        {showRating && (
          <div className="mb-2">
            {renderStars(restaurant.rating)}
            {restaurant.rating !== undefined && <span className="ms-1">({restaurant.rating})</span>}
          </div>
        )}

        {showPrice && (
          <div className="mb-2 text-muted">
            Price: {renderPrice(restaurant.price)}
          </div>
        )}

        {restaurant.description && <Card.Text>{restaurant.description}</Card.Text>}

        <Button
          variant="primary"
          onClick={() => alert('More details page coming soon!')}
          className="mt-auto"
        >
          View Details
        </Button>
      </Card.Body>
    </Card>
  );
}
