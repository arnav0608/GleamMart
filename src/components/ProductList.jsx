import ProductItem from "./ProductItem";
import useFetchProducts from "../hooks/useFetchProducts";

export default function ProductList() {
  const { data, loading, error } = useFetchProducts("https://dummyjson.com/products");

  if (loading) return <p>Loading products...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div className="product-list">
      {data.map(product => (
        <ProductItem key={product.id} product={product} />
      ))}
    </div>
  );
}