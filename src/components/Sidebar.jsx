function Sidebar({ onNavigate }) {
  return (
    <div className="sidebar">
      <h3>Menu</h3>

      <ul>
        <li onClick={() => onNavigate("dashboard")}>Dashboard</li>
        <li onClick={() => onNavigate("items")}>Items</li>
        <li onClick={() => onNavigate("add")}>Add Item</li>
        <li onClick={() => onNavigate("reports")}>Reports</li>
      </ul>
    </div>
  );
}

export default Sidebar;