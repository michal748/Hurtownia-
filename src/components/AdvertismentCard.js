import React from 'react';
import { Container, Card } from 'react-bootstrap';
import { Link } from "react-router-dom";
import Nav from 'react-bootstrap/Nav';

export default function AdvertismentCard({ title, description, user_icon }) {
    return (
        <div className="col text-center">
            <Card style={{
                cursor: "default",           // Usuwa wskaźnik "ręka"
                pointerEvents: "none",       // Wyłącza wszystkie interakcje
                transition: "none",          // Usuwa animacje
                transform: "none"            // Blokuje transformacje
            }}>
                <Card.Title style={{
                    marginBottom: "-5px",
                    cursor: "default"        // Też dla tytułu
                }}>
                    {user_icon}<t /> {title}
                </Card.Title>
                <hr style={{
                    border: "1px solid #0275d8",
                    cursor: "default"        // I dla linii
                }} />
                <div style={{ cursor: "default" }}>
                    {description}
                </div>
            </Card>
        </div>
    )
};