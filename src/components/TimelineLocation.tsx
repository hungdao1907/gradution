import { motion } from 'framer-motion';

export default function TimelineLocation() {
  return (
    <section id="lichtrinh" className="py-10 px-4 flex justify-center">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
        className="max-w-2xl w-full bg-[var(--color-brand-card)] p-10 md:p-14 rounded-3xl border border-white/5 backdrop-blur-md shadow-2xl"
      >
        <h2 className="font-sans text-sm tracking-[0.2em] text-gray-400 mb-10 uppercase text-center">Lịch Trình</h2>
        
        <div className="space-y-8">
          <div className="flex flex-col items-center text-center pb-8 border-b border-white/10">
            <p className="font-serif text-3xl text-brand-gold italic mb-2">07:00 Sáng</p>
            <p className="font-sans text-gray-300">Thứ Hai, 10/08/2026</p>
          </div>

          <div className="flex flex-col items-center text-center pt-4">
            <p className="font-sans text-sm tracking-[0.2em] text-gray-400 mb-4 uppercase">Địa Điểm</p>
            <p className="font-serif text-2xl text-white italic mb-2">Đại học Văn Lang (Cơ sở 3)</p>
            <p className="font-sans text-gray-400 text-sm max-w-sm">69/68 Đặng Thùy Trâm, Phường 13, Bình Thạnh, TP.HCM</p>
            
            <a 
              href="https://maps.app.goo.gl/hS5S8zvLZQxz4yNz5"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 px-8 py-3 rounded-full border border-brand-gold text-brand-gold hover:bg-brand-gold hover:text-black transition-all duration-300 font-sans text-sm tracking-widest uppercase"
            >
              Xem Bản Đồ
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
