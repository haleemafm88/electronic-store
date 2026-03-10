import { useEffect, useState } from "react";
import axios from "axios";
import { useSelector } from "react-redux";

function ProductList() {

  const [products, setProducts] = useState([]);

  const token = useSelector((state) => state.auth.token);

  useEffect(() => {

    axios.get(
      "https://worksheet-product.mashupstack.com/product",
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    )
    .then((res) => {
      setProducts(res.data);
    });

  }, [token]);

  return (
    <div>

      <h2>Product List</h2>

      <table border="1">

        <thead>
          <tr>
            <th>Name</th>
            <th>Description</th>
            <th>Price</th>
            <th>Quantity</th>
          </tr>
        </thead>

        <tbody>

          {products.map((item) => (

            <tr key={item.id}>
              <td>{item.name}</td>
              <td>{item.description}</td>
              <td>{item.price}</td>
              <td>{item.quantity}</td>
            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
}

export default ProductList;