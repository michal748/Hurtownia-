import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { Link } from "react-router-dom";


export default function Navigation() {
    return (
        <div className='row'>
            <Navbar bg="primary" variant="dark">
                <Container>
                    <Navbar.Brand to="/" className="primary">
                        Hurtownia Opakowań</Navbar.Brand>
                    <Nav className="me-auto">
                        <Nav.Link as={Link} to="/start">Start</Nav.Link>
                        <Nav.Link as={Link} to="/produkty">Produkty</Nav.Link>
                        <Nav.Link as={Link} to="/katalog">Katalogi</Nav.Link>
                        <Nav.Link as={Link} to="/kontakt">Kontakt</Nav.Link>
                    </Nav>
                </Container>
            </Navbar>
        </div>


    )
}