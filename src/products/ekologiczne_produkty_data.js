import kraft_1300 from "../images/pojemniki_kraft/kraft_1300.jpg";
import miseczka_chinet from "../images/miseczki/miseczka_chinet.jpg"; // Dodaj import
import kubek_lovenature from "../images/kubki_papierowe/kubek_lovenature.jpg";
import torba_2 from "../images/torby_papierowe/mala_biala_180_80_225.png";
import widelec_drewno from "../images/ekologiczne_produkty_sztućce/widelec_drewno.jpg";


const products = [
    {
        id: 0,
        name: "Pojemniki kraft",
        image: kraft_1300,
        type: "podloga",
        link: "/ekologiczne-produkty-pojemniki-kraft"
    },
    // Dodaj nowy produkt:
    {
        id: 1,
        name: "Miseczki na zupę",
        image: miseczka_chinet,
        type: "miseczki",
        link: "/ekologiczne-produkty-miseczki-na-zupe"
    },
    {
        id: 2,
        name: "Kubeczki papierowe",
        image: kubek_lovenature,
        type: "miseczki",
        link: "/ekologiczne-produkty-kubki"
    },
    {
        id: 3,
        name: "Torby papierowe",
        image: torba_2,
        type: "torby",
        link: "/ekologiczne-produkty-torba-papierowa"
    },
    {
        id: 4,
        name: "Sztućce",
        image: widelec_drewno,
        type: "sztućce",
        link: "/ekologiczne-produkty-sztucce"
    },
];
export { products };