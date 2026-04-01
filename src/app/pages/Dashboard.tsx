import { TrendingUp, TrendingDown, DollarSign, Users, Package, AlertTriangle } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const salesData = [
  { name: 'Mon', sales: 4000 },
  { name: 'Tue', sales: 3000 },
  { name: 'Wed', sales: 5000 },
  { name: 'Thu', sales: 2780 },
  { name: 'Fri', sales: 6890 },
  { name: 'Sat', sales: 8390 },
  { name: 'Sun', sales: 7490 },
];

const recentTransactions = [
  { id: 'TXN001', customer: 'John Doe', items: 5, amount: 125.50, time: '10:30 AM' },
  { id: 'TXN002', customer: 'Jane Smith', items: 3, amount: 75.25, time: '10:25 AM' },
  { id: 'TXN003', customer: 'Bob Johnson', items: 8, amount: 210.00, time: '10:20 AM' },
  { id: 'TXN004', customer: 'Alice Brown', items: 2, amount: 45.80, time: '10:15 AM' },
  { id: 'TXN005', customer: 'Charlie Wilson', items: 6, amount: 156.30, time: '10:10 AM' },
];

const lowStockItems = [
  { name: 'Milk', quantity: 5, category: 'Dairy' },
  { name: 'Bread', quantity: 8, category: 'Bakery' },
  { name: 'Eggs', quantity: 12, category: 'Dairy' },
  { name: 'Tomatoes', quantity: 6, category: 'Vegetables' },
];

export function Dashboard() {
  const { isDark } = useTheme();

  return (
    <div className="space-y-6">
      <div>
        <h1 className={`text-2xl font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>Dashboard</h1>
        <p className={`${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Welcome back! Here's what's happening today.</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-4 gap-6">
        <div className={`p-6 rounded-xl ${isDark ? 'bg-gray-900 border-gray-800' : 'bg-white border-gray-200'} border shadow-sm`}>
          <div className="flex items-start justify-between">
            <div>
              <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Today's Sales</p>
              <h3 className={`text-2xl font-semibold mt-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>$8,429</h3>
              <div className="flex items-center gap-1 mt-2">
                <TrendingUp size={16} className="text-green-500" />
                <span className="text-sm text-green-500">+12.5%</span>
              </div>
            </div>
            <div className="p-3 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
              <DollarSign className="text-blue-600" size={24} />
            </div>
          </div>
        </div>

        <div className={`p-6 rounded-xl ${isDark ? 'bg-gray-900 border-gray-800' : 'bg-white border-gray-200'} border shadow-sm`}>
          <div className="flex items-start justify-between">
            <div>
              <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Customers</p>
              <h3 className={`text-2xl font-semibold mt-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>1,245</h3>
              <div className="flex items-center gap-1 mt-2">
                <TrendingUp size={16} className="text-green-500" />
                <span className="text-sm text-green-500">+8.2%</span>
              </div>
            </div>
            <div className="p-3 bg-green-100 dark:bg-green-900/30 rounded-lg">
              <Users className="text-green-600" size={24} />
            </div>
          </div>
        </div>

        <div className={`p-6 rounded-xl ${isDark ? 'bg-gray-900 border-gray-800' : 'bg-white border-gray-200'} border shadow-sm`}>
          <div className="flex items-start justify-between">
            <div>
              <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Total Profit</p>
              <h3 className={`text-2xl font-semibold mt-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>$3,125</h3>
              <div className="flex items-center gap-1 mt-2">
                <TrendingUp size={16} className="text-green-500" />
                <span className="text-sm text-green-500">+15.3%</span>
              </div>
            </div>
            <div className="p-3 bg-purple-100 dark:bg-purple-900/30 rounded-lg">
              <TrendingUp className="text-purple-600" size={24} />
            </div>
          </div>
        </div>

        <div className={`p-6 rounded-xl ${isDark ? 'bg-gray-900 border-gray-800' : 'bg-white border-gray-200'} border shadow-sm`}>
          <div className="flex items-start justify-between">
            <div>
              <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Low Stock Items</p>
              <h3 className={`text-2xl font-semibold mt-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>24</h3>
              <div className="flex items-center gap-1 mt-2">
                <TrendingDown size={16} className="text-red-500" />
                <span className="text-sm text-red-500">Needs attention</span>
              </div>
            </div>
            <div className="p-3 bg-red-100 dark:bg-red-900/30 rounded-lg">
              <AlertTriangle className="text-red-600" size={24} />
            </div>
          </div>
        </div>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-2 gap-6">
        {/* Sales Chart */}
        <div className={`p-6 rounded-xl ${isDark ? 'bg-gray-900 border-gray-800' : 'bg-white border-gray-200'} border shadow-sm`}>
          <h3 className={`font-semibold mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>Weekly Sales</h3>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={salesData}>
              <CartesianGrid strokeDasharray="3 3" stroke={isDark ? '#374151' : '#e5e7eb'} />
              <XAxis dataKey="name" stroke={isDark ? '#9ca3af' : '#6b7280'} />
              <YAxis stroke={isDark ? '#9ca3af' : '#6b7280'} />
              <Tooltip
                contentStyle={{
                  backgroundColor: isDark ? '#1f2937' : '#ffffff',
                  border: `1px solid ${isDark ? '#374151' : '#e5e7eb'}`,
                  borderRadius: '8px',
                  color: isDark ? '#ffffff' : '#000000'
                }}
              />
              <Line type="monotone" dataKey="sales" stroke="#3b82f6" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Recent Transactions */}
        <div className={`p-6 rounded-xl ${isDark ? 'bg-gray-900 border-gray-800' : 'bg-white border-gray-200'} border shadow-sm`}>
          <h3 className={`font-semibold mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>Recent Transactions</h3>
          <div className="space-y-3">
            {recentTransactions.map((transaction) => (
              <div key={transaction.id} className={`flex items-center justify-between p-3 rounded-lg ${isDark ? 'bg-gray-800' : 'bg-gray-50'}`}>
                <div>
                  <p className={`font-medium ${isDark ? 'text-white' : 'text-gray-900'}`}>{transaction.customer}</p>
                  <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                    {transaction.id} • {transaction.items} items • {transaction.time}
                  </p>
                </div>
                <span className={`font-semibold ${isDark ? 'text-green-400' : 'text-green-600'}`}>
                  ${transaction.amount.toFixed(2)}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Low Stock Alerts */}
      <div className={`p-6 rounded-xl ${isDark ? 'bg-gray-900 border-gray-800' : 'bg-white border-gray-200'} border shadow-sm`}>
        <div className="flex items-center gap-2 mb-4">
          <AlertTriangle className="text-red-500" size={20} />
          <h3 className={`font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>Low Stock Alerts</h3>
        </div>
        <div className="grid grid-cols-4 gap-4">
          {lowStockItems.map((item) => (
            <div key={item.name} className={`p-4 rounded-lg border ${isDark ? 'bg-gray-800 border-red-900' : 'bg-red-50 border-red-200'}`}>
              <div className="flex items-start justify-between">
                <div>
                  <p className={`font-medium ${isDark ? 'text-white' : 'text-gray-900'}`}>{item.name}</p>
                  <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>{item.category}</p>
                </div>
                <Package className={`${isDark ? 'text-red-400' : 'text-red-600'}`} size={18} />
              </div>
              <div className="mt-3">
                <span className={`text-lg font-semibold ${isDark ? 'text-red-400' : 'text-red-600'}`}>
                  {item.quantity} left
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
