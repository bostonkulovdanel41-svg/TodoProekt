
import React, { useState } from "react";

function TodoApp() {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [items, setItems] = useState([]);

  const addItem = () => {
    if (!name || !price) return alert("Толтур!");
    const newItem = {
      id: Date.now(),
      name,
      qty: 1,
      price: parseFloat(price),
    };
    setItems([...items, newItem]);
    setName("");
    setPrice("");
  };

  const increaseQty = (id) => {
    setItems(
      items.map((item) =>
        item.id === id ? { ...item, qty: item.qty + 1 } : item
      )
    );
  };

  const decreaseQty = (id) => {
    setItems(
      items.map((item) =>
        item.id === id && item.qty > 1
          ? { ...item, qty: item.qty - 1 }
          : item
      )
    );
  };

  const removeItem = (id) => {
    setItems(items.filter((item) => item.id !== id));
  };

  const total = items.reduce((acc, item) => acc + item.qty * item.price, 0);

  return (
    <div className="min-h-[500px] w-[82%] m-auto bg-fuchsia-200 flex flex-col p-20 gap-5">
      <h1 className="text-center text-4xl font-bold">Todo</h1>

      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="p-5 border-2 border-gray-400"
        placeholder="Name"
      />
      <input
        type="number"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
        className="p-5 border-2 border-gray-400"
        placeholder="Price"
      />
      <button
        onClick={addItem}
        className="p-5 border-2 border-gray-400 bg-blue-400 w-[300px] m-auto my-10"
      >
    add
      </button>

      <table className="border-collapse border-2 border-gray-400">
        <thead>
          <tr className="border-2 border-gray-400">
            <th className="border-2 border-gray-400 text-start p-2">Name</th>
            <th className="border-2 border-gray-400 text-start p-2">Qty</th>
            <th className="border-2 border-gray-400 text-start p-2">Price</th>
            <th className="border-2 border-gray-400 text-start p-2">Check</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item) => (
            <tr key={item.id} className="border-2 border-gray-400">
              <td className="border-2 border-gray-400 p-2">{item.name}</td>
              <td className="border-2 border-gray-400 p-2 flex items-center gap-2">
                <button
                  onClick={() => increaseQty(item.id)}
                  className="px-2"
                >
                  +
                </button>
                <span>{item.qty}</span>
                <button
                  onClick={() => decreaseQty(item.id)}
                  className="px-2"
                >
                  -
                </button>
              </td>
              <td className="border-2 border-gray-400 p-2">
                ${item.price * item.qty}
              </td>
              <td className="border-2 border-gray-400 p-2">
                <button
                  onClick={() => removeItem(item.id)}
                  className=" px-3 py-1"
                >
                  remove
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <h1 className="text-3xl font-bold text-center py-10">
        Общий:${total.toFixed(2)}
      </h1>
    </div>
  );
}

export default TodoApp;

 
