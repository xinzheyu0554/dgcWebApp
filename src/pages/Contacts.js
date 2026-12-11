import React from "react";
import { Container, Row, Col } from "react-bootstrap";

function Contacts() {
  const contacts = [
    {
      title: "Hon. President",
      name: "Avril Clark",
      email: "president@doncastergardenclubaus.com",
    },
    {
      title: "Hon. Secretary",
      name: "Virginia Roberts",
      email: "secretary@doncastergardenclubaus.com",
    },
  ];

  return (
    <div className="dgc-page">
      <section className="dgc-simple-hero">
        <Container>
          <div className="dgc-simple-hero__inner">
            <span className="dgc-badge">Contact</span>
            <h1>Contacts</h1>
            <p>Get in touch with Doncaster Garden Club.</p>
          </div>
        </Container>
      </section>

      <section className="dgc-section">
        <Container>
          <Row className="justify-content-center">
            <Col lg={10} xl={9}>
              <div className="dgc-document-card">
                <div className="dgc-contact-list">
                  {contacts.map((contact) => (
                    <div className="dgc-contact-item" key={contact.email}>
                      <p className="dgc-contact-label">{contact.title}</p>
                      <h3>{contact.name}</h3>
                      <p>
                        Email:{" "}
                        <a href={`mailto:${contact.email}`}>
                          {contact.email}
                        </a>
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </Col>
          </Row>
        </Container>
      </section>
    </div>
  );
}

export default Contacts;
