import React, { useState } from "react";
import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";
import Modal from "react-bootstrap/Modal";
import ProductHeader from "./ProductHeader.js";
import { Helmet } from "react-helmet";
import { products } from "../products/ekologiczne_produkty_sztućce_data.js";

export default function EkologiczneProduktySztućce() {
    const [show, setShow] = useState(false);
    const [image_to_display, set_image_to_display] = useState();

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

    return (
        <div className="col container_column">
            <Helmet>
                <title>Sztućce - Hurtownia Opakowań Henryk Klimowicz</title>
                <meta
                    name="description"
                    content="Ekologiczne sztućce drewniane i z WPC."
                />
                <link rel="canonical" href="/ekologiczne-produkty-sztucce" />
            </Helmet>

            <ProductHeader product_name="Sztućce" back_path="/ekologiczne-produkty" />

            <div className="row justify-content-center">{map_products(products)}</div>

            <Modal show={show} onHide={handleClose} centered size="lg">
                <img src={image_to_display} className="img-fluid" alt="wzór" />
            </Modal>
        </div>
    );
}