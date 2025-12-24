import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faHome,
  faSearch,
  faUserSlash,
  faUserCheck,
  faHistory,
  faUserTag
} from "@fortawesome/free-solid-svg-icons";

import {
  Col,
  Row,
  Form,
  Button,
  Breadcrumb,
  InputGroup,
  Table,
  Modal,
  Badge
} from "@themesberg/react-bootstrap";

export default () => {

  const [users, setUsers] = useState([
    {
      id: 1,
      name: "Rahul Kumar",
      email: "rahul@example.com",
      phone: "9876543210",
      blocked: false,
      referralVendor: "GameZone",
      bookings: ["PUBG - 30 mins", "FIFA 24 - 20 mins"]
    },
    {
      id: 2,
      name: "Anjali Sharma",
      email: "anjali@example.com",
      phone: "9988776655",
      blocked: true,
      referralVendor: null,
      bookings: ["Cricket VR - 25 mins"]
    }
  ]);

  const [selectedUser, setSelectedUser] = useState(null);
  const [showHistory, setShowHistory] = useState(false);

  const toggleBlock = (id) =>
    setUsers(users.map(u => u.id === id ? { ...u, blocked: !u.blocked } : u));

  const openHistory = (user) => {
    setSelectedUser(user);
    setShowHistory(true);
  };

  return (
    <>
      {/* HEADER */}
      <div className="d-flex justify-content-between flex-wrap flex-md-nowrap align-items-center py-4">
        <div>
          <Breadcrumb className="d-none d-md-inline-block" listProps={{ className: "breadcrumb-dark breadcrumb-transparent" }}>
            <Breadcrumb.Item><FontAwesomeIcon icon={faHome} /></Breadcrumb.Item>
            <Breadcrumb.Item>Admin</Breadcrumb.Item>
            <Breadcrumb.Item active>User Management</Breadcrumb.Item>
          </Breadcrumb>

          <h4>User Management</h4>
          <p className="mb-0">Manage registered users</p>
        </div>
      </div>

      {/* SEARCH */}
      <div className="table-settings mb-4">
        <Row className="justify-content-between align-items-center">
          <Col xs={8} md={6} lg={4}>
            <InputGroup>
              <InputGroup.Text><FontAwesomeIcon icon={faSearch} /></InputGroup.Text>
              <Form.Control type="text" placeholder="Search users..." />
            </InputGroup>
          </Col>
        </Row>
      </div>

      {/* USER TABLE */}
      <Table hover responsive className="table-centered table-nowrap rounded mb-0">
        <thead>
          <tr>
            <th>User</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Referral Vendor</th>
            <th>Status</th>
            <th className="text-end">Actions</th>
          </tr>
        </thead>

        <tbody>
          {users.map(user => (
            <tr key={user.id}>
              <td><strong>{user.name}</strong></td>
              <td>{user.email}</td>
              <td>{user.phone}</td>
              <td>
                {user.referralVendor
                  ? <Badge bg="info"><FontAwesomeIcon icon={faUserTag} className="me-1" /> {user.referralVendor}</Badge>
                  : <span>-</span>}
              </td>
              <td>
                {user.blocked
                  ? <Badge bg="danger">Blocked</Badge>
                  : <Badge bg="success">Active</Badge>}
              </td>

              <td className="text-end">

                <Button
                  variant={user.blocked ? "outline-success" : "outline-danger"}
                  size="sm"
                  className="me-2"
                  onClick={() => toggleBlock(user.id)}
                >
                  <FontAwesomeIcon icon={user.blocked ? faUserCheck : faUserSlash} />{" "}
                  {user.blocked ? "Unblock" : "Block"}
                </Button>

                <Button
                  variant="outline-primary"
                  size="sm"
                  onClick={() => openHistory(user)}
                >
                  <FontAwesomeIcon icon={faHistory} /> History
                </Button>

              </td>
            </tr>
          ))}
        </tbody>
      </Table>

      {/* BOOKING HISTORY MODAL */}
      <Modal show={showHistory} onHide={() => setShowHistory(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Booking History</Modal.Title>
        </Modal.Header>

        <Modal.Body>
          {selectedUser && (
            <>
              <h6>{selectedUser.name}</h6>
              <ul>
                {selectedUser.bookings.map((b, i) => (
                  <li key={i}>{b}</li>
                ))}
              </ul>
            </>
          )}
        </Modal.Body>
      </Modal>
    </>
  );
};
