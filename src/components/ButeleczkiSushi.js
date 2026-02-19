import React, { useState } from "react";
import { Container } from "react-bootstrap";
import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";
import Modal from "react-bootstrap/Modal";
import Form from "react-bootstrap/Form";
import InputGroup from "react-bootstrap/InputGroup";
import Accordion from "react-bootstrap/Accordion";

import ProductHeader from "./ProductHeader.js";
import { Helmet } from "react-helmet";

import { products } from "../products/buteleczki_sushi_data.js";

export default function ButeleczkiSushi() {
    const [show, setShow] = useState(false);
    const [image_to_display, set_image_to_display] = useState(null);
    const handleShow = (image_to_set) => {
        set_image_to_display(image_to_set);
        setShow(true);
    };
    const handleClose = () => setShow(false);

    const [filtered_products, set_filtered_products] = useState(products);

    const map_products = (products_to_map) => {
        return products_to_map.map((product) => (
            <Card key={product.id} className="fade-in-up fade-in-delay-1" style={{ width: "18rem", margin: 20 }}>
                <Button
                    variant="image"
                    onClick={(e) => handleShow(product.image)}
                    style={{ padding: 0 }}
                >
                    <Card.Img
                        variant="top"
                        style={{ marginTop: 10 }}
                        src={product.image}
                        alt={product.name}
                    />
                </Button>
                <Card.Body>
                    <Card.Title>{product.name}</Card.Title>
                    <hr />
                    <Card.Text>
                        <b>Pakowane po:</b> {product.amount} sztuk
                    </Card.Text>
                </Card.Body>
            </Card>
        ));
    };

    const [list_of_products, set_list_of_products] = useState(
        map_products(products)
    );

    const filter = (e) => {
        // simple placeholder filter - keep all
        set_filtered_products(products);
        set_list_of_products(map_products(products));
    };

    return (
        <div className="col container_column">
            <Helmet>
                <title>Buteleczki do sushi - Hurtownia Opakowań</title>
                <meta name="description" content="Buteleczki do sushi" />
                <link rel="canonical" href="/buteleczki-do-sushi" />
            </Helmet>

            <ProductHeader product_name="Buteleczki do sushi"></ProductHeader>

            <div className="row my-accodrion-row">
                <Accordion>
                    <Accordion.Item eventKey="0">
                        <Accordion.Header>Filtruj produkty</Accordion.Header>
                        <Accordion.Body style={{ "margin-top": 20 }}>
                            <div className="row">
                                <div className="col-md-3">
                                    <InputGroup className="mb-3">
                                        <InputGroup.Text>Sortowanie</InputGroup.Text>
                                        <Form.Select onChange={(e) => filter(e)}>
                                            <option value="1">Domyślne</option>
                                        </Form.Select>
                                    </InputGroup>
                                </div>
                            </div>
                        </Accordion.Body>
                    </Accordion.Item>
                </Accordion>
            </div>

            <div className="row justify-content-center">{list_of_products}</div>

            <Modal show={show} onHide={handleClose} centered size="lg">
                <img src={image_to_display} className="img-fluid" alt="wzór" />
            </Modal>
        </div>
    );
}
