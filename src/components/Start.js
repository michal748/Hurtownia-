import Slides from "./Slides"
import Container from 'react-bootstrap/Container';
import { Button } from 'react-bootstrap'
import Alert from 'react-bootstrap/Alert';
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet";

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
                            Sprawdź naszą pełną ofertę klikając w przycisk poniżej.
                        </p>
                    </Alert>
                </div>

            </div>

            <div className="row p-4">

                <div className="col justify-content-center text-center">
                    <Link to={"/produkty"} className="subnav_link">
                        <Button variant="warning" size="lg">Zobacz pełną ofertę</Button>
                    </Link>
                </div>
            </div>


        </Container>
    )
}