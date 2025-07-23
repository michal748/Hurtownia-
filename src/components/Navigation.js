import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import NavDropdown from "react-bootstrap/NavDropdown";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";
import Szukaj from "./Szukaj";

import { AiOutlineSearch } from "react-icons/ai";

export default function Navigation() {
  const navigate = useNavigate();

  const categories = [
    { name: "Artykuły gospodarcze", to: "/artykuly-gospodarcze" },
    { name: "Chemia gospodarcza", to: "/chemia-gospodarcza" },
    { name: "Foremki aluminiowe", to: "/foremki-aluminiowe" },
    { name: "Kartony klapowe/paczkomatowe", to: "/kartony-klapowe" },
    { name: "Kartony na pizze", to: "/pizza" },
    { name: "Kartony transportowe", to: "/kartony-transportowe" },
    { name: "Kartoniki, kubełki, koperty na żywność", to: "/kartoniki-koperty-owijki" },
    { name: "Kubeczki papierowe", to: "/kubeczki-papierowe" },
    { name: "Kubki shake, miseczki na lody", to: "/shake-lody" },
    { name: "Miseczki na zupę", to: "/miseczki-na-zupe" },
    { name: "Odzież gastronomiczna", to: "/odziez-gastronomiczna" },
    { name: "Opakowania przemysłowe", to: "/opakowania-przemyslowe" },
    { name: "Pojemniki cukiernicze", to: "/pojemniki-cukiernicze" },
    { name: "Pojemniki kraft", to: "/pojemniki-kraft" },
    { name: "Pojemniki okrągłe", to: "/pojemniki-okragle-pod-zgrzew" },
    { name: "Pojemniki pod zgrzew", to: "/pojemniki-pod-zgrzew" },
    { name: "Pojemniki sałatkowe", to: "/pojemniki-salatkowe" },
    { name: "Pojemniki styropianowe", to: "/pojemniki-styropianowe" },
    { name: "Przykrycia do pojemników pod zgrzew", to: "/przykrycia-do-pojemnikow-pod-zgrzew" },
    { name: "Pudełka na sushi", to: "/pudelka-na-sushi" },
    { name: "Pudełka na torty", to: "/pudelka-na-torty" },
    { name: "Reczniki", to: "/reczniki" },
    { name: "Reklamówki foliowe", to: "/reklamowki-foliowe" },
    { name: "Rękawiczki", to: "/rekawiczki" },
    { name: "Serwetki", to: "/serwetki" },
    { name: "Sprzątanie", to: "/sprzatanie" },
    { name: "Tace kateringowe", to: "/tace-kateringowe" },
    { name: "Talerze", to: "/talerze" },
    { name: "Torby papierowe z uchem", to: "/torby-papierowe-z-uchem" },
    { name: "Torebki do pakowania próżniowego", to: "/torebki-prozniowe" },
    { name: "Torebki krzyżowe", to: "/torebki-krzyzowe" },
    { name: "Torebki papierowe", to: "/torebki-papierowe" },
    { name: "Wiaderka", to: "/wiaderka" },
    { name: "Woreczki celofanowe", to: "/woreczki-celofanowe" },
  ];

  const sortedCategories = categories.sort((a, b) =>
    a.name.localeCompare(b.name)
  );

  return (
    <Navbar bg="primary" variant="dark" expand="sm">
      <Container fluid className="my-nav-container">
        <Navbar.Brand as={Link} to="/">Hurtownia Opakowań</Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link as={Link} to="/start">Start</Nav.Link>
            <NavDropdown title="Produkty" id="basic-nav-dropdown">
              <NavDropdown.Item as={Link} to="/produkty">Wszystkie</NavDropdown.Item>
              <NavDropdown.Divider />
              {sortedCategories.map(({ name, to }) => (
                <NavDropdown.Item key={to} as={Link} to={to}>
                  {name}
                </NavDropdown.Item>
              ))}
            </NavDropdown>
            <Nav.Link as={Link} to="/katalog">Katalogi</Nav.Link>
            <Nav.Link as={Link} to="/kontakt">Kontakt</Nav.Link>
          </Nav>
          <Nav>
            <Nav.Link as={Link} to="/szukaj">
              <Button variant="light">
                Znajdź produkt <AiOutlineSearch style={{ fontSize: "23px" }} />
              </Button>
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}