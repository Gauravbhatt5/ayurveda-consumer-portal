import React from "react";
import googlePlayImg from '../../assets/Images/download1.png';
import appStoreImg from '../../assets/Images/download2.png';
import iPhoneImg from '../../assets/Images/iPhone.png';

function AccessToPrescriptionsCard() {
    return (
        <div className="flex items-center bg-[#FFF7E2] rounded-[20px] px-6 py-5 gap-5 shadow-sm w-[220px] h-[81px]">
            <div className="flex items-center justify-center rounded-full border border-[#B9C6B4] w-[40px] h-[40px]">

                <svg width="32" height="32" viewBox="0 0 48 48" fill="none">
                    <circle cx="24" cy="24" r="23" stroke="#38714A" strokeWidth="2" fill="none" />
                    <path d="M16 24h16M16 20h12" stroke="#38714A" strokeWidth="2" strokeLinecap="round" />
                    <circle cx="20" cy="20" r="2" fill="#38714A" />
                    <circle cx="28" cy="24" r="2" fill="#38714A" />
                </svg>
            </div>
            <div>
                <div className="text-[#38714A] text-[21px] font-medium leading-tight tracking-tight">
                    Access To<br />Prescriptions
                </div>
            </div>
        </div>
    );
}

function TrackHealthEfficientlyCard() {
    return (
        <div className="flex items-center bg-[#FFF7E2] rounded-[20px] px-6 py-5 gap-5 shadow-sm w-[220px] h-[81px]">
            <div className="flex items-center justify-center rounded-full border border-[#B9C6B4] w-[40px] h-[40px]">
                <svg width="32" height="32" viewBox="0 0 48 48" fill="none">
                    <circle cx="24" cy="24" r="23" stroke="#38714A" strokeWidth="2" fill="none" />
                    <path d="M16 24h16M16 20h12" stroke="#38714A" strokeWidth="2" strokeLinecap="round" />
                    <circle cx="20" cy="20" r="2" fill="#38714A" />
                    <circle cx="28" cy="24" r="2" fill="#38714A" />
                </svg>
            </div>
            <div>
                <div className="text-[#38714A] text-[21px] font-medium leading-tight tracking-tight">
                    Track Health<br />Efficiently
                </div>
            </div>
        </div>
    );
}

function DirectChatWithDoctorsCard() {
    return (
        <div className="flex items-center bg-[#FFF7E2] rounded-[20px] px-6 py-5 gap-5 shadow-sm w-[220px] h-[81px]">
            <div className="flex items-center justify-center rounded-full border border-[#B9C6B4] w-[40px] h-[40px]">
                <svg width="32" height="32" viewBox="0 0 48 48" fill="none">
                    <circle cx="24" cy="24" r="23" stroke="#38714A" strokeWidth="2" fill="none" />
                    <path d="M16 24h16M16 20h12" stroke="#38714A" strokeWidth="2" strokeLinecap="round" />
                    <circle cx="20" cy="20" r="2" fill="#38714A" />
                    <circle cx="28" cy="24" r="2" fill="#38714A" />
                </svg>
            </div>
            <div>
                <div className="text-[#38714A] text-[21px] font-medium leading-tight tracking-tight">
                    Direct Chat<br />With Doctors
                </div>
            </div>
        </div>
    );
}

function InAppRemindersCard() {
    return (
        <div className="flex items-center bg-[#FFF7E2] rounded-[20px] px-6 py-5 gap-5 shadow-sm w-[220px] h-[81px]">
            <div className="flex items-center justify-center rounded-full border border-[#B9C6B4] w-[40px] h-[40px]">
                <svg width="32" height="32" viewBox="0 0 48 48" fill="none">
                    <circle cx="24" cy="24" r="23" stroke="#38714A" strokeWidth="2" fill="none" />
                    <path d="M16 24h16M16 20h12" stroke="#38714A" strokeWidth="2" strokeLinecap="round" />
                    <circle cx="20" cy="20" r="2" fill="#38714A" />
                    <circle cx="28" cy="24" r="2" fill="#38714A" />
                </svg>
            </div>
            <div>
                <div className="text-[#38714A] text-[15px] font-medium leading-tight tracking-tight">
                    In-App Reminders<br />For Consultations
                </div>
            </div>
        </div>
    );
}



const AppPromoBanner = () => (
    <section className="bg-[#FAF6EE] py-8 mt-10">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 px-4">
            <div>
                <h3 className="text-2xl font-bold mb-2">Download Amrutam Ayurveda App Now</h3>
                <p className="text-gray-600 mb-4">The Amrutam Ayurveda App is your one-stop app for all things Ayurveda! Apart from mimicking the website, the app has added benefits</p>
                <div className="flex flex-wrap gap-4 max-w-[460px]">
                    <AccessToPrescriptionsCard />
                    <TrackHealthEfficientlyCard />
                    <DirectChatWithDoctorsCard />
                    <InAppRemindersCard />
                </div>
                <div className="flex gap-4">
                    <img src={googlePlayImg} alt="Get it on Google Play" className="w-[120px] h-[80px] object-contain"
                    />
                    <img src={appStoreImg} alt="Download on App Store" className="w-[120px] h-[80px] object-contain"
                    />
                </div>
            </div>
            <div className="flex flex-col gap-4 items-center">
                <div className="w-[260px] h-[260px] rounded-full overflow-hidden flex items-center justify-center bg-[#DFDFC7] relative">
                    <img
                        src={iPhoneImg}
                        alt="App demo"
                        className="w-full h-full object-cover scale-110 -translate-y-2"
                    />
                </div>
                <span className="bg-white px-2 py-1 rounded-full text-xs text-green-800 font-semibold shadow">10K+ Downloads</span>
            </div>
        </div>
    </section>
);

export default AppPromoBanner;
