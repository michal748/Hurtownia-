import React, { useState } from 'react';
import { Container } from 'react-bootstrap';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import Modal from 'react-bootstrap/Modal';
import Form from 'react-bootstrap/Form'
import InputGroup from 'react-bootstrap/InputGroup'

import ProductHeader from './ProductHeader.js'
import { Helmet } from 'react-helmet';

import zloty_krazek from "../images/podklady_pod_tort/zloty_krazek.jpeg";
import zloty_krazek_10 from "../images/podklady_pod_tort/zloty_krazek_10.jpg";
import serwetka_dziergana from "../images/podklady_pod_tort/serwetka_dziergana.jpg";
import zloty_podklad from "../images/podklady_pod_tort/zloty_podklad.jpeg";
import serwetka_prostokatna from "../images/podklady_pod_tort/serwetka_prostokatna.jpg";

export default function PodkladyPodTort() {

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
            "name": "Złoty krążek ∅10",
            "diameter": "∅10",
            "shape": "Okrągły",
            "material": "Papier",
            "color": "Złoty",
            "amount": 200,
            "type": "Podkład",
            "image": zloty_krazek_10
        }, {
            "id": 2,
            "name": "Złoty krążek ∅16",
            "diameter": "∅16",
            "shape": "Okrągły",
            "material": "Papier",
            "color": "Złoty",
            "amount": 100,
            "type": "Podkład",
            "image": zloty_krazek
        }, {
            "id": 3,
            "name": "Złoty krążek ∅18",
            "diameter": "∅18",
            "shape": "Okrągły",
            "material": "Papier",
            "color": "Złoty",
            "amount": 100,
            "type": "Podkład",
            "image": zloty_krazek
        }, {
            "id": 4,
            "name": "Złoty krążek ∅20",
            "diameter": "∅20",
            "shape": "Okrągły",
            "material": "Papier",
            "color": "Złoty",
            "amount": 100,
            "type": "Podkład",
            "image": zloty_krazek
        }, {
            "id": 5,
            "name": "Złoty krążek ∅22",
            "diameter": "∅22",
            "shape": "Okrągły",
            "material": "Papier",
            "color": "Złoty",
            "amount": 100,
            "type": "Podkład",
            "image": zloty_krazek
        }, {
            "id": 6,
            "name": "Złoty krążek ∅24",
            "diameter": "∅24",
            "shape": "Okrągły",
            "material": "Papier",
            "color": "Złoty",
            "amount": 100,
            "type": "Podkład",
            "image": zloty_krazek
        }, {
            "id": 7,
            "name": "Złoty krążek ∅26",
            "diameter": "∅26",
            "shape": "Okrągły",
            "material": "Papier",
            "color": "Złoty",
            "amount": 100,
            "type": "Podkład",
            "image": zloty_krazek
        }, {
            "id": 8,
            "name": "Złoty krążek ∅28",
            "diameter": "∅28",
            "shape": "Okrągły",
            "material": "Papier",
            "color": "Złoty",
            "amount": 100,
            "type": "Podkład",
            "image": zloty_krazek
        }, {
            "id": 9,
            "name": "Złoty krążek ∅30",
            "diameter": "∅30",
            "shape": "Okrągły",
            "material": "Papier",
            "color": "Złoty",
            "amount": 100,
            "type": "Podkład",
            "image": zloty_krazek
        }, {
            "id": 10,
            "name": "Złoty krążek ∅32",
            "diameter": "∅17",
            "shape": "Okrągły",
            "material": "Papier",
            "color": "Złoty",
            "amount": 100,
            "type": "Podkład",
            "image": zloty_krazek
        }, {
            "id": 11,
            "name": "Złoty krążek ∅32 gruby",
            "diameter": "∅32",
            "shape": "Okrągły",
            "material": "Papier",
            "color": "Złoty",
            "amount": 25,
            "type": "Podkład",
            "image": zloty_krazek
        }, {
            "id": 12,
            "name": "Serwetka tłuszczoodporna ∅10",
            "diameter": "∅10",
            "shape": "Okrągły",
            "material": "PP",
            "color": "Biały",
            "amount": 250,
            "type": "Serwetka",
            "image": serwetka_dziergana
        }, {
            "id": 13,
            "name": "Serwetka tłuszczoodporna ∅19",
            "diameter": "∅19",
            "shape": "Okrągły",
            "material": "PP",
            "color": "Biały",
            "amount": 250,
            "type": "Serwetka",
            "image": serwetka_dziergana
        }, {
            "id": 14,
            "name": "Serwetka tłuszczoodporna ∅21",
            "diameter": "∅21",
            "shape": "Okrągły",
            "material": "PP",
            "color": "Biały",
            "amount": 250,
            "type": "Serwetka",
            "image": serwetka_dziergana
        }, {
            "id": 15,
            "name": "Serwetka tłuszczoodporna ∅23",
            "diameter": "∅23",
            "shape": "Okrągły",
            "material": "PP",
            "color": "Biały",
            "amount": 250,
            "type": "Serwetka",
            "image": serwetka_dziergana
        }, {
            "id": 16,
            "name": "Serwetka tłuszczoodporna ∅26",
            "diameter": "∅26",
            "shape": "Okrągły",
            "material": "PP",
            "color": "Biały",
            "amount": 250,
            "type": "Serwetka",
            "image": serwetka_dziergana
        }, {
            "id": 17,
            "name": "Serwetka tłuszczoodporna ∅28",
            "diameter": "∅28",
            "shape": "Okrągły",
            "material": "PP",
            "color": "Biały",
            "amount": 250,
            "type": "Serwetka",
            "image": serwetka_dziergana
        }, {
            "id": 18,
            "name": "Serwetka tłuszczoodporna ∅30",
            "diameter": "∅30",
            "shape": "Okrągły",
            "material": "PP",
            "color": "Biały",
            "amount": 250,
            "type": "Serwetka",
            "image": serwetka_dziergana
        }, {
            "id": 19,
            "name": "Serwetka tłuszczoodporna ∅32",
            "diameter": "∅32",
            "shape": "Okrągły",
            "material": "PP",
            "color": "Biały",
            "amount": 250,
            "type": "Serwetka",
            "image": serwetka_dziergana
        }, {
            "id": 20,
            "name": "Złoty podkład 20x30",
            "diameter": "20x30",
            "shape": "Prostokątny",
            "material": "Papier",
            "color": "Złoty",
            "amount": 100,
            "type": "Podkład",
            "image": zloty_podklad
        }, {
            "id": 21,
            "name": "Złoty podkład 30x40",
            "diameter": "30x40",
            "shape": "Prostokątny",
            "material": "Papier",
            "color": "Złoty",
            "amount": 25,
            "type": "Podkład",
            "image": zloty_podklad
        }, {
            "id": 22,
            "name": "Złoty podkład 36x46",
            "diameter": "36x46",
            "shape": "Prostokątny",
            "material": "Papier",
            "color": "Złoty",
            "amount": 25,
            "type": "Podkład",
            "image": zloty_podklad
        }, {
            "id": 23,
            "name": "Serwetka tłuszczoodporna 25x17",
            "diameter": "25x17",
            "shape": "Prostokątny",
            "material": "PP",
            "color": "Biały",
            "amount": 250,
            "type": "Serwetka",
            "image": serwetka_prostokatna
        }, {
            "id": 24,
            "name": "Serwetka tłuszczoodporna 32x17",
            "diameter": "32x17",
            "shape": "Prostokątny",
            "material": "PP",
            "color": "Biały",
            "amount": 250,
            "type": "Serwetka",
            "image": serwetka_prostokatna
        }, {
            "id": 25,
            "name": "Serwetka tłuszczoodporna 32x25",
            "diameter": "32x25",
            "shape": "Prostokątny",
            "material": "PP",
            "color": "Biały",
            "amount": 250,
            "type": "Serwetka",
            "image": serwetka_prostokatna
        }, {
            "id": 26,
            "name": "Serwetka tłuszczoodporna 38x25",
            "diameter": "38x25",
            "shape": "Prostokątny",
            "material": "PP",
            "color": "Biały",
            "amount": 250,
            "type": "Serwetka",
            "image": serwetka_prostokatna
        }, {
            "id": 27,
            "name": "Serwetka tłuszczoodporna 38x32",
            "diameter": "38x32",
            "shape": "Prostokątny",
            "material": "PP",
            "color": "Biały",
            "amount": 250,
            "type": "Serwetka",
            "image": serwetka_prostokatna
        }, {
            "id": 28,
            "name": "Serwetka tłuszczoodporna 45x32",
            "diameter": "45x32",
            "shape": "Prostokątny",
            "material": "PP",
            "color": "Biały",
            "amount": 250,
            "type": "Serwetka",
            "image": serwetka_prostokatna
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

        // const diameter = document
        //     .getElementById("select_diameter")
        //     .value;

        var p = products.filter(product =>
            // (diameter === "" || product.diameter == diameter) &&
            (type === "" || product.type == type) &&
            (material === "" || product.material == material) &&
            (shape === "" || product.shape == shape)
        )

        set_filtered_products(p)
        set_list_of_products(map_products(p));
    }

    return (
        <div className="col container_column">

            <Helmet>
                <title>Podkłady pod tort - Hurtownia Opakowań Henryk Klimowicz</title>
                <meta name="description" content="Podkłady pod tort do wyściełania opakowań." />
                <link rel="canonical" href="/podklady_pod_tort" />
            </Helmet>

            <ProductHeader product_name='Podkłady pod tort'></ProductHeader>

            <div className='row'>

                <div className='col-md-2'>
                    <InputGroup className="mb-2">
                        <InputGroup.Text>Typ</InputGroup.Text>
                        <Form.Select id="select_type" aria-label="select_type" onChange={e => filter(e)}>
                            <option value="">Wszystko</option>
                            <option value="Podkład">Podkład</option>
                            <option value="Serwetka">Serwetka</option>
                        </Form.Select>
                    </InputGroup>
                </div>

                <div className='col-md-2'>
                    <InputGroup className="mb-2">
                        <InputGroup.Text>Kształt</InputGroup.Text>
                        <Form.Select id="select_shape" aria-label="select_shape" onChange={e => filter(e)}>
                            <option value="">Wszystko</option>
                            <option value="Okrągły">Okrągły</option>
                            <option value="Prostokątny">Prostokątny</option>
                        </Form.Select>
                    </InputGroup>
                </div>

                <div className='col-md-2'>
                    <InputGroup className="mb-2">
                        <InputGroup.Text>Materiał</InputGroup.Text>
                        <Form.Select id="select_material" aria-label="select_material" onChange={e => filter(e)}>
                            <option value="">Wszystko</option>
                            <option value="Papier">Papier</option>
                            <option value="PP">PP</option>
                        </Form.Select>
                    </InputGroup>
                </div>

                {/* <div className='col-md-2'>
                    <InputGroup className="mb-3">
                        <InputGroup.Text>Średnica</InputGroup.Text>
                        <Form.Select id="select_diameter" aria-label="select_diameter" onChange={e => filter(e)}>
                            <option value="">Wszystko</option>
                            <option value="∅17">∅10</option>
                            <option value="∅22">∅16</option>
                            <option value="∅23">∅18</option>
                            <option value="∅26">∅20</option>
                            <option value="∅32">∅22</option>
                            <option value="∅33">∅24</option>
                            <option value="∅42">∅26</option>
                            <option value="∅42">∅28</option>
                            <option value="∅42">∅30</option>
                            <option value="∅42">∅32</option>
                        </Form.Select>
                    </InputGroup>
                </div> */}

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