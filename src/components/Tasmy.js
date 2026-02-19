import React, { useState } from "react";
import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";
import Modal from "react-bootstrap/Modal";
import ProductHeader from "./ProductHeader.js";
import { Helmet } from "react-helmet";
import { products } from "../products/tasmy_data.js";

export default function Tasmy() {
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
                        {product.color && (
                            <div>
                                <b>Kolor:</b> {product.color}
                            </div>
                        )}
                        {product.packaging ? (
                            <div><b>{product.packaging}</b></div>
                        ) : (
                            <div>
                                <b>Pakowane po:</b> {product.amount} sztuk
                            </div>
                        )}
                    </Card.Text>
                </Card.Body>
            </Card>
        ));
    };

    return (
        <div className="col container_column">
            <Helmet>
                <title>Taśmy - Hurtownia Opakowań Henryk Klimowicz</title>
                <meta
                    name="description"
                    content="Ekologiczne sztućce drewniane i z WPC."
                />
                <link rel="canonical" href="/sztucce" />
            </Helmet>

            <ProductHeader product_name="Taśmy" back_path="/produkty" />

            <div className="row justify-content-center">{map_products(products)}</div>

            <Modal show={show} onHide={handleClose} centered size="lg">
                <img src={image_to_display} className="img-fluid" alt="wzór" />
            </Modal>
        </div>
    );
}