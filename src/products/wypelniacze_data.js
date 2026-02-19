import wypelniacz_kartonowy from "../images/wypełniacze/wypelniacz_kartonowy.jpg";
import wypelniacz_powietrzny from "../images/wypełniacze/wypelniacz_powietrzny.jpg";
import wypelniacz_prezentowy from "../images/wypełniacze/wypelniacz_prezentowy.jpg";

const products = [
    {
        id: 1,
        name: "Wypełniacz kartonowy",
        amount: "10 kg",
        image: wypelniacz_kartonowy,
    },
    {
        id: 2,
        name: "Wypełniacz powietrzny",
        amount: "300 sztuk",
        size: "15x20",
        image: wypelniacz_powietrzny,
    },
    {
        id: 3,
        name: "Wypełniacz prezentowy",
        amount: "100 gramów",
        image: wypelniacz_prezentowy,
    },
];

export { products };
