import React from 'react';
import { Routes, Route } from 'react-router';
import Navigation from './components/Navigation.js';
import Start from './components/Start.js';
import Contact from './components/Contact.js';
import WorkInProgress from './components/WorkInProgress';
import TorbyPapieroweUcho from './components/TorbyPapieroweUcho.js';
import TorebkiPapierowe from './components/TorebkiPapierowe';
//import Tasmy from './components/Tasmy.js';
//import Wypelniacze from './components/Wypelniacze.js';

export default (
    <Routes>
        <Route path="/start" element={<Start />} />
        <Route path="/kontakt" element={<Contact />} />
        <Route path="/produkty" element={<WorkInProgress />} />
        <Route path="/torby_papierowe_z_uchem" element={<TorbyPapieroweUcho />} />
        <Route path="/torebki_papierowe" element={<TorebkiPapierowe />} />
        {/*<Route path="/tasmy" element={<Tasmy />} />*/}
        {/*<Route path="/wypelniacze" element={<Wypelniacze />} />*/}
        <Route path="" element={<Contact />} />
        <Route
            path="*"
            element={
                <div>
                    <h2>Nie znaleziono strony</h2>
                </div>
            }
        />
    </Routes>
)