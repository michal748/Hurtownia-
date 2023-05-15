import React from "react";
import { Container } from "react-bootstrap";
import { Link } from "react-router-dom";
import { BsFillArrowLeftCircleFill } from "react-icons/bs";
import Nav from "react-bootstrap/Nav";

import contact_style from "../css/contact_style.css";

export default function Products({ product_name }) {
  return (
    <div className="col mt-3 asd">
      <div className="row">
        <div className="col-auto">
          <Nav.Link as={Link} to={"/produkty"}>
            <BsFillArrowLeftCircleFill
              style={{ color: "#0275d8", fontSize: "2rem" }}
            />
          </Nav.Link>
        </div>
        <div className="col">
          <div className="row-md-auto product-header-font">{product_name}</div>
        </div>
      </div>
    </div>
  );
}
