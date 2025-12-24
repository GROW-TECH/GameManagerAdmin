import React, { useState } from "react";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faHome,
  faSearch,
  faSnowflake,
  faEdit,
  faMoneyBillWave,
  faExchangeAlt
} from '@fortawesome/free-solid-svg-icons';
import {
  Col,
  Row,
  Form,
  Button,
  Breadcrumb,
  InputGroup,
  Table,
  Modal,
  Tabs,
  Tab
} from '@themesberg/react-bootstrap';

export default () => {

  /* =========================
     DUMMY DATA
  ========================= */

  const [wallets, setWallets] = useState([
    { id: 1, vendor: "Vendor A", balance: 1200, frozen: false },
    { id: 2, vendor: "Vendor B", balance: 900, frozen: true },
  ]);

  const [referrals, setReferrals] = useState([
    { id: 1, user: "John", amount: 200 },
    { id: 2, user: "Ajith", amount: 150 },
  ]);

  const [transactions, setTransactions] = useState([
    { id: 1, type: "Credit", user: "Vendor A", amount: 300 },
    { id: 2, type: "Referral", user: "John", amount: 200 },
  ]);

  /* =========================
     STATE
  ========================= */

  const [showAdjustModal, setShowAdjustModal] = useState(false);
  const [selectedWallet, setSelectedWallet] = useState(null);
  const [adjustAmount, setAdjustAmount] = useState("");

  const openAdjust = (wallet) => {
    setSelectedWallet(wallet);
    setAdjustAmount("");
    setShowAdjustModal(true);
  };

  const saveAdjustment = () => {
    setWallets(wallets.map(w =>
      w.id === selectedWallet.id
        ? { ...w, balance: Number(w.balance) + Number(adjustAmount) }
        : w
    ));
    setShowAdjustModal(false);
  };

  const toggleFreeze = (id) => {
    setWallets(wallets.map(w =>
      w.id === id ? { ...w, frozen: !w.frozen } : w
    ));
  };

  return (
    <>
      {/* HEADER */}
      <div className="d-flex justify-content-between flex-wrap flex-md-nowrap align-items-center py-4">
        <div>
          <Breadcrumb className="d-none d-md-inline-block" listProps={{ className: "breadcrumb-dark breadcrumb-transparent" }}>
            <Breadcrumb.Item><FontAwesomeIcon icon={faHome} /></Breadcrumb.Item>
            <Breadcrumb.Item>Admin</Breadcrumb.Item>
            <Breadcrumb.Item active>Wallet & Referral Management</Breadcrumb.Item>
          </Breadcrumb>
          <h4>Wallet & Referral Management</h4>
          <p className="mb-0">Monitor vendor balances, referral income & transactions</p>
        </div>
      </div>

      {/* SEARCH BAR */}
      <div className="table-settings mb-4">
        <Row className="justify-content-between align-items-center">
          <Col xs={8} md={6} lg={4}>
            <InputGroup>
              <InputGroup.Text><FontAwesomeIcon icon={faSearch} /></InputGroup.Text>
              <Form.Control type="text" placeholder="Search..." />
            </InputGroup>
          </Col>
        </Row>
      </div>

      {/* TABS */}
      <Tabs defaultActiveKey="wallets" className="mb-4">

        {/* ================= WALLET TABLE ================= */}
        <Tab eventKey="wallets" title="Wallet Balances">
          <Table hover responsive className="table-centered table-nowrap rounded mb-0">
            <thead>
              <tr>
                <th>Vendor</th>
                <th>Balance</th>
                <th>Status</th>
                <th className="text-end">Actions</th>
              </tr>
            </thead>
            <tbody>
              {wallets.map(w => (
                <tr key={w.id}>
                  <td>{w.vendor}</td>
                  <td>₹{w.balance}</td>
                  <td>{w.frozen ? "Frozen" : "Active"}</td>
                  <td className="text-end">
                    <Button
                      variant="outline-warning"
                      size="sm"
                      className="me-2"
                      onClick={() => toggleFreeze(w.id)}
                    >
                      <FontAwesomeIcon icon={faSnowflake} /> Freeze
                    </Button>

                    <Button
                      variant="outline-primary"
                      size="sm"
                      onClick={() => openAdjust(w)}
                    >
                      <FontAwesomeIcon icon={faEdit} /> Adjust
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        </Tab>

        {/* ================= REFERRALS TABLE ================= */}
        <Tab eventKey="referrals" title="Referral Earnings">
          <Table hover responsive className="table-centered table-nowrap rounded mb-0">
            <thead>
              <tr>
                <th>User</th>
                <th>Earned</th>
              </tr>
            </thead>
            <tbody>
              {referrals.map(r => (
                <tr key={r.id}>
                  <td>{r.user}</td>
                  <td>₹{r.amount}</td>
                </tr>
              ))}
            </tbody>
          </Table>
        </Tab>

        {/* ================= TRANSACTIONS TABLE ================= */}
        <Tab eventKey="transactions" title="Transaction Logs">
          <Table hover responsive className="table-centered table-nowrap rounded mb-0">
            <thead>
              <tr>
                <th>Type</th>
                <th>User</th>
                <th>Amount</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map(t => (
                <tr key={t.id}>
                  <td>{t.type}</td>
                  <td>{t.user}</td>
                  <td>₹{t.amount}</td>
                </tr>
              ))}
            </tbody>
          </Table>
        </Tab>

      </Tabs>

      {/* ================= ADJUST WALLET MODAL ================= */}
      <Modal show={showAdjustModal} onHide={() => setShowAdjustModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Adjust Wallet Balance</Modal.Title>
        </Modal.Header>

        <Modal.Body>
          <p><strong>Vendor:</strong> {selectedWallet?.vendor}</p>
          <p><strong>Current Balance:</strong> ₹{selectedWallet?.balance}</p>

          <Form.Group>
            <Form.Label>Adjustment Amount (+ / -)</Form.Label>
            <Form.Control
              type="number"
              value={adjustAmount}
              onChange={e => setAdjustAmount(e.target.value)}
            />
          </Form.Group>
        </Modal.Body>

        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowAdjustModal(false)}>Cancel</Button>
          <Button variant="primary" onClick={saveAdjustment}>Apply</Button>
        </Modal.Footer>
      </Modal>

    </>
  );
};
