import React from "react";
import { Button, Container, ListGroup, ListGroupItem } from 'reactstrap';
import { Link } from "react-router-dom";

function Menu() {
    return <>
        <ListGroup>
            <Link className="list-group-item list-group-item-action" to="/">Home</Link>
            <Link className="list-group-item list-group-item-action" to="/add-product">Add Product</Link>
            <Link className="list-group-item list-group-item-action" to="/view-products">View Products</Link>
        </ListGroup>


    </>
}

export default Menu;

