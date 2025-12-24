import React, { useState } from "react";
import { useLocation } from "react-router-dom";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faChartPie,
  faHandHoldingUsd,
  faCog,
  faSignOutAlt,
  faTimes,
  faMoneyBillWave,
  faUsers,
  faCalendarCheck,
  faUserShield,
  faStore,
  faClock
} from "@fortawesome/free-solid-svg-icons";
import { Nav, Image, Button, Navbar } from '@themesberg/react-bootstrap';
import { Link } from 'react-router-dom';

import { Routes } from "../routes";
import ReactHero from "../assets/img/technologies/react-hero-logo.svg";
import ProfilePicture from "../assets/img/team/profile-picture-3.jpg";

export default () => {

  const location = useLocation();
  const { pathname } = location;
  const [show, setShow] = useState(false);

  const onCollapse = () => setShow(!show);

  const NavItem = ({ title, link, icon }) => {
    const navItemClassName = link === pathname ? "active" : "";

    return (
      <Nav.Item className={navItemClassName} onClick={() => setShow(false)}>
        <Nav.Link as={Link} to={link}>
          <span>
            {icon && <span className="sidebar-icon"><FontAwesomeIcon icon={icon} /></span>}
            <span className="sidebar-text">{title}</span>
          </span>
        </Nav.Link>
      </Nav.Item>
    );
  };

  return (
    <>
      {/* Mobile navbar */}
      <Navbar expand={false} collapseOnSelect variant="dark" className="navbar-theme-primary px-4 d-md-none">
        <Navbar.Brand className="me-lg-5" as={Link} to={Routes.DashboardOverview.path}>
          <Image src={ReactHero} className="navbar-brand-light" />
        </Navbar.Brand>

        <Navbar.Toggle as={Button} aria-controls="main-navbar" onClick={onCollapse}>
          <span className="navbar-toggler-icon" />
        </Navbar.Toggle>
      </Navbar>

      {/* Sidebar without slide animation */}
      <div className={`sidebar d-md-block bg-primary text-white ${show ? "d-block" : "d-none d-md-block"}`}>

        <div className="sidebar-inner px-4 pt-3">

          {/* Mobile user card */}
          <div className="user-card d-flex d-md-none align-items-center justify-content-between pb-4">
            <div className="d-flex align-items-center">
              <div className="user-avatar lg-avatar me-4">
                <Image src={ProfilePicture} className="card-img-top rounded-circle border-white" />
              </div>
              <div className="d-block">
                <h6>Hi, Jane</h6>
                <Button as={Link} variant="secondary" size="xs" to={Routes.Signin.path} className="text-dark">
                  <FontAwesomeIcon icon={faSignOutAlt} className="me-2" /> Sign Out
                </Button>
              </div>
            </div>

            <Nav.Link className="d-md-none" onClick={onCollapse}>
              <FontAwesomeIcon icon={faTimes} />
            </Nav.Link>
          </div>

          {/* Menu */}
          <Nav className="flex-column pt-3 pt-md-0">

            <NavItem
              title="Dashboard"
              link={Routes.DashboardOverview.path}
              icon={faChartPie}
            />

            <NavItem
              title="Game Management"
              link={Routes.Transactions.path}
              icon={faHandHoldingUsd}
            />

            <NavItem
              title="Slots"
              link="/slots"
              icon={faClock}
            />

            <NavItem
              title="Bookings"
              link="/bookings"
              icon={faCalendarCheck}
            />

            <NavItem
              title="Vendors"
              link="/vendors"
              icon={faStore}
            />

            <NavItem
              title="Wallet & Referral System"
              link="/wallet"
              icon={faMoneyBillWave}
            />

            <NavItem
              title="Users"
              link="/users"
              icon={faUsers}
            />

            <NavItem
              title="Sub-Admin Roles"
              link="/sub-admins"
              icon={faUserShield}
            />

            <NavItem
              title="Settings"
              link={Routes.Settings.path}
              icon={faCog}
            />

          </Nav>

        </div>
      </div>
    </>
  );
};
