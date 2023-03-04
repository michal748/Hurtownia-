import React from 'react';
import { Container } from 'react-bootstrap';
import { Link } from "react-router-dom";
import { BsFillArrowLeftCircleFill } from 'react-icons/bs'
import Nav from 'react-bootstrap/Nav';

export default function Products({ product_name }) {
    return (
        <div className='col mt-3'>

            <div className='row mb-4'>
                <div className='col-md-auto'>
                    <Nav.Link as={Link} to={"/produkty"}>
                        <BsFillArrowLeftCircleFill style={{ color: '#0275d8', fontSize: '40px', marginTop: '8px' }} />
                    </Nav.Link>
                </div>
                <div className='col'>
                    <h1>{product_name}</h1>
                </div>

            </div>

        </div>
    )
}