import React, { useState } from 'react';
import { Container } from 'react-bootstrap';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import Modal from 'react-bootstrap/Modal';
import Form from 'react-bootstrap/Form'
import InputGroup from 'react-bootstrap/InputGroup'

import ProductHeader from './ProductHeader.js'
import { Helmet } from 'react-helmet';

import patera_aluminiowa from "../images/tace_kateringowe/patera_aluminiowa.jpg";
import taca_kateringowa_czarna from "../images/tace_kateringowe/taca_kateringowa_czarna.jpg";
import pokrywka_do_tacy_kateringowej from "../images/tace_kateringowe/pokrywka_do_tacy_kateringowej.jpg";
import chinet_owalny from "../images/talerze/chinet_owalny.jpg"

export default function TaceKateringowe() {

    const [show, setShow] = useState(false);
    const [image_to_display, set_image_to_display] = useState(patera_aluminiowa);
    const handleShow = (image_to_set) => {
        set_image_to_display(image_to_set)
        setShow(true)
    };
    const handleClose = () => setShow(false);

    const products = [
        {
            "id": 1,
            "name": "Patera aluminiowa mała 334x234x21",
            "length": 334,
            "width": 234,
            "height": 21,
            "material": "Aluminium",
            "type": "Taca",
            "color": "Srebrny",
            "amount": 10,
            "image": patera_aluminiowa
        },
        {
            "id": 2,
            "name": "Patera aluminiowa średnia 446x296x25",
            "length": 446,
            "width": 296,
            "height": 25,
            "material": "Aluminium",
            "type": "Taca",
            "color": "Srebrny",
            "amount": 10,
            "image": patera_aluminiowa
        },
        {
            "id": 3,
            "name": "Patera aluminiowa duża 550x360x22",
            "length": 550,
            "width": 360,
            "height": 22,
            "material": "Aluminium",
            "type": "Taca",
            "color": "Srebrny",
            "amount": 10,
            "image": patera_aluminiowa
        },
        {
            "id": 4,
            "name": "Taca kateringowa mała 350x247x20",
            "length": 350,
            "width": 247,
            "height": 20,
            "material": "PET",
            "type": "Taca",
            "color": "Czarny",
            "amount": 10,
            "image": taca_kateringowa_czarna
        },
        {
            "id": 5,
            "name": "Przykrywka do tacy kateringowej małej",
            "length": 360,
            "width": 260,
            "height": 65,
            "material": "PET",
            "type": "Pokrywka",
            "color": "Bezbarwny",
            "amount": 10,
            "image": pokrywka_do_tacy_kateringowej
        },
        {
            "id": 6,
            "name": "Taca kateringowa średnia 450x300x25",
            "length": 450,
            "width": 300,
            "height": 25,
            "material": "PET",
            "type": "Taca",
            "color": "Czarny",
            "amount": 10,
            "image": taca_kateringowa_czarna
        },
        {
            "id": 7,
            "name": "Przykrywka do tacy kateringowej średniej",
            "length": 465,
            "width": 312,
            "height": 65,
            "material": "PET",
            "type": "Pokrywka",
            "color": "Bezbarwny",
            "amount": 10,
            "image": pokrywka_do_tacy_kateringowej
        },
        {
            "id": 8,
            "name": "Taca kateringowa duża 550x360x30",
            "length": 550,
            "width": 360,
            "height": 30,
            "material": "PET",
            "type": "Taca",
            "color": "Czarny",
            "amount": 10,
            "image": taca_kateringowa_czarna
        },
        {
            "id": 9,
            "name": "Przykrywka do tacy kateringowej dużej",
            "length": 550,
            "width": 370,
            "height": 65,
            "material": "PET",
            "type": "Pokrywka",
            "color": "Bezbarwny",
            "amount": 10,
            "image": pokrywka_do_tacy_kateringowej
        },
        {
            "id": 10,
            "name": "Talerz chinet owalny mały ∅26",
            "length": 260,
            "width": 190,
            "height": 10,
            "material": "Trzcina cukrowa",
            "color": "Biały",
            "amount": 50,
            "image": chinet_owalny
        },
        {
            "id": 5,
            "name": "Talerz chinet owalny duży ∅32",
            "length": 320,
            "width": 250,
            "height": 10,
            "material": "Trzcina cukrowa",
            "color": "Biały",
            "amount": 50,
            "image": chinet_owalny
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
        const type = document
            .getElementById("type_select")
            .value;
        const material = document
            .getElementById("material_select")
            .value;

        var p = products.filter(product => (product.color.includes(color))
            && (product.type.includes(type))
            && (product.material.includes(material))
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
                <title>Tace kateringowe - Hurtownia Opakowań Henryk Klimowicz</title>
                <meta name="description" content="Tace kateringowe do serwowania posiłków na zimno i na ciepło." />
                <link rel="canonical" href="/tace_kateringowe" />
            </Helmet>

            <ProductHeader product_name='Tace kateringowe'></ProductHeader>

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
                            <option value="Czarny">Czarny</option>
                            <option value="Srebrny">Srebrny</option>
                            <option value="Bezbarwny">Bezbarwny</option>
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
                        <InputGroup.Text>Typ</InputGroup.Text>
                        <Form.Select id="type_select" aria-label="type_select" onChange={e => filter(e)}>
                            <option value="">Wszystko</option>
                            <option value="Taca">Taca</option>
                            <option value="Pokrywka">Pokrywka</option>
                        </Form.Select>
                    </InputGroup>
                </div>

                <div className='col-md-3'>
                    <InputGroup className="mb-3">
                        <InputGroup.Text>Materiał</InputGroup.Text>
                        <Form.Select id="material_select" aria-label="material_select" onChange={e => filter(e)}>
                            <option value="">Wszystko</option>
                            <option value="Aluminium">Aluminium</option>
                            <option value="PET">PET</option>
                            <option value="PET">Trzcina cukrowa</option>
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