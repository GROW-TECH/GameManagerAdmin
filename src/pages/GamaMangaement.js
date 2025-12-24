import React, { useState } from "react";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCheck, faCog, faHome, faSearch, faEdit, faTrash, faPlus, faToggleOn, faToggleOff } from '@fortawesome/free-solid-svg-icons';
import { Col, Row, Form, Button, ButtonGroup, Breadcrumb, InputGroup, Dropdown, Table, Modal } from '@themesberg/react-bootstrap';

export default () => {

  const [games, setGames] = useState([
    { id: 1, name: "PUBG", description: "Battle royale game", duration: "30 mins", price: 50, status: true },
    { id: 2, name: "FIFA 24", description: "Football game", duration: "20 mins", price: 40, status: false },
  ]);

  const [showModal, setShowModal] = useState(false);
  const [editingGame, setEditingGame] = useState(null);
  const [form, setForm] = useState({ name: "", description: "", duration: "", price: "", status: true });

  const openAdd = () => {
    setEditingGame(null);
    setForm({ name: "", description: "", duration: "", price: "", status: true });
    setShowModal(true);
  };

  const openEdit = (game) => {
    setEditingGame(game);
    setForm(game);
    setShowModal(true);
  };

  const saveGame = () => {
    if (editingGame) {
      setGames(games.map(g => g.id === editingGame.id ? form : g));
    } else {
      setGames([...games, { ...form, id: Date.now() }]);
    }
    setShowModal(false);
  };

  const deleteGame = (id) => setGames(games.filter(g => g.id !== id));

  const toggleStatus = (id) =>
    setGames(games.map(g => g.id === id ? { ...g, status: !g.status } : g));

  return (
    <>
      <div className="d-flex justify-content-between flex-wrap flex-md-nowrap align-items-center py-4">
        <div>
          <Breadcrumb className="d-none d-md-inline-block" listProps={{ className: "breadcrumb-dark breadcrumb-transparent" }}>
            <Breadcrumb.Item><FontAwesomeIcon icon={faHome} /></Breadcrumb.Item>
            <Breadcrumb.Item>Admin</Breadcrumb.Item>
            <Breadcrumb.Item active>Game Management</Breadcrumb.Item>
          </Breadcrumb>
          <h4>Game Management</h4>
          <p className="mb-0">Manage available games</p>
        </div>

        <Button onClick={openAdd} variant="primary" size="sm">
          <FontAwesomeIcon icon={faPlus} className="me-2" />
          Add Game
        </Button>
      </div>

      <div className="table-settings mb-4">
        <Row className="justify-content-between align-items-center">
          <Col xs={8} md={6} lg={4}>
            <InputGroup>
              <InputGroup.Text><FontAwesomeIcon icon={faSearch} /></InputGroup.Text>
              <Form.Control type="text" placeholder="Search games..." />
            </InputGroup>
          </Col>
        </Row>
      </div>

      <Table hover responsive className="table-centered table-nowrap rounded mb-0">
        <thead className="thead-light">
          <tr>
            <th>Game Name</th>
            <th>Description</th>
            <th>Duration</th>
            <th>Price</th>
            <th>Status</th>
            <th className="text-end">Actions</th>
          </tr>
        </thead>
        <tbody>
          {games.map(game => (
            <tr key={game.id}>
              <td>{game.name}</td>
              <td>{game.description}</td>
              <td>{game.duration}</td>
              <td>₹{game.price}</td>
              <td>
                {game.status ? "Enabled" : "Disabled"}
              </td>
              <td className="text-end">
                <Button variant="outline-success" size="sm" className="me-2" onClick={() => toggleStatus(game.id)}>
                  <FontAwesomeIcon icon={game.status ? faToggleOn : faToggleOff} />
                </Button>
                <Button variant="outline-primary" size="sm" className="me-2" onClick={() => openEdit(game)}>
                  <FontAwesomeIcon icon={faEdit} />
                </Button>
                <Button variant="outline-danger" size="sm" onClick={() => deleteGame(game.id)}>
                  <FontAwesomeIcon icon={faTrash} />
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>

      {/* ADD / EDIT MODAL */}
      <Modal show={showModal} onHide={() => setShowModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>{editingGame ? "Edit Game" : "Add Game"}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Game Name</Form.Label>
              <Form.Control value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Description</Form.Label>
              <Form.Control as="textarea" value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Duration</Form.Label>
              <Form.Control value={form.duration} onChange={e => setForm({ ...form, duration: e.target.value })} />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Price</Form.Label>
              <Form.Control type="number" value={form.price} onChange={e => setForm({ ...form, price: e.target.value })} />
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
          <Button variant="primary" onClick={saveGame}>Save</Button>
        </Modal.Footer>
      </Modal>
    </>
  );
};
