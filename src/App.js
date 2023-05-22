import "./App.css";
import "./css/slides_style.css";
import Navigation from "./components/Navigation.js";
import Start from "./components/Start.js";
import Contact from "./components/Contact.js";
import TorbyPapieroweUcho from "./components/TorbyPapieroweUcho.js";
import TorebkiPapierowe from "./components/TorebkiPapierowe";
import TorebkiKrzyzowe from "./components/TorebkiKrzyzowe";
import Products from "./components/Products.js";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import KartonyTransportowe from "./components/KartonyTransportowe";
import TaceKateringowe from "./components/TaceKateringowe";
import PojemnikiPodZgrzew from "./components/PojemnikiPodZgrzew";
import PrzykryciaDoZgrzewu from "./components/PrzykryciaDoZgrzewu";
import PojemnikiStyropianowe from "./components/PojemnikiStyropianowe";
import PojemnikiOkraglePodZgrzew from "./components/PojemnikiOkraglePodZgrzew";
import KubkiPapierowe from "./components/KubkiPapierowe";
import PojemnikiKraft from "./components/PojemnikiKraft";
import Talerze from "./components/Talerze";
import PodkladyPodTort from "./components/PodkladyPodTort";
import Pizza from "./components/Pizza";
import Katalog from "./components/Katalog";
import OpakowaniaPrzemyslowe from "./components/OpkowaniaPrzemyslowe";
import Container from "react-bootstrap/Container";
import Wiaderka from "./components/Wiaderka";
import PojemnikiCukiernicze from "./components/PojemnikiCukiernicze";
import PudelkaNaTorty from "./components/PudelkaNaTorty";
import ForemkiAluminiowe from "./components/ForemkiAluminiowe";
import PojemnikiSalatkowe from "./components/PojemnikiSalatkowe";
import TorebkiProzniowe from "./components/TorebkiProzniowe";
import Rekawiczki from "./components/Rekawiczki";
import ReklamowkiFoliowe from "./components/ReklamowkiFoliowe";
import Serwetki from "./components/Serwetki";

function App() {
  return (
    <Router>
      <Container fluid>
        <Navigation />
        <div className="row justify-content-center">
          <Routes>
            <Route path="/start" element={<Start />} />
            <Route path="/kontakt" element={<Contact />} />
            <Route path="/produkty" element={<Products />} />
            <Route path="/katalog" element={<Katalog />} />
            <Route
              path="/torby_papierowe_z_uchem"
              element={<TorbyPapieroweUcho />}
            />
            <Route path="/torebki_papierowe" element={<TorebkiPapierowe />} />
            <Route path="/torebki_krzyzowe" element={<TorebkiKrzyzowe />} />
            <Route
              path="/kartony_transportowe"
              element={<KartonyTransportowe />}
            />
            <Route path="/tace_kateringowe" element={<TaceKateringowe />} />
            <Route
              path="/pojemniki_pod_zgrzew"
              element={<PojemnikiPodZgrzew />}
            />
            <Route
              path="/przykrycia_do_pojemnikow_pod_zgrzew"
              element={<PrzykryciaDoZgrzewu />}
            />
            <Route
              path="/pojemniki_styropianowe"
              element={<PojemnikiStyropianowe />}
            />
            <Route
              path="/pojemniki_okragle_pod_zgrzew"
              element={<PojemnikiOkraglePodZgrzew />}
            />
            <Route path="/kubeczki_papierowe" element={<KubkiPapierowe />} />
            <Route path="/pojemniki_kraft" element={<PojemnikiKraft />} />
            <Route path="/talerze" element={<Talerze />} />
            <Route path="/podklady_pod_tort" element={<PodkladyPodTort />} />
            <Route path="/pizza" element={<Pizza />} />
            <Route
              path="/opakowania_przemyslowe"
              element={<OpakowaniaPrzemyslowe />}
            />
            <Route path="/wiaderka" element={<Wiaderka />} />
            <Route
              path="/pojemniki_cukiernicze"
              element={<PojemnikiCukiernicze />}
            />
            <Route path="/pudelka_na_torty" element={<PudelkaNaTorty />} />
            <Route path="/foremki_aluminiowe" element={<ForemkiAluminiowe />} />
            <Route
              path="/pojemniki_salatkowe"
              element={<PojemnikiSalatkowe />}
            />
            <Route path="/torebki_prozniowe" element={<TorebkiProzniowe />} />
            <Route path="/rekawiczki" element={<Rekawiczki />} />
            <Route path="/reklamowki_foliowe" element={<ReklamowkiFoliowe />} />
            <Route path="/serwetki" element={<Serwetki />} />
            {/* <Route path="" element={<Contact />} /> */}
            <Route path="/" element={<Navigate to="/kontakt" />} />
            <Route
              path="*"
              element={
                <div>
                  <h2>Nie znaleziono strony</h2>
                </div>
              }
            />
          </Routes>
        </div>
      </Container>
    </Router>
  );
}

export default App;
