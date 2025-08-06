import React, { useState } from "react";
import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";
import Modal from "react-bootstrap/Modal";
import ProductHeader from "./ProductHeader.js";
import { Helmet } from "react-helmet";
import { products } from "../products/ekologiczne_produkty_data.js";
import { useNavigate } from "react-router-dom";

export default function EkologiczneProdukty() {
    const [show, setShow] = useState(false);
    const [image_to_display, set_image_to_display] = useState();
    const navigate = useNavigate();

    const handleShow = (image_to_set) => {
        set_image_to_display(image_to_set);
        setShow(true);
    };

    const handleClose = () => setShow(false);

    const handleProductClick = (productLink) => {
        navigate(productLink);
        window.scrollTo(0, 0);
    };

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
                    <hr style={{ border: "1px solid #0275d8" }} />
                    <Button
                        variant="primary"
                        onClick={() => handleProductClick(product.link)}
                        className="w-100"
                    >
                        Zobacz produkty
                    </Button>
                </Card.Body>
            </Card>
        ));
    };

    return (
        <div className="col container_column">
            <Helmet>
                <title>Ekologiczne Produkty - Hurtownia Opakowań Henryk Klimowicz</title>
                <meta
                    name="description"
                    content="Ekologiczne opakowania i produkty przyjazne środowisku"
                />
                <link rel="canonical" href="/ekologiczne-produkty" />
            </Helmet>

            <ProductHeader product_name="Ekologiczne produkty"></ProductHeader>

            <div className="row justify-content-center">{map_products(products)}</div>

            <Modal show={show} onHide={handleClose} centered size="lg">
                <img src={image_to_display} className="img-fluid" alt="wzór" />
            </Modal>
        </div>
    );
}