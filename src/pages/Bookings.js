import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faHome,
  faSearch,
  faFilter,
  faTimesCircle
} from "@fortawesome/free-solid-svg-icons";
import {
  Col,
  Row,
  Form,
  Button,
  Breadcrumb,
  InputGroup,
  Table,
  Dropdown
} from "@themesberg/react-bootstrap";

export default () => {

  const [bookings, setBookings] = useState([
    { id: 1, user: "Arun", game: "PUBG", vendor: "Zone 1", slot: "5:00 PM", amount: 120, date: "2025-01-10", status: "Confirmed" },
    { id: 2, user: "Vijay", game: "FIFA 24", vendor: "Arena Hub", slot: "7:00 PM", amount: 100, date: "2025-01-09", status: "Completed" },
    { id: 3, user: "Suresh", game: "Valorant", vendor: "GameZone", slot: "6:00 PM", amount: 150, date: "2025-01-08", status: "Cancelled" },
  ]);

  const [filters, setFilters] = useState({
    search: "",
    game: "All",
    user: "All",
    vendor: "All"
  });

  const cancelBooking = (id) =>
    setBookings(bookings.map(b => b.id === id ? { ...b, status: "Cancelled" } : b));

  const filtered = bookings.filter(b =>
    (filters.search === "" ||
      b.user.toLowerCase().includes(filters.search.toLowerCase()) ||
      b.game.toLowerCase().includes(filters.search.toLowerCase())) &&
    (filters.game === "All" || b.game === filters.game) &&
    (filters.user === "All" || b.user === filters.user) &&
    (filters.vendor === "All" || b.vendor === filters.vendor)
  );

  return (
    <>
      {/* HEADER */}
      <div className="d-flex justify-content-between flex-wrap flex-md-nowrap align-items-center py-4">
        <div>
          <Breadcrumb className="d-none d-md-inline-block" listProps={{ className: "breadcrumb-dark breadcrumb-transparent" }}>
            <Breadcrumb.Item><FontAwesomeIcon icon={faHome} /></Breadcrumb.Item>
            <Breadcrumb.Item>Admin</Breadcrumb.Item>
            <Breadcrumb.Item active>Bookings</Breadcrumb.Item>
          </Breadcrumb>
          <h4>Bookings Management</h4>
          <p className="mb-0">View & manage all game bookings</p>
        </div>
      </div>

      {/* FILTERS */}
      <div className="table-settings mb-4">
        <Row className="align-items-center">

          {/* Search */}
          <Col xs={12} md={4} className="mb-2">
            <InputGroup>
              <InputGroup.Text>
                <FontAwesomeIcon icon={faSearch} />
              </InputGroup.Text>
              <Form.Control
                placeholder="Search user or game..."
                value={filters.search}
                onChange={e => setFilters({ ...filters, search: e.target.value })}
              />
            </InputGroup>
          </Col>

          {/* Game Filter */}
          <Col xs={6} md={2} className="mb-2">
            <Form.Select
              value={filters.game}
              onChange={e => setFilters({ ...filters, game: e.target.value })}
            >
              <option>All</option>
              <option>PUBG</option>
              <option>FIFA 24</option>
              <option>Valorant</option>
            </Form.Select>
          </Col>

          {/* User Filter */}
          <Col xs={6} md={2} className="mb-2">
            <Form.Select
              value={filters.user}
              onChange={e => setFilters({ ...filters, user: e.target.value })}
            >
              <option>All</option>
              <option>Arun</option>
              <option>Vijay</option>
              <option>Suresh</option>
            </Form.Select>
          </Col>

          {/* Vendor Filter */}
          <Col xs={6} md={2} className="mb-2">
            <Form.Select
              value={filters.vendor}
              onChange={e => setFilters({ ...filters, vendor: e.target.value })}
            >
              <option>All</option>
              <option>Zone 1</option>
              <option>Arena Hub</option>
              <option>GameZone</option>
            </Form.Select>
          </Col>

        </Row>
      </div>

      {/* TABLE */}
      <Table hover responsive className="table-centered table-nowrap rounded mb-0">
        <thead className="thead-light">
          <tr>
            <th>User</th>
            <th>Game</th>
            <th>Vendor</th>
            <th>Slot</th>
            <th>Amount</th>
            <th>Date</th>
            <th>Status</th>
            <th className="text-end">Action</th>
          </tr>
        </thead>

        <tbody>
          {filtered.map(b => (
            <tr key={b.id}>
              <td>{b.user}</td>
              <td>{b.game}</td>
              <td>{b.vendor}</td>
              <td>{b.slot}</td>
              <td>₹{b.amount}</td>
              <td>{b.date}</td>

              <td>
                <span className={
                  b.status === "Confirmed" ? "text-success" :
                  b.status === "Completed" ? "text-primary" :
                  "text-danger"
                }>
                  {b.status}
                </span>
              </td>

              <td className="text-end">
                {b.status !== "Cancelled" && b.status !== "Completed" && (
                  <Button
                    variant="outline-danger"
                    size="sm"
                    onClick={() => cancelBooking(b.id)}
                  >
                    <FontAwesomeIcon icon={faTimesCircle} className="me-2" />
                    Cancel
                  </Button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
    </>
  );
};
