import React, { useState } from 'react';
import { Container } from 'react-bootstrap';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import Modal from 'react-bootstrap/Modal';
import Form from 'react-bootstrap/Form'
import InputGroup from 'react-bootstrap/InputGroup'

import ProductHeader from './ProductHeader.js'
import { Helmet } from 'react-helmet';

import torba_1 from "../images/torebki_papierowe/faldowa_duza_350_180_60.jpg";
import torba_2 from "../images/torebki_papierowe/faldowa_mala_250_120_50.jpg";
import torba_3 from "../images/torebki_papierowe/bagietka_150_100_55.jpg";
import torba_4 from "../images/torebki_papierowe/bagietka_270_120_50.jpg";
import torba_5 from "../images/torebki_papierowe/bagietka_340_130_70.jpg";
import torba_6 from "../images/torebki_papierowe/bagietka_410_240_80.jpg";
import torba_7 from "../images/torebki_papierowe/bagietka_580_100_60.jpg";
import torba_8 from "../images/torebki_papierowe/okno_330_150_70.jpg";
import torba_9 from "../images/torebki_papierowe/okno_280_150_70.jpg";
import torba_10 from "../images/torebki_papierowe/torba_klockowa_brazowa_320_170_450.jpg";

export default function TorebkiPapierowe() {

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
            "name": "Torebka papierowa fałdowa duża 350x180x60",
            "width": 60,
            "length": 180,
            "height": 350,
            "color": "Biały",
            "amount": 1000,
            "window": "F",
            "image": torba_1
        },
        {
            "id": 2,
            "name": "Torebka papierowa fałdowa mała 250x120x50",
            "width": 50,
            "length": 120,
            "height": 250,
            "color": "Biały",
            "amount": 1000,
            "window": "F",
            "image": torba_2
        },
        {
            "id": 3,
            "name": "Torba papierowa szara 150x100x55",
            "width": 55,
            "length": 100,
            "height": 150,
            "color": "Brązowy",
            "amount": 1000,
            "window": "F",
            "image": torba_3
        },
        {
            "id": 4,
            "name": "Torba papierowa szara 270x120x50",
            "width": 50,
            "length": 120,
            "height": 270,
            "color": "Brązowy",
            "amount": 1000,
            "window": "F",
            "image": torba_4
        },
        {
            "id": 5,
            "name": "Torba papierowa szara 340x130x70",
            "width": 70,
            "length": 130,
            "height": 340,
            "color": "Brązowy",
            "amount": 1000,
            "window": "F",
            "image": torba_5
        },
        {
            "id": 6,
            "name": "Torba papierowa szara 410x240x80",
            "width": 80,
            "length": 240,
            "height": 410,
            "color": "Brązowy",
            "amount": 1000,
            "window": "F",
            "image": torba_6
        },
        {
            "id": 7,
            "name": "Torba papierowa bagietka 500x100x60",
            "width": 60,
            "length": 100,
            "height": 580,
            "color": "Brązowy",
            "amount": 250,
            "window": "F",
            "image": torba_7
        },
        {
            "id": 8,
            "name": "Torba papierowa szara okno 330x150x70",
            "width": 70,
            "length": 150,
            "height": 330,
            "color": "Brązowy",
            "amount": 1000,
            "window": "T",
            "image": torba_8
        },
        {
            "id": 9,
            "name": "Torba papierowa szara okno 280x150x70",
            "width": 70,
            "length": 150,
            "height": 280,
            "color": "Brązowy",
            "amount": 1000,
            "window": "T",
            "image": torba_9
        },
        {
            "id": 10,
            "name": "Torba papierowa TKL 250x110x320",
            "width": 110,
            "length": 250,
            "height": 320,
            "color": "Brązowy",
            "amount": 250,
            "window": "N",
            "image": torba_10
        },
        {
            "id": 11,
            "name": "Torba papierowa szara 340x180x60",
            "width": 60,
            "length": 180,
            "height": 340,
            "color": "Brązowy",
            "amount": 1000,
            "window": "F",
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
        const color = document
            .getElementById("form_color")
            .value;
        const window = document
            .getElementById("window_select")
            .value;

        var p = products.filter(product => (product.color.includes(color))
            && (product.window.includes(window))
            && (min_height === "" || product.height >= min_height)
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
                <title>Torebki papierowe - Hurtownia Opakowań Henryk Klimowicz</title>
                <meta name="description" content="Przeglądaj torebki papierowe na bagietki dostępne w naszej ofercie. Różne rozmiary oraz kolory." />
                <link rel="canonical" href="/torebki_papierowe" />
            </Helmet>

            <ProductHeader product_name='Torebki papierowe'></ProductHeader>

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

                <div className='col-md-2'>

                    <InputGroup className="mb-3">
                        <InputGroup.Text>Kolor</InputGroup.Text>
                        <Form.Select id="form_color" aria-label="color_select" onChange={e => filter(e)}>
                            <option value="">Wszystko</option>
                            <option value="Brązowy">Brązowy</option>
                            <option value="Biały">Biały</option>
                        </Form.Select>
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

                <div className='col-md-2'>

                    <InputGroup className="mb-2">
                        <InputGroup.Text>Okno</InputGroup.Text>
                        <Form.Select id="window_select" aria-label="window_select" onChange={e => filter(e)}>
                            <option value="">Wszystko</option>
                            <option value="T">Tak</option>
                            <option value="F">Nie</option>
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