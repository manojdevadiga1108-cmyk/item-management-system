
function Reports({ items }) {

  const totalItems = items.length;

  const totalQuantity = items.reduce(
    (total, item) => total + Number(item.quantity || 0),
    0
  );

  const totalValue = items.reduce(
    (total, item) =>
      total +
      Number(item.price || 0) * Number(item.quantity || 0),
    0
  );

  const lowStockItems = items.filter(
    (item) => Number(item.quantity) <= 5
  );

  // Download inventory report
  function downloadReport() {
    const headers = [
      "Item Name",
      "Category",
      "Price",
      "Quantity",
      "Total Value"
    ];

    const rows = items.map((item) => [
      item.name,
      item.category,
      Number(item.price || 0),
      Number(item.quantity || 0),
      Number(item.price || 0) * Number(item.quantity || 0)
    ]);

    const csvCell = (value) => {
      let text = String(value ?? "");

      // Protect text fields from spreadsheet formulas
      if (/^[=+\-@\t\r]/.test(text)) {
        text = "'" + text;
      }

      return `"${text.replace(/"/g, '""')}"`;
    };

    const csvContent = [
      headers.map(csvCell).join(","),
      ...rows.map((row) => row.map(csvCell).join(","))
    ].join("\n");

    const blob = new Blob(
      ["\uFEFF" + csvContent],
      { type: "text/csv;charset=utf-8;" }
    );

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = "Inventory_Report.csv";

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    URL.revokeObjectURL(url);
  }

  return (
    <div className="reports">

      <div className="reports-header">
        <div>
          <h2>Inventory Reports</h2>
          <p>View and manage your inventory information.</p>
        </div>

        <button
          className="download-btn"
          onClick={downloadReport}
          disabled={items.length === 0}
        >
          ⬇ Download Report
        </button>
      </div>

      {/* Summary Cards */}

      <div className="cards">

        <div className="card">
          <h3>Total Items</h3>
          <h1>{totalItems}</h1>
        </div>

        <div className="card">
          <h3>Total Quantity</h3>
          <h1>{totalQuantity}</h1>
        </div>

        <div className="card">
          <h3>Inventory Value</h3>
          <h1>₹{totalValue.toLocaleString("en-IN")}</h1>
        </div>

        <div className="card">
          <h3>Low Stock</h3>
          <h1>{lowStockItems.length}</h1>
        </div>

      </div>

      {/* Low Stock Report */}

      <div className="report-section">
        <h3>Low Stock Items</h3>

        {lowStockItems.length === 0 ? (
          <p className="success-message">
            All items have sufficient stock!
          </p>
        ) : (
          lowStockItems.map((item) => (
            <div className="low-stock-row" key={item.id}>
              <span>{item.name}</span>
              <span>{item.quantity} left</span>
            </div>
          ))
        )}
      </div>

      {/* Complete Inventory Table */}

      <div className="report-section">
        <h3>Complete Inventory Report</h3>

        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Category</th>
                <th>Price</th>
                <th>Quantity</th>
                <th>Total Value</th>
              </tr>
            </thead>

            <tbody>
              {items.map((item) => (
                <tr key={item.id}>
                  <td>{item.name}</td>
                  <td>{item.category}</td>
                  <td>₹{item.price}</td>
                  <td>{item.quantity}</td>
                  <td>
                    ₹{(
                      Number(item.price || 0) *
                      Number(item.quantity || 0)
                    ).toLocaleString("en-IN")}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {items.length === 0 && (
            <p className="empty-message">
              No inventory data available.
            </p>
          )}
        </div>
      </div>

    </div>
  );
}

export default Reports;
