import React, { useState } from 'react';
import { Container } from 'react-bootstrap';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import Modal from 'react-bootstrap/Modal';
import Form from 'react-bootstrap/Form'
import InputGroup from 'react-bootstrap/InputGroup'

import ProductHeader from './ProductHeader.js'
import { Helmet } from 'react-helmet';

import pizza from "../images/pizza/pizza.jpg";

export default function Pizza() {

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
            "name": "Karton na pizze 26 cm",
            "length": 26,
            "width": 26,
            "height": 5,
            "color": "Biały",
            "amount": 100,
            "type": "karton",
            "image": pizza
        }, {
            "id": 2,
            "name": "Karton na pizze 28 cm",
            "length": 28,
            "width": 28,
            "height": 5,
            "color": "Biały",
            "amount": 100,
            "type": "karton",
            "image": pizza
        }, {
            "id": 3,
            "name": "Karton na pizze 31 cm",
            "length": 31,
            "width": 31,
            "height": 5,
            "color": "Biały",
            "amount": 100,
            "type": "karton",
            "image": pizza
        }, {
            "id": 4,
            "name": "Karton na pizze 32 cm",
            "length": 32,
            "width": 32,
            "height": 5,
            "color": "Biały",
            "amount": 100,
            "type": "karton",
            "image": pizza
        }, {
            "id": 5,
            "name": "Karton na pizze 36 cm",
            "length": 36,
            "width": 36,
            "height": 5,
            "color": "Biały",
            "amount": 100,
            "type": "karton",
            "image": pizza
        }, {
            "id": 6,
            "name": "Karton na pizze 41 cm",
            "length": 41,
            "width": 41,
            "height": 5,
            "color": "Biały",
            "amount": 50,
            "type": "karton",
            "image": pizza
        }, {
            "id": 7,
            "name": "Karton na pizze 45 cm",
            "length": 45,
            "width": 45,
            "height": 5,
            "color": "Biały",
            "amount": 50,
            "type": "karton",
            "image": pizza
        }, {
            "id": 8,
            "name": "Karton na pizze 50 cm",
            "length": 50,
            "width": 50,
            "height": 5,
            "color": "Biały",
            "amount": 50,
            "type": "karton",
            "image": pizza
        }, {
            "id": 9,
            "name": "Karton na pizze 60 cm",
            "length": 60,
            "width": 60,
            "height": 5,
            "color": "Biały",
            "amount": 50,
            "type": "karton",
            "image": pizza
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
                        <b>Długość:</b> {product.length}
                        <br />
                        <b>Szerokość:</b> {product.width}
                        <br />
                        <b>Wysokość:</b> {product.height}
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

        var sorted_products;

        if (option === "1") {
            sorted_products = filtered_products.sort((p1, p2) => p1.id >= p2.id ? 1 : -1);
        } else if (option === "2") {
            sorted_products = filtered_products.sort((p1, p2) => p1.width >= p2.width ? 1 : -1);
        } else if (option === "3") {
            sorted_products = filtered_products.sort((p1, p2) => p1.width >= p2.width ? -1 : 1);
        }

        set_list_of_products(map_products(sorted_products));
    }

    const filter = (e) => {
        const size = document
            .getElementById("select_size")
            .value;

        const type = document
            .getElementById("select_type")
            .value;

        var p = products.filter(product =>
            (type === "" || product.type == type)
            && (size === "" || product.width == size)
        )

        set_filtered_products(p)
        set_list_of_products(map_products(p));
    }

    return (
        <div className="col container_column">

            <Helmet>
                <title>Kartony na pizze - Hurtownia Opakowań Henryk Klimowicz</title>
                <meta name="description" content="Kartony do pizzy w różnych rozmiarach" />
                <link rel="canonical" href="/pizza" />
            </Helmet>

            {/* <ProductHeader product_name='Kartony na pizze'></ProductHeader> */}

            <div className='row'>

                <div className='col-md-2'>
                    <InputGroup className="mb-2">
                        <InputGroup.Text>Rozmiar</InputGroup.Text>
                        <Form.Select id="select_size" aria-label="select_size" onChange={e => filter(e)}>
                            <option value="">Wszystko</option>
                            <option value="26">26</option>
                            <option value="28">28</option>
                            <option value="31">31</option>
                            <option value="32">32</option>
                            <option value="36">36</option>
                            <option value="41">41</option>
                            <option value="45">45</option>
                            <option value="50">50</option>
                            <option value="60">60</option>
                        </Form.Select>
                    </InputGroup>
                </div>

                <div className='col-md-2'>
                    <InputGroup className="mb-2">
                        <InputGroup.Text>Typ</InputGroup.Text>
                        <Form.Select id="select_type" aria-label="select_type" onChange={e => filter(e)}>
                            <option value="">Wszystko</option>
                            <option value="karton">Karton</option>
                            <option value="Podkład">Podkład</option>
                        </Form.Select>
                    </InputGroup>
                </div>



                <div className='col-md-3'>
                    <InputGroup className="mb-3">
                        <InputGroup.Text>Sortowanie</InputGroup.Text>
                        <Form.Select id="select_sort" onChange={e => sort(e)}>
                            <option value="1">Domyślne</option>
                            <option value="2">Rozmiar rosnąco</option>
                            <option value="3">Rozmiar malejąco</option>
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