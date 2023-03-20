import React, { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import Modal from 'react-bootstrap/Modal';
import Form from 'react-bootstrap/Form'
import InputGroup from 'react-bootstrap/InputGroup'
import ProductHeader from './ProductHeader.js'
import { Helmet } from 'react-helmet';
import {products} from "../products/opakowania_przemyslowe_data.js"

export default function OpakowaniaPrzemyslowe() {

    const [show, setShow] = useState(false);
    const [image_to_display, set_image_to_display] = useState();
    const handleShow = (image_to_set) => {
        set_image_to_display(image_to_set)
        setShow(true)
    };
    const handleClose = () => setShow(false);
    const [filtered_products, set_filtered_products] = useState(products);

    const map_products = (products_to_map) => {
        return products_to_map.map((product) =>
            <Card key={product.id} style={{ width: '18rem', margin: 20 }}>
                <Button variant="image" onClick={e => handleShow(product.image)} style={{ padding: 0 }}><Card.Img variant="top" style={{ 'marginTop': 10 }} src={product.image} alt={product.name} /></Button>
                <Card.Body>
                    <Card.Title>{product.name}</Card.Title>
                    <hr style={{ border: "1px solid #0275d8" }} />
                    <Card.Text>
                        {product.type === "Tektura" &&
                            <div>
                                <b>Długość:</b> {product.lenght} mb
                                <br />
                                <b>Szerokość:</b> {product.height} m
                                <br />
                                <b>Liczba warstw:</b> {product.thickness}
                            </div>
                        }
                        {product.type === "Pianka" &&
                            <div>
                                <b>Grubość:</b> {product.thickness} mm
                                <br />
                                <b>Szerokość:</b> {product.height} m
                                <br />
                                <b>Długość:</b> {product.lenght} mb
                            </div>
                        }
                        {product.type === "Stretch" &&
                            <div>
                                <b>Szerokość:</b> {product.width} mm
                                <br />
                                <b>Grubość:</b> {product.thickness} μ
                                <br />
                                <b>Kolor:</b> {product.color}
                            </div>
                        }
                        {product.type === "Bąbel" &&
                            <div>
                                <b>Szerokość:</b> {product.width} cm
                                <br />
                                <b>Długość:</b> {product.lenght} m
                                <br />
                                <b>Liczba warstw:</b> {product.thickness}
                            </div>
                        }
                        {product.type === "tasma" &&
                            <div>
                                <b>Szerokość:</b> {product.width} 
                                <br />
                                <b>Długość:</b> {product.lenght} 
                            </div>
                        }
                    </Card.Text>
                    {/* <Button variant="primary">Go somewhere</Button> */}
                </Card.Body>
            </Card>
        );
    };

    const [list_of_products, set_list_of_products] = useState(map_products(products));

    // const sort = (e) => {
    //     const option = document
    //         .getElementById("select_sort")
    //         .value;

    //     var sorted_products;

    //     if (option === "1") {
    //         sorted_products = filtered_products.sort((p1, p2) => p1.id >= p2.id ? 1 : -1);
    //     } else if (option === "2") {
    //         sorted_products = filtered_products.sort((p1, p2) => p1.width >= p2.width ? 1 : -1);
    //     } else if (option === "3") {
    //         sorted_products = filtered_products.sort((p1, p2) => p1.width >= p2.width ? -1 : 1);
    //     }

    //     set_list_of_products(map_products(sorted_products));
    // }

    const filter = (e) => {
        const type = document
            .getElementById("select_type")
            .value;

        var p = products.filter(product =>
            (type === "" || product.type == type)
        )

        set_filtered_products(p)
        set_list_of_products(map_products(p));
    }

    return (
        <div className="col container_column">

            <Helmet>
                <title>OpakowaniaPrzemyslowe - Hurtownia Opakowań Henryk Klimowicz</title>
                <meta name="description" content="Folie stretch, tektura falista, pianka, folia pęcherzykowa" />
                <link rel="canonical" href="/opakowania_przemyslowe" />
            </Helmet>

            <ProductHeader product_name='Opkowania przemysłowe'></ProductHeader>

            <div className='row'>

                <div className='col-md-3'>
                    <InputGroup className="mb-3">
                        <InputGroup.Text>Rodzaj produktu</InputGroup.Text>
                        <Form.Select id="select_type" aria-label="select_type" onChange={e => filter(e)}>
                            <option value="">Wszystko</option>
                            <option value="Stretch">Folia stretch</option>
                            <option value="Tektura">Tektura falista</option>
                            <option value="Pianka">Pianka polietylenowa</option>
                            <option value="Bąbel">Folia pęcherzykowa</option>
                            <option value="tasma">Taśma PP</option>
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