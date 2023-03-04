import React, { useState } from 'react';
import { Container } from 'react-bootstrap';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import Modal from 'react-bootstrap/Modal';
import Form from 'react-bootstrap/Form'
import InputGroup from 'react-bootstrap/InputGroup'

import ProductHeader from './ProductHeader.js'
import { Helmet } from 'react-helmet';

import f80 from "../images/pojemniczki/f80.jpg";
import f404 from "../images/pojemniczki/f404.jpg";
import f25 from "../images/pojemniczki/f25.jpg";
import f57 from "../images/pojemniczki/f57.jpg";
import f18 from "../images/pojemniczki/f18.jpg";
import f40 from "../images/pojemniczki/f40.jpg";

export default function PojemnikiCukiernicze() {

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
            "name": "Pojemnik F-80",
            "length": 230,
            "width": 160,
            "height": 97,
            "color": "Bezbarwny",
            "amount": 300,
            "image": f80
        },
        {
            "id": 2,
            "name": "Pojemnik F-404",
            "length": 200,
            "width": 147,
            "height": 85,
            "color": "Bezbarwny",
            "amount": 300,
            "image": f404
        },
        {
            "id": 3,
            "name": "Pojemnik F-25",
            "length": 156,
            "width": 164,
            "height": 79,
            "color": "Bezbarwny",
            "amount": 500,
            "image": f25
        },
        {
            "id": 4,
            "name": "Pojemnik F-57",
            "length": 240,
            "width": 170,
            "height": 57,
            "color": "Bezbarwny",
            "amount": 300,
            "image": f57
        },
        {
            "id": 5,
            "name": "Pojemnik F-18",
            "length": 195,
            "width": 90,
            "height": 54,
            "color": "Bezbarwny",
            "amount": 300,
            "image": f18
        },
        {
            "id": 6,
            "name": "Pojemnik F-40",
            "length": 240,
            "width": 171,
            "height": 66,
            "color": "Bezbarwny",
            "amount": 300,
            "image": f40
        }
    ]

    const [filtered_products, set_filtered_products] = useState(products);

    const map_products = (products_to_map) => {
        return products_to_map.map((product) =>
            <Card key={product.id} style={{ width: '18rem', margin: 20 }}>
                <Button variant="image" onClick={e => handleShow(product.image)} style={{ padding: 0 }}><Card.Img variant="top" style={{ 'marginTop': 10 }} src={product.image} alt={product.name} /></Button>
                <Card.Body>
                    <Card.Title>{product.name}</Card.Title>
                    <hr style={{ border: "1px solid #0275d8" }} />
                    <Card.Text>
                        <b>Długość:</b> {product.length} mm
                        <br />
                        <b>Szerokość:</b> {product.width} mm
                        <br />
                        <b>Wysokość:</b> {product.height} mm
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

        if (option === "2") {
            sorted_products = filtered_products.sort((p1, p2) => p1.width >= p2.width ? 1 : -1);
        } else if (option === "3") {
            sorted_products = filtered_products.sort((p1, p2) => p1.width >= p2.width ? -1 : 1);
        } else if (option === "4") {
            sorted_products = filtered_products.sort((p1, p2) => p1.length >= p2.length ? 1 : -1);
        } else if (option === "5") {
            sorted_products = filtered_products.sort((p1, p2) => p1.length >= p2.length ? -1 : 1);
        } else if (option === "6") {
            sorted_products = filtered_products.sort((p1, p2) => p1.height >= p2.height ? 1 : -1);
        } else if (option === "7") {
            sorted_products = filtered_products.sort((p1, p2) => p1.height >= p2.height ? -1 : 1);
        } else if (option === "1") {
            sorted_products = filtered_products.sort((p1, p2) => p1.id >= p2.id ? 1 : -1);
        }

        console.log(sorted_products)

        set_list_of_products(map_products(sorted_products));
    }

    const filter = (e) => {
        const min_width = document
            .getElementById("form_min_width")
            .value.toUpperCase();
        const max_width = document
            .getElementById("form_max_width")
            .value.toUpperCase();
        const min_length = document
            .getElementById("form_min_length")
            .value.toUpperCase();
        const max_length = document
            .getElementById("form_max_length")
            .value.toUpperCase();
        const min_height = document
            .getElementById("form_min_height")
            .value.toUpperCase();
        const max_height = document
            .getElementById("form_max_height")
            .value.toUpperCase();

        var p = products.filter(product => (min_height === "" || product.height >= min_height)
            && (max_height === "" || product.height <= max_height)
            && (min_length === "" || product.length >= min_length)
            && (max_length === "" || product.length <= max_length)
            && (min_width === "" || product.width >= min_width)
            && (max_width === "" || product.width <= max_width))

        set_filtered_products(p)
        set_list_of_products(map_products(p));
    }

    return (
        <div className="col container_column">

            <Helmet>
                <title>Kartony transportowe - Hurtownia Opakowań Henryk Klimowicz</title>
                <meta name="description" content="Pojemniki cukierncize do pakowania żywności, ciast" />
                <link rel="canonical" href="/pojemniki_cukiernicze" />
            </Helmet>

            <ProductHeader product_name='Pojemniki cukiernicze'></ProductHeader>

            <div className='row'>
                <div className='col-md-2'>
                    <InputGroup className="mb-3" onChange={e => filter(e)}>
                        <InputGroup.Text>Długość min.</InputGroup.Text>
                        <Form.Control id="form_min_length" aria-label="min_length" />
                    </InputGroup>
                </div>

                <div className='col-md-2'>
                    <InputGroup className="mb-3" onChange={e => filter(e)}>
                        <InputGroup.Text>Szerokość min.</InputGroup.Text>
                        <Form.Control id="form_min_width" aria-label="min_width" />
                    </InputGroup>
                </div>

                <div className='col-md-2'>
                    <InputGroup className="mb-3" onChange={e => filter(e)}>
                        <InputGroup.Text>Wysokość min.</InputGroup.Text>
                        <Form.Control id="form_min_height" aria-label="min_height" />
                    </InputGroup>
                </div>

                <div className='col-md-3'>

                    <InputGroup className="mb-3">
                        <InputGroup.Text>Sortowanie</InputGroup.Text>
                        <Form.Select id="select_sort" onChange={e => sort(e)}>
                            <option value="1">Domyślne</option>
                            <option value="2">Szerokość rosnąco</option>
                            <option value="3">Szerokość malejąco</option>
                            <option value="4">Długość rosnąco</option>
                            <option value="5">Długość malejąco</option>
                            <option value="6">Wysokość rosnąco</option>
                            <option value="7">Wysokość malejąco</option>
                        </Form.Select>
                    </InputGroup>

                </div>

            </div>

            <div className='row'>

                <div className='col-md-2'>
                    <InputGroup className="mb-3" onChange={e => filter(e)}>
                        <InputGroup.Text>Długość max.</InputGroup.Text>
                        <Form.Control id="form_max_length" aria-label="max_length" />
                    </InputGroup>
                </div>

                <div className='col-md-2'>
                    <InputGroup className="mb-3" onChange={e => filter(e)}>
                        <InputGroup.Text>Szerokość max.</InputGroup.Text>
                        <Form.Control id="form_max_width" aria-label="max_width" />
                    </InputGroup>
                </div>

                <div className='col-md-2'>
                    <InputGroup className="mb-3" onChange={e => filter(e)}>
                        <InputGroup.Text>Wysokość max.</InputGroup.Text>
                        <Form.Control id="form_max_height" aria-label="max_height" />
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