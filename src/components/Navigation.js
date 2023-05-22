import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import NavDropdown from "react-bootstrap/NavDropdown";
import { Link } from "react-router-dom";

export default function Navigation() {
  return (
    <div className="row">
      <Navbar bg="primary" variant="dark" expand="sm">
        <Container fluid className="my-nav-container">
          <Navbar.Brand to="/" className="primary">
            Hurtownia Opakowań
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="me-auto">
              <Nav.Link as={Link} to="/start">
                Start
              </Nav.Link>
              {/* <Nav.Link as={Link} to="/produkty">Produkty</Nav.Link> */}
              <NavDropdown title="Produkty" id="basic-nav-dropdown">
                <NavDropdown.Item href="/produkty">Wszystkie</NavDropdown.Item>
                <NavDropdown.Divider />
                <NavDropdown.Item href="/torby_papierowe_z_uchem">
                  Torby papierowe z uchem
                </NavDropdown.Item>
                <NavDropdown.Item href="/torebki_papierowe">
                  Torebki papierowe
                </NavDropdown.Item>
                <NavDropdown.Item href="/torebki_krzyzowe">
                  Torebki krzyżowe
                </NavDropdown.Item>
                <NavDropdown.Item href="/kartony_transportowe">
                  Kartony transportowe
                </NavDropdown.Item>
                <NavDropdown.Item href="/tace_kateringowe">
                  Tace kateringow
                </NavDropdown.Item>
                <NavDropdown.Item href="/pojemniki_pod_zgrzew">
                  Pojemniki pod zgrzew
                </NavDropdown.Item>
                <NavDropdown.Item href="/pojemniki_okragle_pod_zgrzew">
                  Pojemniki okrągłe
                </NavDropdown.Item>
                <NavDropdown.Item href="/przykrycia_do_pojemnikow_pod_zgrzew">
                  Przykrycia do pojemników pod zgrzew
                </NavDropdown.Item>
                <NavDropdown.Item href="/pojemniki_styropianowe">
                  Pojemniki styropianowe
                </NavDropdown.Item>
                <NavDropdown.Item href="/kubeczki_papierowe">
                  Kubeczki papierowe
                </NavDropdown.Item>
                <NavDropdown.Item href="/pojemniki_kraft">
                  Pojkemniki kraft
                </NavDropdown.Item>
                <NavDropdown.Item href="/talerze">Talerze</NavDropdown.Item>
                <NavDropdown.Item href="/pizza">
                  Kartony na pizze
                </NavDropdown.Item>
                <NavDropdown.Item href="/opakowania_przemyslowe">
                  Opakowania przemysłowe
                </NavDropdown.Item>
                <NavDropdown.Item href="/wiaderka">Wiaderka</NavDropdown.Item>
                <NavDropdown.Item href="/pojemniki_cukiernicze">
                  Pojemniki cukiernicze
                </NavDropdown.Item>
                <NavDropdown.Item href="/pudelka_na_torty">
                  Pudełka na torty
                </NavDropdown.Item>
                <NavDropdown.Item href="/foremki_aluminiowe">
                  Foremki aluminiowe
                </NavDropdown.Item>
                <NavDropdown.Item href="/pojemniki_salatkowe">
                  Pojemniki sałatkowe
                </NavDropdown.Item>
                <NavDropdown.Item href="/torebki_prozniowe">
                  Torebki do pakowania próżniowego
                </NavDropdown.Item>
                <NavDropdown.Item href="/rekawiczki">
                  Rękawiczki
                </NavDropdown.Item>
                <NavDropdown.Item href="/reklamowki_foliowe">
                  Reklamówki foliowe
                </NavDropdown.Item>
                <NavDropdown.Item href="/serwetki">Serwetki</NavDropdown.Item>
              </NavDropdown>
              <Nav.Link as={Link} to="/katalog">
                Katalogi
              </Nav.Link>
              <Nav.Link as={Link} to="/kontakt">
                Kontakt
              </Nav.Link>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>
    </div>
  );
}
