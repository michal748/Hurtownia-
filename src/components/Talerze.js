import React, { useState } from 'react';
import { Container } from 'react-bootstrap';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import Modal from 'react-bootstrap/Modal';
import Form from 'react-bootstrap/Form'
import InputGroup from 'react-bootstrap/InputGroup'

import ProductHeader from './ProductHeader.js'
import { Helmet } from 'react-helmet';

import chinet_23 from "../images/talerze/chinet_23.jpg";
import chinet_owalny from "../images/talerze/chinet_owalny.jpg";
import chinet_kwadrat from "../images/talerze/chinet_kwadrat.jpg";
import talerz_papierowy from "../images/talerze/talerz_papierowy.jpg";
import talerz_plastikowy from "../images/talerze/talerz_plastikowy.jpg";

export default function Talerze() {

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
            "name": "Talerz chinet ∅17",
            "diameter": "∅17",
            "shape": "Okrągły",
            "material": "Trzcina cukrowa",
            "color": "Biały",
            "amount": 50,
            "image": chinet_23
        },
        {
            "id": 2,
            "name": "Talerz chinet ∅23",
            "diameter": "∅23",
            "shape": "Okrągły",
            "material": "Trzcina cukrowa",
            "color": "Biały",
            "amount": 50,
            "image": chinet_23
        },
        {
            "id": 3,
            "name": "Talerz chinet ∅26",
            "diameter": "∅26",
            "shape": "Okrągły",
            "material": "Trzcina cukrowa",
            "color": "Biały",
            "amount": 50,
            "image": chinet_23
        },
        {
            "id": 4,
            "name": "Talerz chinet owalny mały ∅26",
            "diameter": "∅26",
            "shape": "Owalny",
            "material": "Trzcina cukrowa",
            "color": "Biały",
            "amount": 50,
            "image": chinet_owalny
        },
        {
            "id": 5,
            "name": "Talerz chinet owalny duży ∅32",
            "diameter": "∅32",
            "shape": "Owalny",
            "material": "Trzcina cukrowa",
            "color": "Biały",
            "amount": 50,
            "image": chinet_owalny
        },
        {
            "id": 6,
            "name": "Talerz chinet kwadratowy 15x15 cm",
            "diameter": "15x15 cm",
            "shape": "Kwadratowy",
            "material": "Trzcina cukrowa",
            "color": "Biały",
            "amount": 50,
            "image": chinet_kwadrat
        },
        {
            "id": 7,
            "name": "Talerz chinet kwadratowy 26x26 cm",
            "diameter": "26x26 cm",
            "shape": "Kwadratowy",
            "material": "Trzcina cukrowa",
            "color": "Biały",
            "amount": 50,
            "image": chinet_kwadrat
        },
        {
            "id": 8,
            "name": "Tacka tekturowa ∅15",
            "diameter": "∅15",
            "shape": "Okrągły",
            "material": "Tektura",
            "color": "Biały",
            "amount": 100,
            "image": talerz_papierowy
        },
        {
            "id": 9,
            "name": "Tacka tekturowa ∅18",
            "diameter": "∅18",
            "shape": "Okrągły",
            "material": "Tektura",
            "color": "Biały",
            "amount": 100,
            "image": talerz_papierowy
        },
        {
            "id": 10,
            "name": "Tacka tekturowa ∅22",
            "diameter": "∅22",
            "shape": "Okrągły",
            "material": "Tektura",
            "color": "Biały",
            "amount": 100,
            "image": talerz_papierowy
        },
        {
            "id": 11,
            "name": "Tacka tekturowa ∅25",
            "diameter": "∅25",
            "shape": "Okrągły",
            "material": "Tektura",
            "color": "Biały",
            "amount": 100,
            "image": talerz_papierowy
        },
        {
            "id": 12,
            "name": "Tacka tekturowa ∅33",
            "diameter": "∅33",
            "shape": "Okrągły",
            "material": "Tektura",
            "color": "Biały",
            "amount": 100,
            "image": talerz_papierowy
        },
        {
            "id": 13,
            "name": "Tacka tekturowa ∅42",
            "diameter": "∅42",
            "shape": "Okrągły",
            "material": "Tektura",
            "color": "Biały",
            "amount": 100,
            "image": talerz_papierowy
        },
        {
            "id": 14,
            "name": "Talerz plastikowy deserowy ∅17",
            "diameter": "∅17",
            "shape": "Okrągły",
            "material": "Plastik",
            "color": "Biały",
            "amount": 100,
            "image": talerz_plastikowy
        },
        {
            "id": 15,
            "name": "Talerz plastikowy niedzielony ∅22",
            "diameter": "∅22",
            "shape": "Okrągły",
            "material": "Plastik",
            "color": "Biały",
            "amount": 100,
            "image": talerz_plastikowy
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
                        <b>Wymiar:</b> {product.diameter}
                        <br />
                        <b>Kształt:</b> {product.shape}
                        <br />
                        <b>Materiał:</b> {product.material}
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
            sorted_products = filtered_products.sort((p1, p2) => p1.diameter >= p2.diameter ? 1 : -1);
        } else if (option === "3") {
            sorted_products = filtered_products.sort((p1, p2) => p1.diameter >= p2.diameter ? -1 : 1);
        }

        console.log(sorted_products)

        set_list_of_products(map_products(sorted_products));
    }

    const filter = (e) => {
        const shape = document
            .getElementById("select_shape")
            .value;

        const type = document
            .getElementById("select_type")
            .value;

        const material = document
            .getElementById("select_material")
            .value;

        const diameter = document
            .getElementById("select_diameter")
            .value;

        var p = products.filter(product =>
            (diameter === "" || product.diameter == diameter)
            && (type === "" || product.type == type)
            && (material === "" || product.material == material)
            && (shape === "" || product.shape == shape)
        )

        set_filtered_products(p)
        set_list_of_products(map_products(p));
    }

    return (
        <div className="col container_column">

            <Helmet>
                <title>Talerze, tacki - Hurtownia Opakowań Henryk Klimowicz</title>
                <meta name="description" content="Talerze ekologiczne i plastikowe oraz tacki papierowe do podawania jedzenia" />
                <link rel="canonical" href="/talerze" />
            </Helmet>

            <ProductHeader product_name='Talerze plastikowe, ekologiczne, tacki tekturowe'></ProductHeader>

            <div className='row'>

                <div className='col-md-2'>
                    <InputGroup className="mb-2">
                        <InputGroup.Text>Typ</InputGroup.Text>
                        <Form.Select id="select_type" aria-label="select_type" onChange={e => filter(e)}>
                            <option value="">Wszystko</option>
                            <option value="Talerz">Talerz</option>
                            <option value="Tacka tekturowa">Tacka tekturowa</option>
                        </Form.Select>
                    </InputGroup>
                </div>

                <div className='col-md-2'>
                    <InputGroup className="mb-2">
                        <InputGroup.Text>Kształt</InputGroup.Text>
                        <Form.Select id="select_shape" aria-label="select_shape" onChange={e => filter(e)}>
                            <option value="">Wszystko</option>
                            <option value="Okrągły">Okrągły</option>
                            <option value="Owalny">Owalny</option>
                            <option value="Kwadratowy">Kwadratowy</option>
                        </Form.Select>
                    </InputGroup>
                </div>

                <div className='col-md-2'>
                    <InputGroup className="mb-2">
                        <InputGroup.Text>Materiał</InputGroup.Text>
                        <Form.Select id="select_material" aria-label="select_material" onChange={e => filter(e)}>
                            <option value="">Wszystko</option>
                            <option value="Trzcina cukrowa">Trzcina cukrowa</option>
                            <option value="Plastik">Plastik</option>
                            <option value="Tektura">Tektura</option>
                        </Form.Select>
                    </InputGroup>
                </div>

                <div className='col-md-2'>
                    <InputGroup className="mb-3">
                        <InputGroup.Text>Średnica</InputGroup.Text>
                        <Form.Select id="select_diameter" aria-label="select_diameter" onChange={e => filter(e)}>
                            <option value="">Wszystko</option>
                            <option value="∅17">∅17</option>
                            <option value="∅22">∅22</option>
                            <option value="∅23">∅23</option>
                            <option value="∅26">∅26</option>
                            <option value="∅32">∅32</option>
                            <option value="∅33">∅33</option>
                            <option value="∅42">∅42</option>
                        </Form.Select>
                    </InputGroup>
                </div>

                <div className='col-md-3'>
                    <InputGroup className="mb-3">
                        <InputGroup.Text>Sortowanie</InputGroup.Text>
                        <Form.Select id="select_sort" onChange={e => sort(e)}>
                            <option value="1">Domyślne</option>
                            <option value="2">Średnica rosnąco</option>
                            <option value="3">Średnica malejąco</option>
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