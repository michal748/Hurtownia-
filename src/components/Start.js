import Slides from "./Slides"
import Container from 'react-bootstrap/Container';
import { Button } from 'react-bootstrap'
import Alert from 'react-bootstrap/Alert';
import { Link } from "react-router-dom";
import wzor_torba from "../images/torby_papierowe/uchwyt_plaski_320_170_290.png";
import wzor_serwetki from "../images/wzory/wzor_serwetki.jpeg";
import wzor_zgrzew from "../images/wzory/wzor_zgrzew.jpeg";
import wzor_kubeczki from "../images/wzory/wzor_kubeczki.jpeg";
import wzor_plyn from "../images/wzory/wzor_plyn.jpeg";
import wzor_kraft from "../images/wzory/wzor_kraft.jpeg";
import { Helmet } from "react-helmet";
import slides_style from '../css/slides_style.css'
import Products from './Products.js'
import torba_papierowa_z_uchem from "../images/torby_papierowe/uchwyt_plaski_320_170_290.png";
import bagietka from "../images/torebki_papierowe/bagietka_270_120_50.jpg"

export default function Start() {
    return (
        <Container>

            <Helmet>
                <title>Strona główna - Hurtownia Opakowań Henryk Klimowicz</title>
                <meta name="description" content="Hurtownia Opakowań zajmująca się sprzedażą opakowań jednorazowych takich jak torby papierowe i pojemniki. Zaopatrujemy punkty gastronomiczne oraz lokale usługowe." />
                <link rel="canonical" href="/start" />
            </Helmet>

            <div className="row">
                <Slides />
            </div>

            <div className="row p-4">
                <Alert className="text-center contact-info">
                    <Alert.Heading>Kilka słów o nas :)</Alert.Heading>
                    <hr />
                    <p>Jesteśmy hurtownią opakowań będącą na rynku już od ponad 25 lat. Zajmujemy się sprzedażą artykułów gastronomicznych oraz opakowaniowych.
                        Zaopatrujemy lokale takie jak pizzerie, restauracje, piekarnie, slepy mięse oraz większe przedsiębiorstwa handlowo-usługowe.
                        Zachęcamy do zapoznania się z naszą ofertą a także do bezpośredniego kontatku z naszą siedzibą. Jesteśmy pewni, że sprostamy oczekiwaniom każdego klienta.
                    </p>
                </Alert>
            </div>

            <div className="row p-4">
                <div className="col">
                    <Alert variant="warning" className="text-center contact-info">
                        <Alert.Heading>Nasza oferta</Alert.Heading>
                        <hr />
                        <p>
                            Nasz asortyment skałada się głównie z opakowań jednorazowych takich jak sztuśce plastikowe, serwetki, kubeczki papierowe, czy opakowania obiadowe.
                            Ponadto w ofercie posiadamy torby papierowe, pojemniki na sos, kartony do pizzy, opakowania na torty a także folie bąbelkową, tekturę falistą oraz wiele innych.
                            Sprawdź naszą pełną ofertę klikając w przycisk obok.
                        </p>
                    </Alert>
                </div>

                <div className="col justify-content-center text-center">
                    <div className="row justify-content-center p-4">

                        <div className="col-md-auto">
                            <Link to={"/torby_papierowe_z_uchem"}>
                                <div className="row">
                                    <img src={torba_papierowa_z_uchem} width="150" height="150" className="my-class img" alt="torba papierowa z uchem" />
                                </div>
                            </Link>

                            <Link to={"/torby_papierowe_z_uchem"} className="subnav_link">
                                <div className="row justify-content-center text-center contact-info">
                                    Torby papierowe <br /> z uchem
                                </div>
                            </Link>
                        </div>

                        <div className="col-md-auto">
                            <Link to={"/torebki_papierowe"}>
                                <div className="row">
                                    <img src={bagietka} width="150" height="150" className="my-class img" alt="torebka papierowa" />
                                </div>
                            </Link>

                            <Link to={"/torebki_papierowe"} className="subnav_link">
                                <div className="row justify-content-center text-center contact-info">
                                    Torebki papierowe
                                </div>
                            </Link>
                        </div>

                    </div >

                    <Link to={"/produkty"} className="subnav_link">
                        <Button variant="warning" size="lg">Zobacz pełną ofertę</Button>
                    </Link>
                </div>
            </div>


        </Container>
    )
}