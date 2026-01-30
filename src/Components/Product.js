import { Card, Button, CardBody, CardSubtitle, CardText, Container } from 'reactstrap';

const Product = ({ product }) => {
    return (
        <Card className="mb-3">
            <CardBody>
                <CardSubtitle className="fw-bold">
                    {product.name}
                </CardSubtitle>

                <CardText>
                    {product.description}
                </CardText>

                <Container className="text-center">
                    <Button color="warning">Update</Button>
                    <Button color="danger" className="ms-3">Delete</Button>
                </Container>
            </CardBody>
        </Card>
    );
};

export default Product;


