import Image from "next/image";
import { useRouter } from "next/router";
import Script from "next/script";
import { socialLinks } from "../lib/constants";

export default function Footer() {
  const router = useRouter();

    return
    <footer className="bg-[#1a237e] text-white pt-12 pb-8 px-4 md:px-0 border-t-4 border-[#ffd400]">
      <div
        className="zalo-chat-widget"
        data-oaid={process.env.ZALO_OAID}
        data-welcome-message="Rất vui khi được hỗ trợ bạn!"
        data-autopopup="0"
        data-width="300"
        data-height="300"
      ></div>
      <Script src="https://sp.zalo.me/plugins/sdk.js"></Script>

      <div className="container mx-auto max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand Info */}
          <div className="space-y-6">
            <div className="flex items-center space-x-3">
              <div className="w-16 h-16 relative">
                {/* <Image
                  className="cursor-pointer object-contain"
                  src={Logo}
                  layout="fill"
                  alt="SLNA FC Logo"
                /> */}
              </div>
              <p className="font-bold text-lg leading-tight uppercase tracking-wider">
                CLB bóng đá <br /> Sông Lam Nghệ An
              </p>
            </div>
            <div className="space-y-3 text-sm text-gray-300">
              <div className="flex items-start space-x-2">
                {/* <LocationMarkerIcon className="w-5 h-5 text-[#ffd400] shrink-0" /> */}
                <p>Số 6 đường Đào Tấn, Phường Cửa Nam, TP. Vinh, Nghệ An</p>
              </div>
              <div className="flex items-center space-x-2">
                {/* <PhoneIcon className="w-5 h-5 text-[#ffd400] shrink-0" /> */}
                <p>+84 238 3844482 | +84 826 137137</p>
              </div>
              <div className="flex items-center space-x-2">
                {/* <MailIcon className="w-5 h-5 text-[#ffd400] shrink-0" /> */}
                <p>info@slnafc.com | veonline@slnafc.com</p>
              </div>
              <div className="flex items-center space-x-2">
                {/* <IdentificationIcon className="w-5 h-5 text-[#ffd400] shrink-0" /> */}
                <p>MST: 2902103060</p>
              </div>
            </div>
          </div>

          {/* Policies */}
          <div>
            <h3 className="text-[#ffd400] font-bold text-lg mb-6 uppercase tracking-widest border-l-4 border-[#ffd400] pl-3">
              Chính sách
            </h3>
            <ul className="space-y-4 text-sm font-medium">
              {[
                { name: "Bảo mật thông tin cá nhân", path: "/privacy-terms" },
                { name: "Chính sách bảo hành", path: "/terms-of-use" },
                { name: "Quy trình xử lý khiếu nại", path: "/customer-service" },
              ].map((link) => (
                <li
                  key={link.path}
                  className="hover:text-[#ffd400] transition-colors duration-200 cursor-pointer flex items-center group"
                  onClick={() => router.push(link.path)}
                >
                  <span className="w-0 group-hover:w-2 h-0.5 bg-[#ffd400] mr-0 group-hover:mr-2 transition-all duration-300"></span>
                  {link.name}
                </li>
              ))}
            </ul>
          </div>

          {/* Guides */}
          <div>
            <h3 className="text-[#ffd400] font-bold text-lg mb-6 uppercase tracking-widest border-l-4 border-[#ffd400] pl-3">
              Hướng dẫn
            </h3>
            <ul className="space-y-4 text-sm font-medium">
              {[
                { name: "Hướng dẫn đặt hàng", path: "/buying-guide" },
                { name: "Hướng dẫn thanh toán", path: "/payment-guide" },
              ].map((link) => (
                <li
                  key={link.path}
                  className="hover:text-[#ffd400] transition-colors duration-200 cursor-pointer flex items-center group"
                  onClick={() => router.push(link.path)}
                >
                  <span className="w-0 group-hover:w-2 h-0.5 bg-[#ffd400] mr-0 group-hover:mr-2 transition-all duration-300"></span>
                  {link.name}
                </li>
              ))}
            </ul>
          </div>

          {/* Social & Connect */}
          <div>
            <h3 className="text-[#ffd400] font-bold text-lg mb-6 uppercase tracking-widest border-l-4 border-[#ffd400] pl-3">
              Kết nối với chúng tôi
            </h3>
            <div className="flex space-x-4 mb-8">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white/10 p-3 rounded-full hover:bg-[#ffd400] hover:text-[#1a237e] transition-all duration-300"
                >
                  {social.icon}
                </a>
              ))}
            </div>
            <div className="rounded-lg overflow-hidden border border-white/10">
              {/* Optional: Add a simple newsletter or a small banner here */}
              <div className="bg-white/5 p-4 text-xs text-gray-400 italic">
                Cập nhật những tin tức mới nhất về SLNA FC qua các kênh mạng xã hội chính thức.
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10">
          <div className="flex flex-col md:flex-row justify-between items-center text-xs text-gray-400 gap-4">
            <div className="text-center md:text-left space-y-1">
              <p className="font-semibold text-gray-300 uppercase">
                © {new Date().getFullYear()} Bản quyền thuộc CÔNG TY CỔ PHẦN THỂ THAO SÔNG LAM NGHỆ AN
              </p>
              <p>
                Giấy chứng nhận ĐKKD số 2902103060, cấp ngày 24/05/2021 tại Sở KH&ĐT Nghệ An.
              </p>
            </div>
            <div className="flex items-center space-x-4">
              {/* Could add certification logos here like 'Đã đăng ký bộ công thương' */}
              <img src="https://static.slnafc.com/images/logos/logo-bct.png" alt="Bộ Công Thương" className="h-8 opacity-70 grayscale hover:grayscale-0 transition-all" onError={(e) => e.target.style.display = 'none'} />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
