import React, { useState } from "react";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faHome,
  faSearch,
  faCheckCircle,
  faBan,
  faUsers,
  faMoneyBillWave,
  faIdBadge
} from '@fortawesome/free-solid-svg-icons';
import {
  Col, Row, Form, Button, Breadcrumb,
  InputGroup, Table, Modal
} from '@themesberg/react-bootstrap';

export default () => {

  const [vendors, setVendors] = useState([
    { id: 1, name: "Gaming Arena", contact: "9876543210", referral: "VEN123", approved: true },
    { id: 2, name: "Fun Zone", contact: "9123456780", referral: "", approved: false },
  ]);

  const [showReferralModal, setShowReferralModal] = useState(false);
  const [selectedVendor, setSelectedVendor] = useState(null);
  const [referralCode, setReferralCode] = useState("");

  const approveVendor = (id) =>
    setVendors(vendors.map(v => v.id === id ? { ...v, approved: true } : v));

  const blockVendor = (id) =>
    setVendors(vendors.map(v => v.id === id ? { ...v, approved: false } : v));

  const openReferralModal = (vendor) => {
    setSelectedVendor(vendor);
    setReferralCode(vendor.referral || "");
    setShowReferralModal(true);
  };

  const saveReferral = () => {
    setVendors(vendors.map(v =>
      v.id === selectedVendor.id ? { ...v, referral: referralCode } : v
    ));
    setShowReferralModal(false);
  };

  return (
    <>
      {/* HEADER */}
      <div className="d-flex justify-content-between flex-wrap flex-md-nowrap align-items-center py-4">
        <div>
          <Breadcrumb className="d-none d-md-inline-block"
            listProps={{ className: "breadcrumb-dark breadcrumb-transparent" }}>
            <Breadcrumb.Item><FontAwesomeIcon icon={faHome} /></Breadcrumb.Item>
            <Breadcrumb.Item>Admin</Breadcrumb.Item>
            <Breadcrumb.Item active>Vendor Management</Breadcrumb.Item>
          </Breadcrumb>

          <h4>Vendor Management</h4>
          <p className="mb-0">Approve, manage and monitor vendors</p>
        </div>
      </div>

      {/* SEARCH */}
      <div className="table-settings mb-4">
        <Row className="justify-content-between align-items-center">
          <Col xs={8} md={6} lg={4}>
            <InputGroup>
              <InputGroup.Text><FontAwesomeIcon icon={faSearch} /></InputGroup.Text>
              <Form.Control type="text" placeholder="Search vendors..." />
            </InputGroup>
          </Col>
        </Row>
      </div>

      {/* VENDOR TABLE */}
      <Table hover responsive className="table-centered table-nowrap rounded mb-0">
        <thead className="thead-light">
          <tr>
            <th>Vendor Name</th>
            <th>Contact</th>
            <th>Referral ID</th>
            <th>Status</th>
            <th className="text-end">Actions</th>
          </tr>
        </thead>

        <tbody>
          {vendors.map(vendor => (
            <tr key={vendor.id}>
              <td>{vendor.name}</td>
              <td>{vendor.contact}</td>
              <td>{vendor.referral || <span className="text-muted">Not Assigned</span>}</td>

              <td>
                {vendor.approved ?
                  <span className="text-success fw-bold">Approved</span>
                  :
                  <span className="text-danger fw-bold">Blocked</span>
                }
              </td>

              <td className="text-end">

                {/* ASSIGN REFERRAL */}
                <Button
                  variant="outline-info"
                  size="sm"
                  className="me-2"
                  onClick={() => openReferralModal(vendor)}
                >
                  <FontAwesomeIcon icon={faIdBadge} /> Assign Referral
                </Button>

                {/* VIEW USERS */}
                <Button
                  variant="outline-secondary"
                  size="sm"
                  className="me-2"
                >
                  <FontAwesomeIcon icon={faUsers} /> Users
                </Button>

                {/* VIEW EARNINGS */}
                <Button
                  variant="outline-warning"
                  size="sm"
                  className="me-2"
                >
                  <FontAwesomeIcon icon={faMoneyBillWave} /> Earnings
                </Button>

                {/* APPROVE / BLOCK */}
                {vendor.approved ? (
                  <Button
                    variant="outline-danger"
                    size="sm"
                    onClick={() => blockVendor(vendor.id)}
                  >
                    <FontAwesomeIcon icon={faBan} /> Block
                  </Button>
                ) : (
                  <Button
                    variant="outline-success"
                    size="sm"
                    onClick={() => approveVendor(vendor.id)}
                  >
                    <FontAwesomeIcon icon={faCheckCircle} /> Approve
                  </Button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </Table>

      {/* REFERRAL MODAL */}
      <Modal show={showReferralModal} onHide={() => setShowReferralModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Assign Referral ID</Modal.Title>
        </Modal.Header>

        <Modal.Body>
          <Form.Group>
            <Form.Label>Referral ID</Form.Label>
            <Form.Control
              value={referralCode}
              onChange={e => setReferralCode(e.target.value)}
              placeholder="Enter referral code"
            />
          </Form.Group>
        </Modal.Body>

        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowReferralModal(false)}>
            Cancel
          </Button>

          <Button variant="primary" onClick={saveReferral}>
            Save
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
};
