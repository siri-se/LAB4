import { useParams } from 'react-router-dom';

function ProductDetailPage() {
  const { productId } = useParams();
  return (
    <div className="text-center">
      <h1 className="text-2xl font-bold mb-4">Product Detail</h1>
      <p>Showing details for product ID: {productId}</p>
    </div>
  );
}

export default ProductDetailPage;