import React, { useState } from 'react';
import { Container, Row, Col, Form, Button, Badge, Carousel, Card } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';


const demoRestaurants = [
  { id: 1, name: 'Pizza Palace', category: 'Pizza', rating: 4.5, price: 20, image: 'https://images.unsplash.com/photo-1600891964599-f61ba0e24092?auto=format&fit=crop&w=800&q=80', description: 'Delicious pizzas with fresh ingredients.', popularDishes: 'Margherita, Pepperoni, Veggie Supreme' },
  { id: 2, name: 'Sushi World', category: 'Sushi', rating: 4.7, price: 30, image: 'https://images.unsplash.com/photo-1551782450-a2132b4ba21d?auto=format&fit=crop&w=800&q=80', description: 'Fresh sushi and rolls.', popularDishes: 'Salmon Nigiri, Tuna Roll, California Roll' },
  { id: 3, name: 'Burger Hub', category: 'Burgers', rating: 4.2, price: 15, image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=800&q=80', description: 'Juicy burgers and fries.', popularDishes: 'Classic Burger, Cheese Burger, Bacon Burger' },
  { id: 12, name: 'Coffee Corner', category: 'Cafe', rating: 4.6, price: 8, image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=800&q=80', description: 'Cozy café with great coffee and snacks.', popularDishes: 'Cappuccino, Latte, Blueberry Muffin' }
];

export default function Browse() {
  const navigate = useNavigate();
  const [q, setQ] = useState('');
  const [restaurants, setRestaurants] = useState(demoRestaurants);
  const [filtered, setFiltered] = useState(demoRestaurants);
  const [favorites, setFavorites] = useState(JSON.parse(localStorage.getItem('favRestaurants')) || []);
  const [category, setCategory] = useState('All');
  const [sortBy, setSortBy] = useState('name');
  const [visibleCount, setVisibleCount] = useState(4);

  const featured = restaurants.slice(0, 3);

  const toggleFavorite = (restaurant) => {
    let newFavs = [...favorites];
    const exists = newFavs.find(f => f.id === restaurant.id);
    if (exists) newFavs = newFavs.filter(f => f.id !== restaurant.id);
    else newFavs.push(restaurant);
    setFavorites(newFavs);
    localStorage.setItem('favRestaurants', JSON.stringify(newFavs));
  };

  const search = (e) => {
    e?.preventDefault();
    if (!q.trim()) return setFiltered(restaurants);
    setFiltered(restaurants.filter(r => r.name.toLowerCase().includes(q.toLowerCase())));
    setVisibleCount(4);
  };

  const clearSearch = () => {
    setQ('');
    setFiltered(restaurants);
    setCategory('All');
    setVisibleCount(4);
  };

  const filteredList = filtered
    .filter(r => category === 'All' || r.category.toLowerCase() === category.toLowerCase())
    .sort((a, b) => {
      if (sortBy === 'rating') return b.rating - a.rating;
      if (sortBy === 'price') return (a.price || 0) - (b.price || 0);
      return a.name.localeCompare(b.name);
    });

  return (
    <Container className="mt-4">
      <h3 className="mb-3">🍴 Browse Restaurants</h3>

      {/* Featured Carousel */}
      {featured.length > 0 && (
        <Carousel className="mb-4 shadow-sm rounded">
          {featured.map(r => (
            <Carousel.Item key={r.id} onClick={() => navigate(`/restaurant/${r.id}`)} style={{ cursor: 'pointer' }}>
              <img
                className="d-block w-100"
                src={r.image}
                alt={r.name}
                style={{ height: '300px', objectFit: 'cover' }}
              />
              <Carousel.Caption style={{ backgroundColor: 'rgba(0,0,0,0.4)', borderRadius: '10px', padding: '10px' }}>
                <h5>{r.name}</h5>
                <Badge bg="info" className="me-1">{r.category}</Badge>
                <Badge bg="warning">{r.rating} ⭐</Badge>
              </Carousel.Caption>
            </Carousel.Item>
          ))}
        </Carousel>
      )}

      {/* Controls */}
      <div className="mb-3 d-flex flex-wrap gap-2">
        <Button variant="outline-primary" onClick={() => setFiltered(favorites)}>Favorites ❤️</Button>
        <Button variant="outline-dark" onClick={clearSearch}>Clear</Button>
      </div>

      {/* Search and Filters */}
      <Form onSubmit={search} className="mb-3 d-flex gap-2 flex-wrap">
        <Form.Control
          value={q}
          onChange={e => setQ(e.target.value)}
          placeholder="Search restaurants..."
        />
        <Button type="submit">Search</Button>
        <Form.Select value={category} onChange={e => setCategory(e.target.value)}>
          <option value="All">All Categories</option>
          <option value="Pizza">Pizza</option>
          <option value="Sushi">Sushi</option>
          <option value="Burgers">Burgers</option>
          <option value="Coffee Coner">coffee</option>

        </Form.Select>
        <Form.Select value={sortBy} onChange={e => setSortBy(e.target.value)}>
          <option value="name">Sort by Name (A-Z)</option>
          <option value="rating">Sort by Rating (High → Low)</option>
          <option value="price">Sort by Price (Low → High)</option>
        </Form.Select>
      </Form>

      {/* Restaurant Cards */}
      <Row>
        {filteredList.slice(0, visibleCount).map(r => (
          <Col sm={6} md={4} lg={3} key={r.id} className="mb-4">
            <Card className="shadow-sm h-100" style={{ cursor: 'pointer', transition: 'transform 0.2s' }}
                  onClick={() => navigate(`/restaurant/${r.id}`)}
                  onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.03)'}
                  onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
            >
              <Card.Img variant="top" src={r.image} style={{ height: '200px', objectFit: 'cover' }} />
              <Card.Body>
                <Card.Title>{r.name}</Card.Title>
                <Card.Text style={{ fontSize: '0.9rem' }}>
                  {r.description.substring(0, 60)}...
                  <br />
                  <small>Popular: {r.popularDishes}</small>
                  <br />
                  <small>Price: M{r.price}</small>
                </Card.Text>
                <div className="d-flex justify-content-between align-items-center">
                  <div>
                    <Badge bg="info" className="me-1">{r.category}</Badge>
                    <Badge bg="warning">{r.rating} ⭐</Badge>
                  </div>
                  <Button size="sm" variant={favorites.find(f => f.id === r.id) ? 'danger' : 'outline-danger'}
                          onClick={(e) => { e.stopPropagation(); toggleFavorite(r); }}>
                    ❤️
                  </Button>
                </div>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>

      {/* Load More */}
      {visibleCount < filteredList.length && (
        <div className="text-center mt-3">
          <Button onClick={() => setVisibleCount(v => v + 4)}>Load More</Button>
        </div>
      )}

      {/* Empty State */}
      {filteredList.length === 0 && (
        <div className="text-center my-4">
          <img src="https://via.placeholder.com/400x200?text=No+Restaurants" alt="No results" className="mb-2" />
          <p className="text-muted">No restaurants found.</p>
        </div>
      )}
    </Container>
  );
}
