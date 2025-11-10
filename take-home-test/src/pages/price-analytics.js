// pages/price-analytics.js
import { useEffect, useState } from "react";
import Navbar from "@/components/navbar";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

export default function PriceAnalytics() {
  const [shopId, setShopId] = useState(null);
  const [products, setProducts] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState("");
  const [priceData, setPriceData] = useState([]);

  // Load shopId and products
  useEffect(() => {
    const id = localStorage.getItem("shopId");
    if (!id) return;
    setShopId(id);

    // Fetch products for this shop
    fetch(`/api/products?shopId=${id}`)
      .then((res) => res.json())
      .then((data) => setProducts(data));
  }, []);

  // Fetch price analytics when a product is selected
  useEffect(() => {
    if (!selectedProduct) return;

    fetch(`/api/price-analytics?shopId=${shopId}&productId=${selectedProduct}`)
      .then((res) => res.json())
      .then((data) => setPriceData(data));
  }, [selectedProduct, shopId]);

  return (
    <div style={{ padding: "20px" }}>
      <Navbar />
      <h1>Price Analytics</h1>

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

      {/* Chart */}
      {priceData.length === 0 ? (
        <p>No data available</p>
      ) : (
        <div style={{ width: "100%", height: 400 }}>
          <ResponsiveContainer>
            <BarChart data={priceData}>
              <CartesianGrid stroke="#ccc" />
              <XAxis dataKey="price" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="avgRevenue" fill="#2c3e50" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
}
