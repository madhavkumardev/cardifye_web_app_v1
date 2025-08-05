import React from 'react';
import { Container, Form, Button, Row, Col, Card } from 'react-bootstrap';
import { FaUserAlt, FaLock, FaWhatsapp } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const LoginPage = () => {
  const handleWhatsAppClick = () => {
    window.open('https://wa.me/916204738257', '_blank'); // Replace with your number
  };

  return (
    <Container fluid className="d-flex justify-content-center align-items-center min-vh-100 bg-white">
      <Card className="shadow border-0 p-4" style={{ width: '100%', maxWidth: '400px', borderRadius: '30px' }}>
        
        {/* Logo Section */}
        <div className="text-center mb-3">
          <img
            src="https://cardifye.com/app/assets/img/logo/cardifye1.png"
            alt="Logo"
            style={{ height: '90px' }}
            className="mb-2"
          />
        </div>

        {/* Customer Login Button/Title */}
        <div className="text-center mb-4">
          <Button
            style={{
              borderRadius: '30px',
              backgroundColor: '#007bff',
              border: 'none',
              padding: '10px 30px',
              fontWeight: 'bold',
              letterSpacing: '1px',
            }}
          >
            One Platform.  <span style={{ fontWeight: 300 }}>AI-Driven</span>
          </Button>
        </div>

        <Form>
          {/* Username */}
          <Form.Group className="mb-4 position-relative">
            <FaUserAlt className="position-absolute" style={{ top: '50%', left: '10px', transform: 'translateY(-50%)', color: '#007bff' }} />
            <Form.Control
              type="text"
              placeholder="Username"
              style={{
                paddingLeft: '40px',
                border: 'none',
                borderBottom: '2px solid #007bff',
                borderRadius: 0,
              }}
            />
          </Form.Group>

          {/* Password */}
          <Form.Group className="mb-4 position-relative">
            <FaLock className="position-absolute" style={{ top: '50%', left: '10px', transform: 'translateY(-50%)', color: '#007bff' }} />
            <Form.Control
              type="password"
              placeholder="Password"
              style={{
                paddingLeft: '40px',
                border: 'none',
                borderBottom: '2px solid #007bff',
                borderRadius: 0,
              }}
            />
          </Form.Group>

          {/* Remember me & Forgot password */}
          <Row className="mb-4">
            <Col>
              <Form.Check type="checkbox" label="Remember me" />
            </Col>
            <Col className="text-end">
              <Link to="/sign-up" style={{ color: '#007bff', textDecoration: 'none' }}>
                Signup
              </Link>
            </Col>
             <Col className="text-end">
              <Link to="/forgot-password" style={{ color: '#007bff', textDecoration: 'none' }}>
                Forgot Password?
              </Link>
            </Col>
          </Row>

          {/* Login Button */}
          <div className="text-center mb-4">
            <Button
              type="submit"
              style={{
                borderRadius: '30px',
                backgroundColor: '#007bff',
                border: 'none',
                width: '100%',
                padding: '10px',
                fontWeight: 'bold',
              }}
            >
              LOGIN
            </Button>
          </div>
        </Form>

        {/* Developed by Footer */}
        <div className="text-center mt-3">
          <small>Developed by <strong>Delisha Skills Developer</strong></small>
        </div>

     
      </Card>
    </Container>
  );
};

export default LoginPage;
