import { useState } from "react";

function AddItem({ onAdd }) {

  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");
  const [quantity, setQuantity] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    const newItem = {
      id: Date.now(),
      name,
      category,
      price: Number(price),
      quantity: Number(quantity)
    };

    onAdd(newItem);

    setName("");
    setCategory("");
    setPrice("");
    setQuantity("");
  }

  return (
    <div className="add-item">
      <h2>Add New Item</h2>

      <form onSubmit={handleSubmit}>

        <label>Item Name</label>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          type="text"
          placeholder="Enter item name"
          required
        />

        <label>Category</label>
        <input
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          type="text"
          placeholder="Enter category"
          required
        />

        <label>Price</label>
        <input
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          type="number"
          min="0.01"
          step="0.01"
          placeholder="Enter price"
          required
        />

        <label>Quantity</label>
        <input
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
          type="number"
          min="0"
          step="1"
          placeholder="Enter quantity"
          required
        />

        <button type="submit">Add Item</button>

      </form>
    </div>
  );
}

export default AddItem;