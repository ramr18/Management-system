import { useEffect, useState } from 'react';
import { dashboardAPI } from '../services/api';

interface DashboardStats {
  totalProducts: number;
  totalOrders: number;
  totalUsers: number;
  lowStockProducts: Array<{ id: number; name: string; sku: string; stock: number }>;
  recentOrders: Array<any>;
  totalStockUnits: number;
  totalRevenue: number;
}

export default function Dashboard() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const response = await dashboardAPI.getStats();
      setStats(response.data);
    } catch (error) {
      console.error('Error fetching stats:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div>
      <h1>Dashboard</h1>
      
      <div className="dashboard-stats">
        <div className="stat-card">
          <h3>Total Products</h3>
          <div className="value">{stats?.totalProducts || 0}</div>
        </div>
        <div className="stat-card">
          <h3>Total Orders</h3>
          <div className="value">{stats?.totalOrders || 0}</div>
        </div>
        <div className="stat-card">
          <h3>Total Users</h3>
          <div className="value">{stats?.totalUsers || 0}</div>
        </div>
        <div className="stat-card">
          <h3>Total Revenue</h3>
          <div className="value">${stats?.totalRevenue || 0}</div>
        </div>
        <div className="stat-card">
          <h3>Total Stock Units</h3>
          <div className="value">{stats?.totalStockUnits || 0}</div>
        </div>
      </div>

      <div className="card">
        <h2>Low Stock Products (less than 10 units)</h2>
        {stats?.lowStockProducts?.length ? (
          <table className="table">
            <thead>
              <tr>
                <th>Name</th>
                <th>SKU</th>
                <th>Current Stock</th>
              </tr>
            </thead>
            <tbody>
              {stats.lowStockProducts.map((product) => (
                <tr key={product.id}>
                  <td>{product.name}</td>
                  <td>{product.sku}</td>
                  <td>{product.stock}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p>No low stock products</p>
        )}
      </div>

      <div className="card">
        <h2>Recent Orders</h2>
        {stats?.recentOrders?.length ? (
          <table className="table">
            <thead>
              <tr>
                <th>Order Number</th>
                <th>Date</th>
                <th>Status</th>
                <th>Total</th>
              </tr>
            </thead>
            <tbody>
              {stats.recentOrders.map((order: any) => (
                <tr key={order.id}>
                  <td>{order.orderNumber}</td>
                  <td>{new Date(order.createdAt).toLocaleDateString()}</td>
                  <td>{order.status}</td>
                  <td>${order.totalAmount}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p>No recent orders</p>
        )}
      </div>
    </div>
  );
}