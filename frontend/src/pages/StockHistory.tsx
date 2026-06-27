import { useEffect, useState } from 'react';
import { stockAPI } from '../services/api';

interface StockHistoryItem {
  id: number;
  quantity: number;
  type: string;
  reference?: string;
  note?: string;
  createdAt: string;
  product: { name: string; sku: string };
}

export default function StockHistory() {
  const [history, setHistory] = useState<StockHistoryItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      const response = await stockAPI.getStockHistory();
      setHistory(response.data);
    } catch (error) {
      console.error('Error fetching stock history:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div>
      <h1>Stock History</h1>

      <table className="table">
        <thead>
          <tr>
            <th>Date</th>
            <th>Product</th>
            <th>SKU</th>
            <th>Type</th>
            <th>Quantity</th>
            <th>Reference</th>
            <th>Note</th>
          </tr>
        </thead>
        <tbody>
          {history.map((item) => (
            <tr key={item.id}>
              <td>{new Date(item.createdAt).toLocaleString()}</td>
              <td>{item.product.name}</td>
              <td>{item.product.sku}</td>
              <td>{item.type}</td>
              <td>{item.quantity}</td>
              <td>{item.reference || '-'}</td>
              <td>{item.note || '-'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}