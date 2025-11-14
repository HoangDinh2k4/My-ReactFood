import { Link, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';

export default function Header() {
  const [cartCount, setCartCount] = useState(0);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  // Hàm cập nhật số lượng giỏ hàng
  const updateCartCount = () => {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    setCartCount(totalItems);
  };

  // Hàm kiểm tra trạng thái đăng nhập
  const checkAuthStatus = () => {
    const userData = localStorage.getItem('user');
    if (userData) {
      try {
        const parsedUser = JSON.parse(userData);
        setIsLoggedIn(true);
        setUser(parsedUser);
      } catch (error) {
        console.error('Error parsing user data:', error);
        setIsLoggedIn(false);
        setUser(null);
      }
    } else {
      setIsLoggedIn(false);
      setUser(null);
    }
  };

  useEffect(() => {
    // Khởi tạo lần đầu
    checkAuthStatus();
    updateCartCount();

    // Lắng nghe sự kiện scroll
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    // Lắng nghe sự kiện storage (từ các tab khác)
    const handleStorageChange = () => {
      checkAuthStatus();
      updateCartCount();
    };

    // TẠO MỘT CUSTOM EVENT ĐỂ LẮNG NGHE TỪ CHÍNH TAB NÀY
    const handleCartUpdate = () => {
      updateCartCount();
    };

    // Đăng ký event listeners
    window.addEventListener('scroll', handleScroll);
    window.addEventListener('storage', handleStorageChange);
    window.addEventListener('cartUpdated', handleCartUpdate); // THÊM DÒNG NÀY
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('cartUpdated', handleCartUpdate); // VÀ DÒNG NÀY
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('user');
    setIsLoggedIn(false);
    setUser(null);
    window.dispatchEvent(new Event('storage'));
    toast.success('Đã đăng xuất thành công!');
    navigate('/');
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? 'glass shadow-lg' : 'bg-transparent'
    }`}>
      <div className="container mx-auto px-4 py-3">
        <div className="flex justify-between items-center">
          <Link to="/" className="text-2xl font-bold gradient-text hover-lift">
            🍜 ReactFood
          </Link>
          
          <nav className="flex items-center space-x-6">
            <Link to="/" className="text-white hover:text-orange-200 transition-all duration-300 font-medium hover-lift">
              Trang chủ
            </Link>
            <Link to="/menu" className="text-white hover:text-orange-200 transition-all duration-300 font-medium hover-lift">
              Menu
            </Link>
            <Link to="/cart" className="relative text-white hover:text-orange-200 transition-all duration-300 font-medium hover-lift">
              🛒 Giỏ hàng
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-6 h-6 text-xs flex items-center justify-center animate-bounceIn">
                  {cartCount}
                </span>
              )}
            </Link>
            
            {isLoggedIn ? (
              <div className="flex items-center space-x-4">
                <span className="text-white font-medium">
                  👋 Xin chào, {user?.name || 'User'}
                </span>
                <button 
                  onClick={handleLogout}
                  className="btn-primary text-sm"
                >
                  Đăng xuất
                </button>
              </div>
            ) : (
              <Link 
                to="/login" 
                className="btn-secondary"
              >
                Đăng nhập
              </Link>
            )}
          </nav>
        </div>
      </div>
    </header>
  );
}