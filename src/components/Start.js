import { FaTruck, FaMedal, FaBuilding } from "react-icons/fa";
import { GiEcology } from "react-icons/gi";
import AdvertismentCard from "./AdvertismentCard.js";
import stretch from "../images/opakowania_przemyslowe/folia_stretch_bezbarwna.jpg";
import torba_2 from "../images/torby_papierowe/twoj_nadruk_start.png";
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
import AOS from 'aos';
import 'aos/dist/aos.css';
import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";



export default function Start() {

  const location = useLocation();
  const navigate = useNavigate();


  // do animacji!!!
  useEffect(() => {
    AOS.init({
      duration: 900, // czas trwania animacji w ms
      once: true,    // animacja tylko raz
    });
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

      <div //zdjęcie w tle hurtowni
        className="about-hero-section fade-in-up"
        style={{
          backgroundImage: `linear-gradient(rgba(0,0,0,0.45), rgba(0,0,0,0.45)), url(${hurtowniaImg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          height: "60vh",
          minHeight: "900px",
          borderRadius: "0",
          position: "relative",
          zIndex: 1
        }}
      >
        <div className="about-hero-overlay d-flex flex-column justify-content-center align-items-center" style={{
          height: "100%",
          //background: "rgba(0, 0, 0, 0.3)" // DODATKOWE ZACIEMNIENIE
        }}>
          <div style={{ textAlign: "center", maxWidth: "800px", padding: "0 20px", paddingTop: "70px" }}>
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

      {/* sekcja Kilka słów o nas */}
      <div className="about-overlap-section" data-aos="fade-up" style={{ background: "#fff" }}>
        <div className="row align-items-center g-5 justify-content-center">
          {/* Tekst po lewej */}
          <div className="col-12 col-lg-7 d-flex justify-content-center">
            <div className="p-4 rounded-4 shadow about-desc-bg text-center text-lg-start" style={{ background: "#fff", maxWidth: "100%" }}>
              <div className="text-uppercase mb-2" style={{ color: "#f7b500", fontWeight: 700, letterSpacing: "1px", fontSize: "1.1rem" }}>
                <span style={{ marginRight: "0.5rem" }}>✨</span> CO CZYNI NAS WYJĄTKOWYMI
              </div>
              <div className="d-flex align-items-center mb-3 justify-content-center justify-content-lg-start">
                <FaBuilding style={{ color: "#111", fontSize: "2.2rem", marginRight: "0.7rem" }} />
                <span style={{ color: "#161615", fontWeight: 800, letterSpacing: "1px", fontSize: "2.6rem", textTransform: "uppercase" }}>
                  KILKA SŁÓW O NAS
                </span>
              </div>
              {/* Pasek z informacją */}
              <div className="d-flex justify-content-center justify-content-lg-start" style={{
                background: "#ffd233",
                color: "#fff",
                fontWeight: 700,
                fontSize: "1.15rem",
                borderRadius: "18px",
                padding: "18px 24px",
                marginBottom: "28px",
                boxShadow: "0 6px 24px #ffe06655",
                alignItems: "center",
                gap: "0.7rem",
                width: "auto",
                maxWidth: "100%"
              }}>
                <span role="img" aria-label="medal" style={{ fontSize: "1.5rem" }}>🏆</span>
                25 lat doświadczenia w branży opakowaniowej
              </div>
              <p style={{ fontSize: "1.13rem" }}>
                Jesteśmy hurtownią opakowań z ponad 25-letnim doświadczeniem. Specjalizujemy się w sprzedaży artykułów gastronomicznych i opakowaniowych dla pizzerii, restauracji, piekarni, sklepów mięsnych oraz większych przedsiębiorstw handlowo-usługowych.
              </p>
              <p style={{ fontSize: "1.13rem" }}>
                <span style={{ color: "#0070e0", fontWeight: 600, cursor: "pointer" }}>Dlaczego my?</span> Stawiamy na jakość, szeroki wybór i indywidualne podejście do każdego klienta. Nasz zespół z pasją doradzi i pomoże znaleźć najlepsze rozwiązania dla Twojego biznesu.
              </p>
              {/* Lista benefitów */}
              <div style={{
                background: "#fafbfc",
                border: "1.5px solid #e6e8ea",
                borderRadius: "18px",
                padding: "18px 22px",
                margin: "28px 0 18px 0"
              }}>
                <ul style={{ listStyle: "none", padding: 0, margin: 0, fontSize: "1.08rem" }}>
                  <li style={{ marginBottom: "10px", display: "flex", alignItems: "center" }}>
                    <span style={{ fontSize: "1.3rem", marginRight: "0.7rem" }}>✅</span>
                    <span style={{ fontWeight: 700 }}>Darmowa dostawa na terenie Białegostoku i okolic</span>
                  </li>
                  <li style={{ marginBottom: "10px", display: "flex", alignItems: "center" }}>
                    <span style={{ fontSize: "1.3rem", marginRight: "0.7rem" }}>🌱</span>
                    <span style={{ fontWeight: 700 }}>Produkty ekologiczne i nowoczesne rozwiązania</span>
                  </li>
                  <li style={{ display: "flex", alignItems: "center" }}>
                    <span style={{ fontSize: "1.3rem", marginRight: "0.7rem" }}>⚡</span>
                    <span style={{ fontWeight: 700, color: "#111110ff" }}>Szybka realizacja zamówień</span>
                  </li>
                </ul>
              </div>
              <p style={{ fontSize: "1.13rem" }}>
                Zapraszamy do kontaktu i współpracy – razem zadbamy o Twój sukces! <span role="img" aria-label="handshake">🤝</span>
              </p>
            </div>
          </div>
          {/* Zdjęcia po prawej */}
          <div className="col-12 col-lg-5 d-flex flex-column justify-content-center align-items-center">
            <div className="about-photos-grid">
              {/* Zdjęcia w siatce */}
              <img src={pizza} alt="Pizza" />
              <img src={stretch} alt="Folia stretch" />
              <img src={torba_2} alt="Torba papierowa" />
            </div>

            {/* Przycisk pod zdjęciami */}
            <button
              className="btn btn-primary btn-lg mt-4"
              style={{
                background: "linear-gradient(90deg, #f7b500 0%, #ffe066 100%)",
                border: "none",
                fontWeight: "700",
                letterSpacing: "1px",
                borderRadius: "25px",
                boxShadow: "0 4px 15px rgba(247, 181, 0, 0.18)",
                padding: "12px 30px",
                color: "#222"
              }}
              onClick={() => {
                navigate('/produkty');
                window.scrollTo(0, 0);
              }}
            >
              📦 Przejdź do produktów
            </button>
          </div>
        </div>
      </div>
      {/* Dbamy o naturę */}
      {/* Zdjęcia po lewej */}
      <div className="col-12 col-lg-5 d-flex justify-content-center" data-aos="fade-up">
        <div className="about-photos-grid fade-in-up">
          <img src={chinet_menubox} alt="Chinet Menu Box" />
          <img src={kubek_papierowy_kraft_100ml} alt="Folia stretch" />
          <img src={slomki_papierowe} alt="Torba papierowa" />
        </div>
      </div>
      {/* Tekst po prawej */}
      {/* Tekst po prawej */}
      <div className="col-12 col-lg-7 d-flex flex-column justify-content-center align-items-stretch nature-section" data-aos="fade-up">
        <div className="p-4 rounded-4 shadow about-desc-bg text-lg-start" style={{
          background: "#fff",
          boxShadow: "0 8px 32px #3cb37122",
          border: "1.5px solid #e6f5ea"
        }}>
          <div className="d-flex align-items-center mb-3" data-aos="fade-up">
            <FaLeaf style={{ color: "#2ecc71", fontSize: "2.5rem", marginRight: "0.7rem" }} />
            <span style={{ color: "#2ecc71", fontWeight: 800, letterSpacing: "1px", fontSize: "2.6rem", textTransform: "uppercase" }}>
              DBAMY O NATURĘ
            </span>
          </div>
          {/* Pasek z informacją */}
          <div style={{
            background: "#34a853",
            color: "#fff",
            fontWeight: 700,
            fontSize: "1.15rem",
            borderRadius: "18px",
            padding: "18px 24px",
            marginBottom: "28px",
            boxShadow: "0 6px 24px #34a85333",
            display: "flex",
            alignItems: "center",
            gap: "0.7rem",
            width: "100%"
          }}>
            <span role="img" aria-label="earth" style={{ fontSize: "1.5rem" }}>🌍</span>
            100% produktów przyjaznych środowisku
          </div>
          <ul style={{ listStyle: "none", padding: 0, margin: 0, fontSize: "1.13rem" }}>
            <li style={{ marginBottom: "12px", display: "flex", alignItems: "center" }}>
              <span style={{ fontSize: "1.3rem", marginRight: "0.7rem" }}>🪴</span>
              <span>
                <span style={{ color: "#009e3c", fontWeight: 700 }}>Ekologia to nasza codzienność!</span> W naszej hurtowni znajdziesz szeroki wybór opakowań z pulpy roślinnej, które są w pełni biodegradowalne i bezpieczne dla środowiska.
              </span>
            </li>
            <li style={{ marginBottom: "12px", display: "flex", alignItems: "center" }}>
              <span style={{ fontSize: "1.3rem", marginRight: "0.7rem" }}>🥤</span>
              <span>
                Oferujemy papierowe słomki, ekologiczne kubki, torby papierowe oraz wiele innych produktów, które pomagają ograniczyć ilość plastiku w codziennym użytkowaniu.
              </span>
            </li>
            <li style={{ display: "flex", alignItems: "center" }}>
              <span style={{ fontSize: "1.3rem", marginRight: "0.7rem" }}>🌱</span>
              <span>
                <span style={{ fontWeight: 700 }}>Wybierając nasze rozwiązania, wspierasz ochronę planety i nowoczesne, przyjazne środowisku technologie.</span> Razem możemy zadbać o czystsze jutro!
              </span>
            </li>
          </ul>
          {/* Przycisk pod tekstem */}
          <div className="mt-4">
            <button
              className="btn btn-success btn-lg"
              style={{
                background: "linear-gradient(90deg, #34a853 0%, #6ee7b7 100%)",
                border: "none",
                fontWeight: "700",
                letterSpacing: "1px",
                borderRadius: "25px",
                boxShadow: "0 4px 15px rgba(52, 168, 83, 0.18)",
                padding: "14px 36px",
                color: "#fff",
                fontSize: "1.18rem"
              }}
              onClick={() => navigate("/ekologiczne-produkty")}
            >
              🌿 Kliknij i poznaj ekologiczne produkty
            </button>
          </div>
        </div>
      </div>
      {/* Sekcja kontaktowa*/}
      <div id="kontakt" className="py-4">
        <Row className="justify-content-center mb-4" data-aos="fade-up">
          <Col md={8}>
            <div className="shadow-lg border-0 rounded-4 contact-card">
              <div className="card-body"></div>
              <Row>
                <Col md={7} className="d-flex flex-column justify-content-center">
                  <h2 className="mb-3 fw-bold text-primary">Dane firmy</h2>
                  <div className="mb-2">
                    <FiMapPin className="me-2" style={{ color: "#0275d8", fontSize: "22px" }} />
                    <span className="fw-semibold">Hurtownia Opakowań Henryk Klimowicz</span>
                  </div>
                  <div className="mb-2 ms-4 text-muted">
                    15-546 Białystok, ul. Wielkopolska 2
                  </div>
                  <div className="mb-2 ms-4 text-muted">NIP: 542-010-69-66</div>
                  <div className="mb-2">
                    <BiTime className="me-2" style={{ color: "#0275d8", fontSize: "22px" }} />
                    <span className="fw-semibold">Godziny otwarcia:</span>
                  </div>
                  <div className="ms-4 text-muted">
                    <span style={{ fontWeight: 700 }}>🕗 Pon-Pt:</span> 7:00 - 17:00 <br />
                    <span style={{ fontWeight: 700 }}>🕗 Sobota:</span> 8:00 - 14:00 <br />
                    <span style={{ fontWeight: 700 }}>🚫 Niedziela:</span> nieczynne
                  </div>
                  <div className="mb-2 mt-2">
                    <BsFillTelephoneOutboundFill className="me-2" style={{ color: "#0275d8", fontSize: "22px" }} />
                    <span className="fw-semibold">Telefon:</span>
                  </div>
                  <div className="mb-2">
                    📞 <a href="tel:857431932" className="text-decoration-none fw-semibold">85-743-19-32</a><br />
                    📞 <a href="tel:857431055" className="text-decoration-none fw-semibold">85-743-10-55</a><br />
                    📱 <a href="tel:668501013" className="text-decoration-none fw-semibold">668-501-013</a>
                  </div>

                  <div className="mb-2 mt-2">
                    <AiOutlineMail className="me-2" style={{ color: "#0275d8", fontSize: "22px" }} />
                    <span className="fw-semibold">Email:</span>
                  </div>
                  <div>
                    📧 <a href="mailto:opakowania1@wp.pl" className="text-decoration-none fw-semibold">opakowania1@wp.pl</a><br />
                    📧 <a href="mailto:opakowania11@wp.pl" className="text-decoration-none fw-semibold">opakowania11@wp.pl</a><br />
                    📧 <a href="mailto:opakowania111@wp.pl" className="text-decoration-none fw-semibold">opakowania111@wp.pl</a>
                  </div>

                </Col>
                <Col md={5} className="d-flex align-items-center justify-content-center">
                  <div className="rounded-4 overflow-hidden border border-primary shadow-sm" style={{ width: "100%", minHeight: "320px" }}>
                    <iframe
                      title="Mapa"
                      width="100%"
                      height="420"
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

        {/* Karty reklamowe */}
        <Row className="square-row justify-content-center mb-4 fade-in-up fade-in-delay-2">
          <Col md={4} className="mb-3">
            <AdvertismentCard
              title="Darmowa dostawa"
              description="Zamówione towary dowozimy za darmo"
              user_icon={<span style={{ fontSize: "32px" }}>🚚</span>}
            />
          </Col>
          <Col md={4} className="mb-3">
            <AdvertismentCard
              title="Ekologiczne opakowania"
              description="W ofercie posiadamy produkty ekologiczne"
              user_icon={<span style={{ fontSize: "32px" }}>🌱</span>}
            />
          </Col>
          <Col md={4} className="mb-3">
            <AdvertismentCard
              title="Wysoka jakość"
              description="Sprzedajemy asortyment najwyższej jakości."
              user_icon={<span style={{ fontSize: "32px" }}>🏅</span>}
            />
          </Col>
        </Row>

      </div>
    </>


  );
}