import React from "react";
import { useState } from "react";
import {
  FaBars,
  FaFacebookF,
  FaLinkedinIn,
  FaYoutube,
  FaTimes,
  FaGlobe,
  FaPhone,
  FaInstagram,
  FaSearch,
} from "react-icons/fa";
import { TfiEmail } from "react-icons/tfi";
import { FaPhoneVolume } from "react-icons/fa6";
import { BiSearchAlt } from "react-icons/bi";

import "./Header.css";

function Header() {
  const [showSearch, setShowSearch] = useState(false);
  const [query, setQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);

  const handleSearch = (e) => {
    e.preventDefault();
    alert(`Searching for: ${query}`);
  };

  const [menuOpen, setMenuOpen] = useState(false);

  const [openMenus, setOpenMenus] = useState({});

  const toggleSubmenu = (menuName) => {
    setOpenMenus((prev) => ({
      ...prev,
      [menuName]: !prev[menuName], 
    }));
  };

  return (
    <>
      <header>
        {/*======================================= TOP-BAR SECTION CODE ======================================= */}

        <div className="top-bar">
          <div className="top-right">
            <a href="#" className="facebook-icon">
              <FaFacebookF />
            </a>
            <a href="#" className="linkedin-icon">
              <FaLinkedinIn />
            </a>
            <a href="#" className="youtube-icon">
              <FaYoutube />
            </a>
          </div>
        </div>

        {/*======================================= MIDDLE-BAR SECTION CODE ======================================= */}

        <div className="middle-bar">
          <div className="logo">
            <img src="./src/Components/Assets/Niyoline-Logo.jpg" alt="Logo" />
            <h2>Niyoline</h2>
          </div>

          <div className="info">
            <div className="email-info">
              <TfiEmail className="email-icon" />
              <div className="email-data">
                <h4>Email Us</h4>
                <p>info@niyolineemail.com</p>
              </div>
            </div>
            <div className="phone-info">
              <FaPhoneVolume className="phone-icon" />
              <div className="phone-data">
                <h4>Contact Us</h4>
                <p>+91 9640004123</p>
              </div>
            </div>
          </div>
        </div>

        {/*======================================= BOTTOM-BAR SECTION CODE ======================================= */}

        <div className="bottom-bar">
          <nav>
            <ul className="nav-menu">
              <li className="nav-item">HOME</li>

              <li className="nav-item dropdown">
                ABOUT US ⮟
                <ul className="dropdown-menu">
                  <li>ABOUT</li>
                  <li>MANAGEMENT</li>
                  <li>CSR-NIYOLINE FOUNDATION</li>
                  <li>PHOTO GALLERY</li>
                  <li>NIYOLINE EXPRESS</li>
                </ul>
              </li>

              <li className="nav-item">MOTORSPORTS & PERFORMANCE</li>

              <li className="nav-item dropdown">
                PRODUCTS ⮟
                <ul className="dropdown-menu">
                  <li className="dropdown-submenu">
                    DIESEL ENGINE OIL ⮞
                    <ul className="dropdown-submenu-menu">
                      <li>TURBO SPECIAL CI-4 PLUS</li>
                      <li>TURBO SPECIAL CI-4</li>
                      <li>TURBO SPECIAL CF-4</li>
                      <li>DIESEL SPECIAL CF-4</li>
                      <li>POWER PLUS CF-4</li>
                    </ul>
                  </li>
                  <li className="dropdown-submenu">
                    PASSENGER CAR MOTOR OILS ⮞
                    <ul className="dropdown-submenu-menu">
                      <li>SYNTH PLUS 5W-40</li>
                      <li>SYNTH PLUS 5W-30</li>
                      <li>SPEED PLUS</li>
                      <li>TURBO SPECIAL CI-4</li>
                    </ul>
                  </li>
                  <li className="dropdown-submenu">
                    MOTORCYCLE OILS ⮞
                    <ul className="dropdown-submenu-menu">
                      <li>F1 4T 20W-40 API SN</li>
                      <li>F1 4T 15W-50 API SN</li>
                      <li>EXTREME F1 4T 20W-40 API SN</li>
                      <li>MLN 4T 20W-40 API SL</li>
                      <li>MLN 4T 10W-30 API SL</li>
                      <li>MLN 4T 20W-50 API SL</li>
                      <li>SYNTH 4T 10W-40 API SN</li>
                      <li>SCOOTEK 4T SCOOTER OIL SPI SN</li>
                      <li>NIYOLINE RACING 2T</li>
                    </ul>
                  </li>
                  <li className="dropdown-submenu">
                    GEAR OIL ⮞
                    <ul className="dropdown-submenu-menu">
                      <li>UNIVERSAL TRACTOR TRANSMISSION OIL</li>
                      <li>GEAR EP 140</li>
                      <li>GEAR EP 90</li>
                      <li>GEAR EP 75W-90</li>
                      <li>GEAR EP 80W-90</li>
                      <li>GEAR EP 85-140</li>
                      <li>AUTOMATIC TRANSMISSION AND POWER STEERING FLUID</li>
                    </ul>
                  </li>
                  <li className="dropdown-submenu">
                    HYDRAULIC OIL ⮞
                    <ul className="dropdown-submenu-menu">
                      <li>HYDRAULIC AW 32</li>
                      <li>HYDRAULIC AW 46</li>
                      <li>HYDRAULIC AW 68</li>
                      <li>HYDRAULIC HLP 32</li>
                      <li>HYDRAULIC HLP 46</li>
                    </ul>
                  </li>
                  <li className="dropdown-submenu">
                    RADIATOR COOLANTS ⮞
                    <ul className="dropdown-submenu-menu">
                      <li>MASTERCOOL 1:7</li>
                      <li>COOLANT 1:3</li>
                      <li>READY COOL</li>
                    </ul>
                  </li>
                  <li className="dropdown-submenu">
                    GREASES ⮞
                    <ul className="dropdown-submenu-menu">
                      <li>LONGLIFE 100K (BLUE)</li>
                      <li>LONGLIFE 60K (RED)</li>
                      <li>MP-3 GREASE | Multi Purpose Grease</li>
                    </ul>
                  </li>
                </ul>
              </li>

              <li className="nav-item">BECOME DISTRIBUTORS</li>

              <li className="nav-item dropdown">
                OIL RECOMMENDATION ⮟
                <ul className="dropdown-menu">
                  <li>PASSENGER CAR</li>
                  <li>MOTORCYCLE $ SCOOTER</li>
                  <li>TRACTIOR</li>
                </ul>
              </li>

              <li className="nav-item">CONTACT US</li>
            </ul>
          </nav>

          {/*========================================= SEARCH ICON AND SEARCH BOX ================================== */}

          <div className="search-container">
            <BiSearchAlt
              className="search-icon"
              onClick={() => setShowSearch(!showSearch)}
            />

            {showSearch && (
              <form className="search-box" onSubmit={handleSearch}>
                <input
                  type="text"
                  placeholder="Search..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  autoFocus
                />
              </form>
            )}
          </div>

          {/*====================================== HAMBURGER ICON AND SIDEBAR ======================================= */}

          <FaBars className="hamburger-icon" onClick={() => setIsOpen(true)} />

          <div className={`sidebar ${isOpen ? "open" : ""}`}>
            <div className="sidebar-header">
              <FaTimes
                className="close-icon"
                onClick={() => setIsOpen(false)}
              />
            </div>
            <div className="menu-content">
              <img
                src="./src/Components/Assets/Niyoline-Logo.jpg"
                alt="Niyoline-Logo"
                className="logo"
              />
              <h2>Office Address</h2>
              <p>
                <FaGlobe className="globe-icon" /> Gat No. 84/2B /1 / A, Tongaon
                Shivar Near M.S.E.B. Substation, Pachora Road, Bhadgaon, Dist-
                Jalgaon, Maharashtra India.
              </p>
              <p>
                <TfiEmail className="Email-icon" />
                info@niyolineemail.com
              </p>
              <p>
                <FaPhone className="cell-icon" /> +91-9423187924
              </p>
              <p>
                <FaPhone className="cell-icon" /> +91-9423187924
              </p>
              <p>
                <FaPhone className="cell-icon" /> +91-9423187924
              </p>

              <h2>Social List</h2>
              <div className="social-icons">
                <a href="#" className="facebook-icon">
                  <FaFacebookF />
                </a>
                <a href="#" className="linkedin-icon">
                  <FaLinkedinIn />
                </a>
                <a href="#" className="instagram-icon">
                  <FaInstagram />
                </a>
                <a href="#" className="youtube-icon">
                  <FaYoutube />
                </a>
              </div>
            </div>
          </div>

          {/*============================= RESPONSIVE HAMBURGER EFFECT SECTION ========================*/}

          <div className="header2">
            {/* Top Bar */}
            <div className="mobile-topbar">
              {!menuOpen ? (
                <div className="toggle-btn" onClick={() => setMenuOpen(true)}>
                  <FaBars />
                </div>
              ) : (
                <div className="toggle-btn" onClick={() => setMenuOpen(false)}>
                  <FaTimes />
                </div>
              )}
              
                <BiSearchAlt
                  className="search-icon2"
                  onClick={() => setShowSearch(!showSearch)}
                />

                {showSearch && (
                  <form className="search-box2" onSubmit={handleSearch}>
                    <input
                      type="text"
                      placeholder="Search..."
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      autoFocus
                    />
                  </form>
                )}
              
            </div>

            {/* Mobile Menu */}
            {menuOpen && (
              <div className="mobile-menu">
                <ul>
                  <li>HOME</li>

                  {/* About Us dropdown */}
                  <li
                    className="submenu-parent"
                    onClick={() => toggleSubmenu("about")}
                  >
                    ABOUT US
                    <span className="arrow">
                      {openMenus["about"] ? " ⮝" : " ⮟"}
                    </span>
                    {openMenus["about"] && (
                      <ul className="submenu">
                        <li>ABOUT</li>
                        <li>MANAGEMENT</li>
                        <li>CSR-NIYOLINE FOUNDATION</li>
                        <li>PHOTO GALLERY</li>
                        <li>NIYOLINE EXPRESS</li>
                      </ul>
                    )}
                  </li>

                  <li>MOTORSPORTS & PERFORMANCE</li>

                  {/* Products double dropdown */}
                  <li
                    className="submenu-parent"
                    onClick={() => toggleSubmenu("products")}
                  >
                    PRODUCTS
                    <span className="arrow">
                      {openMenus["products"] ? " ⮝" : " ⮟"}
                    </span>
                    {openMenus["products"] && (
                      <ul className="submenu">
                        {/* Diesel */}
                        <li
                          className="submenu-parent"
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleSubmenu("diesel");
                          }}
                        >
                          DIESEL ENGINE OIL
                          <span className="arrow">
                            {openMenus["diesel"] ? " ⮝" : " ⮟"}
                          </span>
                          {openMenus["diesel"] && (
                            <ul className="submenu nested">
                              <li>TURBO SPECIAL CI-4 PLUS</li>
                              <li>TURBO SPECIAL CI-4</li>
                              <li>TURBO SPECIAL CF-4</li>
                              <li>DIESEL SPECIAL CF-4</li>
                              <li>POWER PLUS CF-4</li>
                            </ul>
                          )}
                        </li>

                        {/* Passenger Car */}
                        <li
                          className="submenu-parent"
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleSubmenu("passenger");
                          }}
                        >
                          PASSENGER CAR MOTOR OILS
                          <span className="arrow">
                            {openMenus["passenger"] ? " ⮝" : " ⮟"}
                          </span>
                          {openMenus["passenger"] && (
                            <ul className="submenu nested">
                              <li>SYNTH PLUS 5W-40</li>
                              <li>SYNTH PLUS 5W-30</li>
                              <li>SPEED PLUS</li>
                              <li>TURBO SPECIAL CI-4</li>
                            </ul>
                          )}
                        </li>

                        {/* Motorcycle */}
                        <li
                          className="submenu-parent"
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleSubmenu("motorcycle");
                          }}
                        >
                          MOTORCYCLE OILS
                          <span className="arrow">
                            {openMenus["motorcycle"] ? " ⮝" : " ⮟"}
                          </span>
                          {openMenus["motorcycle"] && (
                            <ul className="submenu nested">
                              <li>F1 4T 20W-40 API SN</li>
                              <li>F1 4T 15W-50 API SN</li>
                              <li>EXTREME F1 4T 20W-40 API SN</li>
                              <li>MLN 4T 20W-40 API SL</li>
                              <li>MLN 4T 10W-30 API SL</li>
                              <li>MLN 4T 20W-50 API SL</li>
                              <li>SYNTH 4T 10W-40 API SN</li>
                              <li>SCOOTEK 4T SCOOTER OIL SPI SN</li>
                              <li>NIYOLINE RACING 2T</li>
                            </ul>
                          )}
                        </li>

                        {/* Gear */}
                        <li
                          className="submenu-parent"
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleSubmenu("gear");
                          }}
                        >
                          GEAR OIL
                          <span className="arrow">
                            {openMenus["gear"] ? " ⮝" : " ⮟"}
                          </span>
                          {openMenus["gear"] && (
                            <ul className="submenu nested">
                              <li>UNIVERSAL TRACTOR TRANSMISSION OIL</li>
                              <li>GEAR EP 140</li>
                              <li>GEAR EP 90</li>
                              <li>GEAR EP 75W-90</li>
                              <li>GEAR EP 80W-90</li>
                              <li>GEAR EP 85-140</li>
                              <li>
                                AUTOMATIC TRANSMISSION AND POWER STEERING FLUID
                              </li>
                            </ul>
                          )}
                        </li>

                        {/* Hydraulic */}
                        <li
                          className="submenu-parent"
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleSubmenu("hydraulic");
                          }}
                        >
                          HYDRAULIC OIL
                          <span className="arrow">
                            {openMenus["hydraulic"] ? " ⮝" : " ⮟"}
                          </span>
                          {openMenus["hydraulic"] && (
                            <ul className="submenu nested">
                              <li>HYDRAULIC AW 32</li>
                              <li>HYDRAULIC AW 46</li>
                              <li>HYDRAULIC AW 68</li>
                              <li>HYDRAULIC HLP 32</li>
                              <li>HYDRAULIC HLP 46</li>
                            </ul>
                          )}
                        </li>

                        {/* Radiator */}
                        <li
                          className="submenu-parent"
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleSubmenu("radiator");
                          }}
                        >
                          RADIATOR COOLANTS
                          <span className="arrow">
                            {openMenus["radiator"] ? " ⮝" : " ⮟"}
                          </span>
                          {openMenus["radiator"] && (
                            <ul className="submenu nested">
                              <li>MASTERCOOL 1:7</li>
                              <li>COOLANT 1:3</li>
                              <li>READY COOL</li>
                            </ul>
                          )}
                        </li>

                        {/* Greases */}
                        <li
                          className="submenu-parent"
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleSubmenu("greases");
                          }}
                        >
                          GREASES
                          <span className="arrow">
                            {openMenus["greases"] ? " ⮝" : " ⮟"}
                          </span>
                          {openMenus["greases"] && (
                            <ul className="submenu nested">
                              <li>LONGLIFE 100K (BLUE)</li>
                              <li>LONGLIFE 60K (RED)</li>
                              <li>MP-3 GREASE | Multi Purpose Grease</li>
                            </ul>
                          )}
                        </li>
                      </ul>
                    )}
                  </li>

                  <li>BECOME DISTRIBUTORS</li>

                  {/* Oil dropdown */}
                  <li
                    className="submenu-parent"
                    onClick={() => toggleSubmenu("oil")}
                  >
                    OIL RECOMMENDATION
                    <span className="arrow">
                      {openMenus["oil"] ? " ⮝" : " ⮟"}
                    </span>
                    {openMenus["oil"] && (
                      <ul className="submenu">
                        <li>PASSENGER CAR</li>
                        <li>MOTORCYCLE $ SCOOTER</li>
                        <li>TRACTIOR</li>
                      </ul>
                    )}
                  </li>

                  <li>CONTACT US</li>
                </ul>
              </div>
            )}
          </div>
          {/* ================================================================================= */}
        </div>
      </header>
    </>
  );
}
export default Header;
