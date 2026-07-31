import { useState } from 'react';
import type { FormEvent } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Check } from 'lucide-react';

export default function Guestbook() {
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const [messages, setMessages] = useState([
    { id: 1, name: "Những chú báo", message: "Chúc thầy có một cuộc đời rực rỡ", date: "23/07/2026" },
    { id: 2, name: "Khang Báo lửa IT", message: "Chúc mừng ku em đã tốt nghiệp. Sớm ngày làm sếp để tuyển tui về làm nhé bạn. Thành công nhé.", date: "23/07/2026" }
  ]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;

    setStatus('loading');
    // Simulated delay for UI
    setTimeout(() => {
      setStatus('success');
      setMessages([{ id: Date.now(), name, message, date: "Vừa xong" }, ...messages]);
      setName('');
      setMessage('');
      setTimeout(() => setStatus('idle'), 3000);
    }, 1000);
  };

  return (
    <section id="guestbook" className="relative py-24 min-h-screen flex items-center bg-[#0a0a0a]">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img src="/assets/nenluubut-DCfn_7i0.png" alt="Campus Background" className="w-full h-full object-cover opacity-30" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a] via-transparent to-[#0a0a0a]"></div>
        <div className="absolute inset-0 bg-black/50"></div>
      </div>

      <div className="max-w-6xl mx-auto w-full px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="font-sans text-[10px] tracking-[0.3em] text-brand-gold uppercase mb-4">GUESTBOOK</p>
          <h2 className="font-serif text-5xl md:text-6xl text-white italic mb-6">Sổ Lưu Bút</h2>
          <p className="font-sans text-gray-300 font-light">Một vài dòng nhắn gửi, một chữ ký nhỏ đủ để lưu lại kỷ niệm thật đẹp.</p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8 lg:gap-16 items-start">
          
          {/* Form Column */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-1/3 bg-[#0d0d0d]/90 backdrop-blur-md p-8 rounded-2xl border border-white/5 shadow-2xl"
          >
            <h3 className="font-sans text-xs tracking-[0.2em] text-gray-400 uppercase mb-8">ĐỂ LẠI LỜI NHẮN</h3>
            
            {status === 'success' ? (
              <div className="flex flex-col items-center justify-center py-10 text-center">
                <div className="w-16 h-16 rounded-full border border-brand-gold flex items-center justify-center mb-6">
                  <Check size={32} className="text-brand-gold" />
                </div>
                <h4 className="font-sans text-xl text-white mb-2">Đã gửi thành công</h4>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-4 py-4 bg-[#141414] border border-white/10 rounded-xl focus:outline-none focus:border-brand-gold/50 transition-colors text-white placeholder-gray-600 font-sans text-sm"
                    placeholder="Tên / Biệt danh"
                    disabled={status === 'loading'}
                  />
                </div>
                <div>
                  <textarea
                    required
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full px-4 py-4 bg-[#141414] border border-white/10 rounded-xl focus:outline-none focus:border-brand-gold/50 transition-colors text-white placeholder-gray-600 font-sans text-sm resize-none"
                    placeholder="Lời chúc của bạn..."
                    disabled={status === 'loading'}
                  />
                </div>
                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="w-full py-4 bg-gradient-to-r from-[#d4af37] to-[#e5c158] hover:opacity-90 rounded-xl text-black font-sans font-medium text-sm flex items-center justify-center gap-2 transition-all disabled:opacity-50"
                >
                  GỬI LỜI CHÚC <ArrowRight size={16} />
                </button>
              </form>
            )}
          </motion.div>

          {/* Messages Column */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="w-full lg:w-2/3"
          >
            <div className="flex items-center gap-4 mb-8 border-b border-white/10 pb-4">
              <h3 className="font-sans text-xl font-medium text-white">Những lời chúc</h3>
              <span className="px-4 py-1 bg-white/10 border border-white/10 rounded-full text-xs text-gray-300 font-medium">
                {messages.length}
              </span>
            </div>

            <div className="space-y-4 max-h-[600px] overflow-y-auto pr-2 custom-scrollbar">
              {messages.map((msg) => (
                <div key={msg.id} className="bg-[#0f0f11]/80 backdrop-blur-sm p-6 rounded-2xl border border-white/5">
                  <div className="flex gap-4">
                    <div className="w-12 h-12 rounded-full bg-brand-gold flex-shrink-0 flex items-center justify-center text-black font-sans font-bold text-lg">
                      {msg.name.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <div className="mb-1">
                        <p className="font-sans font-semibold text-white text-base">{msg.name}</p>
                        <p className="text-xs text-gray-500 font-sans">{msg.date}</p>
                      </div>
                      <p className="font-sans text-sm text-gray-300 leading-relaxed mt-3">{msg.message}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}
