import React, { useState } from 'react';
import { Container, Form, Button, Row, Col, Card } from 'react-bootstrap';
import { FaPhoneAlt, FaEnvelope, FaGift, FaArrowLeft } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const SignupCardPage = () => {
  const [mobile, setMobile] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [pincode, setPincode] = useState('');
  const [selectedTab, setSelectedTab] = useState('credit');
  const isFormValid = mobile && name && pincode;
  
  return (
    <Container className="py-5">
      {/* Back + Login Row */}
      <div className="d-flex justify-content-between align-items-center mb-3">
        <div onClick={() => window.history.back()} style={{ cursor: 'pointer', color: '#007bff', fontWeight: 500 }}>
          <FaArrowLeft className="me-2" /> Back
        </div>
        <div>
          <span className="text-muted">Already have an account? </span>
          <Link to="/login" className="text-primary text-decoration-none fw-semibold">Login</Link>
        </div>
      </div>

      <h4 className="mb-4 text-center">🚀 Create Your <span style={{ color: '#007bff' }}>Business Card</span></h4>

      {/* Progress Bar */}
      <div className="mb-4">
        <div style={{ height: '6px', backgroundColor: '#eee', borderRadius: '10px' }}>
          <div style={{ width: '25%', height: '100%', backgroundColor: '#00c853', borderRadius: '10px' }}></div>
        </div>
      </div>

      {/* Card Section */}
      <Card className="rounded-4 shadow-sm border-0 mb-4" style={{ overflow: 'hidden' }}>
        <Row className="g-0">
          <Col xs={12} md={6} className="text-white p-4" style={{ background: 'linear-gradient(135deg, #0a0a23, #004d99)' }}>
            <h6 className="mb-1"><strong>{name || 'Your Name'}</strong></h6>
            <p className="mb-2 text-light">Financial Advisor</p>
            <p className="mb-1">
              <FaPhoneAlt className="me-2" />
              +91 {mobile || '6204738257'}
            </p>
            <p className="mb-0">
              <FaEnvelope className="me-2" />
              {email || 'Your Email ID'}
            </p>
          </Col>
          <Col xs={12} md={6} className="bg-primary-subtle text-white text-center d-flex flex-column justify-content-between p-3">
            <div className="pt-2">
              <img src="https://cardifye.com/app/assets/img/logo/cardifye1.png" alt="logo" style={{ height: '40px' }} />
            </div>
            <div className="d-flex justify-content-around mt-4">
              {['credit', 'loan', 'pay'].map((tab) => (
                <div
                  key={tab}
                  className={`cursor-pointer px-2 py-1 ${selectedTab === tab ? 'fw-bold text-primary bg-white rounded' : 'text-dark'}`}
                  style={{ cursor: 'pointer', fontSize: '14px' }}
                  onClick={() => setSelectedTab(tab)}
                >
                  {tab === 'credit' ? 'CREDIT CARD' : tab === 'loan' ? 'LOAN' : ''}
                </div>
              ))}
            </div>
          </Col>
        </Row>
      </Card>

      {/* Form Section */}
      <Form>
        <Form.Group className="mb-3">
          <Form.Label>Your Mobile Number <span className="text-danger">*</span></Form.Label>
          <Form.Control
            type="tel"
            placeholder="Eg: 6204738257"
            value={mobile}
            onChange={(e) => setMobile(e.target.value)}
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Your Name <span className="text-danger">*</span></Form.Label>
          <Form.Control
            type="text"
            placeholder="Eg: Aman Singh"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <small className="text-muted">As mentioned on PAN Card</small>
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Your Email ID</Form.Label>
          <Form.Control
            type="email"
            placeholder="Eg: name@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Current PIN Code <span className="text-danger">*</span></Form.Label>
          <Form.Control
            type="text"
            placeholder="Eg: 560035"
            value={pincode}
            onChange={(e) => setPincode(e.target.value)}
          />
        </Form.Group>

        {/* <div className="mb-3">
          <FaGift className="me-2 text-danger" />
          <a href="#referral" className="text-primary text-decoration-none">Have a referral code?</a>
        </div> */}

        <Button
          type="submit"
          className="w-100"
          disabled={!isFormValid}
          style={{
            backgroundColor: isFormValid ? '#00c853' : '#ccc',
            border: 'none',
            padding: '10px',
            borderRadius: '10px',
            fontWeight: 'bold',
            color: '#fff',
            transition: '0.3s'
          }}
        >
          Continue
        </Button>
      </Form>
    </Container>
  );
};

export default SignupCardPage;
