
import { useState } from "react";

function Items({ items, onDelete, onEdit }) {
  const [editingId, setEditingId] = useState(null);
  const [newPrice, setNewPrice] = useState("");

  function handleEdit(item) {
    setEditingId(item.id);
    setNewPrice(item.price);
  }

  function handleSave(item) {
    onEdit(item.id, newPrice);
    setEditingId(null);
  }

  return (
    <div className="items">
      <h2>All Items</h2>

      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Category</th>
            <th>Price</th>
            <th>Quantity</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {items.map((item) => (
            <tr key={item.id}>
              <td>{item.name}</td>
              <td>{item.category}</td>

              <td>
                {editingId === item.id ? (
                  <input
                    type="number"
                    value={newPrice}
                    onChange={(e) => setNewPrice(e.target.value)}
                  />
                ) : (
                  `₹${item.price}`
                )}
              </td>

              <td>{item.quantity}</td>

              <td>
                {editingId === item.id ? (
                  <button onClick={() => handleSave(item)}>
                    Save
                  </button>
                ) : (
                  <button onClick={() => handleEdit(item)}>
                    Update
                  </button>
                )}

                <button onClick={() => onDelete(item.id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Items;
