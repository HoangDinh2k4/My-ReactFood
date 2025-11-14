import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import toast from 'react-hot-toast';

export default function Login() {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const navigate = useNavigate();

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Mock login - trong thực tế sẽ gọi API
    if (formData.email && formData.password) {
      const userData = {
        email: formData.email,
        name: formData.email.split('@')[0],
        loginTime: new Date().toISOString()
      };
      
      localStorage.setItem('user', JSON.stringify(userData));
      
      // Dispatch event để thông báo cho các component khác
      window.dispatchEvent(new Event('storage'));
      
      toast.success('Đăng nhập thành công!');
      navigate('/');
    } else {
      toast.error('Vui lòng nhập đầy đủ thông tin!');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 flex items-center justify-center py-12 px-4">
      <div className="max-w-md w-full glass rounded-2xl shadow-2xl p-8 animate-fadeInUp">
        <h1 className="text-4xl font-bold text-center text-white mb-8 gradient-text">
          Đăng nhập
        </h1>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-white mb-2">
              📧 Email
            </label>
            <input
              type="email"
              name="email"
              required
              value={formData.email}
              onChange={handleInputChange}
              className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all"
              placeholder="nhập email của bạn"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-white mb-2">
              🔒 Mật khẩu
            </label>
            <input
              type="password"
              name="password"
              required
              value={formData.password}
              onChange={handleInputChange}
              className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all"
              placeholder="nhập mật khẩu"
            />
          </div>

          <button
            type="submit"
            className="w-full btn-primary text-lg py-4 rounded-xl font-semibold"
          >
            🚀 Đăng nhập
          </button>
        </form>

        <div className="mt-6 text-center">
          <p className="text-gray-300">
            Chưa có tài khoản?{' '}
            <span className="text-orange-300 font-semibold">
              Đăng ký ngay (demo - nhập email/mật khẩu bất kỳ)
            </span>
          </p>
        </div>

        <div className="mt-8 text-center">
          <Link to="/" className="text-orange-300 hover:text-orange-200 font-semibold transition-colors">
            ← Quay lại trang chủ
          </Link>
        </div>

        {/* Demo credentials */}
        <div className="mt-6 p-4 bg-white/10 rounded-xl">
          <p className="text-gray-300 text-sm text-center">
            <strong>Demo:</strong> Nhập bất kỳ email và mật khẩu nào
          </p>
          <p className="text-gray-400 text-xs text-center mt-1">
            Ví dụ: user@reactfood.com / 123456
          </p>
        </div>
      </div>
    </div>
  );
}