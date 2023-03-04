import React, { useState } from 'react';
import { Container } from 'react-bootstrap';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import Modal from 'react-bootstrap/Modal';
import Form from 'react-bootstrap/Form'
import InputGroup from 'react-bootstrap/InputGroup'

import ProductHeader from './ProductHeader.js'
import { Helmet } from 'react-helmet';

import wiaderko_okragle from "../images/wiaderka/wiaderko_1l.jpg"
import wiaderko_p_1l from "../images/wiaderka/wiaderko_p_1l.jpg"
import wiaderko_3l from "../images/wiaderka/wiaderko_3l.jpg"


export default function Wiaderka() {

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
            "name": "Wiaderko okrągłe 1L",
            "capacity": 1,
            "diameter": 120,
            "height": 137,
            "color": "Bezbarwny",
            "plomba": "Tak",
            "material": "PP",
            "amount": 100,
            "shape": "okrągły",
            "image": wiaderko_okragle
        },
        {
            "id": 2,
            "name": "Wiaderko okrągłe 3L",
            "capacity": 3,
            "diameter": 191,
            "height": 150,
            "color": "Bezbarwny",
            "plomba": "Tak",
            "material": "PP",
            "amount": 25,
            "shape": "okrągły",
            "image": wiaderko_okragle
        },
        {
            "id": 3,
            "name": "Wiaderko okrągłe 5L",
            "capacity": 5,
            "diameter": 210,
            "height": 203,
            "color": "Bezbarwny",
            "plomba": "Tak",
            "material": "PP",
            "amount": 25,
            "shape": "okrągły",
            "image": wiaderko_okragle
        },
        {
            "id": 4,
            "name": "Wiaderko okrągłe 10L",
            "capacity": 10,
            "diameter": 276,
            "height": 199,
            "color": "Bezbarwny",
            "plomba": "Tak",
            "material": "PP",
            "amount": 10,
            "shape": "okrągły",
            "image": wiaderko_okragle
        },
        {
            "id": 5,
            "name": "Wiaderko prostokątne 1L",
            "capacity": 1,
            "length": 145,
            "width": 88,
            "height": 101,
            "color": "Bezbarwny",
            "plomba": "Tak",
            "material": "PP",
            "amount": 10,
            "shape": "prostokątny",
            "image": wiaderko_p_1l
        },
        {
            "id": 6,
            "name": "Wiaderko prostokątne 3L",
            "capacity": 3,
            "length": 210,
            "width": 128,
            "height": 140,
            "color": "Bezbarwny",
            "plomba": "Tak",
            "material": "PP",
            "amount": 10,
            "shape": "prostokątny",
            "image": wiaderko_3l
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
                        {product.shape == "okrągły" &&
                            <div>
                                <b>Pojemność:</b> {product.capacity} L
                                <br />
                                <b>Średnica górna:</b> {product.diameter} mm
                                <br />
                                <b>Wysokość:</b> {product.height} mm
                                <br />
                                <b>Materiał:</b> {product.material}
                                <br />
                                <b>Plomba:</b> {product.plomba}
                                <br />
                                <b>Kolor:</b> {product.color}
                                <br />
                                <b>Pakowane po:</b> {product.amount} sztuk
                            </div>
                        }
                        {product.shape == "prostokątny" &&
                            <div>
                                <b>Pojemność:</b> {product.capacity} L
                                <br />
                                <b>Długość:</b> {product.length} mm
                                <br />
                                <b>Szerokość:</b> {product.width} mm
                                <br />
                                <b>Wysokość:</b> {product.height} mm
                                <br />
                                <b>Materiał:</b> {product.material}
                                <br />
                                <b>Plomba:</b> {product.plomba}
                                <br />
                                <b>Kolor:</b> {product.color}
                                <br />
                                <b>Pakowane po:</b> {product.amount} sztuk
                            </div>
                        }

                    </Card.Text>
                    {/* <Button variant="primary">Go somewhere</Button> */}
                </Card.Body>
            </Card>
        );
    };

    const [list_of_products, set_list_of_products] = useState(map_products(products));

    const sort = (e) => {
        const option = document
            .getElementById("select_sort")
            .value;

        // console.log("moja opcja" + option);
        var sorted_products;

        if (option === "1") {
            sorted_products = filtered_products.sort((p1, p2) => p1.id >= p2.id ? 1 : -1);
        } else if (option === "2") {
            sorted_products = filtered_products.sort((p1, p2) => p1.capacity >= p2.capacity ? 1 : -1);
        } else if (option === "3") {
            sorted_products = filtered_products.sort((p1, p2) => p1.capacity >= p2.capacity ? -1 : 1);
        }

        set_list_of_products(map_products(sorted_products));
    }

    const filter = (e) => {
        const shape = document
            .getElementById("select_product_shape")
            .value.toUpperCase();
        const min_capacity = document
            .getElementById("form_min_capacity")
            .value;
        const max_capacity = document
            .getElementById("form_max_capacity")
            .value;


        var p = products.filter(product =>
            (min_capacity === "" || (product.capacity != null && product.capacity >= min_capacity))
            && (max_capacity === "" || (product.capacity != null && product.capacity <= max_capacity))
            && (shape === "" || product.shape.toUpperCase() === shape)

        )

        set_filtered_products(p)
        set_list_of_products(map_products(p));
    }

    return (
        <div className="col container_column">

            <Helmet>
                <title>Wiaderka do żywności - Hurtownia Opakowań Henryk Klimowicz</title>
                <meta name="description" content="Wiaderka do przechowywania żywności w lodówce" />
                <link rel="canonical" href="/wiaderka" />
            </Helmet>

            <ProductHeader product_name='Wiaderka do przechowywania żywności'></ProductHeader>

            <div className='row'>

                <div className='col-md-2'>
                    <InputGroup className="mb-3" onChange={e => filter(e)}>
                        <InputGroup.Text>Pojemność min.</InputGroup.Text>
                        <Form.Control id="form_min_capacity" aria-label="min_capacity" />
                    </InputGroup>
                </div>

                <div className='col-md-2'>
                    <InputGroup className="mb-3" onChange={e => filter(e)}>
                        <InputGroup.Text>Pojemność max.</InputGroup.Text>
                        <Form.Control id="form_max_capacity" aria-label="max_capacity" />
                    </InputGroup>
                </div>

                <div className='col-md-2'>
                    <InputGroup className="mb-2">
                        <InputGroup.Text>Kształt</InputGroup.Text>
                        <Form.Select id="select_product_shape" aria-label="select_product_shape" onChange={e => filter(e)}>
                            <option value="">Wszystko</option>
                            <option value="okrągły">Okrągły</option>
                            <option value="prostokątny">Prostokątny</option>
                        </Form.Select>
                    </InputGroup>
                </div>

                <div className='col-md-3'>
                    <InputGroup className="mb-3">
                        <InputGroup.Text>Sortowanie</InputGroup.Text>
                        <Form.Select id="select_sort" onChange={e => sort(e)}>
                            <option value="1">Domyślne</option>
                            <option value="2">Pojemność rosnąco</option>
                            <option value="3">Pojemność malejąco</option>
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