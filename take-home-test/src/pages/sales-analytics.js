import { useEffect, useState } from "react";
import Navbar from "@/components/navbar";
import { LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer } from "recharts";

export default function SalesAnalytics() {
  const [shopId, setShopId] = useState(null);
  const [products, setProducts] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState("");
  const [salesData, setSalesData] = useState([]);

  useEffect(() => {
    const id = localStorage.getItem("shopId");
    if (!id) return;
    setShopId(id);

    // Fetch products for this shop
    fetch(`/api/products?shopId=${id}`)
      .then((res) => res.json())
      .then((data) => setProducts(data));
  }, []);

  useEffect(() => {
    if (!selectedProduct) return;

    // Fetch sales data for selected product
    fetch(`/api/sales?productId=${selectedProduct}`)
      .then((res) => res.json())
      .then((data) => setSalesData(data));
  }, [selectedProduct]);

  const totalUnits = salesData.reduce((sum, d) => sum + d.totalSales, 0);

  return (
    <div style={{ padding: "20px" }}>
      <Navbar />

      <h1>Sales Analytics</h1>

      {/* Product dropdown */}
      <select
        value={selectedProduct}
        onChange={(e) => setSelectedProduct(e.target.value)}
        style={{ margin: "20px 0", padding: "8px" }}
      >
        <option value="">Select a product</option>
        {products.map((p) => (
          <option key={p.id} value={p.id}>
            {p.name}
          </option>
        ))}
      </select>

      {/* Summary */}
      {selectedProduct && (
        <p>
          <strong>Total Units Sold:</strong> {totalUnits}
        </p>
      )}

      {/* Line chart */}
      {salesData.length > 0 && (
        <div style={{ width: "100%", height: 400 }}>
          <ResponsiveContainer>
            <LineChart data={salesData}>
              <CartesianGrid stroke="#ccc" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="totalSales" stroke="#2c3e50" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
}
