import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import homeLogo from "../../Assets/home-main.svg";
import Type from "./Type";
import Rohan from "../../Assets/Rohan.jpg";

const Particle = () => <div></div>;
const Home2 = () => <div></div>;

function Home() {
  return (
    <section>
      {/* Hero Section */}
      <Container fluid className="home-section" id="home">
        <Particle />
        <Container className="home-content">
          <Row className="align-items-center">
            {/* Text Column */}
            <Col md={7} xs={12} className="home-header">
              <h1 className="heading">
                Hi There!{" "}
                <span className="wave" role="img" aria-label="wave">
                  👋🏻
                </span>
              </h1>
              <h1 className="heading-name">
                I'M <strong className="main-name">Rohan Shukla</strong>
              </h1>
              <div style={{ padding: "30px 0", textAlign: "left" }}>
                <Type />
              </div>
            </Col>

            {/* Image Column */}
            <Col md={5} xs={12} style={{ paddingBottom: 20 }}>
              <img
                src={homeLogo}
                alt="home pic"
                className="img-fluid"
                style={{
                  maxHeight: "450px",
                  margin: "0 auto",
                  display: "block",
                }}
              />
            </Col>
          </Row>
        </Container>
      </Container>

      {/* About Me Section */}
      <Container
        fluid
        className="about-section"
        style={{
          padding: "80px 0",
          background: "linear-gradient(135deg, #0f0c29, #302b63, #24243e)",
          color: "#fff",
        }}
      >
        <Container>
          <Row className="align-items-center">
            {/* Text on left */}
            <Col md={7} xs={12}>
              <h2 style={{ fontWeight: "700", marginBottom: "20px" }}>
                👨‍💻 About <span style={{ color: "#9b59b6" }}>Me</span>
              </h2>
              <p
                style={{
                  fontSize: "18px",
                  lineHeight: "1.8",
                  color: "#ddd",
                }}
              >
                I'm a passionate <b>Full Stack Developer</b> specializing in{" "}
                <span style={{ color: "#00ffcc" }}>React</span> and the{" "}
                <span style={{ color: "#e74c3c" }}>MERN stack</span>.  
                I love building interactive web applications and exploring new
                technologies. Currently, I'm focused on creating{" "}
                <b>clean, responsive, and modern web experiences</b>.
              </p>
              <p
                style={{
                  fontSize: "18px",
                  lineHeight: "1.8",
                  color: "#ccc",
                }}
              >
                🚀 In addition to coding, I enjoy contributing to{" "}
                <b>Open Source</b>, learning about <b>AI/ML</b>, and solving
                real-world problems through technology.
              </p>

              {/* Resume + Social Buttons */}
              <div style={{ marginTop: "25px" }}>
                <a
                  href="/my resume finall.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                  style={{
                    backgroundColor: "#9b59b6",
                    border: "none",
                    marginRight: "15px",
                    padding: "10px 20px",
                    fontWeight: "600",
                    borderRadius: "30px",
                  }}
                >
                  📄 Download Resume
                </a>
                <a
                  href="https://github.com/your-github"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    color: "#fff",
                    marginRight: "20px",
                    fontSize: "22px",
                  }}
                >
                  <i className="fab fa-github"></i>
                </a>
                <a
                  href="https://linkedin.com/in/your-linkedin"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: "#0e76a8", fontSize: "22px" }}
                >
                  <i className="fab fa-linkedin"></i>
                </a>
              </div>
            </Col>

            {/* Photo on right */}
            <Col md={5} xs={12} style={{ textAlign: "center" }}>
              <img
                src={Rohan}
                alt="Rohan Shukla"
                className="img-fluid rounded-circle shadow-lg"
                style={{
                  maxHeight: "300px",
                  marginTop: "20px",
                  border: "5px solid #e7e8efff",
                }}
              />
            </Col>
          </Row>
        </Container>
      </Container>

      <Home2 />
    </section>
  );
}

export default Home;
