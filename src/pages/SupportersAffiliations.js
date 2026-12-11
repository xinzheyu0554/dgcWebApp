import React from "react";
import { Container, Row, Col } from "react-bootstrap";

function SupportersAffiliations() {
  const supporters = [
    { name: "Aumann's", link: "https://www.aumanns.com.au/", logo: "/image/logo/aumanns.png" },
    { name: "Bunnings Doncaster", link: "https://www.bunnings.com.au/stores/vic/doncaster", logo: "/image/logo/BunningsDoncaster.png" },
    { name: "Beasleys Nursery", link: "https://www.beasleysnursery.com.au/", logo: "/image/logo/beasleys.png" },
    { name: "Bulleen Art & Garden", link: "https://baag.com.au", logo: "/image/logo/baag.png" },
    { name: "Manningham Gourmet", link: "https://www.manninghamgourmet.com.au", logo: "/image/logo/manningham-gourmet.png" },
    { name: "Ryset Australia", link: "https://ryset.com", logo: "/image/logo/ryset.png" },
    { name: "Donvale Flower Gallery", link: "https://donvaleflowergallery.com.au", logo: "/image/logo/donvale.png" },
    { name: "BottleMart Tunstall", link: "https://bottlemart.com.au", logo: "/image/logo/bottlemart.png" },
    { name: "The Greenery", link: "https://thegreenery.com.au", logo: "/image/logo/greenery.png" },
    { name: "Grill'd Tunstall Square", link: "https://grilld.com.au/restaurants/victoria/tunstall-square", logo: "/image/logo/grilld.png" },

    { name: "Captain Gummy Fish", type: "text" },   // only name

    { name: "Amcal North Balwyn", logo: "/image/logo/amcal.png", type: "image" },  // only image

    { name: "Nicole Werner", link: "https://www.nicolewerner.com.au/", logo: "/image/logo/nicole.png" }
  ];

  return (
    <div style={{ background: "#ffffff" }}>
      {/* Supporters Section */}
      <div style={{ padding: "50px 0", background: "#f8fafc" }}>
        <Container>
          <h2
            style={{
              fontSize: "32px",
              fontWeight: 900,
              marginBottom: "10px",
              color: "#0f172a",
            }}
          >
            Supporters & Affiliations
          </h2>

          <p style={{ color: "#64748b", marginBottom: "30px" }}>
            We appreciate the support of our local partners and community organisations.
          </p>

          <Row className="g-4">
            {supporters.map((item, index) => (
  <Col
    key={index}
    xs={12}
    md={6}
    lg={4}
    className="d-flex align-items-center justify-content-center"
  >

    {/* TEXT ONLY */}
    {item.type === "text" && (
      <div
        style={{
          width: "100%",
          minHeight: "140px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#ffffff",
          borderRadius: "14px",
          border: "1px solid rgba(2,6,23,0.06)",
          fontSize: "20px",
          fontWeight: 700,
           color: "#14532d",
           textAlign: "center",
           padding: "20px"
        }}
      >
        {item.name}
      </div>
    )}

    {/* IMAGE ONLY */}
    {item.type === "image" && (
      <div
        style={{
          width: "100%",
          minHeight: "140px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#ffffff",
          borderRadius: "14px",
          border: "1px solid rgba(2,6,23,0.06)",
          padding: "20px"
        }}
      >
        <img
          src={item.logo}
          alt={item.name}
          style={{
            maxWidth: "100%",
            maxHeight: "90px",
            objectFit: "contain"
          }}
        />
      </div>
    )}

    {/* NORMAL LINK */}
    {!item.type && (
      <a
        href={item.link}
        target="_blank"
        rel="noopener noreferrer"
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          width: "100%",
          minHeight: "140px",
          background: "#ffffff",
          borderRadius: "14px",
          border: "1px solid rgba(2,6,23,0.06)",
          padding: "20px",
          textDecoration: "none"
        }}
      >
        <img
          src={item.logo}
          alt={item.name}
          style={{
            maxWidth: "100%",
            maxHeight: "90px",
            objectFit: "contain"
          }}
        />
      </a>
    )}

  </Col>
))}
          </Row>
        </Container>
      </div>
    </div>
  );
}

export default SupportersAffiliations;
