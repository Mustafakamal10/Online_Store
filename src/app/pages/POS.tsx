import { useState } from 'react';
import { Search, Plus, Minus, Trash2, CreditCard, DollarSign, Tag } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';
import { useNotifications } from '../contexts/NotificationContext';

interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  barcode: string;
}

interface CartItem extends Product {
  quantity: number;
  discount: number;
}

const availableProducts: Product[] = [
  { id: '1', name: 'Milk', price: 4.99, category: 'Dairy', barcode: '1234567890123' },
  { id: '2', name: 'Bread', price: 2.99, category: 'Bakery', barcode: '1234567890124' },
  { id: '3', name: 'Eggs', price: 6.99, category: 'Dairy', barcode: '1234567890125' },
  { id: '4', name: 'Tomatoes', price: 3.49, category: 'Vegetables', barcode: '1234567890126' },
  { id: '5', name: 'Chicken Breast', price: 12.99, category: 'Meat', barcode: '1234567890127' },
  { id: '6', name: 'Rice', price: 8.99, category: 'Grains', barcode: '1234567890128' },
  { id: '7', name: 'Orange Juice', price: 5.49, category: 'Beverages', barcode: '1234567890129' },
  { id: '8', name: 'Apples', price: 4.99, category: 'Fruits', barcode: '1234567890130' },
];

export function POS() {
  const { isDark } = useTheme();
  const { addNotification } = useNotifications();
  const [searchQuery, setSearchQuery] = useState('');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [showDiscountModal, setShowDiscountModal] = useState(false);
  const [discountAmount, setDiscountAmount] = useState(0);
  const [showPaymentModal, setShowPaymentModal] = useState(false);

  const filteredProducts = availableProducts.filter(product =>
    product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    product.barcode.includes(searchQuery)
  );

  const addToCart = (product: Product) => {
    const existingItem = cart.find(item => item.id === product.id);
    if (existingItem) {
      setCart(cart.map(item =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
    } else {
      setCart([...cart, { ...product, quantity: 1, discount: 0 }]);
    }
  };

  const updateQuantity = (id: string, quantity: number) => {
    if (quantity <= 0) {
      setCart(cart.filter(item => item.id !== id));
    } else {
      setCart(cart.map(item =>
        item.id === id ? { ...item, quantity } : item
      ));
    }
  };

  const removeFromCart = (id: string) => {
    setCart(cart.filter(item => item.id !== id));
  };

  const applyDiscount = (id: string, discount: number) => {
    setCart(cart.map(item =>
      item.id === id ? { ...item, discount } : item
    ));
  };

  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const totalDiscount = cart.reduce((sum, item) => {
    const itemTotal = item.price * item.quantity;
    return sum + (itemTotal * item.discount / 100);
  }, 0) + (subtotal * discountAmount / 100);
  const total = subtotal - totalDiscount;

  const handleCheckout = (paymentMethod: 'cash' | 'card') => {
    addNotification('success', `Payment of $${total.toFixed(2)} processed successfully via ${paymentMethod}`);
    setCart([]);
    setDiscountAmount(0);
    setShowPaymentModal(false);
  };

  return (
    <div className="h-full flex gap-6">
      {/* Left Side - Product List */}
      <div className="flex-1 space-y-6">
        <div>
          <h1 className={`text-2xl font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>Point of Sale</h1>
          <p className={`${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Scan or search products to add to cart</p>
        </div>

        {/* Search */}
        <div className="relative">
          <Search className={`absolute left-3 top-1/2 -translate-y-1/2 ${isDark ? 'text-gray-400' : 'text-gray-400'}`} size={20} />
          <input
            type="text"
            placeholder="Search by name or scan barcode..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className={`w-full pl-10 pr-4 py-3 rounded-lg ${
              isDark
                ? 'bg-gray-900 text-white placeholder-gray-400 border-gray-800'
                : 'bg-white text-gray-900 placeholder-gray-500 border-gray-200'
            } border focus:outline-none focus:ring-2 focus:ring-blue-500`}
          />
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-3 gap-4">
          {filteredProducts.map((product) => (
            <button
              key={product.id}
              onClick={() => addToCart(product)}
              className={`p-4 rounded-xl ${
                isDark
                  ? 'bg-gray-900 border-gray-800 hover:bg-gray-800'
                  : 'bg-white border-gray-200 hover:bg-gray-50'
              } border text-left transition-colors`}
            >
              <div className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-500'} mb-1`}>{product.category}</div>
              <div className={`font-medium ${isDark ? 'text-white' : 'text-gray-900'} mb-2`}>{product.name}</div>
              <div className={`text-lg font-semibold ${isDark ? 'text-blue-400' : 'text-blue-600'}`}>
                ${product.price.toFixed(2)}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Right Side - Cart */}
      <div className={`w-96 ${isDark ? 'bg-gray-900 border-gray-800' : 'bg-white border-gray-200'} border rounded-xl p-6 flex flex-col`}>
        <h2 className={`text-xl font-semibold mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>Current Sale</h2>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto space-y-3 mb-4">
          {cart.length === 0 ? (
            <div className="text-center py-12">
              <p className={`${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Cart is empty</p>
              <p className={`text-sm ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>Add products to start a sale</p>
            </div>
          ) : (
            cart.map((item) => (
              <div key={item.id} className={`p-3 rounded-lg ${isDark ? 'bg-gray-800' : 'bg-gray-50'}`}>
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1">
                    <p className={`font-medium ${isDark ? 'text-white' : 'text-gray-900'}`}>{item.name}</p>
                    <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                      ${item.price.toFixed(2)} each
                    </p>
                  </div>
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className={`${isDark ? 'text-gray-400 hover:text-red-400' : 'text-gray-500 hover:text-red-600'}`}
                  >
                    <Trash2 size={18} />
                  </button>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className={`p-1 rounded ${isDark ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-200 hover:bg-gray-300'}`}
                    >
                      <Minus size={16} />
                    </button>
                    <span className={`w-8 text-center ${isDark ? 'text-white' : 'text-gray-900'}`}>{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className={`p-1 rounded ${isDark ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-200 hover:bg-gray-300'}`}
                    >
                      <Plus size={16} />
                    </button>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => {
                        const discount = prompt('Enter discount % for this item:');
                        if (discount) applyDiscount(item.id, parseFloat(discount));
                      }}
                      className={`p-1 ${isDark ? 'text-gray-400 hover:text-blue-400' : 'text-gray-500 hover:text-blue-600'}`}
                    >
                      <Tag size={16} />
                    </button>
                    <span className={`font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                      ${((item.price * item.quantity) * (1 - item.discount / 100)).toFixed(2)}
                    </span>
                  </div>
                </div>

                {item.discount > 0 && (
                  <div className="mt-2 text-xs text-green-500">
                    {item.discount}% discount applied
                  </div>
                )}
              </div>
            ))
          )}
        </div>

        {/* Summary */}
        {cart.length > 0 && (
          <>
            <div className={`space-y-2 py-4 border-t ${isDark ? 'border-gray-800' : 'border-gray-200'}`}>
              <div className="flex justify-between">
                <span className={`${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Subtotal</span>
                <span className={`${isDark ? 'text-white' : 'text-gray-900'}`}>${subtotal.toFixed(2)}</span>
              </div>

              {totalDiscount > 0 && (
                <div className="flex justify-between text-green-500">
                  <span>Total Discount</span>
                  <span>-${totalDiscount.toFixed(2)}</span>
                </div>
              )}

              <div className={`flex justify-between text-lg font-semibold pt-2 border-t ${isDark ? 'border-gray-800' : 'border-gray-200'}`}>
                <span className={`${isDark ? 'text-white' : 'text-gray-900'}`}>Total</span>
                <span className={`${isDark ? 'text-white' : 'text-gray-900'}`}>${total.toFixed(2)}</span>
              </div>
            </div>

            {/* Actions */}
            <div className="space-y-2">
              <button
                onClick={() => setShowDiscountModal(true)}
                className={`w-full flex items-center justify-center gap-2 px-4 py-3 rounded-lg ${
                  isDark
                    ? 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                <Tag size={20} />
                Apply Discount
              </button>

              <button
                onClick={() => setShowPaymentModal(true)}
                className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                <CreditCard size={20} />
                Checkout
              </button>
            </div>
          </>
        )}
      </div>

      {/* Discount Modal */}
      {showDiscountModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className={`w-full max-w-md rounded-xl ${isDark ? 'bg-gray-900 border-gray-800' : 'bg-white border-gray-200'} border shadow-xl p-6`}>
            <h3 className={`text-xl font-semibold mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>Apply Discount</h3>
            <input
              type="number"
              placeholder="Enter discount percentage"
              value={discountAmount}
              onChange={(e) => setDiscountAmount(parseFloat(e.target.value) || 0)}
              className={`w-full px-4 py-2 rounded-lg mb-4 ${
                isDark
                  ? 'bg-gray-800 text-white border-gray-700'
                  : 'bg-white text-gray-900 border-gray-300'
              } border focus:outline-none focus:ring-2 focus:ring-blue-500`}
            />
            <div className="flex gap-3">
              <button
                onClick={() => setShowDiscountModal(false)}
                className={`flex-1 px-4 py-2 rounded-lg ${
                  isDark
                    ? 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                Cancel
              </button>
              <button
                onClick={() => setShowDiscountModal(false)}
                className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                Apply
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Payment Modal */}
      {showPaymentModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className={`w-full max-w-md rounded-xl ${isDark ? 'bg-gray-900 border-gray-800' : 'bg-white border-gray-200'} border shadow-xl p-6`}>
            <h3 className={`text-xl font-semibold mb-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>Select Payment Method</h3>
            <p className={`text-2xl font-bold mb-6 ${isDark ? 'text-blue-400' : 'text-blue-600'}`}>Total: ${total.toFixed(2)}</p>

            <div className="space-y-3">
              <button
                onClick={() => handleCheckout('cash')}
                className={`w-full flex items-center justify-center gap-3 px-6 py-4 rounded-lg ${
                  isDark
                    ? 'bg-gray-800 text-white hover:bg-gray-700'
                    : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                }`}
              >
                <DollarSign size={24} />
                <span className="font-medium">Cash Payment</span>
              </button>

              <button
                onClick={() => handleCheckout('card')}
                className={`w-full flex items-center justify-center gap-3 px-6 py-4 rounded-lg ${
                  isDark
                    ? 'bg-gray-800 text-white hover:bg-gray-700'
                    : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                }`}
              >
                <CreditCard size={24} />
                <span className="font-medium">Card Payment</span>
              </button>

              <button
                onClick={() => setShowPaymentModal(false)}
                className={`w-full px-4 py-2 rounded-lg ${
                  isDark
                    ? 'text-gray-400 hover:text-gray-300'
                    : 'text-gray-600 hover:text-gray-700'
                }`}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
