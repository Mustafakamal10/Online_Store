import { Package, TrendingDown, AlertTriangle, Truck } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';

interface InventoryItem {
  id: string;
  name: string;
  category: string;
  quantity: number;
  reorderLevel: number;
  supplier: string;
  lastRestocked: string;
}

const inventoryData: InventoryItem[] = [
  { id: '1', name: 'Milk', category: 'Dairy', quantity: 50, reorderLevel: 20, supplier: 'Dairy Fresh Co.', lastRestocked: '2026-03-30' },
  { id: '2', name: 'Bread', category: 'Bakery', quantity: 80, reorderLevel: 30, supplier: 'Baker\'s Delight', lastRestocked: '2026-04-01' },
  { id: '3', name: 'Eggs', category: 'Dairy', quantity: 120, reorderLevel: 40, supplier: 'Farm Fresh Eggs', lastRestocked: '2026-03-29' },
  { id: '4', name: 'Tomatoes', category: 'Vegetables', quantity: 15, reorderLevel: 25, supplier: 'Green Valley Farms', lastRestocked: '2026-03-28' },
  { id: '5', name: 'Chicken Breast', category: 'Meat', quantity: 35, reorderLevel: 20, supplier: 'Premium Meats Ltd.', lastRestocked: '2026-03-31' },
  { id: '6', name: 'Rice', category: 'Grains', quantity: 100, reorderLevel: 50, supplier: 'Global Grains Inc.', lastRestocked: '2026-03-25' },
  { id: '7', name: 'Orange Juice', category: 'Beverages', quantity: 45, reorderLevel: 30, supplier: 'Citrus Beverages', lastRestocked: '2026-03-30' },
  { id: '8', name: 'Apples', category: 'Fruits', quantity: 8, reorderLevel: 20, supplier: 'Orchard Fresh', lastRestocked: '2026-03-27' },
  { id: '9', name: 'Yogurt', category: 'Dairy', quantity: 12, reorderLevel: 25, supplier: 'Dairy Fresh Co.', lastRestocked: '2026-03-26' },
  { id: '10', name: 'Pasta', category: 'Grains', quantity: 65, reorderLevel: 30, supplier: 'Italian Imports', lastRestocked: '2026-03-29' },
];

const suppliers = [
  { name: 'Dairy Fresh Co.', contact: '+1 (555) 123-4567', email: 'orders@dairyfresh.com' },
  { name: 'Baker\'s Delight', contact: '+1 (555) 234-5678', email: 'sales@bakersdelight.com' },
  { name: 'Farm Fresh Eggs', contact: '+1 (555) 345-6789', email: 'info@farmfresheggs.com' },
  { name: 'Green Valley Farms', contact: '+1 (555) 456-7890', email: 'orders@greenvalley.com' },
  { name: 'Premium Meats Ltd.', contact: '+1 (555) 567-8901', email: 'sales@premiummeats.com' },
];

export function Inventory() {
  const { isDark } = useTheme();

  const lowStockItems = inventoryData.filter(item => item.quantity < item.reorderLevel);
  const totalItems = inventoryData.reduce((sum, item) => sum + item.quantity, 0);

  const getStockStatus = (item: InventoryItem) => {
    const percentage = (item.quantity / item.reorderLevel) * 100;
    if (percentage < 50) return { color: 'red', label: 'Critical' };
    if (percentage < 100) return { color: 'yellow', label: 'Low' };
    return { color: 'green', label: 'Good' };
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className={`text-2xl font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>Inventory Management</h1>
        <p className={`${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Monitor stock levels and manage suppliers</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-4 gap-6">
        <div className={`p-6 rounded-xl ${isDark ? 'bg-gray-900 border-gray-800' : 'bg-white border-gray-200'} border shadow-sm`}>
          <div className="flex items-start justify-between">
            <div>
              <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Total Items</p>
              <h3 className={`text-2xl font-semibold mt-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>{totalItems}</h3>
            </div>
            <div className="p-3 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
              <Package className="text-blue-600" size={24} />
            </div>
          </div>
        </div>

        <div className={`p-6 rounded-xl ${isDark ? 'bg-gray-900 border-gray-800' : 'bg-white border-gray-200'} border shadow-sm`}>
          <div className="flex items-start justify-between">
            <div>
              <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Product Lines</p>
              <h3 className={`text-2xl font-semibold mt-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>{inventoryData.length}</h3>
            </div>
            <div className="p-3 bg-purple-100 dark:bg-purple-900/30 rounded-lg">
              <Package className="text-purple-600" size={24} />
            </div>
          </div>
        </div>

        <div className={`p-6 rounded-xl ${isDark ? 'bg-gray-900 border-gray-800' : 'bg-white border-gray-200'} border shadow-sm`}>
          <div className="flex items-start justify-between">
            <div>
              <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Low Stock</p>
              <h3 className={`text-2xl font-semibold mt-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>{lowStockItems.length}</h3>
            </div>
            <div className="p-3 bg-red-100 dark:bg-red-900/30 rounded-lg">
              <AlertTriangle className="text-red-600" size={24} />
            </div>
          </div>
        </div>

        <div className={`p-6 rounded-xl ${isDark ? 'bg-gray-900 border-gray-800' : 'bg-white border-gray-200'} border shadow-sm`}>
          <div className="flex items-start justify-between">
            <div>
              <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Suppliers</p>
              <h3 className={`text-2xl font-semibold mt-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>{suppliers.length}</h3>
            </div>
            <div className="p-3 bg-green-100 dark:bg-green-900/30 rounded-lg">
              <Truck className="text-green-600" size={24} />
            </div>
          </div>
        </div>
      </div>

      {/* Inventory Table */}
      <div className={`rounded-xl ${isDark ? 'bg-gray-900 border-gray-800' : 'bg-white border-gray-200'} border shadow-sm overflow-hidden`}>
        <div className="p-6 border-b border-gray-200 dark:border-gray-800">
          <h3 className={`font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>Stock Levels</h3>
        </div>
        <table className="w-full">
          <thead className={`${isDark ? 'bg-gray-800' : 'bg-gray-50'}`}>
            <tr>
              <th className={`px-6 py-3 text-left text-xs font-medium ${isDark ? 'text-gray-400' : 'text-gray-500'} uppercase tracking-wider`}>Product</th>
              <th className={`px-6 py-3 text-left text-xs font-medium ${isDark ? 'text-gray-400' : 'text-gray-500'} uppercase tracking-wider`}>Category</th>
              <th className={`px-6 py-3 text-left text-xs font-medium ${isDark ? 'text-gray-400' : 'text-gray-500'} uppercase tracking-wider`}>Current Stock</th>
              <th className={`px-6 py-3 text-left text-xs font-medium ${isDark ? 'text-gray-400' : 'text-gray-500'} uppercase tracking-wider`}>Reorder Level</th>
              <th className={`px-6 py-3 text-left text-xs font-medium ${isDark ? 'text-gray-400' : 'text-gray-500'} uppercase tracking-wider`}>Status</th>
              <th className={`px-6 py-3 text-left text-xs font-medium ${isDark ? 'text-gray-400' : 'text-gray-500'} uppercase tracking-wider`}>Supplier</th>
              <th className={`px-6 py-3 text-left text-xs font-medium ${isDark ? 'text-gray-400' : 'text-gray-500'} uppercase tracking-wider`}>Last Restocked</th>
            </tr>
          </thead>
          <tbody className={`divide-y ${isDark ? 'divide-gray-800' : 'divide-gray-200'}`}>
            {inventoryData.map((item) => {
              const status = getStockStatus(item);
              return (
                <tr key={item.id} className={isDark ? 'hover:bg-gray-800' : 'hover:bg-gray-50'}>
                  <td className={`px-6 py-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>{item.name}</td>
                  <td className={`px-6 py-4 ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>{item.category}</td>
                  <td className={`px-6 py-4`}>
                    <span className={`font-semibold ${
                      status.color === 'red' ? 'text-red-600 dark:text-red-400' :
                      status.color === 'yellow' ? 'text-yellow-600 dark:text-yellow-400' :
                      'text-green-600 dark:text-green-400'
                    }`}>
                      {item.quantity}
                    </span>
                  </td>
                  <td className={`px-6 py-4 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>{item.reorderLevel}</td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      status.color === 'red'
                        ? 'bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400'
                        : status.color === 'yellow'
                        ? 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-600 dark:text-yellow-400'
                        : 'bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400'
                    }`}>
                      {status.label}
                    </span>
                  </td>
                  <td className={`px-6 py-4 ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>{item.supplier}</td>
                  <td className={`px-6 py-4 ${isDark ? 'text-gray-400' : 'text-gray-500'} text-sm`}>
                    {new Date(item.lastRestocked).toLocaleDateString()}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Suppliers Section */}
      <div className={`rounded-xl ${isDark ? 'bg-gray-900 border-gray-800' : 'bg-white border-gray-200'} border shadow-sm`}>
        <div className="p-6 border-b border-gray-200 dark:border-gray-800">
          <h3 className={`font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>Supplier Information</h3>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-2 gap-4">
            {suppliers.map((supplier) => (
              <div key={supplier.name} className={`p-4 rounded-lg ${isDark ? 'bg-gray-800' : 'bg-gray-50'}`}>
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                    <Truck className="text-blue-600" size={20} />
                  </div>
                  <div className="flex-1">
                    <h4 className={`font-medium mb-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>{supplier.name}</h4>
                    <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                      📞 {supplier.contact}
                    </p>
                    <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                      ✉️ {supplier.email}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
