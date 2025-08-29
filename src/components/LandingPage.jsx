import { useRef } from "react";
import { Upload } from "lucide-react";
import { motion } from "framer-motion";   // ✅ import
import Landingpage from "../assets/landingpage.png";

function LandingPage() {
  const fileInputRef = useRef(null);

  const handleBoxClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files.length > 0) {
      const file = e.target.files[0];
      console.log("Selected file:", file.name);
    }
  };

  return (
    <div className="mt-[12rem] relative">
      {/* วงกลมฟุ้ง */}
      <div className="absolute -top-20 -left-20 w-72 h-72 bg-blue-300 rounded-full blur-3xl opacity-50"></div>
      <div className="absolute top-60 -right-20 w-96 h-96 bg-blue-400 rounded-full blur-3xl opacity-50"></div>

      <div className="absolute -top-15 right-20 hidden lg:block">
        <img src={Landingpage} alt="Landingpage" />
      </div>

      <main className="flex flex-col items-center justify-center text-center px-6">
        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-3xl md:text-4xl font-semibold text-gray-900"
        >
          Upload Medical Documents
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-4 max-w-2xl text-gray-600"
        >
          We translate complex medical terms into simple, everyday language that anyone
          can understand. Our mission is to make health information more accessible,
          accurate, and useful for everyone.
        </motion.p>

        {/* Upload Box */}
        <motion.div
          onClick={handleBoxClick}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-12 w-80 h-52 flex items-center justify-center rounded-xl bg-gradient-to-br from-blue-50 to-blue-100 shadow-sm cursor-pointer hover:shadow-md transition"
        >
          <Upload className="w-12 h-12 text-blue-500" strokeWidth={2} />
        </motion.div>

        {/* Hidden File Input */}
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          className="hidden"
        />
      </main>
    </div>
  );
}

export default LandingPage;
