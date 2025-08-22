import { FaFacebookF, FaInstagram, FaYoutube, FaTwitter, FaLinkedinIn, FaPinterestP } from "react-icons/fa";

const Footer = () => (
    <footer className="bg-[#E7EFE7] w-full py-12">
        <div className="max-w-7xl mx-auto px-8 grid grid-cols-1 md:grid-cols-3 gap-8">


            <div>
                <div className="font-semibold text-[#38714A] mb-2">Get in touch</div>
                <div className="mb-2">support@amrutam.global</div>
                <div className="mb-2">
                    Amrutam Pharmaceuticals Pvt Ltd., <br />
                    chitragupt ganj, Nai Sadak, Lashkar, <br />
                    Gwalior - 474001
                </div>
                <div className="mb-2">+91 9713171999</div>
                <div className="flex gap-3 mt-4">
                    <a href="#" className="bg-[#477948] rounded-full w-10 h-10 flex items-center justify-center text-white shadow-md"><FaFacebookF /></a>
                    <a href="#" className="bg-[#477948] rounded-full w-10 h-10 flex items-center justify-center text-white shadow-md"><FaInstagram /></a>
                    <a href="#" className="bg-[#477948] rounded-full w-10 h-10 flex items-center justify-center text-white shadow-md"><FaYoutube /></a>
                    <a href="#" className="bg-[#477948] rounded-full w-10 h-10 flex items-center justify-center text-white shadow-md"><FaTwitter /></a>
                    <a href="#" className="bg-[#477948] rounded-full w-10 h-10 flex items-center justify-center text-white shadow-md"><FaLinkedinIn /></a>
                    <a href="#" className="bg-[#477948] rounded-full w-10 h-10 flex items-center justify-center text-white shadow-md"><FaPinterestP /></a>
                </div>
            </div>


            <div>
                <div className="font-semibold text-[#38714A] mb-2">Information</div>
                <div className="space-y-1 text-[#263324]">
                    <div>About Us</div>
                    <div>Terms and Conditions</div>
                    <div>Privacy Policy</div>
                    <div>Privacy Policy for Mobile Apps</div>
                    <div>Shipping, return and cancellation Policy</div>
                    <div>International Delivery</div>
                    <div>For Businesses, Hotels, and Resorts</div>
                </div>
            </div>


            <div>
                <div className="font-semibold text-[#38714A] mb-2">
                    Subscribe to our Newsletter and join <br /> Amrutam Family today!
                </div>
                <form className="flex mt-8">
                    <input
                        className="border border-[#477948] rounded-l-full px-6 py-3 focus:outline-none w-full"
                        type="email"
                        placeholder="Your Email Address"
                    />
                    <button
                        type="submit"
                        className="bg-[#263324] text-white font-semibold rounded-r-full px-8 py-3 -ml-1"
                    >
                        Subscribe
                    </button>
                </form>
            </div>
        </div>
    </footer>
);

export default Footer;
