import React from "react";
import { Button, Container } from 'reactstrap';
function Header() {
  return <>

    <Container>
      <div className="p-5 mb-4 bg-light rounded-3">
        <div className="container-fluid py-5">
          <h1 className="display-5 fw-bold">Product Management App</h1>
        </div>
      </div>
    </Container>

  </>
}

export default Header;