import { ChevronRight, Apple } from "lucide-react";
export function Hero() {
  const categories = [
    "Woman's Fashion",
    "Men's Fashion",
    "Electronics",
    "Home & Lifestyle",
    "Medicine",
    "Sports & Outdoor",
    "Baby's & Toys",
    "Groceries & Pets",
    "Health & Beauty"
  ];
  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex gap-8">
        {/* Sidebar Categories */}
        <div className="w-64 flex-shrink-0">
          <div className="space-y-4">
            {categories.map((category, index) => (
              <div key={index} className="flex items-center justify-between group cursor-pointer">
                <span className="text-black hover:text-red-primary transition-colors">
                  {category}
                </span>
                {(category === "Woman's Fashion" || category === "Men's Fashion") && (
                  <ChevronRight className="h-4 w-4 text-gray-400 group-hover:text-red-primary transition-colors" />
                )}
              </div>
            ))}
          </div>
        </div>
        {/* Vertical divider */}
        <div className="w-px bg-gray-300"></div>
        {/* Main Hero Banner */}
        <div className="flex-1 bg-black text-white relative overflow-hidden rounded-sm">
          <div className="flex items-center h-96">
            {/* Left content */}
            <div className="flex-1 p-12">
              <div className="flex items-center gap-2 mb-6">
                <Apple className="h-8 w-8" />
                <span className="text-lg">iPhone 14 Series</span>
              </div>
              <h1 className="text-5xl font-semibold mb-6 leading-tight">
                Up to 10%<br />
                off Voucher
              </h1>
              <div className="flex items-center gap-2">
                <button className="text-white underline underline-offset-8 text-lg font-medium hover:no-underline transition-all">
                  Shop Now
                </button>
                <ChevronRight className="h-5 w-5" />
              </div>
            </div>
            {/* Right content - iPhone image placeholder */}
            <div className="flex-1 flex items-center justify-center">
              <div className="w-80 h-80 bg-gradient-to-br from-purple-600 to-pink-600 rounded-3xl flex items-center justify-center">
                <Apple className="h-24 w-24 text-white" />
              </div>
            </div>
          </div>
          {/* Navigation dots */}
          <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex gap-3">
            {[...Array(5)].map((_, index) => (
              <div
                key={index}
                className={`w-3 h-3 rounded-full ${
                  index === 2 ? 'bg-red-primary' : 'bg-white/30'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}





