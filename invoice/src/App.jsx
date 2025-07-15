import { useState } from 'react';
import './App.css';

function App() {
  const products = [
    { id: 1, name: "product1", price: 50.00 },
    { id: 2, name: "product2", price: 60.00 },
    { id: 3, name: "product3", price: 20.00 }
  ];

  // State: quantity per product
  const [qty, setQty] = useState({}); // start with an object

  // Handle quantity change
  const addQuantity = (e, id) => {
    const value = Number(e.target.value);
    setQty(prev => ({
      ...prev,
      [id]: value
    }));
  };

  // Calculate grand total
  const totalPrice = products.reduce((total, product) => {
    const quantity = qty[product.id] || 0;
    return total + (product.price * quantity);
  }, 0);

  return (
    <div>
      <table>
        <thead>
          <tr>
            <th>Description</th>
            <th>Quantity</th>
            <th>Amount</th>
          </tr>
        </thead>
        <tbody>
          {products.map(product => {
            const amount = `$${product.price.toFixed(2)}`;
            const taxrate=0.06;
            const quantity = qty[product.id] || 0;

            return (
              <tr key={product.id}>
                <td>{product.name}</td>
                <td>
                  <input
                    type='number'
                    min={0}
                    value={quantity}
                    onChange={(e) => addQuantity(e, product.id)}
                  />
                </td>
                <td>Subtotal:{amount}</td>
                <td>Tax Rate:</td>
              </tr>
            );
          })}
        </tbody>
      </table>
      <p><strong>Total: ${totalPrice.toFixed(2)}</strong></p>
    </div>
  );
}

export default App;
