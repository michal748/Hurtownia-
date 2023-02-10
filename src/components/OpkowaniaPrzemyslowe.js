import React, { useState } from 'react';
import { Container } from 'react-bootstrap';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import Modal from 'react-bootstrap/Modal';
import Form from 'react-bootstrap/Form'
import InputGroup from 'react-bootstrap/InputGroup'

import ProductHeader from './ProductHeader.js'
import { Helmet } from 'react-helmet';

import folia_stretch_czarna from "../images/opakowania_przemyslowe/folia_stretch_czarna.jpg";
import folia_stretch_bezbarwna from "../images/opakowania_przemyslowe/folia_stretch_bezbarwna.jpg";
import folia_stretch_niebieska from "../images/opakowania_przemyslowe/folia_stretch_niebieska.jpg";
import folia_stretch_biala from "../images/opakowania_przemyslowe/folia_stretch_biala.jpg";
import granat_z_raczka from "../images/opakowania_przemyslowe/granat_z_raczka.jpg";
import granat_bez_raczki from "../images/opakowania_przemyslowe/granat_bez_raczki.jpg";
import folia_stretch_maszynowa from "../images/opakowania_przemyslowe/folia_stretch_maszynowa.jpg";
import tektura_falista from "../images/opakowania_przemyslowe/tektura_falista.jpeg";
import pianka from "../images/opakowania_przemyslowe/pianka.jpg";
import folia_pecherzykowa from "../images/opakowania_przemyslowe/folia_pecherzykowa.jpg";

export default function OpakowaniaPrzemyslowe() {

    const [show, setShow] = useState(false);
    const [image_to_display, set_image_to_display] = useState();
    const handleShow = (image_to_set) => {
        set_image_to_display(image_to_set)
        setShow(true)
    };
    const handleClose = () => setShow(false);

    const products = [
        {
            "id": 1,
            "name": "Folia stretch 2,5kg czarna",
            "weight": 2.5,
            "width": 500,
            "thickness": 23,
            "color": "Czarny",
            "type": "Stretch",
            "image": folia_stretch_czarna
        },
        {
            "id": 2,
            "name": "Folia stretch 2,5kg bezbarwna",
            "weight": 2.5,
            "width": 500,
            "thickness": 23,
            "color": "Bezbarwny",
            "type": "Stretch",
            "image": folia_stretch_bezbarwna
        },
        {
            "id": 3,
            "name": "Folia stretch 2,5kg niebieska",
            "weight": 2.5,
            "width": 500,
            "thickness": 23,
            "color": "Niebieski",
            "type": "Stretch",
            "image": folia_stretch_niebieska
        },
        {
            "id": 4,
            "name": "Folia stretch 2,5kg biała",
            "weight": 2.5,
            "width": 500,
            "thickness": 23,
            "color": "Biały",
            "type": "Stretch",
            "image": folia_stretch_biala
        },
        {
            "id": 5,
            "name": "Folia stretch 1,5kg bezbarwna",
            "weight": 2.5,
            "width": 500,
            "thickness": 23,
            "color": "bezbarwna",
            "type": "Stretch",
            "image": folia_stretch_bezbarwna
        },
        {
            "id": 6,
            "name": "Folia stretch granat z rączką",
            "weight": 0.35,
            "width": 100,
            "thickness": 23,
            "color": "Bezbarwny",
            "type": "Stretch",
            "image": granat_z_raczka
        },
        {
            "id": 7,
            "name": "Folia stretch granat bez rączki",
            "weight": 0.3,
            "width": 100,
            "thickness": 23,
            "color": "Bezbarwny",
            "type": "Stretch",
            "image": granat_bez_raczki
        },
        {
            "id": 8,
            "name": "Folia stretch maszynowa 17,5kg",
            "weight": 17.5,
            "width": 500,
            "thickness": 23,
            "color": "Bezbarwny",
            "type": "Stretch",
            "image": folia_stretch_maszynowa
        },
        {
            "id": 9,
            "name": "Tektura falista 20m²",
            "height": 1.05,
            "lenght": 19,
            "thickness": 2,
            "type": "Tektura",
            "image": tektura_falista
        },
        {
            "id": 10,
            "name": "Tektura falista 52.5m²",
            "height": 1.05,
            "lenght": 50,
            "thickness": 2,
            "type": "Tektura",
            "image": tektura_falista
        },
        {
            "id": 11,
            "name": "Tektura falista 105m²",
            "height": 1.05,
            "lenght": 100,
            "thickness": 2,
            "type": "Tektura",
            "image": tektura_falista
        },
        {
            "id": 12,
            "name": "Pianka polietylenowa 0.8mm",
            "height": 1.25,
            "lenght": 400,
            "thickness": "0.8",
            "type": "Pianka",
            "image": pianka
        },
        {
            "id": 13,
            "name": "Pianka polietylenowa 2.0mm",
            "height": 1.25,
            "lenght": 250,
            "thickness": "2.0",
            "type": "Pianka",
            "image": pianka
        },
        {
            "id": 14,
            "name": "Pianka polietylenowa 3.0mm",
            "height": 1.25,
            "lenght": 175,
            "thickness": "3.0",
            "type": "Pianka",
            "image": pianka
        },
        {
            "id": 15,
            "name": "Folia pęcherzykowa 40cm",
            "width": 40,
            "lenght": 100,
            "thickness": 2,
            "type": "Bąbel",
            "image": folia_pecherzykowa
        },
        {
            "id": 16,
            "name": "Folia pęcherzykowa 100cm",
            "width": 100,
            "lenght": 100,
            "thickness": 2,
            "type": "Bąbel",
            "image": folia_pecherzykowa
        },
        {
            "id": 17,
            "name": "Folia pęcherzykowa 120cm",
            "width": 120,
            "lenght": 100,
            "thickness": 2,
            "type": "Bąbel",
            "image": folia_pecherzykowa
        },
        {
            "id": 18,
            "name": "Folia pęcherzykowa 150cm",
            "width": 150,
            "lenght": 100,
            "thickness": 2,
            "type": "Bąbel",
            "image": folia_pecherzykowa
        }
    ]

    const [filtered_products, set_filtered_products] = useState(products);

    const map_products = (products_to_map) => {
        return products_to_map.map((product) =>
            <Card key={product.id} style={{ width: '18rem', margin: 20 }}>
                <Button variant="image" onClick={e => handleShow(product.image)} style={{ padding: 0 }}><Card.Img variant="top" style={{ 'marginTop': 10 }} src={product.image} alt={product.name} /></Button>
                <Card.Body>
                    <Card.Title>{product.name}</Card.Title>
                    <hr />
                    <Card.Text>
                        {product.type === "Tektura" &&
                            <div>
                                <b>Długość:</b> {product.lenght} mb
                                <br />
                                <b>Szerokość:</b> {product.height} m
                                <br />
                                <b>Liczba warstw:</b> {product.thickness}
                            </div>
                        }
                        {product.type === "Pianka" &&
                            <div>
                                <b>Grubość:</b> {product.thickness} mm
                                <br />
                                <b>Szerokość:</b> {product.height} m
                                <br />
                                <b>Długość:</b> {product.lenght} mb
                            </div>
                        }
                        {product.type === "Stretch" &&
                            <div>
                                <b>Szerokość:</b> {product.width} mm
                                <br />
                                <b>Grubość:</b> {product.thickness} μ
                                <br />
                                <b>Kolor:</b> {product.color}
                            </div>
                        }
                        {product.type === "Bąbel" &&
                            <div>
                                <b>Szerokość:</b> {product.width} cm
                                <br />
                                <b>Długość:</b> {product.lenght} m
                                <br />
                                <b>Liczba warstw:</b> {product.thickness}
                            </div>
                        }
                    </Card.Text>
                    {/* <Button variant="primary">Go somewhere</Button> */}
                </Card.Body>
            </Card>
        );
    };

    const [list_of_products, set_list_of_products] = useState(map_products(products));

    // const sort = (e) => {
    //     const option = document
    //         .getElementById("select_sort")
    //         .value;

    //     var sorted_products;

    //     if (option === "1") {
    //         sorted_products = filtered_products.sort((p1, p2) => p1.id >= p2.id ? 1 : -1);
    //     } else if (option === "2") {
    //         sorted_products = filtered_products.sort((p1, p2) => p1.width >= p2.width ? 1 : -1);
    //     } else if (option === "3") {
    //         sorted_products = filtered_products.sort((p1, p2) => p1.width >= p2.width ? -1 : 1);
    //     }

    //     set_list_of_products(map_products(sorted_products));
    // }

    const filter = (e) => {
        const type = document
            .getElementById("select_type")
            .value;

        var p = products.filter(product =>
            (type === "" || product.type == type)
        )

        set_filtered_products(p)
        set_list_of_products(map_products(p));
    }

    return (
        <div className="col container_column">

            <Helmet>
                <title>OpakowaniaPrzemyslowe - Hurtownia Opakowań Henryk Klimowicz</title>
                <meta name="description" content="Folie stretch, tektura falista, pianka, folia pęcherzykowa" />
                <link rel="canonical" href="/opakowania_przemyslowe" />
            </Helmet>

            <ProductHeader product_name='Opkowania przemysłowe'></ProductHeader>

            <div className='row'>

                <div className='col-md-3'>
                    <InputGroup className="mb-3">
                        <InputGroup.Text>Rodzaj produktu</InputGroup.Text>
                        <Form.Select id="select_type" aria-label="select_type" onChange={e => filter(e)}>
                            <option value="">Wszystko</option>
                            <option value="Stretch">Folia stretch</option>
                            <option value="Tektura">Tektura falista</option>
                            <option value="Pianka">Pianka polietylenowa</option>
                            <option value="Bąbel">Folia pęcherzykowa</option>
                        </Form.Select>
                    </InputGroup>
                </div>

            </div>

            <div className='row'>
                {list_of_products}
            </div>

            <Modal show={show} onHide={handleClose} centered size='xl'>
                <img src={image_to_display} className="img-fluid" alt="wzór" />
            </Modal>

        </div >
    )
}