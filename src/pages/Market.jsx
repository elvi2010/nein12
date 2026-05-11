import ProductCard from "../components/ProductCard";

export default function Market({ products }) {
  return (
    <div>
      <h2>Маркет</h2>

      <div className="grid">
        {products.map(p => (
          <ProductCard key={p.id} item={p} />
        ))}
      </div>
    </div>
  );
}