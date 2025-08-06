import kraft_1300 from "../images/pojemniki_kraft/kraft_1300.jpg";
import miseczka_chinet from "../images/miseczki/miseczka_chinet.jpg"; // Dodaj import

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
];

export { products };