import { FaTruck, FaMedal, FaBuilding, FaPhone, FaEnvelope } from "react-icons/fa";
import { GiEcology } from "react-icons/gi";
import { HiSparkles } from "react-icons/hi";
import AdvertismentCard from "./AdvertismentCard.js";
import torba_2 from "../images/torby_papierowe/twoj_nadruk_start.png";
import stretch from "../images/opakowania_przemyslowe/folia_stretch_bezbarwna.jpg";
import pizza from "../images/pizza/pizza_nadruk.jpg";
import hurtowniaImg from "../images/hurtownia.jpg";
import { FaLeaf } from "react-icons/fa";
import chinet_menubox from "../images/chinet_menubox.jpg";
import kubek_papierowy_kraft_100ml from "../images/kubki_papierowe/kubek_papierowy_kraft_100ml.jpg";
import slomki_papierowe from "../images/slomki_papierowe.jpg";
import { FiMapPin } from "react-icons/fi";
import { BsFillTelephoneOutboundFill } from "react-icons/bs";
import { BiTime } from "react-icons/bi";
import { AiOutlineMail } from "react-icons/ai";
import "../css/contact_style.css";
import "../index.css";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import { useEffect, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";

export default function Start() {
  const location = useLocation();
  const navigate = useNavigate();

  // Refy dla animacji
  const section1Ref = useRef();
  const section2Ref = useRef();
  const section3Ref = useRef();

  // Intersection Observer dla animacji na scroll
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('fade-in-up');
            const children = entry.target.querySelectorAll('.fade-in-element');
            children.forEach((child, index) => {
              setTimeout(() => {
                child.classList.add('fade-in-up');
              }, index * 200);
            });
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
      }
    );

    if (section1Ref.current) observer.observe(section1Ref.current);
    if (section2Ref.current) observer.observe(section2Ref.current);
    if (section3Ref.current) observer.observe(section3Ref.current);

    return () => observer.disconnect();
  }, []);

  // do przewijania do sekcji kontakt
  useEffect(() => {
    if (location.hash === "#kontakt") {
      const kontaktSection = document.getElementById("kontakt");
      if (kontaktSection) {
        kontaktSection.scrollIntoView({ behavior: "smooth" });
      }
    }
  }, [location]);

  return (
    <>
      {/* HERO SECTION - STICKY z gradientem */}
      <div
        className="about-hero-section"
        style={{
          backgroundImage: `linear-gradient(135deg, rgba(247, 181, 0, 0.1) 0%, rgba(60, 179, 113, 0.1) 100%), url(${hurtowniaImg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundAttachment: "fixed", // PARALLAX EFFECT
          height: "100vh",
          minHeight: "900px",
          position: "sticky",
          top: 0,
          zIndex: 1
        }}
      >
        <div className="about-hero-overlay d-flex flex-column justify-content-center align-items-center" style={{
          height: "100%",
          background: "rgba(0, 0, 0, 0.3)" // DODATKOWE ZACIEMNIENIE
        }}>
          <div style={{ textAlign: "center", maxWidth: "800px", padding: "0 20px" }}>
            <h1 className="about-hero-title fade-in-up fade-in-delay-0" style={{
              textShadow: "3px 3px 6px rgba(0, 0, 0, 0.5)",
              marginBottom: "1rem"
            }}>
              HURTOWNIA OPAKOWAŃ
            </h1>
            <h3 className="about-hero-subtitle fade-in-up fade-in-delay-1" style={{
              textShadow: "2px 2px 4px rgba(0, 0, 0, 0.5)",
              marginBottom: "0.5rem"
            }}>
              Henryk Klimowicz
            </h3>
            <div className="about-hero-location mt-2 fade-in-up fade-in-delay-2" style={{
              textShadow: "2px 2px 4px rgba(0, 0, 0, 0.5)",
              marginBottom: "2rem"
            }}>
              BIAŁYSTOK
            </div>
            {/* DODAJ STATYSTYKI */}
            <div className="fade-in-up fade-in-delay-3" style={{
              display: "flex",
              justifyContent: "center",
              gap: "3rem",
              flexWrap: "wrap",
              marginTop: "2rem"
            }}>
              <div style={{ textAlign: "center", color: "white" }}>
                <div style={{ fontSize: "2.5rem", fontWeight: "bold", textShadow: "2px 2px 4px rgba(0, 0, 0, 0.5)" }}>25+</div>
                <div style={{ fontSize: "1rem", textShadow: "1px 1px 2px rgba(0, 0, 0, 0.5)" }}>LAT DOŚWIADCZENIA</div>
              </div>
              <div style={{ textAlign: "center", color: "white" }}>
                <div style={{ fontSize: "2.5rem", fontWeight: "bold", textShadow: "2px 2px 4px rgba(0, 0, 0, 0.5)" }}>1000+</div>
                <div style={{ fontSize: "1rem", textShadow: "1px 1px 2px rgba(0, 0, 0, 0.5)" }}>ZADOWOLONYCH KLIENTÓW</div>
              </div>
              <div style={{ textAlign: "center", color: "white" }}>
                <div style={{ fontSize: "2.5rem", fontWeight: "bold", textShadow: "2px 2px 4px rgba(0, 0, 0, 0.5)" }}>24h</div>
                <div style={{ fontSize: "1rem", textShadow: "1px 1px 2px rgba(0, 0, 0, 0.5)" }}>SZYBKA I DARMOWA DOSTAWA</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* SEKCJA 1 - KILKA SŁÓW O NAS z lepszymi kolorami */}
      <div
        ref={section1Ref}
        style={{
          position: "relative",
          minHeight: "90vh",
          background: "linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%)", // GRADIENT TŁA
          zIndex: 10,
          borderRadius: "24px 24px 0 0",
          boxShadow: "0 -20px 40px rgba(0, 0, 0, 0.15)", // WIĘKSZY CIEŃ
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          opacity: 0,
          transform: "translateY(40px)",
          transition: "all 0.8s cubic-bezier(.77, .2, .18, 1)"
        }}
      >
        <div className="container-fluid">
          <div className="row align-items-center g-5">
            {/* Tekst po lewej z ikonkami */}
            <div className="col-12 col-lg-7 fade-in-element" style={{ opacity: 0, transform: "translateY(40px)", transition: "all 0.8s cubic-bezier(.77, .2, .18, 1)" }}>
              <div className="p-5 rounded-4 shadow-lg" style={{
                background: "linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%)",
                border: "1px solid rgba(247, 181, 0, 0.1)"
              }}>
                <div className="d-flex align-items-center mb-2">
                  <HiSparkles style={{ color: "#f7b500", fontSize: "1.5rem", marginRight: "0.5rem" }} />
                  <div className="text-uppercase" style={{ color: "#f7b500", fontWeight: 600, letterSpacing: "1px", fontSize: "1rem" }}>
                    CO CZYNI NAS WYJĄTKOWYMI
                  </div>
                </div>
                <div className="d-flex align-items-center mb-4">
                  <FaBuilding style={{ color: "#111111ff", fontSize: "2.2rem", marginRight: "0.7rem" }} />
                  <span style={{ color: "#161615ff", fontWeight: 700, letterSpacing: "1px", fontSize: "2.2rem", textTransform: "uppercase" }}>
                    Kilka słów o nas
                  </span>
                </div>

                {/* DODAJ HIGHLIGHT BOX */}
                <div style={{
                  background: "linear-gradient(135deg, #f7b500 0%, #ffcc33 100%)",
                  color: "white",
                  padding: "1.5rem",
                  borderRadius: "15px",
                  marginBottom: "1.5rem",
                  boxShadow: "0 10px 25px rgba(247, 181, 0, 0.3)"
                }}>
                  <strong>🏆 25 lat doświadczenia w branży opakowaniowej</strong>
                </div>

                <p style={{ fontSize: "1.1rem", lineHeight: "1.7" }}>
                  Jesteśmy hurtownią opakowań z ponad 25-letnim doświadczeniem. Specjalizujemy się w sprzedaży artykułów gastronomicznych i opakowaniowych dla pizzerii, restauracji, piekarni, sklepów mięsnych oraz większych przedsiębiorstw handlowo-usługowych.
                </p>
                <p style={{ fontSize: "1.1rem", lineHeight: "1.7" }}>
                  <span className="text-primary fw-semibold">Dlaczego my?</span> Stawiamy na jakość, szeroki wybór i indywidualne podejście do każdego klienta. Nasz zespół z pasją doradzi i pomoże znaleźć najlepsze rozwiązania dla Twojego biznesu.
                </p>

                {/* ULEPSZENIA LISTA */}
                <div style={{
                  background: "#f8f9fa",
                  padding: "1.5rem",
                  borderRadius: "15px",
                  border: "2px solid #e9ecef"
                }}>
                  <ul style={{ margin: 0, paddingLeft: "0", listStyle: "none" }}>
                    <li style={{ marginBottom: "0.8rem", display: "flex", alignItems: "center" }}>
                      <span style={{ color: "#28a745", fontSize: "1.2rem", marginRight: "0.8rem" }}>✅</span>
                      <strong>Darmowa dostawa na terenie Białegostoku i okolic</strong>
                    </li>
                    <li style={{ marginBottom: "0.8rem", display: "flex", alignItems: "center" }}>
                      <span style={{ color: "#28a745", fontSize: "1.2rem", marginRight: "0.8rem" }}>🌱</span>
                      <strong>Produkty ekologiczne i nowoczesne rozwiązania</strong>
                    </li>
                    <li style={{ display: "flex", alignItems: "center" }}>
                      <span style={{ color: "#28a745", fontSize: "1.2rem", marginRight: "0.8rem" }}>⚡</span>
                      <strong>Szybka realizacja zamówień</strong>
                    </li>
                  </ul>
                </div>

                <p style={{ fontSize: "1.1rem", lineHeight: "1.7", marginTop: "1.5rem" }}>
                  Zapraszamy do kontaktu i współpracy – razem zadbamy o Twój sukces! 🤝
                </p>
              </div>
            </div>

            {/* Zdjęcia po prawej z hover effect */}
            <div className="col-12 col-lg-5 d-flex flex-column justify-content-center align-items-center fade-in-element" style={{ opacity: 0, transform: "translateY(40px)", transition: "all 0.8s cubic-bezier(.77, .2, .18, 1)" }}>
              <div style={{
                marginBottom: "3rem",
                pointerEvents: "none"
              }}>
                <div className="about-photos-grid" style={{ pointerEvents: "none" }}>
                  <img
                    src={pizza}
                    alt="Pizza"
                    style={{
                      pointerEvents: "auto",
                      transition: "all 0.3s ease",
                      cursor: "pointer"
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.transform = "scale(1.05)";
                      e.target.style.boxShadow = "0 15px 30px rgba(0, 0, 0, 0.2)";
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.transform = "scale(1)";
                      e.target.style.boxShadow = "none";
                    }}
                  />
                  <img
                    src={stretch}
                    alt="Folia stretch"
                    style={{
                      pointerEvents: "auto",
                      transition: "all 0.3s ease",
                      cursor: "pointer"
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.transform = "scale(1.05)";
                      e.target.style.boxShadow = "0 15px 30px rgba(0, 0, 0, 0.2)";
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.transform = "scale(1)";
                      e.target.style.boxShadow = "none";
                    }}
                  />
                  <img
                    src={torba_2}
                    alt="Torba papierowa"
                    style={{
                      pointerEvents: "auto",
                      transition: "all 0.3s ease",
                      cursor: "pointer"
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.transform = "scale(1.05)";
                      e.target.style.boxShadow = "0 15px 30px rgba(0, 0, 0, 0.2)";
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.transform = "scale(1)";
                      e.target.style.boxShadow = "none";
                    }}
                  />
                </div>
              </div>

              {/* ULEPSZONY PRZYCISK */}
              <div style={{
                width: "100%",
                textAlign: "center",
                zIndex: 1000,
                position: "relative",
                pointerEvents: "auto",
                marginTop: "1rem"
              }}>
                <button
                  className="btn btn-primary btn-lg"
                  style={{
                    background: "linear-gradient(135deg, #f7b500 0%, #ffcc33 100%)",
                    border: "none",
                    fontWeight: "600",
                    letterSpacing: "1px",
                    borderRadius: "50px", // BARDZIEJ OKRĄGŁY
                    boxShadow: "0 8px 25px rgba(247, 181, 0, 0.4)",
                    padding: "15px 40px",
                    fontSize: "1.1rem",
                    transition: "all 0.3s ease",
                    position: "relative",
                    overflow: "hidden"
                  }}
                  onClick={() => {
                    console.log("Przycisk kliknięty!");
                    navigate('/produkty');
                    window.scrollTo(0, 0);
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.transform = "translateY(-3px)";
                    e.target.style.boxShadow = "0 12px 35px rgba(247, 181, 0, 0.5)";
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.transform = "translateY(0)";
                    e.target.style.boxShadow = "0 8px 25px rgba(247, 181, 0, 0.4)";
                  }}
                >
                  📦 Przejdź do produktów
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>



      {/* SEKCJA 2 - DBAMY O NATURĘ z białym tłem */}
      <div
        ref={section2Ref}
        style={{
          position: "relative",
          minHeight: "auto",
          background: "linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%)", // BIAŁE TŁO jak w innych sekcjach
          zIndex: 20,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          opacity: 0,
          transform: "translateY(40px)",
          transition: "all 0.8s cubic-bezier(.77, .2, .18, 1)",
          padding: "4rem 0"
        }}
      >
        <div className="container-fluid">
          <div className="row align-items-center g-5">
            {/* Zdjęcia po lewej z hover effect */}
            <div className="col-12 col-lg-5 d-flex justify-content-center fade-in-element" style={{ opacity: 0, transform: "translateY(40px)", transition: "all 0.8s cubic-bezier(.77, .2, .18, 1)" }}>
              <div className="about-photos-grid">
                <img
                  src={chinet_menubox}
                  alt="Chinet Menu Box"
                  style={{
                    transition: "all 0.3s ease",
                    cursor: "pointer"
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.transform = "scale(1.05) rotate(2deg)";
                    e.target.style.boxShadow = "0 15px 30px rgba(60, 179, 113, 0.3)";
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.transform = "scale(1) rotate(0deg)";
                    e.target.style.boxShadow = "none";
                  }}
                />
                <img
                  src={kubek_papierowy_kraft_100ml}
                  alt="Kubek kraft"
                  style={{
                    transition: "all 0.3s ease",
                    cursor: "pointer"
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.transform = "scale(1.05) rotate(-2deg)";
                    e.target.style.boxShadow = "0 15px 30px rgba(60, 179, 113, 0.3)";
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.transform = "scale(1) rotate(0deg)";
                    e.target.style.boxShadow = "none";
                  }}
                />
                <img
                  src={slomki_papierowe}
                  alt="Słomki papierowe"
                  style={{
                    transition: "all 0.3s ease",
                    cursor: "pointer"
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.transform = "scale(1.05) rotate(1deg)";
                    e.target.style.boxShadow = "0 15px 30px rgba(60, 179, 113, 0.3)";
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.transform = "scale(1) rotate(0deg)";
                    e.target.style.boxShadow = "none";
                  }}
                />
              </div>
            </div>

            {/* Tekst po prawej z ulepszeniami */}
            <div className="col-12 col-lg-7 fade-in-element" style={{ opacity: 0, transform: "translateY(40px)", transition: "all 0.8s cubic-bezier(.77, .2, .18, 1)" }}>
              <div className="p-5 rounded-4 shadow-lg" style={{
                background: "linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%)", // BIAŁE TŁO
                border: "2px solid rgba(60, 179, 113, 0.1)"
              }}>
                <div className="d-flex align-items-center mb-4">
                  <FaLeaf style={{ color: "#3cb371", fontSize: "2.5rem", marginRight: "1rem" }} />
                  <span style={{ color: "#3cb371", fontWeight: 700, letterSpacing: "1px", fontSize: "2.2rem", textTransform: "uppercase" }}>
                    Dbamy o naturę
                  </span>
                </div>

                {/* ECO HIGHLIGHT */}
                <div style={{
                  background: "linear-gradient(135deg, #3cb371 0%, #2e7d32 100%)",
                  color: "white",
                  padding: "1.5rem",
                  borderRadius: "15px",
                  marginBottom: "1.5rem",
                  boxShadow: "0 10px 25px rgba(60, 179, 113, 0.3)"
                }}>
                  <strong>🌍 100% produktów przyjaznych środowisku</strong>
                </div>

                <p style={{ fontSize: "1.1rem", lineHeight: "1.7" }}>
                  🌱 <span className="text-primary fw-semibold">Ekologia to nasza codzienność!</span> W naszej hurtowni znajdziesz szeroki wybór opakowań z pulpy roślinnej, które są w pełni biodegradowalne i bezpieczne dla środowiska.
                </p>
                <p style={{ fontSize: "1.1rem", lineHeight: "1.7" }}>
                  🥤 Oferujemy papierowe słomki, ekologiczne kubki, torby papierowe oraz wiele innych produktów, które pomagają ograniczyć ilość plastiku w codziennym użytkowaniu.
                </p>
                <p style={{ fontSize: "1.1rem", lineHeight: "1.7" }}>
                  ♻️ <span className="fw-semibold">Wybierając nasze rozwiązania, wspierasz ochronę planety i nowoczesne, przyjazne środowisku technologie.</span> Razem możemy zadbać o czystsze jutro!
                </p>

                <div className="mt-4">
                  <button
                    className="btn btn-primary btn-lg"
                    style={{
                      background: "linear-gradient(135deg, #3cb371 0%, #2e7d32 100%)",
                      border: "none",
                      fontWeight: "600",
                      letterSpacing: "1px",
                      borderRadius: "50px",
                      boxShadow: "0 8px 25px rgba(60, 179, 113, 0.4)",
                      padding: "15px 40px",
                      fontSize: "1.1rem",
                      transition: "all 0.3s ease"
                    }}
                    onClick={() => navigate("/ekologiczne-produkty")}
                    onMouseEnter={(e) => {
                      e.target.style.transform = "translateY(-3px)";
                      e.target.style.boxShadow = "0 12px 35px rgba(60, 179, 113, 0.5)";
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.transform = "translateY(0)";
                      e.target.style.boxShadow = "0 8px 25px rgba(60, 179, 113, 0.4)";
                    }}
                  >
                    🌿 Kliknij i poznaj ekologiczne produkty
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>



      {/* SEKCJA 3 - KONTAKT z ulepszeniami */}
      <div
        id="kontakt"
        ref={section3Ref}
        style={{
          position: "relative",
          minHeight: "auto",
          background: "linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%)",
          zIndex: 30,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          opacity: 0,
          transform: "translateY(40px)",
          transition: "all 0.8s cubic-bezier(.77, .2, .18, 1)",
          padding: "4rem 0"
        }}
      >
        <div className="container-fluid py-4">
          <Row className="justify-content-center mb-4">
            <Col md={8} className="fade-in-element" style={{ opacity: 0, transform: "translateY(40px)", transition: "all 0.8s cubic-bezier(.77, .2, .18, 1)" }}>
              <div className="shadow-lg border-0 rounded-4" style={{
                background: "linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%)",
                border: "2px solid rgba(2, 117, 216, 0.1)",
                padding: "2rem"
              }}>
                <Row>
                  <Col md={7} className="d-flex flex-column justify-content-center">
                    <h2 className="mb-4 fw-bold text-primary d-flex align-items-center">
                      <FiMapPin className="me-3" style={{ fontSize: "2rem" }} />
                      Dane firmy
                    </h2>

                    {/* FIRMA */}
                    <div className="mb-3 p-3 rounded-3" style={{ background: "#f8f9fa" }}>
                      <div className="d-flex align-items-center mb-2">
                        <FaBuilding className="me-2" style={{ color: "#0275d8", fontSize: "20px" }} />
                        <span className="fw-bold">Hurtownia Opakowań Henryk Klimowicz</span>
                      </div>
                      <div className="ms-4 text-muted">
                        15-546 Białystok, ul. Wielkopolska 2<br />
                        NIP: 542-010-69-66
                      </div>
                    </div>

                    {/* GODZINY */}
                    <div className="mb-3 p-3 rounded-3" style={{ background: "#f8f9fa" }}>
                      <div className="d-flex align-items-center mb-2">
                        <BiTime className="me-2" style={{ color: "#0275d8", fontSize: "22px" }} />
                        <span className="fw-bold">Godziny otwarcia:</span>
                      </div>
                      <div className="ms-4 text-muted">
                        <strong>Pon-Pt:</strong> 7:00 - 17:00<br />
                        <strong>Sobota:</strong> 8:00 - 14:00<br />
                        <strong>Niedziela:</strong> nieczynne
                      </div>
                    </div>

                    {/* KONTAKT */}
                    <div className="mb-3 p-3 rounded-3" style={{ background: "#f8f9fa" }}>
                      <div className="d-flex align-items-center mb-2">
                        <FaPhone className="me-2" style={{ color: "#0275d8", fontSize: "20px" }} />
                        <span className="fw-bold">Kontakt:</span>
                      </div>
                      <div className="ms-4">
                        <div className="mb-2">
                          📞 <a href="tel:857431932" className="text-decoration-none fw-semibold">85-743-19-32</a><br />
                          📞 <a href="tel:857431055" className="text-decoration-none fw-semibold">85-743-10-55</a><br />
                          📱 <a href="tel:668501013" className="text-decoration-none fw-semibold">668-501-013</a>
                        </div>
                        <div>
                          📧 <a href="mailto:opakowania1@wp.pl" className="text-decoration-none fw-semibold">opakowania1@wp.pl</a><br />
                          📧 <a href="mailto:opakowania11@wp.pl" className="text-decoration-none fw-semibold">opakowania11@wp.pl</a>
                        </div>
                      </div>
                    </div>
                  </Col>
                  <Col md={5} className="d-flex align-items-center justify-content-center">
                    <div className="rounded-4 overflow-hidden border shadow-lg" style={{
                      width: "100%",
                      minHeight: "400px",
                      border: "3px solid #0275d8 !important"
                    }}>
                      <iframe
                        title="Mapa"
                        width="100%"
                        height="400"
                        style={{ border: 0 }}
                        src="https://maps.google.com/maps?q=Bia%C5%82ystok,%20Hurtownia%20Opakowa%C5%84%20Henryk%20Klimowicz&t=&z=15&ie=UTF8&iwloc=&output=embed"
                        allowFullScreen=""
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                      ></iframe>
                    </div>
                  </Col>
                </Row>
              </div>
            </Col>
          </Row>

          {/* ULEPSZONE Karty reklamowe */}
          <Row className="square-row justify-content-center">
            <Col md={4} className="mb-3 fade-in-element" style={{ opacity: 0, transform: "translateY(40px)", transition: "all 0.8s cubic-bezier(.77, .2, .18, 1)" }}>
              <div style={{
                background: "linear-gradient(135deg, #fff3cd 0%, #ffeaa7 100%)",
                borderRadius: "15px",
                padding: "0.5rem",
                boxShadow: "0 10px 25px rgba(255, 193, 7, 0.3)"
              }}>
                <AdvertismentCard
                  title="Darmowa dostawa"
                  description="Zamówione towary dowozimy za darmo"
                  user_icon={<FaTruck style={{ color: "#f7b500", fontSize: "32px" }} />}
                />
              </div>
            </Col>
            <Col md={4} className="mb-3 fade-in-element" style={{ opacity: 0, transform: "translateY(40px)", transition: "all 0.8s cubic-bezier(.77, .2, .18, 1)" }}>
              <div style={{
                background: "linear-gradient(135deg, #d4edda 0%, #a8e6a1 100%)",
                borderRadius: "15px",
                padding: "0.5rem",
                boxShadow: "0 10px 25px rgba(60, 179, 113, 0.3)"
              }}>
                <AdvertismentCard
                  title="Ekologiczne opakowania"
                  description="W ofercie posiadamy produkty ekologiczne"
                  user_icon={<GiEcology style={{ color: "#3cb371", fontSize: "32px" }} />}
                />
              </div>
            </Col>
            <Col md={4} className="mb-3 fade-in-element" style={{ opacity: 0, transform: "translateY(40px)", transition: "all 0.8s cubic-bezier(.77, .2, .18, 1)" }}>
              <div style={{
                background: "linear-gradient(135deg, #cce5ff 0%, #99ccff 100%)",
                borderRadius: "15px",
                padding: "0.5rem",
                boxShadow: "0 10px 25px rgba(2, 117, 216, 0.3)"
              }}>
                <AdvertismentCard
                  title="Wysoka jakość"
                  description="Sprzedajemy asortyment najwyższej jakości."
                  user_icon={<FaMedal style={{ color: "#0275d8", fontSize: "32px" }} />}
                />
              </div>
            </Col>
          </Row>
        </div>
      </div>
    </>
  );
}