import { useState } from 'react';
import toast from 'react-hot-toast';

export default function CartItem({ item, onUpdate, onRemove }) {
  const [showConfirm, setShowConfirm] = useState(false);

  const updateQuantity = (newQuantity) => {
    if (newQuantity < 1) return;
    onUpdate(item.id, newQuantity);
  };

  const handleRemove = () => {
    onRemove(item.id);
    setShowConfirm(false);
    toast.success('Đã xóa món khỏi giỏ hàng');
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-4 mb-4">
      <div className="flex items-center space-x-4">
        <img 
          src={item.image} 
          alt={item.name}
          className="w-20 h-20 object-cover rounded-lg"
        />
        
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-gray-800">{item.name}</h3>
          <p className="text-orange-500 font-bold">{item.price.toLocaleString()} VNĐ</p>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={() => updateQuantity(item.quantity - 1)}
            className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center hover:bg-gray-300"
          >
            -
          </button>
          <span className="w-12 text-center font-semibold">{item.quantity}</span>
          <button
            onClick={() => updateQuantity(item.quantity + 1)}
            className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center hover:bg-gray-300"
          >
            +
          </button>
        </div>

        <div className="text-right">
          <p className="text-lg font-bold text-gray-800">
            {(item.price * item.quantity).toLocaleString()} VNĐ
          </p>
          <button
            onClick={() => setShowConfirm(true)}
            className="text-red-500 hover:text-red-700 text-sm mt-1"
          >
            Xóa
          </button>
        </div>
      </div>

      {/* Confirm Modal */}
      {showConfirm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg max-w-sm mx-4">
            <h3 className="text-lg font-semibold mb-4">Xác nhận xóa</h3>
            <p className="text-gray-600 mb-4">Bạn có chắc muốn xóa {item.name} khỏi giỏ hàng?</p>
            <div className="flex space-x-2">
              <button
                onClick={handleRemove}
                className="flex-1 bg-red-500 text-white py-2 rounded-lg hover:bg-red-600"
              >
                Xóa
              </button>
              <button
                onClick={() => setShowConfirm(false)}
                className="flex-1 bg-gray-300 text-gray-700 py-2 rounded-lg hover:bg-gray-400"
              >
                Hủy
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}