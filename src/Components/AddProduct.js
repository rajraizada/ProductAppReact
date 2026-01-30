import React, { useState } from "react";
import {
  Button,
  Container,
  Form,
  FormGroup,
  Label,
  Input
} from "reactstrap";
import axios from "axios";
import base_url from "../api/BootApi"

const AddProduct = () => {

  const [product, setProduct] = useState({});

  // Form handler function
  const handleForm = (e) => {
    postDataToServer(product);
    e.preventDefault();
  }

  // Function to post data on server
  const postDataToServer = (data) => {
    axios.post(`${base_url}/products`, data).then(
      (response)=>{
        console.log(response);
        console.log('Success');
      },
      (error) => {
        console.log(error);
        console.log('Error');
      }

    )
  }

  return (
    <>
      <h2 className="text-center mb-4">Add Product Details</h2>

      <Form onSubmit={handleForm} >
        <FormGroup>
          <Label for="id">Product Id</Label>
          <Input
            type="text"
            name="productId"
            id="productId"
            placeholder="Enter Product Id"
            onChange={(e) => {
              setProduct({ ...product, id: e.target.value })
            }}
          />
        </FormGroup>

        <FormGroup>
          <Label for="name">Product Name</Label>
          <Input
            type="text"
            name="productName"
            id="productName"
            placeholder="Enter Product Name"
            onChange={(e) => {
              setProduct({ ...product, name: e.target.value })
            }}
          />
        </FormGroup>

        {/* <FormGroup>
          <Label for="weight">Product Weight</Label>
          <Input
            type="text"
            name="productWeight"
            id="productWeight"
            placeholder="Enter Product Weight"
            onChange={(e) => {
              setProduct({ ...product, productWeight: e.target.value })
            }}
          />
        </FormGroup> */}

        <Container className="text-center">
          <Button type="submit" color="primary">Add Product</Button>
        </Container>
      </Form>
    </>
  );
}

export default AddProduct;
