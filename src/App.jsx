
import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import Dashboard from "./components/Dashboard";
import AddItem from "./components/AddItem";
import Items from "./components/Items";
import Reports from "./components/Reports";
import "./App.css";

const API_URL = "http://localhost:5000/api/items";

function App() {
  const [items, setItems] = useState([]);
  const [activePage, setActivePage] = useState("dashboard");

  // GET API - Fetch items from MongoDB
  useEffect(() => {
    async function fetchItems() {
      try {
        const response = await fetch(API_URL);

        if (!response.ok) {
          throw new Error("Failed to fetch items");
        }

        const data = await response.json();
        setItems(data);

      } catch (error) {
        console.error("Fetch Error:", error);
      }
    }

    fetchItems();
  }, []);

  // POST API - Add new item
  async function addNewItem(newItem) {
    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(newItem)
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to add item");
      }

      setItems((prevItems) => [...prevItems, data.item]);
      setActivePage("items");

    } catch (error) {
      console.error("Add Item Error:", error);
      alert(error.message);
    }
  }

  // DELETE API - Delete item
  async function deleteItem(id) {
    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE"
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to delete item");
      }

      setItems((prevItems) =>
        prevItems.filter((item) => item._id !== id)
      );

    } catch (error) {
      console.error("Delete Error:", error);
      alert(error.message);
    }
  }

  // PUT API - Update item price
  async function editItem(id, updatedPrice) {
    try {
      const existingItem = items.find((item) => item._id === id);

      if (!existingItem) {
        throw new Error("Item not found");
      }

      const response = await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          name: existingItem.name,
          category: existingItem.category,
          quantity: existingItem.quantity,
          price: Number(updatedPrice)
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to update item");
      }

      setItems((prevItems) =>
        prevItems.map((item) =>
          item._id === id ? data.item : item
        )
      );

    } catch (error) {
      console.error("Update Error:", error);
      alert(error.message);
    }
  }

  return (
    <div>
      <Navbar />

      <div className="main-container">
        <Sidebar onNavigate={setActivePage} />

        <div className="content">

          {activePage === "dashboard" && (
            <Dashboard items={items} />
          )}

          {activePage === "add" && (
            <AddItem onAdd={addNewItem} />
          )}

          {activePage === "items" && (
            <Items
              items={items}
              onDelete={deleteItem}
              onEdit={editItem}
            />
          )}

          {activePage === "reports" && (
            <Reports items={items} />
          )}

        </div>
      </div>
    </div>
  );
}

export default App;
