import logo from './logo.svg';
import './App.css';
import { Button, Row, Col, Container } from 'reactstrap';
import Header from './Components/Header';
import Home from './Components/Home';
import ViewProducts from './Components/ViewProducts';
import Menu from './Components/Menu';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import AddProduct from './Components/AddProduct';


function App() {
  return (
    <div className="App">
      <Header />
      <Router>
        <Container>
          <Row>
            <Col md="4" className="bg-primary bg-opacity-10 p-3 rounded">
              <Menu />

            </Col>

            <Col md="8" className="bg-light p-3">

              <Routes>
                <Route path='/' element={<Home />} />
                <Route path='/add-product' element={<AddProduct />} />
                <Route path='/view-products' element={<ViewProducts />} />
              </Routes>



            </Col>
          </Row>
        </Container>
      </Router>
    </div>
  );
}

export default App;
