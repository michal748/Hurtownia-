import React, { useState } from 'react';
import { Container } from 'react-bootstrap';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import Modal from 'react-bootstrap/Modal';
import Form from 'react-bootstrap/Form'
import InputGroup from 'react-bootstrap/InputGroup'

import ProductHeader from './ProductHeader.js'
import { Helmet } from 'react-helmet';

import pojemnik_nd from "../images/pojemniki_do_zgrzewu/pojemnik_nd.jpg"
import pojemnik_2d from "../images/pojemniki_do_zgrzewu/pojemnik_2d.jpg"
import pojemnik_3d from "../images/pojemniki_do_zgrzewu/pojemnik_3d.jpg"
import pojemnik_colt from "../images/pojemniki_do_zgrzewu/pojemnik_colt.jpg"

export default function PojemnikiPodZgrzew() {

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
            "name": "Pojemnik 227/178/50 pod zgrzew czarny 1-komorowy",
            "length": 227,
            "width": 178,
            "height": 50,
            "material": "PET",
            "number_of_compartments": 1,
            "color": "Czarny",
            "amount": 50,
            "image": pojemnik_nd
        },
        {
            "id": 2,
            "name": "Pojemnik 227/178/50 pod zgrzew czarny 2-komorowy",
            "length": 227,
            "width": 178,
            "height": 50,
            "material": "PET",
            "number_of_compartments": 2,
            "color": "Czarny",
            "amount": 50,
            "image": pojemnik_2d
        },
        {
            "id": 3,
            "name": "Pojemnik 227/178/50 pod zgrzew czarny 3-komorowy",
            "length": 227,
            "width": 178,
            "height": 50,
            "material": "PET",
            "number_of_compartments": 3,
            "color": "Czarny",
            "amount": 50,
            "image": pojemnik_3d
        },
        {
            "id": 4,
            "name": "Pojemnik 227/178/50 pod zgrzew czarny colt",
            "length": 227,
            "width": 178,
            "height": 50,
            "material": "PET",
            "number_of_compartments": 2,
            "color": "Czarny",
            "amount": 50,
            "image": pojemnik_colt
        },
        {
            "id": 5,
            "name": "Pojemnik 227/178/40 pod zgrzew czarny 1-komorowy",
            "length": 227,
            "width": 178,
            "height": 40,
            "material": "PET",
            "number_of_compartments": 1,
            "color": "Czarny",
            "amount": 50,
            "image": pojemnik_nd
        },
        {
            "id": 6,
            "name": "Pojemnik 227/178/40 pod zgrzew czarny 2-komorowy",
            "length": 227,
            "width": 178,
            "height": 40,
            "material": "PET",
            "number_of_compartments": 2,
            "color": "Czarny",
            "amount": 50,
            "image": pojemnik_2d
        },
        {
            "id": 7,
            "name": "Pojemnik 227/178/40 pod zgrzew czarny 3-komorowy",
            "length": 227,
            "width": 178,
            "height": 40,
            "material": "PET",
            "number_of_compartments": 3,
            "color": "Czarny",
            "amount": 50,
            "image": pojemnik_3d
        },
        {
            "id": 8,
            "name": "Pojemnik 227/178/30 pod zgrzew czarny 1-komorowy",
            "length": 227,
            "width": 178,
            "height": 30,
            "material": "PET",
            "number_of_compartments": 1,
            "color": "Czarny",
            "amount": 50,
            "image": pojemnik_nd
        },
        {
            "id": 9,
            "name": "Pojemnik 227/178/30 pod zgrzew czarny 2-komorowy",
            "length": 227,
            "width": 178,
            "height": 30,
            "material": "PET",
            "number_of_compartments": 2,
            "color": "Czarny",
            "amount": 50,
            "image": pojemnik_2d
        },
        {
            "id": 10,
            "name": "Pojemnik 227/178/30 pod zgrzew czarny 3-komorowy",
            "length": 227,
            "width": 178,
            "height": 30,
            "material": "PET",
            "number_of_compartments": 3,
            "color": "Czarny",
            "amount": 50,
            "image": pojemnik_3d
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
                        <b>Długość:</b> {product.length} mm
                        <br />
                        <b>Szerokość:</b> {product.width} mm
                        <br />
                        <b>Wysokość:</b> {product.height} mm
                        <br />
                        <b>Materiał:</b> {product.material}
                        <br />
                        <b>Liczba komór:</b> {product.number_of_compartments}
                        <br />
                        <b>Kolor:</b> {product.color}
                        <br />
                        <b>Pakowane po:</b> {product.amount} sztuk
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

        console.log("moja opcja" + option);
        var sorted_products;

        if (option === "1") {
            sorted_products = filtered_products.sort((p1, p2) => p1.id >= p2.id ? 1 : -1);
        } else if (option === "2") {
            sorted_products = filtered_products.sort((p1, p2) => p1.height >= p2.height ? 1 : -1);
        } else if (option === "3") {
            sorted_products = filtered_products.sort((p1, p2) => p1.height >= p2.height ? -1 : 1);
        } else if (option === "4") {
            sorted_products = filtered_products.sort((p1, p2) => p1.number_of_compartments >= p2.number_of_compartments ? 1 : -1);
        } else if (option === "5") {
            sorted_products = filtered_products.sort((p1, p2) => p1.number_of_compartments >= p2.number_of_compartments ? -1 : 1);
        }

        console.log(sorted_products)

        set_list_of_products(map_products(sorted_products));
    }

    const filter = (e) => {
        const height = document
            .getElementById("select_height")
            .value;
        console.log(height);

        const number_of_compartments = document
            .getElementById("select_compartments")
            .value;


        var p = products.filter(product => ((height === "" || product.height == height))
            && (number_of_compartments === "" || product.number_of_compartments == number_of_compartments))

        set_filtered_products(p)
        set_list_of_products(map_products(p));
    }

    return (
        <Container>

            <Helmet>
                <title>Pojemniki pod zgrzew - Hurtownia Opakowań Henryk Klimowicz</title>
                <meta name="description" content="Pojemniki pod zgrzew do pakowania jedzenia na wynos." />
                <link rel="canonical" href="/pojemniki_pod_zgrzew" />
            </Helmet>

            <ProductHeader product_name='Pojemniki pod zgrzew'></ProductHeader>

            <div className='row'>

                <div className='col-md-3'>
                    <InputGroup className="mb-3">
                        <InputGroup.Text>Wysokość</InputGroup.Text>
                        <Form.Select id="select_height" aria-label="select_height" onChange={e => filter(e)}>
                            <option value="">Wszystko</option>
                            <option value="50">5 cm</option>
                            <option value="40">4 cm</option>
                            <option value="30 ">3 cm</option>
                        </Form.Select>
                    </InputGroup>
                </div>

                <div className='col-md-3'>
                    <InputGroup className="mb-3">
                        <InputGroup.Text>Liczba komór</InputGroup.Text>
                        <Form.Select id="select_compartments" aria-label="select_compartments" onChange={e => filter(e)}>
                            <option value="">Wszystko</option>
                            <option value="1">1</option>
                            <option value="2">2</option>
                            <option value="3">3</option>
                        </Form.Select>
                    </InputGroup>
                </div>

                <div className='col-md-3'>
                    <InputGroup className="mb-3">
                        <InputGroup.Text>Sortowanie</InputGroup.Text>
                        <Form.Select id="select_sort" onChange={e => sort(e)}>
                            <option value="1">Domyślne</option>
                            <option value="2">Wysokość rosnąco</option>
                            <option value="3">Wysokość malejąco</option>
                            <option value="4">Liczba komór rosnąco</option>
                            <option value="5">Liczba komór malejąco</option>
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

        </Container >
    )
}