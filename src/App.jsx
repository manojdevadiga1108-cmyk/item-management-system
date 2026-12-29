
import { useState } from "react";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import Dashboard from "./components/Dashboard";
import AddItem from "./components/AddItem";
import Items from "./components/Items";
import Reports from "./components/Reports";
import "./App.css";

function App() {
  const [items, setItems] = useState([]);
  const [activePage, setActivePage] = useState("dashboard");

  // Add new item
  function addNewItem(newItem) {
    setItems([...items, newItem]);
    setActivePage("items");
  }

  // Delete item
  function deleteItem(id) {
    setItems(items.filter((item) => item.id !== id));
  }

  // Edit item price
  function editItem(id, updatedPrice) {
    setItems(
      items.map((item) =>
        item.id === id
          ? { ...item, price: Number(updatedPrice) }
          : item
      )
    );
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
