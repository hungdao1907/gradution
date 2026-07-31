import { motion } from 'framer-motion';

export default function Invitation() {
  return (
    <section id="loi-tri-an">
      <div className="section-bg" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=1400')" }}></div>
      <div className="section-inner">
        <div className="section-eyebrow">LỜI TRI ÂN</div>
        <h2 className="section-title">Tri ân để gắn kết, <em>biết ơn để vươn xa</em></h2>

        <div className="letter-text">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          >
            <p>
              Hành trình 4 năm đại học tại Trường Đại học Văn Lang đã khép lại, mở ra một chương mới trên con đường trưởng thành của con. Nhìn lại chặng đường đã qua, từ những ngày đầu bỡ ngỡ bước chân vào giảng đường cho đến khoảnh khắc khoác lên mình chiếc áo cử nhân, lời cảm ơn đầu tiên và to lớn nhất con xin được dành cho Ba Mẹ...
            </p>
            <p>
              Con cũng xin gửi lời tri ân sâu sắc và chân thành nhất đến Ban Giám hiệu cùng toàn thể quý Thầy Cô Trường Đại học Văn Lang, đặc biệt là các Thầy Cô thuộc khoa Công nghệ Thông tin...
            </p>
            <p>
              Cuối cùng, mình muốn gửi lời cảm ơn đặc biệt đến những người bạn, những người anh em tuyệt vời đã đồng hành cùng mình trong suốt khoảng thời gian thanh xuân tươi đẹp vừa qua. Chúc cho tất cả chúng ta luôn giữ vững ngọn lửa nhiệt huyết và gặt hái nhiều thành công!
            </p>

            <div className="signature">
              <div className="sig-mark">Cát Tiên</div>
              <div className="sig-name">Đồng Nguyễn Cát Tiên</div>
            </div>
          </motion.div>

          <motion.img
            className="letter-photo"
            src="/hero_img_CT.png"
            alt="Ảnh tốt nghiệp"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2 }}
          />
        </div>
      </div>
    </section>
  );
}
