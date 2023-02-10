import React, { useState } from 'react';
import { Container } from 'react-bootstrap';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import Modal from 'react-bootstrap/Modal';
import Form from 'react-bootstrap/Form'
import InputGroup from 'react-bootstrap/InputGroup'

import ProductHeader from './ProductHeader.js'
import { Helmet } from 'react-helmet';

import kubek_papierowy_kraft from "../images/kubki_papierowe/kubek_papierowy_kraft.jpg"
import kubek_papierowy_bialy from "../images/kubki_papierowe/kubek_papierowy_bialy.jpg"
import kubek_karbowany from "../images/kubki_papierowe/kubek_karbowany.jpg"
import owijka from "../images/kubki_papierowe/owijka.jpg"
import przykrywka_czarna from "../images/kubki_papierowe/przykrywka_czarna.jpg"
import przykrywka_biala from "../images/kubki_papierowe/przykrywka_biala.jpg"
import przykrywka_trzcina from "../images/kubki_papierowe/przykrywka_trzcina.jpg"


export default function KubkiPapierowe() {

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
            "name": "Kubek papierowy 100ml biały",
            "diameter": 60,
            "capacity": 100,
            "color": "Biały",
            "amount": 100,
            "type": "kubeczek",
            "image": kubek_papierowy_bialy
        },
        {
            "id": 2,
            "name": "Kubek papierowy 150 biały",
            "diameter": 70,
            "capacity": 150,
            "color": "Biały",
            "amount": 100,
            "type": "kubeczek",
            "image": kubek_papierowy_bialy
        },
        {
            "id": 3,
            "name": "Kubek papierowy 180ml biały",
            "diameter": 70,
            "capacity": 180,
            "color": "Biały",
            "amount": 100,
            "type": "kubeczek",
            "image": kubek_papierowy_bialy
        },
        {
            "id": 4,
            "name": "Kubek papierowy 250ml kraft",
            "diameter": 80,
            "capacity": 250,
            "color": "Brązowy",
            "amount": 100,
            "type": "kubeczek",
            "image": kubek_papierowy_kraft
        },
        {
            "id": 5,
            "name": "Kubek papierowy 250ml biały",
            "diameter": 80,
            "capacity": 250,
            "color": "Biały",
            "amount": 100,
            "type": "kubeczek",
            "image": kubek_papierowy_bialy
        },
        {
            "id": 6,
            "name": "Kubek papierowy 300ml kraft",
            "diameter": 90,
            "capacity": 300,
            "color": "Brązowy",
            "amount": 100,
            "type": "kubeczek",
            "image": kubek_papierowy_kraft
        },
        {
            "id": 7,
            "name": "Kubek papierowy 300ml biały",
            "diameter": 90,
            "capacity": 300,
            "color": "Biały",
            "amount": 50,
            "type": "kubeczek",
            "image": kubek_papierowy_bialy
        },
        {
            "id": 8,
            "name": "Kubek papierowy 300ml karbowany",
            "diameter": 90,
            "capacity": 300,
            "color": "Brązowy",
            "amount": 500,
            "type": "kubeczek",
            "image": kubek_karbowany
        },
        {
            "id": 9,
            "name": "Kubek papierowy 400ml biały",
            "diameter": 90,
            "capacity": 400,
            "color": "Biały",
            "amount": 50,
            "type": "kubeczek",
            "image": kubek_papierowy_bialy
        },
        {
            "id": 10,
            "name": "Kubek papierowy 500ml biały",
            "diameter": 90,
            "capacity": 500,
            "color": "Biały",
            "amount": 50,
            "type": "kubeczek",
            "image": kubek_papierowy_bialy
        },
        {
            "id": 11,
            "name": "Owijka papierowa do kubka 200-250 ml",
            "cup": "200 - 250",
            "color": "Brązowy",
            "amount": 50,
            "type": "owijka",
            "image": owijka
        },
        {
            "id": 12,
            "name": "Owijka papierowa do kubka 300-500 ml",
            "cup": "300 - 500",
            "color": "Brązowy",
            "amount": 50,
            "type": "owijka",
            "image": owijka
        },
        {
            "id": 13,
            "name": "Przykrywka plastikowa biała do kubka ∅70",
            "diameter": "70",
            "color": "Biały",
            "amount": 100,
            "type": "przykrywka",
            "image": przykrywka_biala
        },
        {
            "id": 14,
            "name": "Przykrywka plastikowa czarna do kubka ∅80",
            "diameter": "80",
            "color": "Czarny",
            "amount": 100,
            "type": "przykrywka",
            "image": przykrywka_czarna
        },
        {
            "id": 15,
            "name": "Przykrywka plastikowa biała do kubka ∅80",
            "diameter": "80",
            "color": "Biały",
            "amount": 100,
            "type": "przykrywka",
            "image": przykrywka_biala
        },
        {
            "id": 16,
            "name": "Przykrywka plastikowa czarna do kubka ∅90",
            "diameter": "90",
            "color": "Czarny",
            "amount": 100,
            "type": "przykrywka",
            "image": przykrywka_czarna
        },
        {
            "id": 17,
            "name": "Przykrywka plastikowa biała do kubka ∅90",
            "diameter": "90",
            "color": "Biały",
            "amount": 100,
            "type": "przykrywka",
            "image": przykrywka_biala
        },
        {
            "id": 18,
            "name": "Przykrywka eko z trzciny cukrowej do kubka ∅90",
            "diameter": "90",
            "color": "Biały",
            "amount": 50,
            "type": "przykrywka",
            "image": przykrywka_trzcina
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
                        {product.type === "kubeczek" &&
                            <div>
                                <b>Pojemność:</b> {product.capacity} ml
                                <br />
                                <b>Średnica górna:</b> {product.diameter} mm
                                <br />
                                <b>Kolor:</b> {product.color}
                                <br />
                                <b>Pakowane po:</b> {product.amount} sztuk
                            </div>
                        }
                        {product.type === "owijka" &&
                            <div>
                                <b>Pasuje na kubek:</b> {product.cup} ml
                                <br />
                                <b>Kolor:</b> {product.color}
                                <br />
                                <b>Pakowane po:</b> {product.amount} sztuk
                            </div>
                        }
                        {product.type === "przykrywka" &&
                            <div>
                                <b>Średnica:</b> {product.diameter} mm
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
            sorted_products = filtered_products.filter(p => p.type == "kubeczek")
            sorted_products = sorted_products.sort((p1, p2) => p1.capacity >= p2.capacity ? 1 : -1);
        } else if (option === "3") {
            sorted_products = filtered_products.filter(p => p.type == "kubeczek")
            sorted_products = sorted_products.sort((p1, p2) => p1.capacity >= p2.capacity ? -1 : 1);
        } else if (option === "4") {
            sorted_products = filtered_products.filter(p => p.type == "przykrywka")
            sorted_products = sorted_products.sort((p1, p2) => p1.diameter >= p2.diameter ? 1 : -1);
        } else if (option === "5") {
            sorted_products = filtered_products.filter(p => p.type == "przykrywka")
            sorted_products = sorted_products.sort((p1, p2) => p1.diameter >= p2.diameter ? -1 : 1);
        }

        set_list_of_products(map_products(sorted_products));
    }

    const filter = (e) => {
        const color_option = document
            .getElementById("select_color")
            .value;
        const answer = color_option.split(" ");
        const color = answer[0];
        const t = answer[1];
        console.log(color + " " + t)

        const diameter = document
            .getElementById("select_diameter")
            .value;

        const product_type = document
            .getElementById("select_product_type")
            .value;

        const min_capacity = document
            .getElementById("form_min_capacity")
            .value.toUpperCase();
        const max_capacity = document
            .getElementById("form_max_capacity")
            .value.toUpperCase();


        var p = products.filter(product =>
            (min_capacity === "" || (product.capacity != null && product.capacity >= min_capacity))
            && (max_capacity === "" || (product.capacity != null && product.capacity <= max_capacity))
            && (color_option === "" || (color == product.color && t == product.type))
            && (diameter === "" || diameter == product.diameter)
            && (product_type === "" || product_type == product.type)
        )

        set_filtered_products(p)
        set_list_of_products(map_products(p));
    }

    return (
        <div className="col container_column">

            <Helmet>
                <title>Kubeczki papierowe - Hurtownia Opakowań Henryk Klimowicz</title>
                <meta name="description" content="Kubeczki papierowe do gorących i zimnych napojów. Na kawę i herbatę." />
                <link rel="canonical" href="/kubeczki_papierowe" />
            </Helmet>

            <ProductHeader product_name='Kubeczki papierowe, przykrywki, owijki'></ProductHeader>

            <div className='row'>

                <div className='col-md-2'>
                    <InputGroup className="mb-3" onChange={e => filter(e)}>
                        <InputGroup.Text>Pojemność min.</InputGroup.Text>
                        <Form.Control id="form_min_capacity" aria-label="min_capacity" />
                    </InputGroup>
                </div>

                <div className='col-md-3'>
                    <InputGroup className="mb-3">
                        <InputGroup.Text>Średnica</InputGroup.Text>
                        <Form.Select id="select_diameter" aria-label="select_diameter" onChange={e => filter(e)}>
                            <option value="">Wszystko</option>
                            <option value="60">60 mm</option>
                            <option value="70">70 mm</option>
                            <option value="80">80 mm</option>
                            <option value="90">90 mm</option>
                        </Form.Select>
                    </InputGroup>
                </div>

                <div className='col-md-3'>
                    <InputGroup className="mb-3">
                        <InputGroup.Text>Typ produktu</InputGroup.Text>
                        <Form.Select id="select_product_type" aria-label="select_product_type" onChange={e => filter(e)}>
                            <option value="">Wszystko</option>
                            <option value="kubeczek">Kubeczki</option>
                            <option value="przykrywka">Przykrywki</option>
                            <option value="owijka">Owijki</option>
                        </Form.Select>
                    </InputGroup>
                </div>

            </div>

            <div className='row'>

                <div className='col-md-2'>
                    <InputGroup className="mb-3" onChange={e => filter(e)}>
                        <InputGroup.Text>Pojemność max.</InputGroup.Text>
                        <Form.Control id="form_max_capacity" aria-label="max_capacity" />
                    </InputGroup>
                </div>

                <div className='col-md-3'>
                    <InputGroup className="mb-3">
                        <InputGroup.Text>Kolor</InputGroup.Text>
                        <Form.Select id="select_color" aria-label="select_color" onChange={e => filter(e)}>
                            <option value="">Wszystko</option>
                            <option value="Biały kubeczek">Biały (kubeczek)</option>
                            <option value="Brązowy kubeczek">Brązowy (kubeczek)</option>
                            <option value="Biały przykrywka">Biały (przykrywka)</option>
                            <option value="Czarny przykrywka">Czarny (przykrywka)</option>
                        </Form.Select>
                    </InputGroup>
                </div>

                <div className='col-md-3'>
                    <InputGroup className="mb-3">
                        <InputGroup.Text>Sortowanie</InputGroup.Text>
                        <Form.Select id="select_sort" onChange={e => sort(e)}>
                            <option value="1">Domyślne</option>
                            <option value="2">Pojemność rosnąco (kubeczek)</option>
                            <option value="3">Pojemność malejąco (kubeczek)</option>
                            <option value="4">Średnica rosnąco (przykrywka)</option>
                            <option value="5">Średnica malejąco (przykrywka)</option>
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