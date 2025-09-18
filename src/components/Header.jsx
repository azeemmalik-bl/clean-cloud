// src/components/Header.jsx
import React from "react";
import { Navbar, Nav, NavDropdown, Button, Container } from "react-bootstrap";
import logo from "../assets/logo.jpg";
import "./Header.css";

export default function Header() {
  return (
    <Navbar
      expand="lg"
      style={{ backgroundColor: "#003A96" }}
      variant="dark"
      sticky="top"
    >
      <Container fluid>
        {/* Logo */}
        <Navbar.Brand href="https://www.suddrop.ca">
          <img
            src={logo}
            alt="SudDrop Logo"
            style={{ height: "40px", marginRight: "10px" }}
          />
        </Navbar.Brand>

        {/* Mobile toggle */}
        <Navbar.Toggle aria-controls="main-navbar" />

        {/* Collapsible nav items */}
        <Navbar.Collapse id="main-navbar">
          <Nav
            className="mx-auto" // centers menu items
            style={{
              fontFamily: "Montserrat, sans-serif",
              fontWeight: 600,
            }}
          >
            <NavDropdown title="Services & Pricing" id="services-dropdown">
              <NavDropdown.Item href="https://www.suddrop.ca/wash-and-fold">
                Wash & Fold
              </NavDropdown.Item>
              <NavDropdown.Item href="https://www.suddrop.ca/dry-cleaning">
                Dry Cleaning
              </NavDropdown.Item>
            </NavDropdown>

            <Nav.Link href="https://www.suddrop.ca/suddrop-plus">
              SudDrop+
            </Nav.Link>
            <Nav.Link href="https://www.suddrop.ca/commercial-laundry-service">
              Commercial
            </Nav.Link>
            <Nav.Link href="https://www.suddrop.ca/support">Support</Nav.Link>
          </Nav>

          {/* Back button */}
          <Button
            variant="light"
            style={{ fontWeight: 600, marginTop: "5px", marginBottom: "5px" }}
            className="ms-lg-2"
            onClick={() => window.history.back()}
          >
            Back
          </Button>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
