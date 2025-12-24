import React from "react";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faGamepad, faUsers, faStore, faBookmark, faWallet } from '@fortawesome/free-solid-svg-icons';
import { Col, Row, Card, Table, Badge } from '@themesberg/react-bootstrap';

const Dashboard = () => {

  // Static sample data — replace with API data later
  const stats = {
    games: 42,
    vendors: 18,
    users: 560,
    bookings: 1298,
    walletBalance: "₹ 2,45,650"
  };

  const recentBookings = [
    { id: 1, user: "Arun Kumar", game: "Cricket Turf", amount: "₹1200", status: "Confirmed" },
    { id: 2, user: "Deepak", game: "VR Arena", amount: "₹900", status: "Pending" },
    { id: 3, user: "Ravi", game: "Playstation Room", amount: "₹500", status: "Cancelled" },
  ];

  const recentUsers = [
    { id: 1, name: "Siva", email: "siva@example.com" },
    { id: 2, name: "Priya", email: "priya@example.com" },
    { id: 3, name: "Mani", email: "mani@example.com" },
  ];

  return (
    <>
      <div className="d-flex justify-content-between align-items-center py-4">
        <h3>Dashboard</h3>
      </div>

      {/* Summary Cards */}
      <Row>
        <Col xs={12} sm={6} xl={3} className="mb-4">
          <Card border="light" className="shadow-sm">
            <Card.Body>
              <div className="d-flex align-items-center">
                <FontAwesomeIcon icon={faGamepad} className="me-3 text-primary" size="2x" />
                <div>
                  <h5>Total Games</h5>
                  <h3>{stats.games}</h3>
                </div>
              </div>
            </Card.Body>
          </Card>
        </Col>

        <Col xs={12} sm={6} xl={3} className="mb-4">
          <Card border="light" className="shadow-sm">
            <Card.Body>
              <div className="d-flex align-items-center">
                <FontAwesomeIcon icon={faStore} className="me-3 text-success" size="2x" />
                <div>
                  <h5>Total Vendors</h5>
                  <h3>{stats.vendors}</h3>
                </div>
              </div>
            </Card.Body>
          </Card>
        </Col>

        <Col xs={12} sm={6} xl={3} className="mb-4">
          <Card border="light" className="shadow-sm">
            <Card.Body>
              <div className="d-flex align-items-center">
                <FontAwesomeIcon icon={faUsers} className="me-3 text-warning" size="2x" />
                <div>
                  <h5>Total Users</h5>
                  <h3>{stats.users}</h3>
                </div>
              </div>
            </Card.Body>
          </Card>
        </Col>

        <Col xs={12} sm={6} xl={3} className="mb-4">
          <Card border="light" className="shadow-sm">
            <Card.Body>
              <div className="d-flex align-items-center">
                <FontAwesomeIcon icon={faBookmark} className="me-3 text-danger" size="2x" />
                <div>
                  <h5>Total Bookings</h5>
                  <h3>{stats.bookings}</h3>
                </div>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Wallet */}
      <Row className="mb-4">
        <Col xs={12} xl={4}>
          <Card border="light" className="shadow-sm">
            <Card.Body>
              <div className="d-flex align-items-center">
                <FontAwesomeIcon icon={faWallet} className="me-3 text-info" size="2x" />
                <div>
                  <h5>Wallet Stats</h5>
                  <h3>{stats.walletBalance}</h3>
                </div>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Row>
        {/* Recent Bookings */}
        <Col xs={12} xl={6} className="mb-4">
          <Card border="light" className="shadow-sm">
            <Card.Header>
              <h5 className="mb-0">Recent Bookings</h5>
            </Card.Header>
            <Card.Body className="pt-0">
              <Table hover responsive>
                <thead>
                  <tr>
                    <th>User</th>
                    <th>Game</th>
                    <th>Amount</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {recentBookings.map(b => (
                    <tr key={b.id}>
                      <td>{b.user}</td>
                      <td>{b.game}</td>
                      <td>{b.amount}</td>
                      <td>
                        <Badge bg={
                          b.status === "Confirmed" ? "success" :
                          b.status === "Pending" ? "warning" :
                          "danger"
                        }>
                          {b.status}
                        </Badge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </Card.Body>
          </Card>
        </Col>

        {/* Recent Users */}
        <Col xs={12} xl={6} className="mb-4">
          <Card border="light" className="shadow-sm">
            <Card.Header>
              <h5 className="mb-0">Recent Users</h5>
            </Card.Header>
            <Card.Body className="pt-0">
              <Table hover responsive>
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                  </tr>
                </thead>
                <tbody>
                  {recentUsers.map(u => (
                    <tr key={u.id}>
                      <td>{u.name}</td>
                      <td>{u.email}</td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </>
  );
};

export default Dashboard;
