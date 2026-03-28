import React from "react";
import { motion } from "framer-motion";
import { Github, Twitter, Linkedin, Instagram, Heart } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 py-12 select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 border-b border-gray-800 pb-10">
          {/* Brand Info */}
          <div>
            <h3 className="text-white text-xl font-bold mb-4">MyBrand</h3>
            <p className="text-gray-400">
              আমরা সেরা ইউজার এক্সপেরিয়েন্স নিশ্চিত করতে অত্যাধুনিক প্রযুক্তি
              ব্যবহার করি।
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col space-y-2">
            <h4 className="text-white font-semibold mb-2">Quick Links</h4>
            <a href="#" className="hover:text-blue-400 transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-blue-400 transition-colors">
              Terms of Service
            </a>
            <a href="#" className="hover:text-blue-400 transition-colors">
              Support
            </a>
          </div>

          {/* Social Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Follow Us</h4>
            <div className="flex space-x-5">
              {[Github, Twitter, Linkedin, Instagram].map((Icon, idx) => (
                <motion.a
                  key={idx}
                  href="#"
                  whileHover={{ y: -5, color: "#60a5fa" }}
                  className="p-2 bg-gray-800 rounded-full"
                >
                  <Icon size={20} />
                </motion.a>
              ))}
            </div>
          </div>
        </div>

        {/* Copyright Section */}
        <div className="mt-10 text-center flex flex-col md:flex-row justify-between items-center text-sm">
          <p>© ২০২৬ MyBrand. সর্বস্বত্ব সংরক্ষিত।</p>
          <div className="flex items-center gap-1 mt-4 md:mt-0">
            Made with <Heart size={14} className="text-red-500 fill-red-500" />{" "}
            in Bangladesh
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
