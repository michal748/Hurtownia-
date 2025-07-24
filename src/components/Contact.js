import { Container, Alert, Row, Col, Card } from "react-bootstrap";
import { FiMapPin } from "react-icons/fi";
import { BsFillTelephoneOutboundFill } from "react-icons/bs";
import { BiTime } from "react-icons/bi";
import { AiOutlineMail } from "react-icons/ai";
import { Helmet } from "react-helmet";
import { FaTruck, FaMedal } from "react-icons/fa";
import { GiEcology } from "react-icons/gi";
import AdvertismentCard from "./AdvertismentCard";
import Slides from "./Slides";
import "../css/contact_style.css"; // Upewnij się, że masz nowoczesne style!

export default function Contact() {
  return (
    <>
      <Helmet>
        <title>Kontakt - Hurtownia Opakowań Henryk Klimowicz</title>
        <meta
          name="description"
          content="Skontatkuj się z hurtownią za pomocą telefonu lub poprzez wiadomość email. Zobacz jak do nas dojechać."
        />
        <link rel="canonical" href="/kontakt" />
      </Helmet>

      <Container className="py-4">
        {/* Sekcja kontaktowa z kartą */}
        <Row className="justify-content-center mb-4 fade-in-up fade-in-delay-1">
          <Col md={8}>
            <Card className="shadow-lg border-0 rounded-4 contact-card">
              <Card.Body>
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
                      85-743-19-32 <br />
                      85-743-10-55
                    </div>
                    <div className="mb-2 mt-2">
                      <AiOutlineMail className="me-2" style={{ color: "#0275d8", fontSize: "22px" }} />
                      <span className="fw-semibold">Email:</span>
                    </div>
                    <div className="ms-4 text-muted">
                      opakowania1@wp.pl <br />
                      opakowania11@wp.pl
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
              </Card.Body>
            </Card>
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

      </Container>
    </>
  );
}