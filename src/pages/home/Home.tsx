import { useState } from "react";
// import { PRODUCTS } from "../../mocks/product.mock";
import type { Product } from "../../models/product.model";
import { ProductCard } from "../../components/CardProduct";
import { ProductStore } from "../../services/product.store";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();
  const [products] = useState<Product[]>(ProductStore.products());

  const onUpdate = (prod: Product) => {
    navigate(`/form?type=update&id=${prod.id}`);
  };

  return (
    <>
      <div className="app-home">
        <ul className="app-home__product">
          {products.map((product) => (
            <li key={product.id} className="app-home__product__item">
              <ProductCard
                data={product}
                onUpdate={() => onUpdate(product)}
              ></ProductCard>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
};

export default Home;
