
function Dashboard({ items }) {

  const totalItems = items.length;

  const availableStock = items.reduce(
    (total, item) => total + Number(item.quantity || 0),
    0
  );

  const lowStock = items.filter(
    (item) => Number(item.quantity) <= 5
  ).length;

  const totalValue = items.reduce(
    (total, item) =>
      total + Number(item.price || 0) * Number(item.quantity || 0),
    0
  );

  // Get latest 5 items
  const recentItems = [...items].slice(-5).reverse();

  return (
    <div className="dashboard">
      <h2>Dashboard</h2>
      <p>Welcome to Item Management System</p>

      <div className="cards">

        <div className="card">
          <h3>Total Items</h3>
          <h1>{totalItems}</h1>
        </div>

        <div className="card">
          <h3>Available Stock</h3>
          <h1>{availableStock}</h1>
        </div>

        <div className="card">
          <h3>Low Stock</h3>
          <h1>{lowStock}</h1>
        </div>

        <div className="card">
          <h3>Inventory Value</h3>
          <h1>₹{totalValue.toLocaleString("en-IN")}</h1>
        </div>

      </div>

      {/* Recent Items */}

      <div className="recent-items">
        <h2>Recent Items</h2>

        {recentItems.length === 0 ? (
          <p>No items added yet.</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Category</th>
                <th>Price</th>
                <th>Quantity</th>
              </tr>
            </thead>

            <tbody>
              {recentItems.map((item) => (
                <tr key={item.id}>
                  <td>{item.name}</td>
                  <td>{item.category}</td>
                  <td>₹{item.price}</td>
                  <td>{item.quantity}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        {/* Low Stock Warning */}

<div className="low-stock-alert">
  <h2>⚠️ Low Stock Alerts</h2>

  {items.filter(
    (item) => Number(item.quantity) <= 5
  ).length === 0 ? (
    <p>All items have sufficient stock!</p>
  ) : (
    items
      .filter((item) => Number(item.quantity) <= 5)
      .map((item) => (
        <div className="alert-item" key={item.id}>
          <span>
            {item.name} - Only {item.quantity} left!
          </span>

          <strong>Low Stock</strong>
        </div>
      ))
  )}
    </div>
            </div>

    </div>
  );
}

export default Dashboard;
