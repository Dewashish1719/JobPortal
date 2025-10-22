import React from "react";
import {
  FaLinkedinIn,
  FaFacebookF,
  FaYoutube,
  FaInstagram,
} from "react-icons/fa";
import { RxCrossCircled } from "react-icons/rx";
import randstadLogo from "../assets/randstadLogo.png";

const Footer = () => {
  return (
    <footer className="bg-[#1A2343] text-gray-300 text-sm pt-14 pb-8 px-10">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 border-b border-gray-600 pb-10">
        <div>
          <h3 className="text-white font-semibold mb-4">find a job</h3>
          <ul className="space-y-2">
            <li>explore all jobs</li>
            <li>submit your cv</li>
            <li>join our team</li>
            <li>refer a friend</li>
          </ul>

          <h3 className="text-white font-semibold mt-8 mb-4">for talents</h3>
          <ul className="space-y-2">
            <li>specialisms</li>
            <li>testimonials</li>
            <li>career advice</li>
            <li>beware of job scams</li>
          </ul>
        </div>

        <div>
          <h3 className="text-white font-semibold mb-4">for employers</h3>
          <ul className="space-y-2">
            <li>submit a vacancy</li>
            <li>request a callback</li>
            <li>our services</li>
            <li>specialisms</li>
            <li>case studies</li>
            <li>testimonials</li>
          </ul>

          <h3 className="text-white font-semibold mt-8 mb-4">resources</h3>
          <ul className="space-y-2">
            <li>case studies</li>
            <li>press room</li>
            <li>blogs</li>
          </ul>
        </div>

        <div>
          <h3 className="text-white font-semibold mb-4">workforce insights</h3>
          <ul className="space-y-2">
            <li>talent insights reports</li>
            <li>employer brand research reports</li>
            <li>salary trends reports</li>
            <li>ed&amp;i reports</li>
            <li>workmonitor reports</li>
            <li>startup hiring trends</li>
            <li>talent pulse surveys</li>
          </ul>
        </div>

        <div>
          <h3 className="text-white font-semibold mb-4">jobs</h3>
          <ul className="space-y-2">
            <li>engineering jobs</li>
            <li>cxo jobs</li>
            <li>manufacturing jobs</li>
            <li>supply chain &amp; logistics jobs</li>
            <li>education jobs</li>
            <li>finance &amp; accounting jobs</li>
            <li>healthcare jobs</li>
            <li>hr &amp; admin support jobs</li>
            <li>ites/gcc jobs</li>
            <li>legal &amp; compliance jobs</li>
            <li>sales &amp; marketing jobs</li>
          </ul>
        </div>
      </div>

      <div className="mt-8 text-center md:text-left space-y-6">
        <div className="flex justify-center md:justify-start gap-6 text-white text-lg">
          <FaLinkedinIn />
          <RxCrossCircled />
          <FaFacebookF />
          <FaYoutube />
          <FaInstagram />
        </div>

        <div className="text-xs text-gray-400">
          <p>
            registered office: Randstad India Private Limited, CIN
            U74210TN1992PTC023097, Randstad House, Old No. 5 &amp; 5A, New No.
            9, Pycrofts Garden Road, Nungambakkam, Chennai, TN - 600 006
          </p>
        </div>

        <div className="flex flex-col md:flex-row items-center md:justify-start gap-2 text-xs text-gray-400">
          <img src={randstadLogo} alt="Randstad Logo" className="h-6" />
          <p>
            RANDSTAD, HUMAN FORWARD and SHAPING THE WORLD OF WORK are registered
            trademarks of © Randstad N.V.2023
          </p>
        </div>

        <div className="text-xs text-gray-300 leading-relaxed">
          <p>
            <strong>Security Advice:</strong> Randstad India does not charge any
            fee at any stage of its recruitment process from the candidate nor
            allows their employees to collect any fees from any candidates.{" "}
            <span className="text-blue-400 cursor-pointer">Click here</span> to
            know more
          </p>
          <p className="mt-2">
            <strong>EEO Statement:</strong> Randstad India is an Equal
            Employment Opportunity Employer. All qualified applicants receive
            consideration for employment without regard to race, color,
            religion, sex, sexual orientation, gender identity or expression,
            appearance, national origin, age, marital status, veteran status, or
            disability status, or any other characteristics. Our global mission
            is to become the world’s most equitable and specialized talent
            company, and we actively embrace diversity and inclusion as the
            cornerstones of our success. To read more of Randstad India's work
            in the space of equity, diversity and inclusion please{" "}
            <span className="text-blue-400 cursor-pointer">click here</span>.
          </p>
        </div>

        <div className="flex flex-wrap justify-center md:justify-start gap-6 pt-4 text-xs text-gray-400">
          <span>terms & conditions</span>
          <span>cookies</span>
          <span>misconduct reporting procedure</span>
          <span>accessibility</span>
          <span>be aware</span>
          <span>sitemap</span>
          <span>privacy statement</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
