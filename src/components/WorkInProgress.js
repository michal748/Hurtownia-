import { Container, Alert } from 'react-bootstrap';

export default function WorkInProgress() {
    return (
        <Container>
            <Alert variant="danger">
                <p>Strona obecnie znajduje się w przebudowie.</p>
                <p>Zapraszamy do zakładki 'Kontakt'.</p>
            </Alert>
        </Container>
    )
}