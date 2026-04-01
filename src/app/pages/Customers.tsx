import { useState } from 'react';
import { Users, Star, ShoppingBag, Search } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';

interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  joinDate: string;
  totalSpent: number;
  visits: number;
  loyaltyPoints: number;
  lastPurchase: string;
}

const customerData: Customer[] = [
  { id: '1', name: 'John Doe', email: 'john.doe@email.com', phone: '+1 (555) 111-2222', joinDate: '2025-01-15', totalSpent: 1245.50, visits: 24, loyaltyPoints: 1245, lastPurchase: '2026-03-30' },
  { id: '2', name: 'Jane Smith', email: 'jane.smith@email.com', phone: '+1 (555) 222-3333', joinDate: '2025-02-20', totalSpent: 892.30, visits: 18, loyaltyPoints: 892, lastPurchase: '2026-03-28' },
  { id: '3', name: 'Bob Johnson', email: 'bob.j@email.com', phone: '+1 (555) 333-4444', joinDate: '2024-11-10', totalSpent: 2156.75, visits: 45, loyaltyPoints: 2156, lastPurchase: '2026-04-01' },
  { id: '4', name: 'Alice Brown', email: 'alice.brown@email.com', phone: '+1 (555) 444-5555', joinDate: '2025-03-05', totalSpent: 634.20, visits: 12, loyaltyPoints: 634, lastPurchase: '2026-03-25' },
  { id: '5', name: 'Charlie Wilson', email: 'charlie.w@email.com', phone: '+1 (555) 555-6666', joinDate: '2024-09-18', totalSpent: 3421.90, visits: 67, loyaltyPoints: 3421, lastPurchase: '2026-03-31' },
  { id: '6', name: 'Diana Prince', email: 'diana.prince@email.com', phone: '+1 (555) 666-7777', joinDate: '2025-01-22', totalSpent: 1567.40, visits: 31, loyaltyPoints: 1567, lastPurchase: '2026-03-29' },
];

const purchaseHistory = [
  { date: '2026-03-30', items: 5, amount: 125.50 },
  { date: '2026-03-15', items: 3, amount: 75.25 },
  { date: '2026-03-01', items: 8, amount: 210.00 },
  { date: '2026-02-20', items: 4, amount: 98.75 },
  { date: '2026-02-10', items: 6, amount: 156.30 },
];

export function Customers() {
  const { isDark } = useTheme();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);

  const filteredCustomers = customerData.filter(customer =>
    customer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    customer.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
    customer.phone.includes(searchQuery)
  );

  const totalCustomers = customerData.length;
  const totalSpent = customerData.reduce((sum, c) => sum + c.totalSpent, 0);
  const avgSpent = totalSpent / totalCustomers;

  return (
    <div className="space-y-6">
      <div>
        <h1 className={`text-2xl font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>Customer Management</h1>
        <p className={`${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Manage customer data and loyalty programs</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-3 gap-6">
        <div className={`p-6 rounded-xl ${isDark ? 'bg-gray-900 border-gray-800' : 'bg-white border-gray-200'} border shadow-sm`}>
          <div className="flex items-start justify-between">
            <div>
              <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Total Customers</p>
              <h3 className={`text-2xl font-semibold mt-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>{totalCustomers}</h3>
            </div>
            <div className="p-3 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
              <Users className="text-blue-600" size={24} />
            </div>
          </div>
        </div>

        <div className={`p-6 rounded-xl ${isDark ? 'bg-gray-900 border-gray-800' : 'bg-white border-gray-200'} border shadow-sm`}>
          <div className="flex items-start justify-between">
            <div>
              <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Total Revenue</p>
              <h3 className={`text-2xl font-semibold mt-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>${totalSpent.toFixed(2)}</h3>
            </div>
            <div className="p-3 bg-green-100 dark:bg-green-900/30 rounded-lg">
              <ShoppingBag className="text-green-600" size={24} />
            </div>
          </div>
        </div>

        <div className={`p-6 rounded-xl ${isDark ? 'bg-gray-900 border-gray-800' : 'bg-white border-gray-200'} border shadow-sm`}>
          <div className="flex items-start justify-between">
            <div>
              <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Avg. Spent/Customer</p>
              <h3 className={`text-2xl font-semibold mt-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>${avgSpent.toFixed(2)}</h3>
            </div>
            <div className="p-3 bg-purple-100 dark:bg-purple-900/30 rounded-lg">
              <Star className="text-purple-600" size={24} />
            </div>
          </div>
        </div>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className={`absolute left-3 top-1/2 -translate-y-1/2 ${isDark ? 'text-gray-400' : 'text-gray-400'}`} size={20} />
        <input
          type="text"
          placeholder="Search customers by name, email, or phone..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className={`w-full pl-10 pr-4 py-3 rounded-lg ${
            isDark
              ? 'bg-gray-900 text-white placeholder-gray-400 border-gray-800'
              : 'bg-white text-gray-900 placeholder-gray-500 border-gray-200'
          } border focus:outline-none focus:ring-2 focus:ring-blue-500`}
        />
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* Customers List */}
        <div className={`col-span-2 rounded-xl ${isDark ? 'bg-gray-900 border-gray-800' : 'bg-white border-gray-200'} border shadow-sm overflow-hidden`}>
          <div className="p-6 border-b border-gray-200 dark:border-gray-800">
            <h3 className={`font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>Customer List</h3>
          </div>
          <div className="divide-y divide-gray-200 dark:divide-gray-800">
            {filteredCustomers.map((customer) => (
              <div
                key={customer.id}
                onClick={() => setSelectedCustomer(customer)}
                className={`p-6 cursor-pointer ${
                  selectedCustomer?.id === customer.id
                    ? isDark ? 'bg-gray-800' : 'bg-blue-50'
                    : isDark ? 'hover:bg-gray-800' : 'hover:bg-gray-50'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div>
                    <h4 className={`font-medium ${isDark ? 'text-white' : 'text-gray-900'}`}>{customer.name}</h4>
                    <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'} mt-1`}>{customer.email}</p>
                    <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>{customer.phone}</p>
                  </div>
                  <div className="text-right">
                    <p className={`font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>${customer.totalSpent.toFixed(2)}</p>
                    <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'} mt-1`}>{customer.visits} visits</p>
                    <div className="flex items-center gap-1 mt-1 justify-end">
                      <Star size={14} className="text-yellow-500 fill-yellow-500" />
                      <span className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>{customer.loyaltyPoints} pts</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Customer Details Panel */}
        <div className={`rounded-xl ${isDark ? 'bg-gray-900 border-gray-800' : 'bg-white border-gray-200'} border shadow-sm`}>
          {selectedCustomer ? (
            <>
              <div className="p-6 border-b border-gray-200 dark:border-gray-800">
                <h3 className={`font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>Customer Details</h3>
              </div>
              <div className="p-6 space-y-4">
                <div>
                  <h4 className={`text-lg font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>{selectedCustomer.name}</h4>
                  <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Member since {new Date(selectedCustomer.joinDate).toLocaleDateString()}</p>
                </div>

                <div className={`p-4 rounded-lg ${isDark ? 'bg-gray-800' : 'bg-gray-50'}`}>
                  <div className="flex items-center gap-2 mb-2">
                    <Star className="text-yellow-500 fill-yellow-500" size={20} />
                    <span className={`font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>Loyalty Points</span>
                  </div>
                  <p className={`text-2xl font-bold ${isDark ? 'text-blue-400' : 'text-blue-600'}`}>{selectedCustomer.loyaltyPoints}</p>
                  <p className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-500'} mt-1`}>1 point per $1 spent</p>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Total Spent</span>
                    <span className={`font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>${selectedCustomer.totalSpent.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Total Visits</span>
                    <span className={`font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>{selectedCustomer.visits}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Avg. Purchase</span>
                    <span className={`font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>${(selectedCustomer.totalSpent / selectedCustomer.visits).toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Last Purchase</span>
                    <span className={`font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>{new Date(selectedCustomer.lastPurchase).toLocaleDateString()}</span>
                  </div>
                </div>

                <div className={`pt-4 border-t ${isDark ? 'border-gray-800' : 'border-gray-200'}`}>
                  <h5 className={`font-medium mb-3 ${isDark ? 'text-white' : 'text-gray-900'}`}>Purchase History</h5>
                  <div className="space-y-2">
                    {purchaseHistory.map((purchase, index) => (
                      <div key={index} className={`flex justify-between text-sm p-2 rounded ${isDark ? 'bg-gray-800' : 'bg-gray-50'}`}>
                        <div>
                          <p className={`${isDark ? 'text-gray-300' : 'text-gray-700'}`}>{new Date(purchase.date).toLocaleDateString()}</p>
                          <p className={`text-xs ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>{purchase.items} items</p>
                        </div>
                        <span className={`font-semibold ${isDark ? 'text-green-400' : 'text-green-600'}`}>${purchase.amount.toFixed(2)}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </>
          ) : (
            <div className="p-12 text-center">
              <Users className={`mx-auto mb-4 ${isDark ? 'text-gray-600' : 'text-gray-400'}`} size={48} />
              <p className={`${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Select a customer to view details</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
