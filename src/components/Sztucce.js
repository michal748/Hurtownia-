import React, { useState } from "react";
import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";
import Modal from "react-bootstrap/Modal";
import Form from "react-bootstrap/Form";
import InputGroup from "react-bootstrap/InputGroup";
import Accordion from "react-bootstrap/Accordion";
import ProductHeader from "./ProductHeader.js";
import { Helmet } from "react-helmet";
import { products } from "../products/sztucce_data.js";

export default function Sztucce() {
    const [show, setShow] = useState(false);
    const [image_to_display, set_image_to_display] = useState();
    const [filtered_products, set_filtered_products] = useState(products);

    const handleShow = (image_to_set) => {
        set_image_to_display(image_to_set);
        setShow(true);
    };

    const handleClose = () => setShow(false);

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
                        <b>Materiał:</b> {product.material}
                        <br />
                        {product.length && (
                            <>
                                <b>Długość:</b> {product.length} mm
                                <br />
                            </>
                        )}
                        <b>Pakowane po:</b> {product.amount} sztuk
                    </Card.Text>
                </Card.Body>
            </Card>
        ));
    };

    const filter = () => {
        const selected_material = document.getElementById("select_material").value;

        let filtered = products;

        if (selected_material !== "") {
            filtered = products.filter(product =>
                product.material.toLowerCase() === selected_material.toLowerCase()
            );
        }

        set_filtered_products(filtered);
    };

    return (
        <div className="col container_column">
            <Helmet>
                <title>Sztućce - Hurtownia Opakowań Henryk Klimowicz</title>
                <meta
                    name="description"
                    content="Ekologiczne sztućce drewniane i z WPC."
                />
                <link rel="canonical" href="/sztucce" />
            </Helmet>

            <ProductHeader product_name="Sztućce" back_path="/produkty" />

            <div className="row my-accodrion-row">
                <Accordion>
                    <Accordion.Item eventKey="0">
                        <Accordion.Header>Filtruj produkty</Accordion.Header>
                        <Accordion.Body style={{ marginTop: 20 }}>
                            <div className="row">
                                <div className="col-md-3">
                                    <InputGroup className="mb-3">
                                        <InputGroup.Text>Materiał</InputGroup.Text>
                                        <Form.Select
                                            id="select_material"
                                            aria-label="select_material"
                                            onChange={() => filter()}
                                        >
                                            <option value="">Wszystkie</option>
                                            <option value="drewno">Drewno</option>
                                            <option value="WPC">WPC</option>
                                            <option value="plastik">Plastik</option>
                                        </Form.Select>
                                    </InputGroup>
                                </div>
                            </div>
                        </Accordion.Body>
                    </Accordion.Item>
                </Accordion>
            </div>

            <div className="row justify-content-center">{map_products(filtered_products)}</div>

            <Modal show={show} onHide={handleClose} centered size="lg">
                <img src={image_to_display} className="img-fluid" alt="wzór" />
            </Modal>
        </div>
    );
}