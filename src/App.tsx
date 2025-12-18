import { Route, Routes } from "react-router-dom";
import Home from "./pages/home/Home";
import { ProductForm } from "./pages/product-form/ProductForm";
import { Nav } from "./components/Nav";

const App = () => {
  return (
    <>
      <div>
        <Nav></Nav>
        <Routes>
          <Route path="/" Component={Home} />
          <Route path="/form" Component={ProductForm} />
        </Routes>
      </div>
    </>
  );
};

export default App;
