/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MapPin, Phone, Clock } from 'lucide-react';
import { motion } from 'motion/react';

export default function App() {
  return (
    <div className="min-h-screen bg-[#ff7526] flex items-center justify-center p-4 font-sans">
      <motion.div 
        className="box bg-white w-full max-w-md rounded-lg overflow-hidden shadow-[15px_15px_30px_rgba(0,0,0,0.3)]"
        whileHover={{ 
          x: [0, -5, 5, -5, 5, 0],
        }}
        transition={{ 
          duration: 0.4,
          ease: "easeInOut"
        }}
      >
        <div 
          className="top h-[330px] relative bg-cover bg-center flex items-end p-6"
          style={{ backgroundImage: 'url("https://pic.pimg.tw/sidney6811/1529508979-1559019819_n.jpg")' }}
        >
          {/* Overlay for better text readability */}
          <div className="absolute inset-0 bg-black/30" />
          
          <h2 className="relative z-10 text-white text-3xl font-bold flex flex-col">
            浮光書店 
            <span className="smalltext text-sm font-normal opacity-80 mt-1">IlluminationBooks</span>
          </h2>
        </div>

        <div className="p-6 space-y-6">
          <ul className="space-y-4">
            <li className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-[#ff7526] shrink-0 mt-1" />
              <div>
                <span className="text-xs text-gray-400 uppercase tracking-wider font-semibold">地址</span>
                <h3 className="text-gray-700 font-medium">號 2 樓, No. 16赤峰街47巷大同區台北市103</h3>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <Phone className="w-5 h-5 text-[#ff7526] shrink-0 mt-1" />
              <div>
                <span className="text-xs text-gray-400 uppercase tracking-wider font-semibold">電話</span>
                <h3 className="text-gray-700 font-medium">02 2550 7288</h3>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <Clock className="w-5 h-5 text-[#ff7526] shrink-0 mt-1" />
              <div>
                <span className="text-xs text-gray-400 uppercase tracking-wider font-semibold">開放時間</span>
                <h3 className="text-gray-700 font-medium">今日正常營業 · 14:00–21:30</h3>
              </div>
            </li>
          </ul>

          <div className="bottoms flex gap-3 pt-2">
            <a 
              className="btn1 flex-1 bg-[#ff7526] text-white text-center py-3 rounded-md font-semibold hover:bg-[#e66a22] transition-colors" 
              href="#"
            >
              前往網站
            </a>
            <a 
              className="btn2 flex-1 border-2 border-[#ff7526] text-[#ff7526] text-center py-3 rounded-md font-semibold hover:bg-[#ff7526]/5 transition-colors" 
              href="#"
            >
              更多訊息
            </a>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
