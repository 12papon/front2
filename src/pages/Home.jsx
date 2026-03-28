import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Globe, Zap, Shield, Sparkles } from "lucide-react";
import { Link } from "react-router";

const Home = () => {
  return (
    <div className="overflow-hidden select-none">
      {/* --- Hero Section --- */}
      <section className="relative pt-20 pb-32 bg-white">
        <div className="container mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="px-4 py-2 rounded-full bg-blue-50 text-blue-600 text-sm font-semibold mb-6 inline-block">
              নতুন কি আসছে দেখুন <Sparkles size={16} className="inline ml-1" />
            </span>
            <h1 className="text-5xl md:text-7xl font-extrabold text-gray-900 mb-6 leading-tight">
              আপনার ডিজিটাল আইডেন্টিটি <br />
              <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                সহজ এবং সুন্দর করুন
              </span>
            </h1>
            <p className="text-gray-600 text-lg md:text-xl max-w-2xl mx-auto mb-10">
              আমরা আপনাকে দিচ্ছি লেটেস্ট টেকনোলজি আর অসাধারণ ডিজাইনের মেলবন্ধন।
              লুসিড আইকন আর ফ্রেমার মোশন দিয়ে তৈরি আপনার স্বপ্নের ওয়েবসাইট।
            </p>

            <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
              <Link to="/contact">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 bg-blue-600 text-white rounded-full font-bold shadow-lg hover:bg-blue-700 transition-all flex items-center gap-2"
                >
                  শুরু করুন <ArrowRight size={20} />
                </motion.button>
              </Link>
              <Link to="/about">
                <button className="px-8 py-4 text-gray-700 font-semibold hover:text-blue-600 transition-colors">
                  আমাদের সম্পর্কে জানুন
                </button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* --- Features Section --- */}
      <section className="py-24 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              আমরা কেন সেরা?
            </h2>
            <div className="w-20 h-1 bg-blue-600 mx-auto mt-4 rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <motion.div
              whileHover={{ y: -10 }}
              className="p-8 bg-white rounded-2xl shadow-sm border border-gray-100"
            >
              <div className="w-14 h-14 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600 mb-6">
                <Zap size={28} />
              </div>
              <h3 className="text-xl font-bold mb-3">দ্রুত গতি</h3>
              <p className="text-gray-600">
                আমাদের কোড অপ্টিমাইজড থাকে তাই লোডিং টাইম অনেক কম।
              </p>
            </motion.div>

            {/* Feature 2 */}
            <motion.div
              whileHover={{ y: -10 }}
              className="p-8 bg-white rounded-2xl shadow-sm border border-gray-100"
            >
              <div className="w-14 h-14 bg-green-100 rounded-lg flex items-center justify-center text-green-600 mb-6">
                <Shield size={28} />
              </div>
              <h3 className="text-xl font-bold mb-3">নিরাপদ সার্ভিস</h3>
              <p className="text-gray-600">
                আপনার তথ্য সুরক্ষায় আমরা ব্যবহার করি লেটেস্ট সিকিউরিটি প্রোটোকল।
              </p>
            </motion.div>

            {/* Feature 3 */}
            <motion.div
              whileHover={{ y: -10 }}
              className="p-8 bg-white rounded-2xl shadow-sm border border-gray-100"
            >
              <div className="w-14 h-14 bg-purple-100 rounded-lg flex items-center justify-center text-purple-600 mb-6">
                <Globe size={28} />
              </div>
              <h3 className="text-xl font-bold mb-3">গ্লোবাল সাপোর্ট</h3>
              <p className="text-gray-600">
                বিশ্বের যেকোনো প্রান্ত থেকে আমাদের সাথে কানেক্টেড থাকতে পারেন।
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* --- Simple Stats/Social Proof --- */}
      <section className="py-16 bg-blue-600">
        <div className="container mx-auto px-6 text-center text-white">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div>
              <p className="text-4xl font-bold mb-2">৫০০+</p>
              <p className="text-blue-100 text-sm">হ্যাপি ক্লায়েন্ট</p>
            </div>
            <div>
              <p className="text-4xl font-bold mb-2">১২০০+</p>
              <p className="text-blue-100 text-sm">প্রজেক্ট সম্পন্ন</p>
            </div>
            <div>
              <p className="text-4xl font-bold mb-2">২৪/৭</p>
              <p className="text-blue-100 text-sm">সাপোর্ট</p>
            </div>
            <div>
              <p className="text-4xl font-bold mb-2">৯৯.৯%</p>
              <p className="text-blue-100 text-sm">সন্তুষ্টি</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
