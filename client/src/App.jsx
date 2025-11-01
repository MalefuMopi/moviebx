import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import Browse from './pages/Browse';
import MovieDetail from './pages/MovieDetail';
import CreateReview from './pages/CreateReview';
import Profile from './pages/Profile';
import About from './pages/About';
import { Navbar, Container, Nav } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';

export default function App() {
  const navStyle = {
    backgroundColor: '#fffbf5', // soft cream background
    boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
  };

  const linkStyle = {
    color: '#333', // dark text
    fontWeight: '500',
    marginRight: '1rem',
  };

  const brandStyle = {
    fontWeight: '700',
    color: '#ff6347', // tomato color for brand
  };

  const bodyStyle = {
    backgroundColor: '#f9f9f9', // light gray background for the pages
    minHeight: '100vh',
    paddingBottom: '2rem',
  };

  return (
    <Router>
      <div style={bodyStyle}>
        {/* Navigation Bar */}
        <Navbar expand="lg" style={navStyle} className="mb-4">
          <Container>
            <Navbar.Brand as={Link} to="/" style={brandStyle}>
              Restaurant Reviews
            </Navbar.Brand>
            <Navbar.Toggle aria-controls="basic-navbar-nav" />
            <Navbar.Collapse id="basic-navbar-nav">
              <Nav className="ms-auto">
                <Nav.Link as={Link} to="/" style={linkStyle}>
                  Home
                </Nav.Link>
                <Nav.Link as={Link} to="/browse" style={linkStyle}>
                  Browse
                </Nav.Link>
                <Nav.Link as={Link} to="/create" style={linkStyle}>
                  Create Review
                </Nav.Link>
                <Nav.Link as={Link} to="/profile" style={linkStyle}>
                  Profile
                </Nav.Link>
                <Nav.Link as={Link} to="/about" style={linkStyle}>
                  About
                </Nav.Link>
              </Nav>
            </Navbar.Collapse>
          </Container>
        </Navbar>

        {/* Routes */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/browse" element={<Browse />} />
          <Route path="/restaurant/:id" element={<MovieDetail />} />
          <Route path="/create" element={<CreateReview />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </div>
    </Router>
  );
}
