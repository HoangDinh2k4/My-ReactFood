import { Link } from 'react-router-dom';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-br from-gray-900 to-black text-white pt-16 pb-8">
      <div className="container mx-auto px-4">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          
          {/* Company Info */}
          <div className="lg:col-span-2 lg:pl-8">
            <Link to="/" className="text-3xl font-bold gradient-text mb-4 block max-w-md text-center">
            🍜 ReactFood
            </Link>
            <p className="text-gray-300 mb-6 leading-relaxed max-w-md">
              Khám phá hương vị ẩm thực Việt Nam đích thực với những món ăn được chế biến 
              tinh tế từ các nguyên liệu tươi ngon nhất. Mang đến trải nghiệm ẩm thực tuyệt vời ngay tại nhà bạn.
            </p>
            <div className="flex space-x-4">
              {[
                { icon: "📱", label: "Facebook" },
                { icon: "📸", label: "Instagram" },
                { icon: "🐦", label: "Twitter" },
                { icon: "📹", label: "TikTok" }
              ].map((social, index) => (
                <button
                  key={index}
                  className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center hover:bg-orange-500 transition-all duration-300 transform hover:scale-110 hover-lift"
                  title={social.label}
                >
                  <span className="text-lg">{social.icon}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-xl font-bold mb-6 text-white">Liên hệ</h3>
            <div className="space-y-4">
              {[
                { icon: "📍", text: "123 Đường Ẩm Thực, Quận 1, TP.HCM" },
                { icon: "📞", text: "1900 1234" },
                { icon: "✉️", text: "info@reactfood.com" },
                { icon: "🕒", text: "7:00 - 22:00 (T2 - CN)" }
              ].map((contact, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <span className="text-orange-400 mt-1">{contact.icon}</span>
                  <span className="text-gray-300">{contact.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-gray-400 text-center md:text-left lg:pl-8">
              <p>
                © {currentYear} <span className="text-orange-400 font-semibold">ReactFood</span>. 
                Made with ❤️ for Vietnamese cuisine.
              </p>
            </div>
            
            <div className="flex space-x-6 text-sm md:mr-8">
              <Link to="/privacy" className="text-gray-400 hover:text-orange-400 transition-colors">
                Chính sách bảo mật
              </Link>
              <Link to="/terms" className="text-gray-400 hover:text-orange-400 transition-colors">
                Điều khoản dịch vụ
              </Link>
              <Link to="/contact" className="text-gray-400 hover:text-orange-400 transition-colors">
                Liên hệ
              </Link>
            </div>
          </div>
        </div>

        {/* Back to Top Button */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-8 right-8 w-12 h-12 bg-orange-500 text-white rounded-full shadow-lg hover:bg-orange-600 transition-all duration-300 transform hover:scale-110 flex items-center justify-center z-40 back-to-top"
          title="Lên đầu trang"
        >
          ↑
        </button>
      </div>
    </footer>
  );
}