import { motion } from "framer-motion";
import Med from "../assets/med.png";

function OutputPage() {
  return (
    <div className="w-full mt-[15rem] flex flex-col items-center">

      {/* Logo พร้อมอนิเมชัน */}
      <motion.img
        src={Med}
        alt="Med"
        className="w-84 h-77" // กำหนดขนาดได้ตามต้องการ
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 120, damping: 10 }}
      />

      {/* Text from Image */}
      <motion.div
        className="w-[70%] mx-auto mt-[5rem]"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        viewport={{ once: true, amount: 0.2 }}
      >
        <h2 className="text-gray-700 font-semibold text-lg mb-3">
          Text from Image
        </h2>
        <div className="bg-gray-50 border border-gray-200 rounded-xl shadow-sm p-6">
          <p className="text-gray-700 leading-relaxed">
            The patient presented with acute onset dyspnea, tachycardia, and
            pleuritic chest pain. Upon auscultation, diminished breath sounds
            were noted on the right hemithorax. A chest radiograph revealed a
            moderate right-sided pneumothorax. Arterial blood gas analysis
            indicated hypoxemia with a PaO₂ of 62 mmHg on room air. The patient
            was immediately administered supplemental oxygen and underwent tube
            thoracostomy with successful re-expansion of the lung. Continuous
            monitoring and follow-up imaging were scheduled to assess for
            recurrence and ensure complete resolution.
          </p>
        </div>
      </motion.div>

      {/* Output */}
      <motion.div
        className="w-[70%] mx-auto my-[7rem]"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
        viewport={{ once: true, amount: 0.2 }}
      >
        <h2 className="text-gray-700 font-semibold text-lg mb-3">Output</h2>
        <div className="bg-gray-50 border border-gray-200 rounded-xl shadow-sm p-6">
          <p className="text-gray-700 leading-relaxed">
            The patient came in with sudden trouble breathing, a fast heartbeat,
            and sharp chest pain that got worse when breathing in. When the
            doctor listened to their chest, they noticed the breath sounds were
            weaker on the right side. An X-ray showed that there was air trapped
            outside the right lung, causing it to partially collapse. A blood
            test showed low oxygen levels. The patient was given extra oxygen
            right away, and a tube was placed in the chest to release the air
            and help the lung expand again. The medical team will keep a close
            eye on the patient and take more X-rays to make sure everything is
            healing properly and the problem doesn’t come back.
          </p>
        </div>
      </motion.div>
    </div>
  );
}

export default OutputPage;
