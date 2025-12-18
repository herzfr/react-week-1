import React, { useEffect, useState } from "react";
import type { Product } from "../../models/product.model";
import { Button } from "../../components/Button";
import { ProductStore } from "../../services/product.store";
import { useNavigate, useSearchParams } from "react-router-dom";

export const ProductForm = () => {
  const materialOptions: string[] = ["Cotton", "Gold", "Etc"];
  const [searchParams] = useSearchParams();
  const mode = searchParams.get("type");
  const id = searchParams.get("id");
  const productExist =
    mode === "update" && id ? ProductStore.product(id) : null;

  const navigate = useNavigate();

  const [form, setForm] = useState<Product>(
    () =>
      productExist ?? {
        id: "",
        name: "",
        avatar: "",
        material: "",
        description: "",
        price: 0,
      }
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const payload: Product =
      mode === "create"
        ? {
            ...form,
            id: crypto.randomUUID(),
          }
        : form;

    ProductStore.upsert(payload);
    setForm({
      id: "",
      name: "",
      avatar: "",
      material: "",
      description: "",
      price: 0,
    });
    navigate("/");
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: name === "price" ? Number(value) : value,
    }));
  };

  useEffect(() => {}, []);

  return (
    <>
      <div className="app-form">
        <h2>Product Form</h2>
        <form className="app-form__group" onSubmit={handleSubmit}>
          <div className="app-form__group__field">
            <label htmlFor="name">Name</label>
            <input
              id="name"
              name="name"
              type="text"
              placeholder="Insert name"
              value={form.name}
              onChange={(e) => handleChange(e)}
              required
            />
          </div>

          <div className="app-form__group__field">
            <label htmlFor="avatar">Avatar</label>
            <input
              id="avatar"
              name="avatar"
              type="text"
              placeholder="Insert name"
              value={form.avatar}
              onChange={(e) => handleChange(e)}
              required
            />
          </div>

          <div className="app-form__group__field">
            <label htmlFor="material">Material</label>
            <select
              id="material"
              name="material"
              value={form.material}
              onChange={handleChange}
            >
              <option value="" disabled>
                Select material
              </option>
              {materialOptions.map((m) => (
                <option key={m} value={m}>
                  {m}
                </option>
              ))}
            </select>
          </div>

          <div className="app-form__group__field">
            <label htmlFor="description">Description</label>
            <input
              id="description"
              name="description"
              type="text"
              placeholder="Insert name"
              value={form.description}
              onChange={(e) => handleChange(e)}
              required
            />
          </div>

          <div className="app-form__group__field">
            <label htmlFor="price">Price</label>
            <input
              id="price"
              name="price"
              type="number"
              placeholder="Insert name"
              value={form.price}
              onChange={(e) => handleChange(e)}
              required
            />
          </div>

          <Button mode="submit" onClick={() => {}}></Button>
        </form>
      </div>
    </>
  );
};
