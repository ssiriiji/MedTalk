import { useState, useEffect } from "react";
import Voice from "../assets/voice.png";
import Landingpage from "../assets/landingpage.png";
import { motion } from "framer-motion"; // ✅ import

function VoiceInput() {
  const [text, setText] = useState("");
  const [listening, setListening] = useState(false);
  let recognition;

  useEffect(() => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = true;
      recognition.lang = "th-TH";

      recognition.onresult = (event) => {
        const transcript = Array.from(event.results)
          .map((result) => result[0].transcript)
          .join("");
        setText(transcript);
      };

      recognition.onend = () => {
        setListening(false);
      };
    } else {
      alert("Browser นี้ไม่รองรับ Speech Recognition");
    }

    return () => {
      if (recognition) recognition.stop();
    };
  }, []);

  const handleListen = () => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) return;

    if (!listening) {
      recognition.start();
      setListening(true);
    } else {
      recognition.stop();
      setListening(false);
    }
  };

  return (
    <div className="flex flex-col items-center p-4 space-y-4 mt-[12rem]">
      <div className="absolute -top-20 -left-20 w-72 h-72 bg-blue-300 rounded-full blur-3xl opacity-50"></div>
      <div className="absolute top-60 -right-20 w-96 h-96 bg-blue-400 rounded-full blur-3xl opacity-50"></div>

      <div className="absolute top-35 right-25 hidden lg:block">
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
          Voice Input
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-4 max-w-2xl text-gray-600 mb-[2rem]"
        >
          We translate complex medical terms into simple, everyday language that
          anyone can understand. Our mission is to make health information more
          accessible, accurate, and useful for everyone.
        </motion.p>
      </main>

      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="พูดหรือพิมพ์ข้อความ..."
        className="border border-gray-300 rounded-lg p-2 w-80 focus:outline-none focus:ring-2 focus:ring-blue-400 mb-[3rem]"
      />

      {/* ใช้รูปภาพแทนปุ่ม */}
      <img
        src={Voice}
        alt="Start/Stop Listening"
        onClick={handleListen}
        className={`w-48 h-48 cursor-pointer transition-transform ${
          listening ? "animate-pulse" : "hover:scale-110"
        }`}
      />
    </div>
  );
}

export default VoiceInput;
