import Slides from "./Slides"
import Container from 'react-bootstrap/Container';
import { Button } from 'react-bootstrap'
import Alert from 'react-bootstrap/Alert';
import { Link, Navigate, Redirect } from "react-router-dom";
import { FaTruck, FaMedal } from 'react-icons/fa'
import { GiEcology } from 'react-icons/gi'
import { Helmet } from "react-helmet";
import AdvertismentCard from "./AdvertismentCard.js";
import pojemnik_nd from "../images/pojemniki_do_zgrzewu/pn.jpg"
import SingleProduct from './SingleProduct.js';
import Nav from 'react-bootstrap/Nav';
import Card from 'react-bootstrap/Card';
import kraft_1000 from "../images/pojemniki_kraft/kraft_1000.jpg"
import torba_2 from "../images/torby_papierowe/tp.png";

import '../index.css'

export default function Start() {
    return (
        <Container>

            <Helmet>
                <title>Strona główna - Hurtownia Opakowań Henryk Klimowicz</title>
                <meta name="description" content="Hurtownia Opakowań zajmująca się sprzedażą opakowań jednorazowych takich jak torby papierowe i pojemniki. Zaopatrujemy punkty gastronomiczne oraz lokale usługowe." />
                <link rel="canonical" href="/start" />
            </Helmet>

            <div className="row mt-3">
                <Slides />
            </div>

            <div style={{ marginTop: 30 }} className="row p-4">
                <AdvertismentCard title="Darmowa dostawa" description="Zamówione towary dowozimy za darmo" user_icon={<FaTruck style={{ color: '#0275d8', fontSize: '25px' }} />}></AdvertismentCard>
                <AdvertismentCard title="Ekologiczne opakowania" description="W ofercie posiadamy produkty ekologiczne" user_icon={<GiEcology style={{ color: '#0275d8', fontSize: '25px' }} />}></AdvertismentCard>
                <AdvertismentCard title="Wysoka jakość" description="Sprzedajemy asortyment najwyższej jakości." user_icon={<FaMedal style={{ color: '#0275d8', fontSize: '25px' }} />}></AdvertismentCard>

            </div>

            <div className="row p-4">
                <Alert variant="light" className="text-center contact-info">
                    <Alert.Heading>Kilka słów o nas</Alert.Heading>
                    <hr style={{ border: "1px solid #0275d8" }} />
                    <p>Jesteśmy hurtownią opakowań będącą na rynku już od ponad 25 lat. Zajmujemy się sprzedażą artykułów gastronomicznych oraz opakowaniowych.
                        Zaopatrujemy lokale takie jak pizzerie, restauracje, piekarnie, slepy mięsne oraz większe przedsiębiorstwa handlowo-usługowe.
                        Zachęcamy do zapoznania się z naszą ofertą a także do bezpośredniego kontatku z naszą siedzibą. Jesteśmy pewni, że sprostamy oczekiwaniom każdego klienta.
                    </p>
                </Alert>
            </div>

            <div className="row p-4 justify-content-center text-center" style={{ marginTop: "-50px" }}>
                <h1>Polecane produkty</h1>
                <Card style={{ width: '18rem', margin: "40px" }}>
                    <Button variant="image" style={{ padding: 0 }}>
                        <Card.Img className="c_image" variant="top" src={pojemnik_nd} alt="Pojemnik pod zgrzew" />
                    </Button>
                    <Card.Body>
                        <Card.Title>Pojemnik do zgrzewu</Card.Title>
                        <hr style={{ border: "1px solid #0275d8" }} />
                        <Card.Text>
                            <b>Długość:</b> 227 mm
                            <br />
                            <b>Szerokość:</b> 178 mm
                            <br />
                            <b>Wysokość:</b> 50 mm
                            <br />
                            <b>Materiał:</b> PP
                            <br />
                            <b>Liczba komór:</b> 1
                        </Card.Text>
                        {/* <Button variant="primary">Zobacz podobne</Button> */}
                    </Card.Body>
                </Card>

                <Card style={{ width: '18rem', margin: "40px" }}>
                    <Button variant="image">
                        <Card.Img className="c_image" variant="top" src={kraft_1000} alt="Kraft" />
                    </Button>
                    <Card.Body>
                        <Card.Title>Miseczka sałatkowa kraft</Card.Title>
                        <hr style={{ border: "1px solid #0275d8" }} />
                        <Card.Text>
                            <b>Pojemność:</b> 1000 ml
                            <br />
                            <b>Średnica górna:</b> ∅149
                            <br />
                            <b>Wysokość:</b> 78 mm
                            <br />
                            <b>Materiał:</b> papier + PE
                            <br />
                            <b>Kolor:</b> Brązowy
                        </Card.Text>
                        {/* <Button variant="primary">Zobacz podobne</Button> */}
                    </Card.Body>
                </Card>

                <Card style={{ width: '18rem', margin: "40px" }}>
                    <Button variant="image">
                        <Card.Img className="c_image" variant="top" src={torba_2} alt="Torba papierowa" />
                    </Button>
                    <Card.Body>
                        <Card.Title>Torba papierowa</Card.Title>
                        <hr style={{ border: "1px solid #0275d8" }} />
                        <Card.Text>
                            <b>Długość:</b> 180 mm
                            <br />
                            <b>Szerokość:</b> 80 mm
                            <br />
                            <b>Wysokość:</b> 225 mm
                            <br />
                            <b>Kolor:</b> Biały
                            <br />
                            <b>Pakowane po:</b> 25 sztuk
                        </Card.Text>
                        {/* <Button variant="primary">Zobacz podobne</Button> */}
                    </Card.Body>
                </Card>


            </div >



            {/* <div className="row p-4">
                <div className="col">
                    <Alert variant="warning" className="text-center contact-info">
                        <Alert.Heading>Nasza oferta</Alert.Heading>
                        <hr />
                        <p>
                            Nasz asortyment składa się głównie z opakowań jednorazowych takich jak sztućce plastikowe, serwetki, kubeczki papierowe, czy opakowania obiadowe.
                            Ponadto w ofercie posiadamy torby papierowe, pojemniki na sos, kartony do pizzy, opakowania na torty a także folie bąbelkową, tekturę falistą oraz wiele innych.
                            Sprawdź naszą pełną ofertę klikając w przycisk poniżej.
                        </p>
                    </Alert>
                </div>

            </div> */}

        </Container >
    )
}