import React from 'react';
import { Container, Alert } from 'react-bootstrap';
import { Link } from "react-router-dom";

import torba_papierowa_z_uchem from "../images/torby_papierowe/uchwyt_plaski_320_170_290.png";
import bagietka from "../images/torebki_papierowe/bagietka_270_120_50.jpg"
import torebka_krzyzowa from "../images/torebki_krzyzowe/torebka_krzyzowa.jpg"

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

                <div className="col-md-auto">
                    <Link to={"/torby_papierowe_z_uchem"}>
                        <div className="row">
                            <img src={torba_papierowa_z_uchem} width="200" height="200" className="my-class img" alt="torba papierowa z uchem" />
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
                            <img src={bagietka} width="200" height="200" className="my-class img" alt="torebka papierowa" />
                        </div>
                    </Link>

                    <Link to={"/torebki_papierowe"} className="subnav_link">
                        <div className="row justify-content-center text-center contact-info">
                            Torebki papierowe
                        </div>
                    </Link>
                </div>

                <div className="col-md-auto">
                    <Link to={"/torebki_krzyzowe"}>
                        <div className="row">
                            <img src={torebka_krzyzowa} width="200" height="200" className="my-class img" alt="torebka papierowa" />
                        </div>
                    </Link>

                    <Link to={"/torebki_krzyzowe"} className="subnav_link">
                        <div className="row justify-content-center text-center contact-info">
                            Torebki krzyżowe
                        </div>
                    </Link>
                </div>

            </div >


        </Container >
    )
}