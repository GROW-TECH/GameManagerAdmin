import React, { useState } from "react";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCog } from '@fortawesome/free-solid-svg-icons';
import { Col, Row, Card, Form, Button, Breadcrumb } from '@themesberg/react-bootstrap';

export default () => {

  const [settings, setSettings] = useState({
    systemStatus: true,
    commission: 10,
    timezone: "Asia/Kolkata",
    companyName: "GameZone Pvt Ltd",
    companyEmail: "support@gamezone.com",
    companyPhone: "+91 99999 99999",
    address: "Chennai, India"
  });

  const update = (field, value) => {
    setSettings(prev => ({ ...prev, [field]: value }));
  };

  const saveSettings = () => {
    console.log("Saved:", settings);
    alert("Settings saved successfully");
  };

  return (
    <>
      {/* HEADER */}
      <div className="d-flex justify-content-between flex-wrap flex-md-nowrap align-items-center py-4">
        <div>
          <Breadcrumb className="d-none d-md-inline-block" listProps={{ className: "breadcrumb-dark breadcrumb-transparent" }}>
            <Breadcrumb.Item><FontAwesomeIcon icon={faCog} /></Breadcrumb.Item>
            <Breadcrumb.Item active>Settings</Breadcrumb.Item>
          </Breadcrumb>

          <h4>⚙️ Settings Module</h4>
          <p className="mb-0">Manage system configuration and company details</p>
        </div>
      </div>

      <Row>
        <Col xs={12} xl={8}>
          <Card border="light" className="bg-white shadow-sm mb-4">
            <Card.Body>

              <h5 className="mb-4">System Settings</h5>

              <Form>

                {/* System Status */}
                <Form.Group className="mb-4">
                  <Form.Label>System Status</Form.Label>
                  <Form.Check 
                    type="switch"
                    label={settings.systemStatus ? "Active" : "Disabled"}
                    checked={settings.systemStatus}
                    onChange={e => update("systemStatus", e.target.checked)}
                  />
                </Form.Group>

                {/* Commission */}
                <Form.Group className="mb-4">
                  <Form.Label>Commission Percentage (%)</Form.Label>
                  <Form.Control
                    type="number"
                    value={settings.commission}
                    onChange={e => update("commission", e.target.value)}
                  />
                </Form.Group>

                {/* Timezone */}
                <Form.Group className="mb-4">
                  <Form.Label>Timezone</Form.Label>
                  <Form.Select 
                    value={settings.timezone}
                    onChange={e => update("timezone", e.target.value)}
                  >
                    <option value="Asia/Kolkata">Asia/Kolkata (IST)</option>
                    <option value="UTC">UTC</option>
                    <option value="Asia/Dubai">Asia/Dubai</option>
                    <option value="America/New_York">America/New_York</option>
                  </Form.Select>
                </Form.Group>

                <hr />

                <h5 className="mb-4">Company Information</h5>

                <Form.Group className="mb-3">
                  <Form.Label>Company Name</Form.Label>
                  <Form.Control
                    value={settings.companyName}
                    onChange={e => update("companyName", e.target.value)}
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Email</Form.Label>
                  <Form.Control
                    type="email"
                    value={settings.companyEmail}
                    onChange={e => update("companyEmail", e.target.value)}
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Phone</Form.Label>
                  <Form.Control
                    value={settings.companyPhone}
                    onChange={e => update("companyPhone", e.target.value)}
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Address</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={3}
                    value={settings.address}
                    onChange={e => update("address", e.target.value)}
                  />
                </Form.Group>

                <div className="mt-4">
                  <Button variant="primary" onClick={saveSettings}>
                    Save Settings
                  </Button>
                </div>

              </Form>

            </Card.Body>
          </Card>
        </Col>
      </Row>
    </>
  );
};
