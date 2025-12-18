import type { Product } from "../models/product.model";
import { currencyPipe } from "../utils/utils";
import { Button } from "./Button";

type CardProdProps = {
  data: Product;
  onUpdate?: (product: Product) => void;
};

export function ProductCard({ data, onUpdate }: CardProdProps) {
  const handleClick = () => {
    onUpdate?.(data);
  };

  return (
    <>
      <div className="app-product">
        <div className="app-product__img">
          <img src={data.avatar} alt={data.name} />
        </div>

        <div className="app-product__info">
          <h2 className="app-product__info__title">{data.name}</h2>
          <p className="app-product__info__desc">{data.description}</p>
          <strong className="app-product__info__price">
            {currencyPipe(data.price, "en-US", "USD")}
          </strong>
          <Button mode="update" onClick={handleClick}></Button>
        </div>
      </div>
    </>
  );
}
