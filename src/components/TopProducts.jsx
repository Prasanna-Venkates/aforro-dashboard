const products = [
  {
    id: "01",
    name: "Home Decor Range",
    percent: "45%",
    width: "45%",
    color: "#3B82F6",
  },
  {
    id: "02",
    name: "Disney Princess Pink Bag 18'",
    percent: "29%",
    width: "29%",
    color: "#22C55E",
  },
  {
    id: "03",
    name: "Bathroom Essentials",
    percent: "18%",
    width: "18%",
    color: "#8B5CF6",
  },
  {
    id: "04",
    name: "Apple Smartwatches",
    percent: "25%",
    width: "25%",
    color: "#F59E0B",
  },
];

const TopProducts = () => {
  return (
    <div className="top-products-card">
      <h3>Top Products</h3>

      <table className="products-table">
        <thead>
          <tr>
            <th>#</th>
            <th>Name</th>
            <th>Popularity</th>
            <th>Sales</th>
          </tr>
        </thead>

        <tbody>
          {products.map((item) => (
            <tr key={item.id}>
              <td>{item.id}</td>

              <td>{item.name}</td>

              <td>
                <div className="progress-bg">
                  <div
                    className="progress-fill"
                    style={{
                      width: item.width,
                      background: item.color,
                    }}
                  />
                </div>
              </td>

              <td>
                <span
                  className="sale-pill"
                  style={{
                    borderColor: item.color,
                    color: item.color,
                  }}
                >
                  {item.percent}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default TopProducts;