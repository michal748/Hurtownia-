import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';

export default function EkologiczneProdukty() {
    return (
        <Container fluid className="py-5">
            <Row>
                <Col md={12}>
                    <h1 className="text-center mb-4">Ekologiczne Produkty</h1>
                    <p className="text-center">Wkrótce pojawią się tu ekologiczne produkty!</p>
                </Col>
            </Row>
        </Container>
    );
}