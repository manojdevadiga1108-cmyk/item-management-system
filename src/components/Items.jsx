
import { useState } from "react";

function Items({ items, onDelete, onEdit }) {
  const [editingId, setEditingId] = useState(null);
  const [newPrice, setNewPrice] = useState("");

  // Start editing
  function handleEdit(item) {
    setEditingId(item._id);
    setNewPrice(item.price);
  }

  // Save updated price
  async function handleSave(item) {
    await onEdit(item._id, newPrice);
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
            <tr key={item._id}>
              <td>{item.name}</td>
              <td>{item.category}</td>

              <td>
                {editingId === item._id ? (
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
                {editingId === item._id ? (
                  <button onClick={() => handleSave(item)}>
                    Save
                  </button>
                ) : (
                  <button onClick={() => handleEdit(item)}>
                    Update
                  </button>
                )}

                <button onClick={() => onDelete(item._id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}

          {items.length === 0 && (
            <tr>
              <td colSpan="5">No items found.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default Items;
