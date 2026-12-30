
function Dashboard({ items }) {

  // ==============================
  // 1. DASHBOARD CALCULATIONS
  // ==============================

  const totalItems = items.length;

  const availableStock = items.reduce(
    (total, item) => total + Number(item.quantity || 0),
    0
  );

  const lowStock = items.filter(
    (item) => Number(item.quantity) > 0 && Number(item.quantity) <= 5
  ).length;

  const outOfStock = items.filter(
    (item) => Number(item.quantity) <= 0
  ).length;

  const totalValue = items.reduce(
    (total, item) =>
      total + Number(item.price || 0) * Number(item.quantity || 0),
    0
  );

  // Stock overview calculations

  const inStock = items.filter(
    (item) => Number(item.quantity) > 5
  ).length;

  const lowStockCount = items.filter(
    (item) => Number(item.quantity) > 0 && Number(item.quantity) <= 5
  ).length;

  const outOfStockCount = outOfStock;

  // Category calculations

  const categoryStats = Object.entries(
    items.reduce((categories, item) => {
      const category = item.category || "Uncategorized";

      categories[category] = (categories[category] || 0) + 1;

      return categories;
    }, {})
  );

  const maxCategoryCount = Math.max(
    1,
    ...categoryStats.map((category) => category[1])
  );

  // Recent items

  const recentItems = [...items].slice(-5).reverse();

  // Dashboard cards

  const stats = [
    {
      title: "Total Items",
      value: totalItems,
      icon: "📦",
      color: "primary",
      description: "Products registered"
    },
    {
      title: "Available Stock",
      value: availableStock,
      icon: "📊",
      color: "success",
      description: "Total units available"
    },
    {
      title: "Low Stock",
      value: lowStock,
      icon: "⚠️",
      color: "warning",
      description: "Items need attention"
    },
    {
      title: "Out of Stock",
      value: outOfStock,
      icon: "🚫",
      color: "danger",
      description: "Items unavailable"
    }
  ];

  return (
    <div className="container-fluid p-4 dashboard-modern">

      {/* Dashboard Header */}

      <div className="d-flex justify-content-between align-items-center flex-wrap mb-4">
        <div>
          <h2 className="fw-bold text-dark mb-1">
            Dashboard Overview
          </h2>

          <p className="text-secondary mb-0">
            Welcome back! Here's your inventory summary.
          </p>
        </div>

        <div className="text-secondary small mt-2">
          Inventory Management System
        </div>
      </div>

      {/* Statistics Cards */}

      <div className="row g-4 mb-4">

        {stats.map((stat, index) => (
          <div className="col-12 col-sm-6 col-xl-3" key={index}>

            <div className="card border-0 shadow-sm h-100 stat-card">
              <div className="card-body p-4">

                <div className="d-flex justify-content-between align-items-center">

                  <div>
                    <p className="text-secondary mb-2">
                      {stat.title}
                    </p>

                    <h2 className="fw-bold mb-1">
                      {stat.value.toLocaleString("en-IN")}
                    </h2>

                    <small className="text-secondary">
                      {stat.description}
                    </small>
                  </div>

                  <div className={`stat-icon bg-${stat.color}-subtle`}>
                    {stat.icon}
                  </div>

                </div>
              </div>
            </div>

          </div>
        ))}

      </div>

      {/* Inventory Value */}

      <div className="card border-0 shadow-sm mb-4">
        <div className="card-body p-4">

          <p className="text-secondary mb-2">
            Total Inventory Value
          </p>

          <h2 className="fw-bold text-primary mb-0">
            ₹{totalValue.toLocaleString("en-IN")}
          </h2>

        </div>
      </div>

      {/* INVENTORY ANALYTICS */}

      <div className="row g-4 mb-4">

        {/* Stock Overview */}

        <div className="col-12 col-lg-6">

          <div className="card border-0 shadow-sm h-100">
            <div className="card-body p-4">

              <h5 className="fw-bold mb-4">
                Stock Overview
              </h5>

              {[
                {
                  name: "In Stock",
                  count: inStock,
                  color: "success"
                },
                {
                  name: "Low Stock",
                  count: lowStockCount,
                  color: "warning"
                },
                {
                  name: "Out of Stock",
                  count: outOfStockCount,
                  color: "danger"
                }
              ].map((stock) => (

                <div className="mb-4" key={stock.name}>

                  <div className="d-flex justify-content-between mb-2">
                    <span className="text-secondary">
                      {stock.name}
                    </span>

                    <strong>{stock.count}</strong>
                  </div>

                  <div className="progress analytics-progress">

                    <div
                      className={`progress-bar bg-${stock.color}`}
                      style={{
                        width: `${
                          totalItems
                            ? (stock.count / totalItems) * 100
                            : 0
                        }%`
                      }}
                    />

                  </div>

                </div>

              ))}

            </div>
          </div>

        </div>

        {/* Category Analysis */}

        <div className="col-12 col-lg-6">

          <div className="card border-0 shadow-sm h-100">
            <div className="card-body p-4">

              <h5 className="fw-bold mb-4">
                Category Analysis
              </h5>

              {categoryStats.length === 0 ? (

                <p className="text-secondary">
                  No categories available yet.
                </p>

              ) : (

                categoryStats.map(([category, count]) => (

                  <div className="mb-4" key={category}>

                    <div className="d-flex justify-content-between mb-2">

                      <span className="text-secondary">
                        {category}
                      </span>

                      <strong>{count} items</strong>

                    </div>

                    <div className="progress analytics-progress">

                      <div
                        className="progress-bar bg-primary"
                        style={{
                          width: `${(count / maxCategoryCount) * 100}%`
                        }}
                      />

                    </div>

                  </div>

                ))

              )}

            </div>
          </div>

        </div>

      </div>

      {/* Recent Items */}

      <div className="card border-0 shadow-sm mb-4">
        <div className="card-body p-4">

          <div className="d-flex justify-content-between align-items-center mb-3">

            <h5 className="fw-bold mb-0">
              Recent Items
            </h5>

            <span className="badge bg-primary-subtle text-primary">
              Latest 5
            </span>

          </div>

          <div className="table-responsive">

            <table className="table align-middle table-hover">

              <thead className="table-light">
                <tr>
                  <th>Item Name</th>
                  <th>Category</th>
                  <th>Price</th>
                  <th>Quantity</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>

                {recentItems.length === 0 ? (

                  <tr>
                    <td colSpan="5" className="text-center text-secondary py-4">
                      No items added yet.
                    </td>
                  </tr>

                ) : (

                  recentItems.map((item) => {

                    const quantity = Number(item.quantity || 0);

                    return (

                      <tr key={item._id}>

                        <td className="fw-semibold">
                          {item.name}
                        </td>

                        <td>{item.category}</td>

                        <td>
                          ₹{Number(item.price || 0).toLocaleString("en-IN")}
                        </td>

                        <td>{quantity}</td>

                        <td>

                          <span className={`badge ${
                            quantity <= 0
                              ? "bg-danger-subtle text-danger"
                              : quantity <= 5
                              ? "bg-warning-subtle text-warning-emphasis"
                              : "bg-success-subtle text-success"
                          }`}>

                            {quantity <= 0
                              ? "Out of Stock"
                              : quantity <= 5
                              ? "Low Stock"
                              : "In Stock"}

                          </span>

                        </td>

                      </tr>

                    );

                  })

                )}

              </tbody>

            </table>

          </div>

        </div>
      </div>

      {/* Low Stock Alerts */}

      <div className="card border-0 shadow-sm">

        <div className="card-body p-4">

          <h5 className="fw-bold mb-3">
            Low Stock Alerts
          </h5>

          {items.filter(
            (item) => Number(item.quantity) <= 5
          ).length === 0 ? (

            <p className="text-success mb-0">
              ✓ All items have sufficient stock!
            </p>

          ) : (

            items
              .filter((item) => Number(item.quantity) <= 5)
              .map((item) => (

                <div
                  key={item._id}
                  className="d-flex justify-content-between align-items-center border-bottom py-3"
                >

                  <span className="fw-semibold">
                    {item.name}
                  </span>

                  <span className="badge bg-warning-subtle text-warning-emphasis">
                    Only {item.quantity} left
                  </span>

                </div>

              ))

          )}

        </div>

      </div>

    </div>
  );
}

export default Dashboard;