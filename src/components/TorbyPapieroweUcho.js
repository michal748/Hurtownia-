import React, { useState } from "react";
import { Container } from "react-bootstrap";
import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";
import Modal from "react-bootstrap/Modal";
import Form from "react-bootstrap/Form";
import InputGroup from "react-bootstrap/InputGroup";
import Accordion from "react-bootstrap/Accordion";

import ProductHeader from "./ProductHeader.js";

import { Helmet } from "react-helmet";

import torba_1 from "../images/torby_papierowe/mala_brazowa_180_80_225.png";
import torba_2 from "../images/torby_papierowe/mala_biala_180_80_225.png";
import torba_3 from "../images/torby_papierowe/srednia_brazowa_240_100_320.png";
import torba_4 from "../images/torby_papierowe/srednia_biala_240_100_320.png";
import torba_5 from "../images/torby_papierowe/duza_brazowa_170_300_440.png";
import torba_6 from "../images/torby_papierowe/duza_biala_170_300_440.png";
import torba_7 from "../images/torby_papierowe/giga_330_360_320.png";
import torba_8 from "../images/torby_papierowe/mega_500_180_390.png";
import torba_9 from "../images/torby_papierowe/lomza_320_220_245.png";
import torba_10 from "../images/torby_papierowe/ucho_320_170_450.png";
import torba_11 from "../images/torby_papierowe/uchwyt_plaski_320_170_290.png";
import torba_12 from "../images/torby_papierowe/arsen_260_170_330.png";
import torba_13 from "../images/torby_papierowe/cateringowa.png";
import torba_14 from "../images/torby_papierowe/torba_z_nadrukiem.png";

export default function TorbyPapieroweUcho() {
  const [show, setShow] = useState(false);
  const [image_to_display, set_image_to_display] = useState(torba_1);
  const handleShow = (image_to_set) => {
    set_image_to_display(image_to_set);
    setShow(true);
  };
  const handleClose = () => setShow(false);

  const products = [
    {
      id: 1,
      name: "Torba papierowa mała",
      width: 80,
      length: 180,
      height: 225,
      color: "Brązowy",
      amount: "25 sztuk",
      image: torba_1,
    },
    {
      id: 2,
      name: "Torba papierowa mała",
      width: 80,
      length: 180,
      height: 225,
      color: "Biały",
      amount: "25 sztuk",
      image: torba_2,
    },
    {
      id: 3,
      name: "Torba papierowa średnia",
      width: 100,
      length: 240,
      height: 320,
      color: "Brązowy",
      amount: "25 sztuk",
      image: torba_3,
    },
    {
      id: 4,
      name: "Torba papierowa średnia",
      width: 100,
      length: 240,
      height: 320,
      color: "Biały",
      amount: "25 sztuk",
      image: torba_4,
    },
    {
      id: 5,
      name: "Torba papierowa duża",
      width: 170,
      length: 300,
      height: 440,
      color: "Brązowy",
      amount: "25 sztuk",
      image: torba_5,
    },
    {
      id: 6,
      name: "Torba papierowa duża",
      width: 170,
      length: 300,
      height: 440,
      color: "Biały",
      amount: "25 sztuk",
      image: torba_6,
    },
    {
      id: 7,
      name: "Torba papierowa giga",
      width: 360,
      length: 330,
      height: 320,
      color: "Brązowy",
      amount: "100 sztuk",
      image: torba_7,
    },
    {
      id: 8,
      name: "Torba papierowa mega",
      width: 500,
      length: 180,
      height: 390,
      color: "Brązowy",
      amount: "100 sztuk",
      image: torba_8,
    },
    {
      id: 9,
      name: "Torba papierowa łomża",
      width: 220,
      length: 320,
      height: 245,
      color: "Brązowy",
      amount: "250 sztuk",
      image: torba_9,
    },
    {
      id: 10,
      name: "Torba papierowa ucho",
      width: 170,
      length: 320,
      height: 450,
      color: "Brązowy",
      amount: "100 sztuk",
      image: torba_10,
    },
    {
      id: 11,
      name: "Torba papierowa uchwyt płaski",
      width: 170,
      length: 320,
      height: 290,
      color: "Brązowy",
      amount: "100 sztuk",
      image: torba_11,
    },
    {
      id: 12,
      name: "Torba papierowa arsen",
      width: 170,
      length: 260,
      height: 330,
      color: "Brązowy",
      amount: "200 sztuk",
      image: torba_12,
    },
    {
      id: 13,
      name: "Torba papierowa cateringowa",
      width: 170,
      length: 300,
      height: 340,
      color: "Brązowy",
      amount: "100 sztuk",
      image: torba_13,
    },
    {
      id: 14,
      name: "Torba papierowa z nadrukiem",
      width: 320,
      length: 170,
      height: 290,
      color: "Nadruk",
      amount: "1000 sztuk",
      image: torba_14,
    },
  ];

  const [filtered_products, set_filtered_products] = useState(products);

  const map_products = (products_to_map) => {
    return products_to_map.map((product) => (
      <Card key={product.id} style={{ width: "18rem", margin: 20 }}>
        <Button
          variant="image"
          onClick={(e) => handleShow(product.image)}
          style={{ padding: 0 }}
        >
          <Card.Img
            variant="top"
            style={{ marginTop: 10, width: "100%", height: "100%" }}
            src={product.image}
            alt="torba papierowa"
          />
        </Button>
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
            <b>Pakowane po:</b> {product.amount}
          </Card.Text>
          {/* <Button variant="primary">Go somewhere</Button> */}
        </Card.Body>
      </Card>
    ));
  };

  const [list_of_products, set_list_of_products] = useState(
    map_products(products)
  );

  const sort = (e) => {
    const option = document.getElementById("select_sort").value;

    var sorted_products;

    if (option === "2") {
      sorted_products = filtered_products.sort((p1, p2) =>
        p1.width >= p2.width ? 1 : -1
      );
    } else if (option === "3") {
      sorted_products = filtered_products.sort((p1, p2) =>
        p1.width >= p2.width ? -1 : 1
      );
    } else if (option === "4") {
      sorted_products = filtered_products.sort((p1, p2) =>
        p1.length >= p2.length ? 1 : -1
      );
    } else if (option === "5") {
      sorted_products = filtered_products.sort((p1, p2) =>
        p1.length >= p2.length ? -1 : 1
      );
    } else if (option === "6") {
      sorted_products = filtered_products.sort((p1, p2) =>
        p1.height >= p2.height ? 1 : -1
      );
    } else if (option === "7") {
      sorted_products = filtered_products.sort((p1, p2) =>
        p1.height >= p2.height ? -1 : 1
      );
    } else if (option === "1") {
      sorted_products = filtered_products.sort((p1, p2) =>
        p1.id >= p2.id ? 1 : -1
      );
    }

    set_list_of_products(map_products(sorted_products));
  };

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
    const color = document.getElementById("form_color").value;

    // console.log("min_width: " + min_width);
    // console.log("max_width: " + max_width);
    // console.log("min_length: " + min_length);
    // console.log("max_length: " + max_length);
    // console.log("min_height: " + min_height);
    // console.log("max_height: " + max_height);
    // console.log("color: " + color);

    var p = products.filter(
      (product) =>
        product.color.includes(color) &&
        (min_height === "" || product.height >= min_height) &&
        (max_height === "" || product.height <= max_height) &&
        (min_length === "" || product.length >= min_length) &&
        (max_length === "" || product.length <= max_length) &&
        (min_width === "" || product.width >= min_width) &&
        (max_width === "" || product.width <= max_width)
    );

    set_filtered_products(p);
    set_list_of_products(map_products(p));
  };

  return (
    <div className="col container_column">
      <Helmet>
        <title>
          Torby papierowe z uchem - Hurtownia Opakowań Henryk Klimowicz
        </title>
        <meta
          name="description"
          content="Przeglądaj torby papierowe z uchem na zakupy dostępne w naszej ofercie. Różne rozmiary oraz kolory."
        />
        <link rel="canonical" href="/torby_papierowe_z_uchem" />
      </Helmet>

      <ProductHeader product_name="Torby papierowe z uchem"></ProductHeader>

      <div className="row asd">
        <Accordion>
          <Accordion.Item eventKey="0">
            <Accordion.Header>Filtruj produkty</Accordion.Header>
            <Accordion.Body style={{ "margin-top": 20 }}>
              <div className="row asd">
                <Accordion>
                  <Accordion.Item eventKey="0">
                    <Accordion.Header>Filtruj produkty</Accordion.Header>
                    <Accordion.Body style={{ "margin-top": 20 }}>
                      <div className="row">
                        <div className="col-md-2">
                          <InputGroup
                            className="mb-3"
                            onChange={(e) => filter(e)}
                          >
                            <InputGroup.Text>Długość min.</InputGroup.Text>
                            <Form.Control
                              id="form_min_length"
                              aria-label="min_length"
                            />
                          </InputGroup>
                        </div>

                        <div className="col-md-2">
                          <InputGroup
                            className="mb-3"
                            onChange={(e) => filter(e)}
                          >
                            <InputGroup.Text>Szerokość min.</InputGroup.Text>
                            <Form.Control
                              id="form_min_width"
                              aria-label="min_width"
                            />
                          </InputGroup>
                        </div>

                        <div className="col-md-2">
                          <InputGroup
                            className="mb-3"
                            onChange={(e) => filter(e)}
                          >
                            <InputGroup.Text>Wysokość min.</InputGroup.Text>
                            <Form.Control
                              id="form_min_height"
                              aria-label="min_height"
                            />
                          </InputGroup>
                        </div>

                        <div className="col-md-2">
                          <InputGroup className="mb-3">
                            <InputGroup.Text>Kolor</InputGroup.Text>
                            <Form.Select
                              id="form_color"
                              aria-label="color_select"
                              onChange={(e) => filter(e)}
                            >
                              <option value="">Wszystko</option>
                              <option value="Brązowy">Brązowy</option>
                              <option value="Biały">Biały</option>
                              <option value="Nadruk">Nadruk</option>
                            </Form.Select>
                          </InputGroup>
                        </div>

                        <div className="col-md-3">
                          <InputGroup className="mb-3">
                            <InputGroup.Text>Sortowanie</InputGroup.Text>
                            <Form.Select
                              id="select_sort"
                              onChange={(e) => sort(e)}
                            >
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

                      <div className="row">
                        <div className="col-md-2">
                          <InputGroup
                            className="mb-3"
                            onChange={(e) => filter(e)}
                          >
                            <InputGroup.Text>Długość max.</InputGroup.Text>
                            <Form.Control
                              id="form_max_length"
                              aria-label="max_length"
                            />
                          </InputGroup>
                        </div>

                        <div className="col-md-2">
                          <InputGroup
                            className="mb-3"
                            onChange={(e) => filter(e)}
                          >
                            <InputGroup.Text>Szerokość max.</InputGroup.Text>
                            <Form.Control
                              id="form_max_width"
                              aria-label="max_width"
                            />
                          </InputGroup>
                        </div>

                        <div className="col-md-2">
                          <InputGroup
                            className="mb-3"
                            onChange={(e) => filter(e)}
                          >
                            <InputGroup.Text>Wysokość max.</InputGroup.Text>
                            <Form.Control
                              id="form_max_height"
                              aria-label="max_height"
                            />
                          </InputGroup>
                        </div>
                      </div>
                    </Accordion.Body>
                  </Accordion.Item>
                </Accordion>
              </div>
            </Accordion.Body>
          </Accordion.Item>
        </Accordion>
      </div>

      <div className="row justify-content-center">{list_of_products}</div>

      <Modal show={show} onHide={handleClose} centered size="xl">
        <img src={image_to_display} className="img-fluid" alt="wzór" />
      </Modal>
    </div>
  );
}
