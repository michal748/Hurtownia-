import React from "react";
import { Container, Alert } from "react-bootstrap";
import { Link } from "react-router-dom";

import torba_papierowa_z_uchem from "../images/torby_papierowe/uchwyt_plaski_320_170_290.png";
import bagietka from "../images/torebki_papierowe/bagietka_270_120_50.jpg";
import torebka_krzyzowa from "../images/torebki_krzyzowe/torebka_krzyzowa.jpg";
import karton_transportowy from "../images/kartony_transportowe/karton_transportowy_25_15_8.jpeg";
import patera_aluminiowa from "../images/tace_kateringowe/patera_aluminiowa.jpg";
import pojemnik_nd from "../images/pojemniki_do_zgrzewu/pojemnik_nd.jpg";
import folia_pod_zgrzew from "../images/pojemniki_do_zgrzewu/folia_pod_zgrzew.jpeg";
import menubox_nd from "../images/pojemniki_styropianowe/menubox_nd.png";
import zaupa_500 from "../images/zupy/zupka_500.jpg";
import kubek_papierowy_kraft from "../images/kubki_papierowe/kubek.jpg";
import kraft from "../images/pojemniki_kraft/kraft.jpg";
import chinet_23 from "../images/talerze/chinet_23.jpg";
import zloty_krazek from "../images/podklady_pod_tort/zloty_krazek.jpeg";
import pizza from "../images/pizza/pizza.jpg";
import folia_stretch_czarna from "../images/opakowania_przemyslowe/folia_stretch_czarna.jpg";
import SingleProduct from "./SingleProduct.js";
import wiaderko from "../images/wiaderka/wiaderko_1l.jpg";
import f80 from "../images/pojemniczki/f80.jpg";
import tort from "../images/pudelka_na_torty/tort.jpg";
import R59 from "../images/foremki_aluminiowe/R59.jpg";
import salatka_diament from "../images/pojemniki_salatkowe/salatka_diament.jpg";
import pape from "../images/torebki_prozniowe/pape.jpg";
import nitryle_niebieskie from "../images/rekawiczki/nitryle_niebieskie.jpg";
import reklamowka from "../images/reklamowki/zolta.jpg";
import serwetka from "../images/serwetki/czerwona.jpg";
import miseczka_chinet from "../images/miseczki/miseczka_chinet.jpg";
import podajnik_zz from "../images/art_gospodarcze/podajnik_zz.png";
import fartuch_fizelinowy from "../images/odziez/fartuch_fizelinowy.jpg";
import ajax5l from "../images/chemia_gospodarcza/ajax5l.jpg";
import sus1 from "../images/pudelka_sus/sus1.png";
import mop_gosia from "../images/sprzatanie/mop_gosia.jpg";
import maxi_makulatura from "../images/reczniki/maxi_makulatura.jpg";
import karton_klapowy from "../images/kartony_klapowe/karton_klapowy.jpg";
import hamburger_gigant from "../images/opakowania_na_zywnosc/hamburger_gigant.jpg";
import kubek_pet from "../images/shake/pet.jpg";
import woreczek_celofanowy from "../images/woreczki_celofonowe/woreczek_celofanowy.jpg";
import tasma_smart from "../images/tasmy/tasmasmart_brazowa.jpg";
import wypelniacz_kartonowy from "../images/wypełniacze/wypelniacz_kartonowy.jpg";
import { Helmet } from "react-helmet";

const productsList = [
  {
    link: "/torby-papierowe-z-uchem",
    image: torba_papierowa_z_uchem,
    description: "Torby papierowe z uchem",
  },
  {
    link: "/torebki-papierowe",
    image: bagietka,
    description: "Torebki papierowe",
  },
  {
    link: "/torebki-krzyzowe",
    image: torebka_krzyzowa,
    description: "Torebki krzyżowe",
  },
  {
    link: "/kartony-transportowe",
    image: karton_transportowy,
    description: "Kartony transportowe",
  },
  {
    link: "/tace-kateringowe",
    image: patera_aluminiowa,
    description: "Tace kateringowe",
  },
  {
    link: "/pojemniki-pod-zgrzew",
    image: pojemnik_nd,
    description: "Pojemniki pod zgrzew, przykrywki, folie",
  },
  {
    link: "/pojemniki-okragle-pod-zgrzew",
    image: zaupa_500,
    description: "Pojemniki okrągłe",
  },
  {
    link: "/przykrycia-do-pojemnikow-pod-zgrzew",
    image: folia_pod_zgrzew,
    description: "Przykrycia do pojemników pod zgrzew",
  },
  {
    link: "/pojemniki-styropianowe",
    image: menubox_nd,
    description: "Pojemniki obiadowe",
  },
  {
    link: "/kubeczki-papierowe",
    image: kubek_papierowy_kraft,
    description: "Kubeczki papierowe przykrywki, owijki",
  },
  {
    link: "/pojemniki-kraft",
    image: kraft,
    description: "Pojemniki kraft",
  },
  {
    link: "/talerze",
    image: chinet_23,
    description: "Talerze i tacki",
  },
  {
    link: "/podklady-pod-tort",
    image: zloty_krazek,
    description: "Podkłady pod tort",
  },
  {
    link: "/pizza",
    image: pizza,
    description: "Kartony na pizze",
  },
  {
    link: "/opakowania-przemyslowe",
    image: folia_stretch_czarna,
    description: "Opakowania przemysłowe",
  },
  {
    link: "/wiaderka",
    image: wiaderko,
    description: "Wiaderka do żywności",
  },
  {
    link: "/pojemniki-cukiernicze",
    image: f80,
    description: "Pojemniki cukiernicze",
  },
  {
    link: "/pudelka-na-torty",
    image: tort,
    description: "Pudelka na torty",
  },
  {
    link: "/foremki-aluminiowe",
    image: R59,
    description: "Foremki aluminiowe",
  },
  {
    link: "/pojemniki-salatkowe",
    image: salatka_diament,
    description: "Pojemniki sałatkowe",
  },
  {
    link: "/torebki-prozniowe",
    image: pape,
    description: "Torebki próżniowe",
  },
  {
    link: "/rekawiczki",
    image: nitryle_niebieskie,
    description: "Rękawiczki",
  },
  {
    link: "/reklamowki-foliowe",
    image: reklamowka,
    description: "Reklamówki foliowe",
  },
  {
    link: "/serwetki",
    image: serwetka,
    description: "Serwetki",
  },
  {
    link: "/miseczki-na-zupe",
    image: miseczka_chinet,
    description: "Miseczki na zupę",
  },
  {
    link: "/artykuly-gospodarcze",
    image: podajnik_zz,
    description: "Artykuły gospodarcze",
  },
  {
    link: "/odziez-gastronomiczna",
    image: fartuch_fizelinowy,
    description: "Odzież gastronomiczna",
  },
  {
    link: "/chemia-gospodarcza",
    image: ajax5l,
    description: "Chemia gospodarcza",
  },
  {
    link: "/pudelka-na-sushi",
    image: sus1,
    description: "Pudełka na sushi",
  },
  {
    link: "/sprzatanie",
    image: mop_gosia,
    description: "Sprzątanie",
  },
  {
    link: "/reczniki",
    image: maxi_makulatura,
    description: "Ręczniki",
  },
  {
    link: "/kartony-klapowe",
    image: karton_klapowy,
    description: "Kartony klapowe/paczkomatowe",
  },
  {
    link: "/kartoniki-koperty-owijki",
    image: hamburger_gigant,
    description: "Kartoniki, kubełki, koperty na żywność",
  },
  {
    link: "/shake-lody",
    image: kubek_pet,
    description: "Kubki shake, miski na lody",
  },
  {
    link: "/woreczki-celofanowe",
    image: woreczek_celofanowy,
    description: "Woreczki celofanowe",
  },
  {
    link: "/sztucce",
    image: woreczek_celofanowy,
    description: "Sztućce",
  },
  {
    link: "/tasmy",
    image: tasma_smart,
    description: "Taśmy",
  },
  {
    link: "/wypelniacze",
    image: wypelniacz_kartonowy,
    description: "Wypełniacze",
  },
];

// Sortowanie alfabetyczne po opisie
const sortedProducts = productsList.sort((a, b) =>
  a.description.localeCompare(b.description, "pl")
);

export default function Products() {
  return (
    <div className="col container_column fade-in-up fade-in-delay-1">
      <Helmet>
        <title>Produkty - Hurtownia Opakowań Henryk Klimowicz</title>
        <meta
          name="description"
          content="Zobacz nasze produkty: torby i torebki papierowe, opakowania jednorazowe, sztućce plastikowe, serwetki."
        />
        <link rel="canonical" href="/produkty" />
      </Helmet>

      <div className="row justify-content-center p-4">
        {sortedProducts.map((prod, idx) => (
          <SingleProduct
            key={prod.link}
            link_to_products={prod.link}
            image_of_product={prod.image}
            description={prod.description}
          />
        ))}
      </div>
    </div>
  );
}
