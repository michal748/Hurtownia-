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
import W1_601D from "../images/pojemniki_do_zgrzewu/W1_601D.jpg"
import W1_602D from "../images/pojemniki_do_zgrzewu/W1_602D.jpg"
import W1_603D from "../images/pojemniki_do_zgrzewu/W1_603D.jpg"
import map_nd from "../images/pojemniki_do_zgrzewu/map_nd.jpg"
import W1_623 from "../images/pojemniki_do_zgrzewu/W1_623.jpg"
import przykrywka_pod_zgrzew from "../images/pojemniki_do_zgrzewu/przykrywka_pod_zgrzewu.jpg"
import folia_pod_zgrzew from "../images/pojemniki_do_zgrzewu/folia_pod_zgrzew.jpeg"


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
            "material": "PP",
            "number_of_compartments": 1,
            "color": "Czarny",
            "amount": 50,
            "capacity": null,
            "type": "pojemnik",
            "image": pojemnik_nd
        },
        {
            "id": 2,
            "name": "Pojemnik 227/178/50 pod zgrzew czarny 2-komorowy",
            "length": 227,
            "width": 178,
            "height": 50,
            "material": "PP",
            "number_of_compartments": 2,
            "color": "Czarny",
            "amount": 50,
            "capacity": null,
            "type": "pojemnik",
            "image": pojemnik_2d
        },
        {
            "id": 3,
            "name": "Pojemnik 227/178/50 pod zgrzew czarny 3-komorowy",
            "length": 227,
            "width": 178,
            "height": 50,
            "material": "PP",
            "number_of_compartments": 3,
            "color": "Czarny",
            "amount": 50,
            "capacity": null,
            "type": "pojemnik",
            "image": pojemnik_3d
        },
        {
            "id": 4,
            "name": "Pojemnik 227/178/50 pod zgrzew czarny COLT",
            "length": 227,
            "width": 178,
            "height": 50,
            "material": "PP",
            "number_of_compartments": 2,
            "color": "Czarny",
            "amount": 50,
            "capacity": null,
            "type": "pojemnik",
            "image": pojemnik_colt
        },
        {
            "id": 5,
            "name": "Pojemnik 227/178/40 pod zgrzew czarny 1-komorowy",
            "length": 227,
            "width": 178,
            "height": 40,
            "material": "PP",
            "number_of_compartments": 1,
            "color": "Czarny",
            "amount": 50,
            "capacity": null,
            "type": "pojemnik",
            "image": pojemnik_nd
        },
        {
            "id": 6,
            "name": "Pojemnik 227/178/40 pod zgrzew czarny 2-komorowy",
            "length": 227,
            "width": 178,
            "height": 40,
            "material": "PP",
            "number_of_compartments": 2,
            "color": "Czarny",
            "amount": 50,
            "capacity": null,
            "type": "pojemnik",
            "image": pojemnik_2d
        },
        {
            "id": 7,
            "name": "Pojemnik 227/178/40 pod zgrzew czarny 3-komorowy",
            "length": 227,
            "width": 178,
            "height": 40,
            "material": "PP",
            "number_of_compartments": 3,
            "color": "Czarny",
            "amount": 50,
            "capacity": null,
            "type": "pojemnik",
            "image": pojemnik_3d
        },
        {
            "id": 8,
            "name": "Pojemnik 227/178/30 pod zgrzew czarny 1-komorowy",
            "length": 227,
            "width": 178,
            "height": 30,
            "material": "PP",
            "number_of_compartments": 1,
            "color": "Czarny",
            "amount": 50,
            "capacity": null,
            "type": "pojemnik",
            "image": pojemnik_nd
        },
        {
            "id": 9,
            "name": "Pojemnik 227/178/30 pod zgrzew czarny 2-komorowy",
            "length": 227,
            "width": 178,
            "height": 30,
            "material": "PP",
            "number_of_compartments": 2,
            "color": "Czarny",
            "amount": 50,
            "capacity": null,
            "type": "pojemnik",
            "image": pojemnik_2d
        },
        {
            "id": 10,
            "name": "Pojemnik 227/178/30 pod zgrzew czarny 3-komorowy",
            "length": 227,
            "width": 178,
            "height": 30,
            "material": "PP",
            "number_of_compartments": 3,
            "color": "Czarny",
            "amount": 50,
            "capacity": null,
            "type": "pojemnik",
            "image": pojemnik_3d
        },
        {
            "id": 11,
            "name": "Przykrywka do pojemnika pod zgrzew 227x178x20",
            "length": 227,
            "width": 178,
            "height": 20,
            "type": "przykrywka",
            "color": "Bezbarwny",
            "amount": 50,
            "box": "227x178x50/40/30",
            "image": przykrywka_pod_zgrzew
        },
        {
            "id": 12,
            "name": "Pojemnik W1/601D 650ml",
            "length": 187,
            "width": 137,
            "height": 36,
            "material": "PP",
            "number_of_compartments": 1,
            "color": "Czarny",
            "amount": 640,
            "capacity": 650,
            "type": "pojemnik",
            "image": W1_601D
        },
        {
            "id": 13,
            "name": "Pojemnik W1/602D 850ml",
            "length": 187,
            "width": 137,
            "height": 50,
            "material": "PP",
            "number_of_compartments": 1,
            "color": "Czarny",
            "amount": 640,
            "capacity": 850,
            "type": "pojemnik",
            "image": W1_602D
        },
        {
            "id": 14,
            "name": "Pojemnik W1/603D 1000ml",
            "length": 187,
            "width": 137,
            "height": 60,
            "material": "PP",
            "number_of_compartments": 1,
            "color": "Czarny",
            "amount": 640,
            "capacity": 1000,
            "type": "pojemnik",
            "image": W1_603D
        },
        {
            "id": 15,
            "name": "Przykrywka W2/601 do pojemnika pod zgrzew",
            "length": 187,
            "width": 137,
            "height": 10,
            "type": "przykrywka",
            "color": "Bezbarwny",
            "amount": 640,
            "box": "W1/601D, W1/602D, W1/603D",
            "image": przykrywka_pod_zgrzew
        },
        {
            "id": 16,
            "name": "Pojemnik MAP 178/113/40 500ml",
            "length": 178,
            "width": 113,
            "height": 40,
            "material": "PP",
            "number_of_compartments": 1,
            "color": "Czarny",
            "amount": 320,
            "capacity": 500,
            "type": "pojemnik",
            "image": map_nd
        },
        {
            "id": 17,
            "name": "Pojemnik MAP 178/113/50 600ml",
            "length": 178,
            "width": 113,
            "height": 50,
            "material": "PP",
            "number_of_compartments": 1,
            "color": "Czarny",
            "amount": 320,
            "capacity": 600,
            "type": "pojemnik",
            "image": map_nd
        },
        {
            "id": 18,
            "name": "Pojemnik MAP 178/113/60 750ml",
            "length": 178,
            "width": 113,
            "height": 60,
            "material": "PP",
            "number_of_compartments": 1,
            "color": "Czarny",
            "amount": 320,
            "capacity": 750,
            "type": "pojemnik",
            "image": map_nd
        },
        {
            "id": 19,
            "name": "Pojemnik MAP 178/113/70 850ml",
            "length": 178,
            "width": 113,
            "height": 70,
            "material": "PP",
            "number_of_compartments": 1,
            "color": "Czarny",
            "amount": 320,
            "capacity": 850,
            "type": "pojemnik",
            "image": map_nd
        },
        // {
        //     "id": 18,
        //     "name": "Pojemnik MAP 227/178/45 1-komorowy",
        //     "length": 227,
        //     "width": 178,
        //     "height": 45,
        //     "material": "PP",
        //     "number_of_compartments": 1,
        //     "color": "Czarny",
        //     "amount": 320,
        //     "capacity": null,
        //     "image": pojemnik_nd
        // },
        // {
        //     "id": 19,
        //     "name": "Pojemnik MAP 227/178/45 3-komorowy",
        //     "length": 227,
        //     "width": 178,
        //     "height": 45,
        //     "material": "PP",
        //     "number_of_compartments": 3,
        //     "color": "Czarny",
        //     "amount": 320,
        //     "capacity": null,
        //     "image": pojemnik_3d
        // },
        // {
        //     "id": 20,
        //     "name": "Pojemnik MAP 227/178/45 COLT",
        //     "length": 227,
        //     "width": 178,
        //     "height": 45,
        //     "material": "PP",
        //     "number_of_compartments": 2,
        //     "color": "Czarny",
        //     "amount": 320,
        //     "capacity": null,
        //     "image": pojemnik_colt
        // },
        {
            "id": 23,
            "name": "Pojemnik W1/623 2300ml",
            "length": 227,
            "width": 178,
            "height": 81,
            "material": "PP",
            "number_of_compartments": 1,
            "color": "Czarny",
            "amount": 320,
            "capacity": 2300,
            "type": "pojemnik",
            "image": W1_623
        },
        {
            "id": 24,
            "name": "Pojemnik W1/622 1750ml",
            "length": 227,
            "width": 178,
            "height": 60,
            "material": "PP",
            "number_of_compartments": 1,
            "color": "Czarny",
            "amount": 320,
            "capacity": 1750,
            "type": "pojemnik",
            "image": W1_623
        },
        {
            "id": 25,
            "name": "Pojemnik W1/624 3000ml",
            "length": 227,
            "width": 178,
            "height": 100,
            "material": "PP",
            "number_of_compartments": 1,
            "color": "Czarny",
            "amount": 380,
            "capacity": 3000,
            "type": "pojemnik",
            "image": W1_623
        },
        {
            "id": 26,
            "name": "Folia PET/PP pod zgrzew lintop 250 mb 185x250",
            "length": 250,
            "width": 185,
            "thickness": 50,
            "type": "Folia",
            "color": "Bezbarwny",
            "amount": 1,
            "image": folia_pod_zgrzew
        },
        {
            "id": 27,
            "name": "Folia PET/PP pod zgrzew 250 mb 460x250",
            "length": 250,
            "width": 460,
            "thickness": 50,
            "type": "Folia",
            "color": "Bezbarwny",
            "amount": 1,
            "image": folia_pod_zgrzew
        },
        {
            "id": 28,
            "name": "Folia PP pod zgrzew 190/50my",
            "length": 250,
            "width": 190,
            "thickness": 50,
            "type": "Folia",
            "color": "Bezbarwny",
            "amount": 1,
            "image": folia_pod_zgrzew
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
                        {product.type === "pojemnik" &&
                            <div>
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
                            </div>}
                        {product.type === "przykrywka" &&
                            <div>
                                <b>Pasuje na pojemnik:</b> {product.box}
                                <br />
                                <b>Długość:</b> {product.length} mm
                                <br />
                                <b>Szerokość:</b> {product.width} mm
                                <br />
                                <b>Wysokość:</b> {product.height} mm
                                <br />
                                <b>Kolor:</b> {product.color}
                                <br />
                                <b>Pakowane po:</b> {product.amount} sztuk
                            </div>}
                        {product.type === "Folia" &&
                            <div><b>Długość:</b> {product.length} mb
                                <br />
                                <b>Szerokość:</b> {product.width} mm
                                <br />
                                <b>Grubość:</b> {product.thickness} μm
                                <br />
                                <b>Kolor:</b> {product.color}
                                <br />
                            </div>}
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
            sorted_products = filtered_products.sort((p1, p2) => p1.length >= p2.length ? 1 : -1);
        } else if (option === "3") {
            sorted_products = filtered_products.sort((p1, p2) => p1.length >= p2.length ? -1 : 1);
        } else if (option === "4") {
            sorted_products = filtered_products.sort((p1, p2) => p1.width >= p2.width ? 1 : -1);
        } else if (option === "5") {
            sorted_products = filtered_products.sort((p1, p2) => p1.width >= p2.width ? -1 : 1);
        } else if (option === "6") {
            sorted_products = filtered_products.sort((p1, p2) => p1.height >= p2.height ? 1 : -1);
        } else if (option === "7") {
            sorted_products = filtered_products.sort((p1, p2) => p1.height >= p2.height ? -1 : 1);
        } else if (option === "8") {
            sorted_products = filtered_products.sort((p1, p2) => p1.capacity >= p2.capacity ? 1 : -1);
        } else if (option === "9") {
            sorted_products = filtered_products.sort((p1, p2) => p1.capacity >= p2.capacity ? -1 : 1);
        } else if (option === "10") {
            sorted_products = filtered_products.sort((p1, p2) => p1.number_of_compartments >= p2.number_of_compartments ? 1 : -1);
        } else if (option === "11") {
            sorted_products = filtered_products.sort((p1, p2) => p1.number_of_compartments >= p2.number_of_compartments ? -1 : 1);
        }

        console.log(sorted_products)

        set_list_of_products(map_products(sorted_products));
    }

    const filter = (e) => {
        const type = document
            .getElementById("select_type")
            .value;

        const number_of_compartments = document
            .getElementById("select_compartments")
            .value;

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

        const min_capacity = document
            .getElementById("form_min_capacity")
            .value.toUpperCase();
        const max_capacity = document
            .getElementById("form_max_capacity")
            .value.toUpperCase();


        var p = products.filter(product => (type === "" || product.type == type)
            && (min_height === "" || product.height >= min_height)
            && (max_height === "" || product.height <= max_height)
            && (min_length === "" || product.length >= min_length)
            && (max_length === "" || product.length <= max_length)
            && (min_width === "" || product.width >= min_width)
            && (max_width === "" || product.width <= max_width)
            && (min_capacity === "" || (product.capacity != null && product.capacity >= min_capacity))
            && (max_capacity === "" || (product.capacity != null && product.capacity <= max_capacity))
            && (number_of_compartments === "" || product.number_of_compartments == number_of_compartments))

        set_filtered_products(p)
        set_list_of_products(map_products(p));
    }

    return (
        <div className="col container_column">

            <Helmet>
                <title>Pojemniki obiadowe pod zgrzew - Hurtownia Opakowań Henryk Klimowicz</title>
                <meta name="description" content="Pojemniki pod zgrzew do pakowania jedzenia na wynos." />
                <link rel="canonical" href="/pojemniki_pod_zgrzew" />
            </Helmet>

            <ProductHeader product_name='Pojemniki pod zgrzew'></ProductHeader>

            <div className='row'>
                <div className='col-md-3'>
                    <InputGroup className="mb-3">
                        <InputGroup.Text>Typ produktu</InputGroup.Text>
                        <Form.Select id="select_type" aria-label="select_type" onChange={e => filter(e)}>
                            <option value="">Wszystko</option>
                            <option value="pojemnik">Pojemniki</option>
                            <option value="przykrywka">Przykrywki</option>
                            <option value="Folia">Folie</option>
                        </Form.Select>
                    </InputGroup>
                </div>
            </div>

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
                    <InputGroup className="mb-3" onChange={e => filter(e)}>
                        <InputGroup.Text>Pojemność min.</InputGroup.Text>
                        <Form.Control id="form_min_capacity" aria-label="min_capacity" />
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
                    <InputGroup className="mb-3" onChange={e => filter(e)}>
                        <InputGroup.Text>Pojemność max.</InputGroup.Text>
                        <Form.Control id="form_max_capacity" aria-label="max_capacity" />
                    </InputGroup>
                </div>

                <div className='col-md-3'>
                    <InputGroup className="mb-3">
                        <InputGroup.Text>Sortowanie</InputGroup.Text>
                        <Form.Select id="select_sort" onChange={e => sort(e)}>
                            <option value="1">Domyślne</option>
                            <option value="2">Długość rosnąco</option>
                            <option value="3">Długość malejąco</option>
                            <option value="4">Szerokość rosnąco</option>
                            <option value="5">Szerokość malejąco</option>
                            <option value="6">Wysokość rosnąco</option>
                            <option value="7">Wysokość malejąco</option>
                            <option value="8">Pojemność rosnąco</option>
                            <option value="9">Pojemność malejąco</option>
                            <option value="10">Liczba komór rosnąco</option>
                            <option value="11">Liczba komór malejąco</option>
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