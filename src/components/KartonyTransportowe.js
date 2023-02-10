import React, { useState } from 'react';
import { Container } from 'react-bootstrap';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import Modal from 'react-bootstrap/Modal';
import Form from 'react-bootstrap/Form'
import InputGroup from 'react-bootstrap/InputGroup'

import ProductHeader from './ProductHeader.js'
import { Helmet } from 'react-helmet';

import torba_1 from "../images/kartony_transportowe/karton_transportowy_22_22_6.jpg";
import torba_2 from "../images/kartony_transportowe/karton_transportowy_25_15_8.jpeg";
import torba_3 from "../images/kartony_transportowe/karton_transportowy_25_15_8.jpeg";
import torba_4 from "../images/kartony_transportowe/karton_transportowy_31_45_8.jpg";
import torba_5 from "../images/kartony_transportowe/karton_transportowy_31_45_8.jpg";

export default function KartonyTransportowe() {

    const [show, setShow] = useState(false);
    const [image_to_display, set_image_to_display] = useState(torba_1);
    const handleShow = (image_to_set) => {
        set_image_to_display(image_to_set)
        setShow(true)
    };
    const handleClose = () => setShow(false);

    const products = [
        {
            "id": 1,
            "name": "Pudełko transportowe z okienkiem 22,5x22,5x6",
            "width": 22.5,
            "length": 22.5,
            "height": 6,
            "color": "Brązowy",
            "amount": 10,
            "image": torba_1
        },
        {
            "id": 2,
            "name": "Pudełko transportowe z okienkiem 22,5x15,3x8",
            "width": 15.3,
            "length": 25.5,
            "height": 8,
            "color": "Brązowy",
            "amount": 10,
            "image": torba_2
        },
        {
            "id": 3,
            "name": "Pudełko transportowe z okienkiem 35,9x25,2x8",
            "width": 25.2,
            "length": 35.9,
            "height": 8,
            "color": "Brązowy",
            "amount": 10,
            "image": torba_3
        },
        {
            "id": 4,
            "name": "Pudełko transportowe z okienkiem 45x31x8",
            "width": 31,
            "length": 45,
            "height": 8,
            "color": "Brązowy",
            "amount": 10,
            "image": torba_4
        },
        {
            "id": 5,
            "name": "Pudełko transportowe z okienkiem 55,8x25,2x8",
            "width": 25.2,
            "length": 55.8,
            "height": 8,
            "color": "Brązowy",
            "amount": 10,
            "image": torba_5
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
                <meta name="description" content="Kartony transportowe z okienkiem do prezentowego pakowania produktów" />
                <link rel="canonical" href="/kartony_transportowe" />
            </Helmet>

            <ProductHeader product_name='Kartony transportowe'></ProductHeader>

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