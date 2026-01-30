import { useEffect, useState } from "react";
import axios from "axios";
import base_url from "./../api/BootApi";
import Product from "./Product";

const ViewProducts = () => {

    const [products, setProducts] = useState([]);

    const getProductsFromServer = () => {
        axios.get("/products").then(
            (response) => {
                console.log(response.data);
                setProducts(response.data);
            },
            (error) => {
                console.log(error);
            }
        );
    };

    useEffect(() => {
        getProductsFromServer();
    }, []);

    return (
        <>
            {products.length > 0
                ? products.map((item) => (
                    <Product key={item.id} product={item} />
                  ))
                : "No Products"
            }
        </>
    );
};

export default ViewProducts;



