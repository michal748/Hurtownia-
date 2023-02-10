import React from 'react';
import { Link, Navigate, Redirect } from "react-router-dom";
import Nav from 'react-bootstrap/Nav';

export default function SingleProduct({ link_to_products, image_of_product, description }) {
    return (
        <div className="single_product img">
            <Nav.Link as={Link} to={link_to_products}>
                <div className="row">
                    <img class='.img-thumbnail' src={image_of_product} alt={description} />
                </div>
            </Nav.Link>
            <hr />
            <Nav.Link as={Link} to={link_to_products} className="subnav_link">
                <div className="row justify-content-center text-center contact-info">
                    {description}
                </div>
            </Nav.Link>
        </div>
    )
}