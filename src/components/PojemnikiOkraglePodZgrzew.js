import React, { useState } from 'react';
import { Container } from 'react-bootstrap';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import Modal from 'react-bootstrap/Modal';
import Form from 'react-bootstrap/Form'
import InputGroup from 'react-bootstrap/InputGroup'

import ProductHeader from './ProductHeader.js'
import { Helmet } from 'react-helmet';

import zupa_350_n from "../images/zupy/zupa_350_n.jpg"
import zupa_450_n from "../images/zupy/zupa_450_n.jpg"
import zupa_500_n from "../images/zupy/zupa_500_n.jpg"
import zupa_350_c from "../images/zupy/zupa_350_c.jpg"
import zupa_450_c from "../images/zupy/zupa_450_c.jpg"
import zupa_500_c from "../images/zupy/zupa_500_c.jpg"


export default function PojemnikiOkraglePodZgrzew() {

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
            "name": "Pojemnik na zupę 250ml",
            "height": 46,
            "diameter": 115,
            "capacity": 250,
            "material": "PP",
            "color": "Bezbarwny",
            "amount": 50,
            "image": zupa_350_n
        },
        {
            "id": 2,
            "name": "Pojemnik na zupę 350ml 8115C",
            "height": 56,
            "diameter": 115,
            "capacity": 350,
            "material": "PP",
            "color": "Bezbarwny",
            "amount": 50,
            "image": zupa_350_n
        },
        {
            "id": 3,
            "name": "Pojemnik na zupę 450ml 8117C",
            "height": 72,
            "diameter": 115,
            "capacity": 450,
            "material": "PP",
            "color": "Bezbarwny",
            "amount": 50,
            "image": zupa_450_n
        },
        {
            "id": 4,
            "name": "Pojemnik na zupę 500ml 8118C",
            "height": 80,
            "diameter": 115,
            "capacity": 500,
            "material": "PP",
            "color": "Bezbarwny",
            "amount": 50,
            "image": zupa_500_n
        },
        {
            "id": 5,
            "name": "Pojemnik na zupę 350ml D-8115C",
            "height": 56,
            "diameter": 115,
            "capacity": 350,
            "material": "PP",
            "color": "Czarny",
            "amount": 50,
            "image": zupa_350_c
        },
        {
            "id": 6,
            "name": "Pojemnik na zupę 450ml D-8117C",
            "height": 72,
            "diameter": 115,
            "capacity": 450,
            "material": "PP",
            "color": "Czarny",
            "amount": 50,
            "image": zupa_450_c
        },
        {
            "id": 7,
            "name": "Pojemnik na zupę 500ml D-8118C",
            "height": 80,
            "diameter": 115,
            "capacity": 500,
            "material": "PP",
            "color": "Czarny",
            "amount": 50,
            "image": zupa_500_c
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
                        <b>Pojemność:</b> {product.capacity} ml
                        <br />
                        <b>Wysokość:</b> {product.height} mm
                        <br />
                        <b>Średnica górna:</b> {product.diameter} mm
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

        // console.log("moja opcja" + option);
        var sorted_products;

        if (option === "1") {
            sorted_products = filtered_products.sort((p1, p2) => p1.id >= p2.id ? 1 : -1);
        } else if (option === "2") {
            sorted_products = filtered_products.sort((p1, p2) => p1.height >= p2.height ? 1 : -1);
        } else if (option === "3") {
            sorted_products = filtered_products.sort((p1, p2) => p1.height >= p2.height ? -1 : 1);
        } else if (option === "4") {
            sorted_products = filtered_products.sort((p1, p2) => p1.diameter >= p2.diameter ? 1 : -1);
        } else if (option === "5") {
            sorted_products = filtered_products.sort((p1, p2) => p1.diameter >= p2.diameter ? -1 : 1);
        } else if (option === "6") {
            sorted_products = filtered_products.sort((p1, p2) => p1.capacity >= p2.capacity ? 1 : -1);
        } else if (option === "7") {
            sorted_products = filtered_products.sort((p1, p2) => p1.capacity >= p2.capacity ? -1 : 1);
        }

        // console.log(sorted_products)

        set_list_of_products(map_products(sorted_products));
    }

    const filter = (e) => {
        const color = document
            .getElementById("select_color")
            .value;

        // console.log(color)

        const min_diameter = document
            .getElementById("form_min_diameter")
            .value.toUpperCase();
        const max_diameter = document
            .getElementById("form_max_diameter")
            .value.toUpperCase();

        const min_height = document
            .getElementById("form_min_height")
            .value.toUpperCase();
        const max_height = document
            .getElementById("form_max_height")
            .value.toUpperCase();

        const min_capacity = document
            .getElementById("form_min_capacity")
            .value.toUpperCase();
        const max_capacity = document
            .getElementById("form_max_capacity")
            .value.toUpperCase();


        var p = products.filter(product => (min_height === "" || product.height >= min_height)
            && (max_height === "" || product.height <= max_height)
            && (min_diameter === "" || product.diameter >= min_diameter)
            && (max_diameter === "" || product.diameter <= max_diameter)
            && (min_capacity === "" || (product.capacity != null && product.capacity >= min_capacity))
            && (max_capacity === "" || (product.capacity != null && product.capacity <= max_capacity))
            && (color === "" || color == product.color))

        set_filtered_products(p)
        set_list_of_products(map_products(p));
    }

    return (
        <Container>

            <Helmet>
                <title>Pojemniki okrągłe pod zgrzew - Hurtownia Opakowań Henryk Klimowicz</title>
                <meta name="description" content="Pojemniki okrągłe pod zgrzew do pakowania zup, surówek i jedzenia na wynos." />
                <link rel="canonical" href="/pojemniki_okragle_pod_zgrzew" />
            </Helmet>

            <ProductHeader product_name='Pojemniki okrągłe pod zgrzew'></ProductHeader>

            <div className='row'>

                <div className='col-md-2'>
                    <InputGroup className="mb-3" onChange={e => filter(e)}>
                        <InputGroup.Text>Wysokość min.</InputGroup.Text>
                        <Form.Control id="form_min_height" aria-label="min_height" />
                    </InputGroup>
                </div>

                <div className='col-md-2'>
                    <InputGroup className="mb-3" onChange={e => filter(e)}>
                        <InputGroup.Text>Średnica min.</InputGroup.Text>
                        <Form.Control id="form_min_diameter" aria-label="min_diameter" />
                    </InputGroup>
                </div>

                <div className='col-md-2'>
                    <InputGroup className="mb-3" onChange={e => filter(e)}>
                        <InputGroup.Text>Pojemność min.</InputGroup.Text>
                        <Form.Control id="form_min_capacity" aria-label="min_capacity" />
                    </InputGroup>
                </div>

                <div className='col-md-2'>
                    <InputGroup className="mb-2">
                        <InputGroup.Text>Kolor</InputGroup.Text>
                        <Form.Select id="select_color" aria-label="select_color" onChange={e => filter(e)}>
                            <option value="">Wszystko</option>
                            <option value="Bezbarwny">Bezbarwny</option>
                            <option value="Czarny">Czarny</option>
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
                            <option value="4">Średnica rosnąco</option>
                            <option value="5">Średnica malejąco</option>
                            <option value="6">Pojemność rosnąco</option>
                            <option value="7">Pojemność malejąco</option>
                        </Form.Select>
                    </InputGroup>
                </div>

            </div>

            <div className='row'>

                <div className='col-md-2'>
                    <InputGroup className="mb-3" onChange={e => filter(e)}>
                        <InputGroup.Text>Wysokość max.</InputGroup.Text>
                        <Form.Control id="form_max_height" aria-label="max_height" />
                    </InputGroup>
                </div>

                <div className='col-md-2'>
                    <InputGroup className="mb-3" onChange={e => filter(e)}>
                        <InputGroup.Text>Średnica max.</InputGroup.Text>
                        <Form.Control id="form_max_diameter" aria-label="max_diameter" />
                    </InputGroup>
                </div>

                <div className='col-md-2'>
                    <InputGroup className="mb-3" onChange={e => filter(e)}>
                        <InputGroup.Text>Pojemność max.</InputGroup.Text>
                        <Form.Control id="form_max_capacity" aria-label="max_capacity" />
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