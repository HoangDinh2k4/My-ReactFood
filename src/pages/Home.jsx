import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';

export default function Home() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-40"></div>
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse"></div>
          <div className="absolute top-1/3 right-1/4 w-64 h-64 bg-yellow-500 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse animation-delay-2000"></div>
          <div className="absolute bottom-1/4 left-1/2 w-64 h-64 bg-pink-500 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse animation-delay-4000"></div>
        </div>
        
        <div className={`relative z-10 text-center px-4 max-w-4xl mx-auto transition-all duration-1000 ${
          isVisible ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-10'
        }`}>
          <h1 className="text-6xl md:text-8xl font-bold text-white mb-6 animate-fadeInUp">
            <span className="gradient-text">React</span>
            <span className="text-orange-400">Food</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-200 mb-8 leading-relaxed animate-fadeInUp animation-delay-200">
            Khám phá hương vị ẩm thực Việt Nam đích thực với những món ăn được chế biến 
            tinh tế từ các nguyên liệu tươi ngon nhất. Trải nghiệm ẩm thực tuyệt vời ngay tại nhà!
          </p>
          <div className="animate-fadeInUp animation-delay-400">
            <Link 
              to="/menu"
              className="btn-primary text-lg px-12 py-4 text-xl inline-block"
            >
              🍽️ Khám Phá Menu Ngay
            </Link>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white rounded-full mt-2"></div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <h2 className="text-4xl font-bold text-center text-white mb-16 animate-fadeInUp">
            Tại sao chọn <span className="gradient-text">ReactFood</span>?
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: "🚀",
                title: "Giao hàng siêu tốc",
                description: "Giao hàng trong vòng 30 phút, đảm bảo nóng hổi",
                color: "from-blue-500 to-cyan-500"
              },
              {
                icon: "🌱",
                title: "Nguyên liệu tươi sống",
                description: "100% nguyên liệu tươi ngon, đảm bảo an toàn vệ sinh",
                color: "from-green-500 to-emerald-500"
              },
              {
                icon: "💰",
                title: "Giá cả hợp lý",
                description: "Chất lượng 5 sao với mức giá cực kỳ phải chăng",
                color: "from-orange-500 to-red-500"
              },
              {
                icon: "👨‍🍳",
                title: "Đầu bếp chuyên nghiệp",
                description: "Đội ngũ đầu bếp giàu kinh nghiệm, tận tâm",
                color: "from-purple-500 to-pink-500"
              },
              {
                icon: "⭐",
                title: "Đánh giá 5 sao",
                description: "Hàng nghìn khách hàng hài lòng với dịch vụ",
                color: "from-yellow-500 to-amber-500"
              },
              {
                icon: "🎁",
                title: "Ưu đãi đặc biệt",
                description: "Nhiều chương trình khuyến mãi hấp dẫn hàng tuần",
                color: "from-indigo-500 to-blue-500"
              }
            ].map((feature, index) => (
              <div 
                key={index}
                className="glass rounded-2xl p-6 text-center hover-lift card-hover animate-fadeInUp"
                style={{ animationDelay: `${index * 200}ms` }}
              >
                <div className={`w-20 h-20 mx-auto mb-4 rounded-2xl bg-gradient-to-r ${feature.color} flex items-center justify-center text-2xl`}>
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
                <p className="text-gray-300 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto text-center">
          <div className="glass rounded-3xl p-12 max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold text-white mb-6">
              Sẵn sàng trải nghiệm ẩm thực tuyệt vời?
            </h2>
            <p className="text-xl text-gray-200 mb-8">
              Đặt món ngay và nhận ưu đãi 10% cho đơn hàng đầu tiên!
            </p>
            <Link 
              to="/menu"
              className="btn-primary text-lg px-12 py-4 text-xl inline-block pulse-glow"
            >
              🎉 Đặt Món Ngay
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}