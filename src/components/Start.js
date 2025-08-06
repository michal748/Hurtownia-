import { FaTruck, FaMedal, FaBuilding } from "react-icons/fa";
import { GiEcology } from "react-icons/gi";
import AdvertismentCard from "./AdvertismentCard.js";
import torba_2 from "../images/torby_papierowe/tp.png";
import stretch from "../images/opakowania_przemyslowe/folia_stretch_bezbarwna.jpg";
import pizza from "../images/pizza/pizza.jpg";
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
          backgroundImage: `url(${hurtowniaImg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          height: "60vh",
          minHeight: "900px",
          borderRadius: "0",
          position: "relative",
          zIndex: 1
        }}
      >
        <div className="about-hero-overlay d-flex flex-column justify-content-center align-items-center fade-in-up" style={{ height: "100%" }}>
          <h1 className="about-hero-title">HURTOWNIA OPAKOWAŃ</h1>
          <h3 className="about-hero-subtitle">Henryk Klimowicz</h3>
          <div className="about-hero-location mt-2">BIAŁYSTOK</div>
        </div>
      </div>
      {/* sekcja Kilka słów o nas */}
      <div className="about-overlap-section" data-aos="fade-up">
        <div className="row align-items-center g-5">
          {/* Tekst po lewej */}
          <div className="col-12 col-lg-7">
            <div className="p-4 rounded-4 shadow about-desc-bg text-lg-start">
              <div className="text-uppercase mb-2" style={{ color: "#f7b500", fontWeight: 600, letterSpacing: "1px", fontSize: "1rem" }}>
                CO CZYNI NAS WYJĄTKOWYMI
              </div>
              <div className="d-flex align-items-center mb-3">
                <FaBuilding style={{ color: "#111111ff", fontSize: "2.2rem", marginRight: "0.7rem" }} />
                <span style={{ color: "#161615ff", fontWeight: 700, letterSpacing: "1px", fontSize: "2.2rem", textTransform: "uppercase" }}>
                  Kilka słów o nas
                </span>
              </div>
              <p>
                Jesteśmy hurtownią opakowań z ponad 25-letnim doświadczeniem. Specjalizujemy się w sprzedaży artykułów gastronomicznych i opakowaniowych dla pizzerii, restauracji, piekarni, sklepów mięsnych oraz większych przedsiębiorstw handlowo-usługowych.
              </p>
              <p>
                <span className="text-primary fw-semibold">Dlaczego my?</span> Stawiamy na jakość, szeroki wybór i indywidualne podejście do każdego klienta. Nasz zespół z pasją doradzi i pomoże znaleźć najlepsze rozwiązania dla Twojego biznesu.
              </p>
              <ul className="text-start mb-3 d-inline-block">
                <li>✔️ Darmowa dostawa na terenie Białegostoku i okolic</li>
                <li>✔️ Produkty ekologiczne i nowoczesne rozwiązania</li>
                <li>✔️ Szybka realizacja zamówień</li>
              </ul>
              <p>
                Zapraszamy do kontaktu i współpracy – razem zadbamy o Twój sukces!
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
                backgroundColor: "#f7b500",
                borderColor: "#f7b500",
                fontWeight: "600",
                letterSpacing: "1px",
                borderRadius: "25px",
                boxShadow: "0 4px 15px rgba(247, 181, 0, 0.3)",
                padding: "12px 30px"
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
      <div className="col-12 col-lg-5 d-flex justify-content-center">
        <div className="about-photos-grid fade-in-up">
          <img src={chinet_menubox} alt="Chinet Menu Box" />
          <img src={kubek_papierowy_kraft_100ml} alt="Folia stretch" />
          <img src={slomki_papierowe} alt="Torba papierowa" />
        </div>
      </div>
      {/* Tekst po prawej */}
      <div className="col-12 col-lg-7">
        <div className="p-4 rounded-4 shadow about-desc-bg text-lg-start">
          <div className="d-flex align-items-center mb-3">
            <FaLeaf style={{ color: "#3cb371", fontSize: "2.2rem", marginRight: "0.7rem" }} />
            <span style={{ color: "#3cb371", fontWeight: 700, letterSpacing: "1px", fontSize: "2.2rem", textTransform: "uppercase" }}>
              Dbamy o naturę
            </span>
          </div>
          <p>
            🌱 <span className="text-primary fw-semibold">Ekologia to nasza codzienność!</span> W naszej hurtowni znajdziesz szeroki wybór opakowań z pulpy roślinnej, które są w pełni biodegradowalne i bezpieczne dla środowiska.
          </p>
          <p>
            🥤 Oferujemy papierowe słomki, ekologiczne kubki, torby papierowe oraz wiele innych produktów, które pomagają ograniczyć ilość plastiku w codziennym użytkowaniu.
          </p>
          <p>
            ♻️ <span className="fw-semibold">Wybierając nasze rozwiązania, wspierasz ochronę planety i nowoczesne, przyjazne środowisku technologie.</span> Razem możemy zadbać o czystsze jutro!
          </p>

          {/* Przycisk pod tekstem */}
          <div className="mt-4">
            <button
              className="btn btn-primary btn-lg"
              style={{
                backgroundColor: "#3cb371",
                borderColor: "#3cb371",
                fontWeight: "600",
                letterSpacing: "1px",
                borderRadius: "25px",
                boxShadow: "0 4px 15px rgba(60, 179, 113, 0.3)",
                padding: "12px 30px"
              }}
              onClick={() => navigate("/ekologiczne-produkty")}
            >
              🌿 Poznaj ekologiczne produkty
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
                    poniedziałek - piątek: 7:00 - 17:00 <br />
                    sobota: 8:00 - 14:00 <br />
                    niedziela: nieczynne
                  </div>
                  <div className="mb-2 mt-2">
                    <BsFillTelephoneOutboundFill className="me-2" style={{ color: "#0275d8", fontSize: "22px" }} />
                    <span className="fw-semibold">Telefon:</span>
                  </div>
                  <div className="ms-4 text-muted">
                    <a href="tel:857431932" className="text-muted text-decoration-underline">85-743-19-32</a> <br />
                    <a href="tel:857431055" className="text-muted text-decoration-underline">85-743-10-55</a> <br />
                    <a href="tel:668501013" className="text-muted text-decoration-underline">668-501-013</a>

                  </div>
                  <div className="mb-2 mt-2">
                    <AiOutlineMail className="me-2" style={{ color: "#0275d8", fontSize: "22px" }} />
                    <span className="fw-semibold">Email:</span>
                  </div>
                  <div className="ms-4 text-muted">
                    <a href="mailto:opakowania1@wp.pl" className="text-muted text-decoration-underline">opakowania1@wp.pl</a> <br />
                    <a href="mailto:opakowania11@wp.pl" className="text-muted text-decoration-underline">opakowania11@wp.pl</a>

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
              user_icon={<FaTruck style={{ color: "#0275d8", fontSize: "32px" }} />}
            />
          </Col>
          <Col md={4} className="mb-3">
            <AdvertismentCard
              title="Ekologiczne opakowania"
              description="W ofercie posiadamy produkty ekologiczne"
              user_icon={<GiEcology style={{ color: "#0275d8", fontSize: "32px" }} />}
            />
          </Col>
          <Col md={4} className="mb-3">
            <AdvertismentCard
              title="Wysoka jakość"
              description="Sprzedajemy asortyment najwyższej jakości."
              user_icon={<FaMedal style={{ color: "#0275d8", fontSize: "32px" }} />}
            />
          </Col>
        </Row>


        {/* O nas 
        <Row className="about-us-row justify-content-center fade-in-up fade-in-delay-3">
          <Col md={10}>
            <Alert variant="light" className="text-center contact-info shadow-sm rounded-4 p-4">
              <h1 className="fw-bold text-primary mb-3">Kilka słów o nas</h1>
              <hr style={{ border: "1px solid #0275d8" }} />
              <p>
                Dostarczamy rozwiązania opakowaniowe i artykuły gastronomiczne od
                ponad ćwierćwiecza. Nasze doświadczenie na rynku sprawia, że
                jesteśmy pewni, iż sprostamy oczekiwaniom nawet najbardziej
                wymagających klientów. Jako zaufana hurtownia opakowań i artykułów
                gastronomicznych, zaopatrujemy różnorodne lokale, takie jak urokliwe
                pizzerie, wykwintne restauracje, zapachem pieczywa nęcące piekarnie,
                zaprzyjaźnione sklepy mięsne oraz dynamiczne przedsiębiorstwa
                handlowo-usługowe.
              </p>
              <p>
                Nieustannie poszerzamy naszą ofertę, aby zapewnić Ci szeroki wybór i
                możliwości dostosowania się do Twoich indywidualnych potrzeb. Nasz
                zespół z pasją pomaga klientom w znalezieniu idealnych rozwiązań
                opakowaniowych, które podkreślają charakter Twojej marki i
                zapewniają niezapomniane wrażenia dla Twoich klientów.
              </p>
              <p>
                Zapraszamy Cię do zapoznania się z naszą różnorodną ofertą, w której
                znajdziesz najwyższej jakości opakowania, artykuły spożywcze oraz
                wszelkie niezbędne akcesoria gastronomiczne. Oferujemy szeroki wybór
                produktów, których cechuje nie tylko solidność i funkcjonalność, ale
                także estetyka, która wyróżni Twoje usługi na tle konkurencji.
              </p>
              <p>
                Jeśli masz jakiekolwiek pytania lub potrzebujesz doradztwa, nasz
                zespół z przyjemnością udzieli Ci wsparcia. Zachęcamy do
                bezpośredniego kontaktu z naszą siedzibą, gdzie nasi specjaliści są
                gotowi odpowiedzieć na Twoje pytania i znaleźć najlepsze rozwiązanie
                dla Twojego biznesu.
              </p>
              <p>
                Witamy w naszym świecie opakowań i artykułów gastronomicznych.
                Przygotuj się na niezapomnianą podróż do doskonałości!
              </p>
            </Alert>
          </Col>
        </Row>
          */}


        {/* Nowoczesny slider na dole 

        <Row className="mt-4 fade-in-up fade-in-delay-4">
          <Col>
            <Slides />
          </Col>
        </Row>
          */}

      </div>
    </>

  );
}