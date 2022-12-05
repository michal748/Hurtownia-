import React from 'react';
import { Container } from 'react-bootstrap';
import { Link } from "react-router-dom";
import { BsFillArrowLeftCircleFill } from 'react-icons/bs'

export default function Products({ product_name }) {
    return (
        <Container>

            <div className='row mb-4'>
                <div className='col-md-auto'>
                    <Link to={"/produkty"}>
                        <BsFillArrowLeftCircleFill style={{ color: '#0275d8', fontSize: '40px', marginTop: '8px' }} />
                    </Link>
                </div>
                <div className='col'>
                    <h1>{product_name}</h1>
                </div>

            </div>

        </Container>
    )
}