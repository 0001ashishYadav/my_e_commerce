import React from "react";
import { Link } from "react-router";
import {
  ChevronRight,
  Zap,
  Truck,
  Shield,
  RefreshCw,
  Award,
  ArrowRight,
} from "lucide-react";
import { PRODUCTS } from "../data";
import ProductCard from "../components/ProductCard";

const Home = () => {
  const featuredProducts = PRODUCTS.slice(0, 4);

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <div className="relative bg-linear-to-br from-purple-700 via-pink-600 to-blue-600 text-white min-h-[600px] flex items-center">
        <div className="absolute inset-0 opacity-20 pointer-events-none">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `radial-gradient(circle at 20% 50%, rgba(255,255,255,0.2) 0%, transparent 50%),
                              radial-gradient(circle at 80% 80%, rgba(255,255,255,0.2) 0%, transparent 50%)`,
            }}
          ></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-in">
              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full mb-6 border border-white/20">
                <Zap className="w-4 h-4 text-yellow-300 animate-pulse" />
                <span className="text-sm font-medium text-yellow-100">
                  New Summer Collection 2024
                </span>
              </div>
              <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
                Elevate Your <br />
                <span className="text-transparent bg-clip-text bg-linear-to-r from-yellow-300 via-pink-200 to-white">
                  Lifestyle
                </span>
              </h1>
              <p className="text-xl text-purple-100 mb-8 max-w-lg">
                Discover premium products curated for the modern aesthete.
                Unbeatable quality at prices you'll love.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  to="/shop"
                  className="bg-white text-purple-600 px-8 py-4 rounded-full font-bold hover:bg-gray-100 transition-all transform hover:scale-105 shadow-xl flex items-center gap-2"
                >
                  Start Shopping <ChevronRight className="w-5 h-5" />
                </Link>
                <Link
                  to="/about"
                  className="px-8 py-4 rounded-full font-bold border-2 border-white/30 hover:bg-white/10 transition-all text-white"
                >
                  Learn More
                </Link>
              </div>
            </div>

            <div className="hidden lg:block relative animate-float">
              <div className="absolute inset-0 bg-linear-to-tr from-purple-500/30 to-pink-500/30 rounded-full blur-3xl"></div>
              <img
                src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=800&q=80"
                alt="Fashion Model"
                className="relative rounded-3xl shadow-2xl transform rotate-3 hover:rotate-0 transition-transform duration-700 border-4 border-white/20"
              />
              {/* Floating Cards */}
              <div
                className="absolute -bottom-10 -left-10 bg-white/90 backdrop-blur p-4 rounded-2xl shadow-xl text-gray-800 max-w-xs animate-bounce"
                style={{ animationDuration: "3s" }}
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-green-100 rounded-full text-green-600">
                    <Truck className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-bold text-sm">Free Shipping</p>
                    <p className="text-xs text-gray-500">On orders over $50</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Wave Divider */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg
            viewBox="0 0 1440 120"
            className="w-full h-16 md:h-24 fill-gray-50"
          >
            <path d="M0,64L48,80C96,96,192,128,288,128C384,128,480,96,576,85.3C672,75,768,85,864,96C960,107,1056,117,1152,112C1248,107,1344,85,1392,74.7L1440,64L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path>
          </svg>
        </div>
      </div>

      {/* Features Section */}
      <div className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Truck,
                color: "purple",
                title: "Free Shipping",
                desc: "Global delivery on all orders over $50",
              },
              {
                icon: Shield,
                color: "blue",
                title: "Secure Payment",
                desc: "100% secure payment processing",
              },
              {
                icon: RefreshCw,
                color: "pink",
                title: "30 Days Return",
                desc: "Simply return it within 30 days",
              },
            ].map((feature, idx) => (
              <div
                key={idx}
                className="bg-white p-8 rounded-3xl shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-gray-100"
              >
                <div
                  className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 bg-${feature.color}-50 text-${feature.color}-600`}
                >
                  <feature.icon className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold mb-2 text-gray-900">
                  {feature.title}
                </h3>
                <p className="text-gray-500 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Featured Products */}
      <div className="bg-white py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <span className="text-purple-600 font-semibold tracking-wider uppercase text-sm">
                Don't Miss Out
              </span>
              <h2 className="text-4xl font-bold mt-2 text-gray-900">
                Featured Products
              </h2>
            </div>
            <Link
              to="/shop"
              className="group flex items-center text-gray-600 hover:text-purple-600 font-medium transition-colors"
            >
              View Collection{" "}
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredProducts.map((product, idx) => (
              <ProductCard key={product.id} product={product} index={idx} />
            ))}
          </div>
        </div>
      </div>

      {/* Promo Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        <div className="relative rounded-3xl overflow-hidden bg-gray-900 text-white">
          <div className="absolute inset-0">
            <img
              src="https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=1600&q=80"
              alt="Promo"
              className="w-full h-full object-cover opacity-40"
            />
            <div className="absolute inset-0 bg-linear-to-r from-black/80 via-black/50 to-transparent"></div>
          </div>

          <div className="relative z-10 px-8 py-16 md:p-20">
            <div className="flex items-center gap-2 mb-4 text-yellow-400">
              <Award className="w-6 h-6" />
              <span className="font-bold tracking-wide">LIMITED OFFER</span>
            </div>
            <h2 className="text-4xl md:text-6xl font-bold mb-6 max-w-2xl">
              Get 30% Off On
              <br />
              Accessories
            </h2>
            <p className="text-gray-300 text-lg mb-8 max-w-xl">
              Upgrade your style with our premium selection of accessories.
              Offer valid until stocks last.
            </p>
            <Link
              to="/shop"
              className="inline-block bg-white text-gray-900 px-10 py-4 rounded-full font-bold hover:bg-yellow-300 transition-colors shadow-lg"
            >
              Grab the Deal
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
