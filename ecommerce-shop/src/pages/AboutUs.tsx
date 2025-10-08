import React from 'react';
import { 
  Users, 
  Target, 
  Award, 
  Heart, 
  Shield, 
  Globe, 
  Phone, 
  Mail, 
  MapPin,
  Star,
  TrendingUp,
  ShoppingBag,
  Truck
} from 'lucide-react';

const AboutUs: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-900">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-slate-800 to-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              About Our Company
            </h1>
            <p className="text-xl md:text-2xl text-slate-300 max-w-3xl mx-auto">
              We're passionate about bringing you the best products and exceptional shopping experiences
            </p>
          </div>
        </div>
      </div>

      {/* Company Story */}
      <div className="py-16 bg-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-slate-100 mb-6">Our Story</h2>
              <p className="text-lg text-slate-300 mb-6">
                Founded in 2020, we started with a simple mission: to make quality products accessible to everyone. 
                What began as a small local shop has grown into a trusted online destination for customers worldwide.
              </p>
              <p className="text-lg text-slate-300 mb-6">
                We believe that great products shouldn't come with a premium price tag. Our team works tirelessly 
                to source the best items, negotiate fair prices, and deliver exceptional customer service.
              </p>
              <p className="text-lg text-slate-300">
                Today, we serve thousands of happy customers and continue to expand our product range while 
                maintaining the personal touch that made us successful from the start.
              </p>
            </div>
            <div className="relative">
              <div className="bg-emerald-100 rounded-2xl p-8">
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-slate-800 rounded-lg p-6 text-center">
                    <div className="text-3xl font-bold text-emerald-600 mb-2">10K+</div>
                    <div className="text-slate-300">Happy Customers</div>
                  </div>
                  <div className="bg-slate-800 rounded-lg p-6 text-center">
                    <div className="text-3xl font-bold text-emerald-600 mb-2">500+</div>
                    <div className="text-slate-300">Products</div>
                  </div>
                  <div className="bg-slate-800 rounded-lg p-6 text-center">
                    <div className="text-3xl font-bold text-emerald-600 mb-2">50+</div>
                    <div className="text-slate-300">Brands</div>
                  </div>
                  <div className="bg-slate-800 rounded-lg p-6 text-center">
                    <div className="text-3xl font-bold text-emerald-600 mb-2">24/7</div>
                    <div className="text-slate-300">Support</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mission & Vision */}
      <div className="py-16 bg-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-100 mb-4">Our Mission & Vision</h2>
            <p className="text-lg text-slate-300 max-w-3xl mx-auto">
              We're driven by our commitment to excellence and customer satisfaction
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-blue-50 rounded-xl p-8 text-center">
              <Target className="w-16 h-16 text-emerald-600 mx-auto mb-6" />
              <h3 className="text-2xl font-bold text-slate-900 mb-4">Our Mission</h3>
              <p className="text-slate-800">
                To provide our customers with high-quality products at competitive prices, 
                delivered with exceptional service and a seamless shopping experience.
              </p>
            </div>
            
            <div className="bg-purple-50 rounded-xl p-8 text-center">
              <TrendingUp className="w-16 h-16 text-purple-600 mx-auto mb-6" />
              <h3 className="text-2xl font-bold text-slate-900 mb-4">Our Vision</h3>
              <p className="text-slate-800">
                To become the leading online marketplace, known for quality, reliability, 
                and customer satisfaction across all our product categories.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Core Values */}
      <div className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-100 mb-4">Our Core Values</h2>
            <p className="text-lg text-slate-300 max-w-3xl mx-auto">
              These principles guide everything we do and shape our company culture
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-emerald-100 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6">
                <Heart className="w-10 h-10 text-emerald-600" />
              </div>
              <h3 className="text-xl font-semibold text-slate-100 mb-3">Customer First</h3>
              <p className="text-slate-300">
                Our customers are at the heart of every decision we make. We listen, learn, and adapt to serve them better.
              </p>
            </div>
            
            <div className="text-center">
              <div className="bg-green-100 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6">
                <Award className="w-10 h-10 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold text-slate-100 mb-3">Quality</h3>
              <p className="text-slate-300">
                We never compromise on quality. Every product in our catalog meets our high standards.
              </p>
            </div>
            
            <div className="text-center">
              <div className="bg-purple-100 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6">
                <Shield className="w-10 h-10 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold text-slate-100 mb-3">Integrity</h3>
              <p className="text-slate-300">
                We conduct business with honesty, transparency, and ethical practices at all times.
              </p>
            </div>
            
            <div className="text-center">
              <div className="bg-orange-100 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6">
                <Globe className="w-10 h-10 text-orange-600" />
              </div>
              <h3 className="text-xl font-semibold text-slate-100 mb-3">Innovation</h3>
              <p className="text-slate-300">
                We continuously innovate to improve our services and stay ahead of customer needs.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Team Section */}
      <div className="py-16 bg-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-100 mb-4">Meet Our Team</h2>
            <p className="text-lg text-slate-300 max-w-3xl mx-auto">
              Dedicated professionals committed to delivering excellence
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-32 h-32 bg-gray-200 rounded-full mx-auto mb-6 flex items-center justify-center">
                <Users className="w-16 h-16 text-gray-400" />
              </div>
              <h3 className="text-xl font-semibold text-slate-100 mb-2">DHARUN PRAKASH GT</h3>
              <p className="text-emerald-600 mb-2">CEO & Founder</p>
              <p className="text-slate-300 text-sm">
                Passionate entrepreneur with 15+ years of experience in e-commerce and retail.
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-32 h-32 bg-gray-200 rounded-full mx-auto mb-6 flex items-center justify-center">
                <Users className="w-16 h-16 text-gray-400" />
              </div>
              <h3 className="text-xl font-semibold text-slate-100 mb-2">DHARUN VIDYAKAR KS</h3>
              <p className="text-emerald-600 mb-2">Head of Operations</p>
              <p className="text-slate-300 text-sm">
                Expert in supply chain management and customer service operations.
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-32 h-32 bg-gray-200 rounded-full mx-auto mb-6 flex items-center justify-center">
                <Users className="w-16 h-16 text-gray-400" />
              </div>
              <h3 className="text-xl font-semibold text-slate-100 mb-2">DHARANISH S</h3>
              <p className="text-emerald-600 mb-2">Head of Technology</p>
              <p className="text-slate-300 text-sm">
                Tech enthusiast focused on creating seamless digital experiences.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Why Choose Us */}
      <div className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-100 mb-4">Why Choose Us?</h2>
            <p className="text-lg text-slate-300 max-w-3xl mx-auto">
              Discover what makes us different from the competition
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-slate-800 rounded-xl p-6 shadow-sm border border-gray-200">
              <div className="flex items-center mb-4">
                <Star className="w-6 h-6 text-yellow-500 mr-3" />
                <h3 className="text-xl font-semibold text-slate-100">Quality Products</h3>
              </div>
              <p className="text-slate-300">
                We carefully curate our product selection to ensure only the best items make it to our catalog.
              </p>
            </div>
            
            <div className="bg-slate-800 rounded-xl p-6 shadow-sm border border-gray-200">
              <div className="flex items-center mb-4">
                <ShoppingBag className="w-6 h-6 text-blue-500 mr-3" />
                <h3 className="text-xl font-semibold text-slate-100">Wide Selection</h3>
              </div>
              <p className="text-slate-300">
                From electronics to fashion, home goods to sports equipment, we have something for everyone.
              </p>
            </div>
            
            <div className="bg-slate-800 rounded-xl p-6 shadow-sm border border-gray-200">
              <div className="flex items-center mb-4">
                <Shield className="w-6 h-6 text-green-500 mr-3" />
                <h3 className="text-xl font-semibold text-slate-100">Secure Shopping</h3>
              </div>
              <p className="text-slate-300">
                Your security is our priority with SSL encryption and secure payment processing.
              </p>
            </div>
            
            <div className="bg-slate-800 rounded-xl p-6 shadow-sm border border-gray-200">
              <div className="flex items-center mb-4">
                <Truck className="w-6 h-6 text-purple-500 mr-3" />
                <h3 className="text-xl font-semibold text-slate-100">Fast Shipping</h3>
              </div>
              <p className="text-slate-300">
                Quick and reliable shipping to get your products to you as soon as possible.
              </p>
            </div>
            
            <div className="bg-slate-800 rounded-xl p-6 shadow-sm border border-gray-200">
              <div className="flex items-center mb-4">
                <Phone className="w-6 h-6 text-orange-500 mr-3" />
                <h3 className="text-xl font-semibold text-slate-100">24/7 Support</h3>
              </div>
              <p className="text-slate-300">
                Our customer support team is always ready to help you with any questions or concerns.
              </p>
            </div>
            
            <div className="bg-slate-800 rounded-xl p-6 shadow-sm border border-gray-200">
              <div className="flex items-center mb-4">
                <Award className="w-6 h-6 text-red-500 mr-3" />
                <h3 className="text-xl font-semibold text-slate-100">Best Prices</h3>
              </div>
              <p className="text-slate-300">
                We work hard to offer competitive prices and regular deals to save you money.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Contact Section */}
      <div className="py-16 bg-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-100 mb-4">Get in Touch</h2>
            <p className="text-lg text-slate-300 max-w-3xl mx-auto">
              Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-emerald-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Phone className="w-8 h-8 text-emerald-600" />
              </div>
              <h3 className="text-lg font-semibold text-slate-100 mb-2">Phone</h3>
              <p className="text-slate-300">8838953935</p>
              <p className="text-slate-300 text-sm">Mon-Fri 9AM-6PM EST</p>
            </div>
            
            <div className="text-center">
              <div className="bg-green-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Mail className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-lg font-semibold text-slate-100 mb-2">Email</h3>
              <p className="text-slate-300">dharunprakash9@gmail.com</p>
              <p className="text-slate-300 text-sm">We'll respond within 24 hours</p>
            </div>
            
            <div className="text-center">
              <div className="bg-purple-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <MapPin className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="text-lg font-semibold text-slate-100 mb-2">Address</h3>
              <p className="text-slate-300">6/39,Govindampalayam,Andankovil,Karur,639008</p>
              <p className="text-slate-300 text-sm">Tamil Nadu, India</p>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="py-16 bg-gradient-to-r from-emerald-600 to-purple-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-6">
            Ready to Start Shopping?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Join thousands of satisfied customers who trust us for their shopping needs
          </p>
          <button className="bg-slate-800 text-emerald-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-colors">
            Explore Our Products
          </button>
        </div>
      </div>
    </div>
  );
};

export default AboutUs;
