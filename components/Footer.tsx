import Icon from './Icon';
import { delay } from '@/lib/anim';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="rule" />
        <div className="foot-main" data-reveal>
          <div className="foot-brand">
            <p className="deva">महाराष्ट्र नव उद्योजक केंद्र</p>
            <p className="display">Maharashtra<br />Nav Udyojak Kendra</p>
            <p className="deva">स्वप्नांना उद्योगाची साथ.</p>
            <p>Small machines. Practical training.<br />A beginning of your own.</p>
          </div>
          <div>
            <p className="f-head">Find us in Maharashtra</p>
            <div className="offices">
              <address><b>Kolhapur</b>Office No. 104, 2nd Floor, Sai Samarth Venture, A Ward, near Rankala S.T. Stand, Dudhali, Kolhapur 416012</address>
              <address><b>Pune</b>Shop No. 109, First Floor, Ashoka Center, Bibwewadi Chowk, Satara Road, Pune</address>
              <address><b>Chhatrapati Sambhaji Nagar</b>812 Kamgar Chowk, Prabodhankar Thackeray Nagar, Chhatrapati Sambhaji Nagar 431005</address>
            </div>
          </div>
          <div className="foot-links">
            <div>
              <p className="f-head">Explore</p>
              <a href="#approach">Our Approach</a>
              <a href="#machines">Machines</a>
              <a href="#stories">Success Stories</a>
              <a href="#videos">Gallery</a>
            </div>
            <div>
              <p className="f-head">Policy</p>
              <a href="https://navudyojak.com/privacy-policy.php">Privacy Policy</a>
              <a href="https://navudyojak.com/terms-conditions.php">Terms &amp; Conditions</a>
              <a href="https://navudyojak.com/refund-policy.php">Refund Policy</a>
              <a href="https://navudyojak.com/warranty.php">Warranty</a>
            </div>
            <div>
              <p className="f-head">Contact</p>
              <a href="tel:+917421070809">74210 70809</a>
              <a href="tel:+917020192006">70201 92006</a>
              <a href="mailto:info@navudyojak.com">info@navudyojak.com</a>
            </div>
          </div>
        </div>
        <div className="rule" />
        <div className="foot-bottom" data-reveal style={delay(100)}>
          <p>© 2026 Maharashtra Nav Udyojak Kendra. All rights reserved.</p>
          <div className="socials">
            <a href="https://www.facebook.com/MaharashtraNavUdyojakKendra" target="_blank" rel="noopener" aria-label="Facebook"><Icon id="i-facebook" /></a>
            <a href="https://www.youtube.com/@maharashtranavudyojak" target="_blank" rel="noopener" aria-label="YouTube"><Icon id="i-youtube" /></a>
            <a href="https://www.instagram.com/maharashtranavudyojakkendra/" target="_blank" rel="noopener" aria-label="Instagram"><Icon id="i-instagram" /></a>
          </div>
        </div>
      </div>
    </footer>
  );
}
