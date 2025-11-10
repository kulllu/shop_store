
import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

export default function PriceAnalytics() {
  const router = useRouter();
  const [data, setData] = useState([]);
  const [shopId, setShopId] = useState(null);

  useEffect(() => {
    const id = localStorage.getItem("shopId");
    if (!id) {
      router.push("/");
      return;
    }
    setShopId(id);

    fetch(`/api/price-analytics?shopId=${id}`)
      .then((res) => res.json())
      .then((d) => setData(d));
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Price Analytics</h1>
      <p style={{ color: "gray" }}>Average revenue grouped by product price</p>

      <div style={{ width: "100%", height: 400 }}>
        <ResponsiveContainer>
          <LineChart data={data}>
            <CartesianGrid stroke="#ccc" />
            <XAxis dataKey="price" />
            <YAxis />
            <Tooltip />
            <Line
              type="monotone"
              dataKey="avgRevenue"
              stroke="#8884d8"
              strokeWidth={2}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
