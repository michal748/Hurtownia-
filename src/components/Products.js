import React from 'react';
import { Container, Alert } from 'react-bootstrap';
import { Link } from "react-router-dom";

import torba_papierowa_z_uchem from "../images/torby_papierowe/uchwyt_plaski_320_170_290.png";
import bagietka from "../images/torebki_papierowe/bagietka_270_120_50.jpg"
import torebka_krzyzowa from "../images/torebki_krzyzowe/torebka_krzyzowa.jpg"
import karton_transportowy from "../images/kartony_transportowe/karton_transportowy_25_15_8.jpeg";
import patera_aluminiowa from "../images/tace_kateringowe/patera_aluminiowa.jpg";

import { Helmet } from 'react-helmet';

export default function Products() {
    return (
        <Container>

            <Helmet>
                <title>Produkty - Hurtownia Opakowań Henryk Klimowicz</title>
                <meta name="description" content="Zobacz nasze produkty: torby i torebki papierowe, opakowania jednorazowe, sztućce plastikowe, serwetki." />
                <link rel="canonical" href="/produkty" />
            </Helmet>

            <div className='row'>
                <Alert variant="danger">
                    <p>Strona obecnie znajduje się w przebudowie.</p>
                    <p>Wszystkie produkty staramy się umieszczać poniżej tak szybko jak tylko możemy</p>
                    <p>Zapraszamy do zakładki 'Kontakt'.</p>
                </Alert>
            </div>

            <div className="row justify-content-center p-4">

                <div className="col-md-auto img">
                    <Link to={"/torby_papierowe_z_uchem"}>
                        <div className="row">
                            <img src={torba_papierowa_z_uchem} width="200" height="200" className="my-class" alt="torba papierowa z uchem" />
                        </div>
                    </Link>

                    <Link to={"/torby_papierowe_z_uchem"} className="subnav_link">
                        <div className="row justify-content-center text-center contact-info">
                            Torby papierowe <br /> z uchem
                        </div>
                    </Link>
                </div>

                <div className="col-md-auto img">
                    <Link to={"/torebki_papierowe"}>
                        <div className="row">
                            <img src={bagietka} width="200" height="200" className="my-class" alt="torebka papierowa" />
                        </div>
                    </Link>

                    <Link to={"/torebki_papierowe"} className="subnav_link">
                        <div className="row justify-content-center text-center contact-info">
                            Torebki papierowe
                        </div>
                    </Link>
                </div>

                <div className="col-md-auto img">
                    <Link to={"/torebki_krzyzowe"}>
                        <div className="row">
                            <img src={torebka_krzyzowa} width="200" height="200" className="my-class" alt="torebka papierowa" />
                        </div>
                    </Link>

                    <Link to={"/torebki_krzyzowe"} className="subnav_link">
                        <div className="row justify-content-center text-center contact-info">
                            Torebki krzyżowe
                        </div>
                    </Link>
                </div>

                <div className="col-md-auto img">
                    <Link to={"/kartony_transportowe"}>
                        <div className="row">
                            <img src={karton_transportowy} width="200" height="200" className="my-class" alt="karton transportowy" />
                        </div>
                    </Link>

                    <Link to={"/kartony_transportowe"} className="subnav_link">
                        <div className="row justify-content-center text-center contact-info">
                            Kartony transportowe
                        </div>
                    </Link>
                </div>

                <div className="col-md-auto img">
                    <Link to={"/tace_kateringowe"}>
                        <div className="row">
                            <img src={patera_aluminiowa} width="200" height="200" className="my-class" alt="taca kateringowa" />
                        </div>
                    </Link>

                    <Link to={"/tace_kateringowe"} className="subnav_link">
                        <div className="row justify-content-center text-center contact-info">
                            Tace kateringowe
                        </div>
                    </Link>
                </div>

            </div >


        </Container >
    )
}