import React, { useState } from "react";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faHome, faSearch, faEdit, faTrash, faPlus, faToggleOn, faToggleOff } from '@fortawesome/free-solid-svg-icons';
import { Col, Row, Form, Button, Breadcrumb, InputGroup, Table, Modal } from '@themesberg/react-bootstrap';

export default () => {

  const [slots, setSlots] = useState([
    { id: 1, game: "PUBG", time: "10:00 AM - 10:30 AM", capacity: 10, status: true },
    { id: 2, game: "FIFA 24", time: "11:00 AM - 11:30 AM", capacity: 8, status: false },
  ]);

  const [games] = useState(["PUBG", "FIFA 24", "Call of Duty", "Free Fire"]);

  const [showModal, setShowModal] = useState(false);
  const [editingSlot, setEditingSlot] = useState(null);

  const [form, setForm] = useState({
    game: "",
    time: "",
    capacity: "",
    status: true
  });

  const openAdd = () => {
    setEditingSlot(null);
    setForm({ game: "", time: "", capacity: "", status: true });
    setShowModal(true);
  };

  const openEdit = (slot) => {
    setEditingSlot(slot);
    setForm(slot);
    setShowModal(true);
  };

  const saveSlot = () => {
    if (editingSlot) {
      setSlots(slots.map(s => s.id === editingSlot.id ? form : s));
    } else {
      setSlots([...slots, { ...form, id: Date.now() }]);
    }
    setShowModal(false);
  };

  const deleteSlot = (id) =>
    setSlots(slots.filter(s => s.id !== id));

  const toggleStatus = (id) =>
    setSlots(slots.map(s => s.id === id ? { ...s, status: !s.status } : s));

  return (
    <>
      {/* HEADER */}
      <div className="d-flex justify-content-between flex-wrap flex-md-nowrap align-items-center py-4">
        <div>
          <Breadcrumb className="d-none d-md-inline-block" listProps={{ className: "breadcrumb-dark breadcrumb-transparent" }}>
            <Breadcrumb.Item><FontAwesomeIcon icon={faHome} /></Breadcrumb.Item>
            <Breadcrumb.Item>Admin</Breadcrumb.Item>
            <Breadcrumb.Item active>Slot Management</Breadcrumb.Item>
          </Breadcrumb>

          <h4>🕒 Slot Management</h4>
          <p className="mb-0">Create & manage game slots</p>
        </div>

        <Button onClick={openAdd} variant="primary" size="sm">
          <FontAwesomeIcon icon={faPlus} className="me-2" />
          Create Slot
        </Button>
      </div>

      {/* SEARCH */}
      <div className="table-settings mb-4">
        <Row className="justify-content-between align-items-center">
          <Col xs={8} md={6} lg={4}>
            <InputGroup>
              <InputGroup.Text><FontAwesomeIcon icon={faSearch} /></InputGroup.Text>
              <Form.Control type="text" placeholder="Search slots..." />
            </InputGroup>
          </Col>
        </Row>
      </div>

      {/* TABLE */}
      <Table hover responsive className="table-centered table-nowrap rounded mb-0">
        <thead className="thead-light">
          <tr>
            <th>Game</th>
            <th>Slot Time</th>
            <th>Capacity</th>
            <th>Status</th>
            <th className="text-end">Actions</th>
          </tr>
        </thead>

        <tbody>
          {slots.map(slot => (
            <tr key={slot.id}>
              <td>{slot.game}</td>
              <td>{slot.time}</td>
              <td>{slot.capacity} Players</td>
              <td>{slot.status ? "Enabled" : "Disabled"}</td>

              <td className="text-end">
                <Button variant="outline-success" size="sm" className="me-2" onClick={() => toggleStatus(slot.id)}>
                  <FontAwesomeIcon icon={slot.status ? faToggleOn : faToggleOff} />
                </Button>

                <Button variant="outline-primary" size="sm" className="me-2" onClick={() => openEdit(slot)}>
                  <FontAwesomeIcon icon={faEdit} />
                </Button>

                <Button variant="outline-danger" size="sm" onClick={() => deleteSlot(slot.id)}>
                  <FontAwesomeIcon icon={faTrash} />
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>

      {/* MODAL */}
      <Modal show={showModal} onHide={() => setShowModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>{editingSlot ? "Edit Slot" : "Create Slot"}</Modal.Title>
        </Modal.Header>

        <Modal.Body>
          <Form>

            <Form.Group className="mb-3">
              <Form.Label>Select Game</Form.Label>
              <Form.Select
                value={form.game}
                onChange={e => setForm({ ...form, game: e.target.value })}
              >
                <option value="">Select</option>
                {games.map((g, i) => <option key={i}>{g}</option>)}
              </Form.Select>
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Slot Time</Form.Label>
              <Form.Control
                value={form.time}
                onChange={e => setForm({ ...form, time: e.target.value })}
                placeholder="e.g., 10:00 AM - 10:30 AM"
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Capacity</Form.Label>
              <Form.Control
                type="number"
                value={form.capacity}
                onChange={e => setForm({ ...form, capacity: e.target.value })}
              />
            </Form.Group>

            <Form.Group>
              <Form.Check
                type="switch"
                label="Enabled"
                checked={form.status}
                onChange={e => setForm({ ...form, status: e.target.checked })}
              />
            </Form.Group>

          </Form>
        </Modal.Body>

        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowModal(false)}>Cancel</Button>
          <Button variant="primary" onClick={saveSlot}>Save</Button>
        </Modal.Footer>
      </Modal>
    </>
  );
};
