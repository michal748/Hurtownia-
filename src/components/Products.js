import React from 'react';
import { Container, Alert } from 'react-bootstrap';
import { Link } from "react-router-dom";

import torba_papierowa_z_uchem from "../images/torby_papierowe/uchwyt_plaski_320_170_290.png";
import bagietka from "../images/torebki_papierowe/bagietka_270_120_50.jpg"
import torebka_krzyzowa from "../images/torebki_krzyzowe/torebka_krzyzowa.jpg"
import karton_transportowy from "../images/kartony_transportowe/karton_transportowy_25_15_8.jpeg";
import patera_aluminiowa from "../images/tace_kateringowe/patera_aluminiowa.jpg";
import pojemnik_nd from "../images/pojemniki_do_zgrzewu/pojemnik_nd.jpg"
import folia_pod_zgrzew from "../images/pojemniki_do_zgrzewu/folia_pod_zgrzew.jpeg"
import menubox_nd from "../images/pojemniki_styropianowe/menubox_nd.png"
import zaupa_500 from "../images/zupy/zupa_500.jpg"
import kubek_papierowy_kraft from "../images/kubki_papierowe/kubek.jpg"
import kraft from "../images/pojemniki_kraft/kraft.jpg"
import chinet_23 from "../images/talerze/chinet_23.jpg"
import zloty_krazek from "../images/podklady_pod_tort/zloty_krazek.jpeg"
import pizza from "../images/pizza/pizza.jpg"
import folia_stretch_czarna from "../images/opakowania_przemyslowe/folia_stretch_czarna.jpg"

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
                            <img src={torba_papierowa_z_uchem} width="150" height="150" className="my-class" alt="torba papierowa z uchem" />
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
                            <img src={bagietka} width="150" height="150" className="my-class" alt="torebka papierowa" />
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
                            <img src={torebka_krzyzowa} width="150" height="150" className="my-class" alt="torebka papierowa" />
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
                            <img src={karton_transportowy} width="150" height="150" className="my-class" alt="karton transportowy" />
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
                            <img src={patera_aluminiowa} width="150" height="150" className="my-class" alt="taca kateringowa" />
                        </div>
                    </Link>

                    <Link to={"/tace_kateringowe"} className="subnav_link">
                        <div className="row justify-content-center text-center contact-info">
                            Tace kateringowe
                        </div>
                    </Link>
                </div>

                <div className="col-md-auto img">
                    <Link to={"/pojemniki_pod_zgrzew"}>
                        <div className="row">
                            <img src={pojemnik_nd} width="150" height="150" className="my-class" alt="pojemnik pod zgrzew" />
                        </div>
                    </Link>

                    <Link to={"/pojemniki_pod_zgrzew"} className="subnav_link">
                        <div className="row justify-content-center text-center contact-info">
                            Pojemniki pod zgrzew, <br /> przykrywki, folie
                        </div>
                    </Link>
                </div>

                <div className="col-md-auto img">
                    <Link to={"/pojemniki_okragle_pod_zgrzew"}>
                        <div className="row">
                            <img src={zaupa_500} width="150" height="150" className="my-class" alt="pojemnik pod zgrzew" />
                        </div>
                    </Link>

                    <Link to={"/pojemniki_okragle_pod_zgrzew"} className="subnav_link">
                        <div className="row justify-content-center text-center contact-info">
                            Pojemniki <br /> okrągłe
                        </div>
                    </Link>
                </div>

                <div className="col-md-auto img">
                    <Link to={"/przykrycia_do_pojemnikow_pod_zgrzew"}>
                        <div className="row">
                            <img src={folia_pod_zgrzew} width="150" height="150" className="my-class" alt="pojemnik pod zgrzew" />
                        </div>
                    </Link>

                    <Link to={"/przykrycia_do_pojemnikow_pod_zgrzew"} className="subnav_link">
                        <div className="row justify-content-center text-center contact-info">
                            Przykrycia do pojemników <br /> pod zgrzew
                        </div>
                    </Link>
                </div>

                <div className="col-md-auto img">
                    <Link to={"/pojemniki_styropianowe"}>
                        <div className="row">
                            <img src={menubox_nd} width="150" height="150" className="my-class" alt="pojemnik pod zgrzew" />
                        </div>
                    </Link>

                    <Link to={"/pojemniki_styropianowe"} className="subnav_link">
                        <div className="row justify-content-center text-center contact-info">
                            Pojemniki <br /> obiadowe
                        </div>
                    </Link>
                </div>

                <div className="col-md-auto img">
                    <Link to={"/kubeczki_papierowe"}>
                        <div className="row">
                            <img src={kubek_papierowy_kraft} width="150" height="150" className="my-class" alt="pojemnik pod zgrzew" />
                        </div>
                    </Link>

                    <Link to={"/kubeczki_papierowe"} className="subnav_link">
                        <div className="row justify-content-center text-center contact-info">
                            Kubeczki papierowe <br /> przykrywki, owijki
                        </div>
                    </Link>
                </div>

                <div className="col-md-auto img">
                    <Link to={"/pojemniki_kraft"}>
                        <div className="row">
                            <img src={kraft} width="150" height="150" className="my-class" alt="pojemnik pod zgrzew" />
                        </div>
                    </Link>

                    <Link to={"/pojemniki_kraft"} className="subnav_link">
                        <div className="row justify-content-center text-center contact-info">
                            Pojemniki kraft
                        </div>
                    </Link>
                </div>

                <div className="col-md-auto img">
                    <Link to={"/talerze"}>
                        <div c lassName="row">
                            <img src={chinet_23} width="150" height="150" className="my-class" alt="pojemnik pod zgrzew" />
                        </div>
                    </Link>

                    <Link to={"/talerze"} className="subnav_link">
                        <div className="row justify-content-center text-center contact-info">
                            Talerze i tacki
                        </div>
                    </Link>
                </div>

                <div className="col-md-auto img">
                    <Link to={"/podklady_pod_tort"}>
                        <div c lassName="row">
                            <img src={zloty_krazek} width="180" height="150" className="my-class" alt="pojemnik pod zgrzew" />
                        </div>
                    </Link>

                    <Link to={"/podklady_pod_tort"} className="subnav_link">
                        <div className="row justify-content-center text-center contact-info">
                            Podkłady pod tort
                        </div>
                    </Link>
                </div>

                <div className="col-md-auto img">
                    <Link to={"/pizza"}>
                        <div c lassName="row">
                            <img src={pizza} width="180" height="150" className="my-class" alt="piza" />
                        </div>
                    </Link>

                    <Link to={"/pizza"} className="subnav_link">
                        <div className="row justify-content-center text-center contact-info">
                            Kartony na pizze
                        </div>
                    </Link>
                </div>

                <div className="col-md-auto img">
                    <Link to={"/opakowania_przemyslowe"}>
                        <div c lassName="row">
                            <img src={folia_stretch_czarna} width="230" height="180" className="my-class" alt="folia stretch czarna" />
                        </div>
                    </Link>

                    <Link to={"/opakowania_przemyslowe"} className="subnav_link">
                        <div className="row justify-content-center text-center contact-info">
                            Opakowania przemysłowe
                        </div>
                    </Link>
                </div>

            </div >


        </Container >
    )
}