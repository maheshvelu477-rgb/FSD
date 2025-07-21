import React, { useState } from 'react';
import './App.css';

function App() {
  const [quantity, setQuantity] = useState(1);
  const unitPrice = 50.0;
  const taxRate = 0.06;

  const subtotal = quantity * unitPrice;
  const taxDue = subtotal * taxRate;
  const total = subtotal + taxDue;

  return (
    <div className="invoice">
       <header className="header">
          <div className="company">
            <h1><i>Company Name</i></h1>
            <h1>INVOICE</h1>
          </div>  
        <div className='details'>
          <div className='invoice-details'>
            <p>Street Address<br />
            City, State, Zip Code<br />
            Phone: (123) 456-7890<br />
            Fax: (123) 456-7890<br />
            Website: www.myaccountingcourse.com</p>
          </div>
          <table> 
          <tbody className="invoice-detail">
            <tr>
              <td>Date:</td>
              <td className='td1'> <input type='text' /></td>
            </tr>
            <tr>
              <td>Invoice #:</td>
              <td className='td1'> <input type='text' /></td>
            </tr>
            <tr>
              <td>Customer ID: </td>
              <td className='td1'><input type='text' /></td>
            </tr>
            <tr> 
              <td>Due Date: </td>
              <td className='td1'><input type='text' /></td>
            </tr>
          </tbody>
          </table>
        </div>
      </header>

      <section className="bill-to">
        <h4>Bill To:</h4>
        <p>Customer Name<br />
        Street Address<br />
        City, State, Zip Code<br />
        Phone</p>
      </section>

      <table className='invo'>
          <tr>
            <th>Description</th>
            <th>Quantity</th>
            <th>Amount</th>
          </tr>
        <tbody className='def'>
          <tr>
            <td>Product 1</td>
            <td>
              <input
                type="number"
                value={quantity}
                min="1"
                onChange={(e) => setQuantity(Number(e.target.value))}
              />
            </td>
            <td>${subtotal.toFixed(2)}</td>
          </tr>
        </tbody>
      </table>
       
      <div className="footer"> 
        <table className='info'>
            <tr>
              <th>Other Information</th>
            </tr>
          <tbody>
            <tr>
              <td>Enter Payment terms here</td>
            </tr>
          </tbody>
        </table>
        <div className="totals">
          <p>Subtotal: ${subtotal.toFixed(2)}</p>
          <p>Tax Rate: 6%</p>
          <p>Tax Due: ${taxDue.toFixed(2)}</p>
          <p><strong>TOTAL: ${total.toFixed(2)}</strong></p>
        </div>

      </div>
    </div>
  );
}

export default App;
