import { Card, Button } from 'react-bootstrap';

type Product = {
  id: string;
  title: string;
  description: string;
  image?: string;
};

const ProductCard = ({ product }: { product: Product }) => {
  return (
    <Card className="product-card h-100">
      {product.image && <Card.Img variant="top" src={product.image} />}
      <Card.Body>
        <Card.Title>{product.title}</Card.Title>
        <Card.Text>{product.description}</Card.Text>
        <Button variant="primary">Enquire</Button>
      </Card.Body>
    </Card>
  );
};

export default ProductCard;
