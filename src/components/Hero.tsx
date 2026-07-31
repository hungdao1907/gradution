import { motion } from 'framer-motion';
import Carousel3D from './Carousel3D';
import Countdown from './Countdown';

export default function Hero() {
  return (
    <section className="hero">
      {/* Background VLU */}
      <div className="hero-bg"></div>

      {/* Dải ảnh chạy nền 3D */}
      <div className="hero-marquee">
        <Carousel3D />
      </div>

      {/* Ảnh tốt nghiệp */}
      <div className="grad-photo-wrap">
        <motion.img
          className="grad-photo"
          src="/hero_img_CT.png"
          alt="Ảnh tốt nghiệp"
          initial={{ opacity: 0, y: 80, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
        />
      </div>

      {/* Caption ở giữa */}
      <motion.div
        className="hero-caption"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.8 }}
      >
        <div className="eyebrow-gold">KÍNH MỜI THAM DỰ</div>
        <h1 className="hero-title">Lễ<br />Tốt Nghiệp</h1>
      </motion.div>

      {/* Footer: thông tin 2 bên */}
      <div className="hero-footer">
        <motion.div
          className="grad-info"
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
        >
          <h3>CỬ NHÂN</h3>
          <div className="major">CÔNG NGHỆ THÔNG TIN</div>
          <div className="year">TỐT NGHIỆP 2026</div>
          <Countdown />
        </motion.div>

        <motion.div
          className="event-info"
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
        >
          <div>Thời gian: <b>9 giờ 30 phút</b></div>
          <div>Ngày: <b>06/08/2026</b></div>
          <div className="school">ĐẠI HỌC VĂN LANG</div>
          <div>• Cơ sở 3: 69/68 Đặng Thùy Trâm, P. Bình Lợi Trung, TP. HCM</div>
        </motion.div>
      </div>
    </section>
  );
}
