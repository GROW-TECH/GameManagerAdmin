import React, { useState } from "react";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faHome, faSearch, faEdit, faTrash, faPlus, faUserShield } from '@fortawesome/free-solid-svg-icons';
import { Col, Row, Form, Button, Breadcrumb, InputGroup, Table, Modal, Badge } from '@themesberg/react-bootstrap';

export default () => {

  const permissionsList = [
    "Booking Access",
    "Vendor Access",
    "Wallet Access",
    "Game Access",
    "Reports Access",
  ];

  const [subAdmins, setSubAdmins] = useState([
    { 
      id: 1, 
      name: "John Admin", 
      email: "john@example.com",
      permissions: ["Booking Access", "Game Access"]
    },
    { 
      id: 2, 
      name: "Sara Manager", 
      email: "sara@example.com",
      permissions: ["Vendor Access", "Wallet Access", "Reports Access"]
    }
  ]);

  const [showModal, setShowModal] = useState(false);
  const [editingAdmin, setEditingAdmin] = useState(null);

  const [form, setForm] = useState({
    name: "",
    email: "",
    permissions: []
  });

  const togglePermission = (perm) => {
    setForm(prev => ({
      ...prev,
      permissions: prev.permissions.includes(perm)
        ? prev.permissions.filter(p => p !== perm)
        : [...prev.permissions, perm]
    }));
  };

  const openAdd = () => {
    setEditingAdmin(null);
    setForm({ name: "", email: "", permissions: [] });
    setShowModal(true);
  };

  const openEdit = (admin) => {
    setEditingAdmin(admin);
    setForm(admin);
    setShowModal(true);
  };

  const saveAdmin = () => {
    if (!form.name || !form.email) return;

    if (editingAdmin) {
      setSubAdmins(subAdmins.map(a => a.id === editingAdmin.id ? form : a));
    } else {
      setSubAdmins([...subAdmins, { ...form, id: Date.now() }]);
    }
    setShowModal(false);
  };

  const deleteAdmin = (id) =>
    setSubAdmins(subAdmins.filter(a => a.id !== id));


  return (
    <>
      {/* HEADER */}
      <div className="d-flex justify-content-between flex-wrap flex-md-nowrap align-items-center py-4">
        <div>
          <Breadcrumb className="d-none d-md-inline-block" listProps={{ className: "breadcrumb-dark breadcrumb-transparent" }}>
            <Breadcrumb.Item><FontAwesomeIcon icon={faHome} /></Breadcrumb.Item>
            <Breadcrumb.Item>Admin</Breadcrumb.Item>
            <Breadcrumb.Item active>Sub-Admin Roles</Breadcrumb.Item>
          </Breadcrumb>
          <h4>Sub-Admin Role Management</h4>
          <p className="mb-0">Create and manage sub-admin permissions</p>
        </div>

        <Button onClick={openAdd} variant="primary" size="sm">
          <FontAwesomeIcon icon={faPlus} className="me-2" />
          Create Sub-Admin
        </Button>
      </div>

      {/* SEARCH */}
      <div className="table-settings mb-4">
        <Row className="justify-content-between align-items-center">
          <Col xs={8} md={6} lg={4}>
            <InputGroup>
              <InputGroup.Text><FontAwesomeIcon icon={faSearch} /></InputGroup.Text>
              <Form.Control type="text" placeholder="Search sub-admins..." />
            </InputGroup>
          </Col>
        </Row>
      </div>

      {/* TABLE */}
      <Table hover responsive className="table-centered table-nowrap rounded mb-0">
        <thead className="thead-light">
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Permissions</th>
            <th className="text-end">Actions</th>
          </tr>
        </thead>

        <tbody>
          {subAdmins.map(admin => (
            <tr key={admin.id}>
              <td>
                <FontAwesomeIcon icon={faUserShield} className="me-2 text-primary" />
                {admin.name}
              </td>
              <td>{admin.email}</td>

              <td>
                {admin.permissions.map((p, i) => (
                  <Badge bg="secondary" className="me-2" key={i}>{p}</Badge>
                ))}
              </td>

              <td className="text-end">
                <Button variant="outline-primary" size="sm" className="me-2" onClick={() => openEdit(admin)}>
                  <FontAwesomeIcon icon={faEdit} />
                </Button>
                <Button variant="outline-danger" size="sm" onClick={() => deleteAdmin(admin.id)}>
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
          <Modal.Title>{editingAdmin ? "Edit Sub-Admin" : "Create Sub-Admin"}</Modal.Title>
        </Modal.Header>

        <Modal.Body>
          <Form>

            <Form.Group className="mb-3">
              <Form.Label>Full Name</Form.Label>
              <Form.Control 
                value={form.name} 
                onChange={e => setForm({ ...form, name: e.target.value })} 
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Email</Form.Label>
              <Form.Control 
                type="email"
                value={form.email} 
                onChange={e => setForm({ ...form, email: e.target.value })} 
              />
            </Form.Group>

            <Form.Group>
              <Form.Label className="mb-2">Assign Permissions</Form.Label>

              {permissionsList.map((perm, index) => (
                <Form.Check 
                  key={index}
                  type="checkbox"
                  label={perm}
                  checked={form.permissions.includes(perm)}
                  onChange={() => togglePermission(perm)}
                  className="mb-2"
                />
              ))}
            </Form.Group>

          </Form>
        </Modal.Body>

        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowModal(false)}>Cancel</Button>
          <Button variant="primary" onClick={saveAdmin}>Save</Button>
        </Modal.Footer>
      </Modal>
    </>
  );
};
