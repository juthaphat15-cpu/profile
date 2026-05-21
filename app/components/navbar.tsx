"use client";
import { useState, useEffect } from "react";
import { useLanguage } from "../context/LanguageContext";
import Translate from '@/components/common/translate'

export default function Navbar() {
  const { lang, setLang } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  // 1. เพิ่ม State สำหรับควบคุมการซ่อน/แสดง Navbar
  const [isVisible, setIsVisible] = useState(true);

  const languages = [
    { code: "en", label: "EN", name: "EN", flagUrl: "https://flagcdn.com/w40/us.png" },
    { code: "th", label: "TH", name: "ไทย", flagUrl: "https://flagcdn.com/w40/th.png" },
  ];

  const currentLang = languages.find((l) => l.code === lang) || languages[0];

  // (IntersectionObserver เดิม)
  useEffect(() => {
    const sections = ["about", "skills", "objective", "education"];

    const observerOptions = {
      root: null,
      rootMargin: "-30% 0px -50% 0px",
      threshold: 0,
    };

    const observerCallback = (entries: any) => {
      entries.forEach((entry: any) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    sections.forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    let lastScrollY = window.scrollY;
    let timeoutId: NodeJS.Timeout; 

    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (timeoutId) clearTimeout(timeoutId);

      if (currentScrollY > lastScrollY && currentScrollY > 50) {
        setIsVisible(false); // เลื่อนลง -> ซ่อน
      } else {
        setIsVisible(true);  // เลื่อนขึ้น หรือ อยู่บนสุด -> แสดง
      }

      lastScrollY = currentScrollY;

      // ถ้าไม่มีการเลื่อนต่อ (อยู่นิ่ง ๆ) จนครบ ให้แสดง Navbar กลับมา
      timeoutId = setTimeout(() => {
        setIsVisible(true);
      }, 700); 
    };

    window.addEventListener("scroll", handleScroll);

    // เคลียร์ Event และ Timer เมื่อ Component ถูกทำลาย
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (timeoutId) clearTimeout(timeoutId);
    };
  }, []);

  return (
    <div className={`sticky top-0 left-0 right-0 z-50 bg-gray-100 text-black p-4 min-h-[80px] md:min-h-[110px] lg:min-h-[110px] xl:min-h-[150px] min-w-full font-bungee flex items-center pl-4 md:px-10 lg:px-4 justify-between border-b-8 rounded-b-2xl border-gray-500 transition-transform duration-300
      ${isVisible ? "translate-y-0" : "-translate-y-full"}
    `}>

      <div className="text-2xl md:text-3xl xl:text-4xl font-bungee text-gray-800">
        My Profile
      </div>

      <div className="flex items-center gap-x-3 md:gap-x-4">
        {/* ================= DESKTOP NAVIGATION ================= */}
        <div className="hidden lg:flex items-center lg:gap-x-4 xl:gap-x-6 ">

          {/* ปุ่ม ประวัติส่วนตัว (สีน้ำเงิน) */}
          <a
            href="#about"
            className={`duration-200 font-bold lg:text-base xl:text-2xl py-3 px-6 rounded-xl border-b-8 xl:px-4 transition-all text-center
              ${activeSection === "about"
                ? "bg-blue-500 text-white border-blue-700 shadow-none translate-y-1"
                : "bg-white text-gray-800 border-blue-500 shadow shadow-blue-500 hover:scale-105"
              }`}
          >
            <Translate en={"Personal Record"} th={"ประวัติส่วนตัว"} enClassName="font-bungee" thClassName="font-prompt font-bold" />
          </a>

          {/* ปุ่ม ทักษะ (สีแดง) */}
          <a
            href="#skills"
            className={`duration-200 font-bold lg:text-base xl:text-2xl py-3 px-6 rounded-xl border-b-8 xl:px-4 transition-all text-center
              ${activeSection === "skills"
                ? "bg-red-500 text-white border-red-700 shadow-none translate-y-1"
                : "bg-white text-gray-800 border-red-500 shadow shadow-red-500 hover:scale-105"
              }`}
          >
            <Translate en={"Skills"} th={"ทักษะ"} enClassName="font-bungee" thClassName="font-prompt font-bold" />
          </a>

          {/* ปุ่ม วัตถุประสงค์ (สีส้ม/เหลือง) */}
          <a
            href="#objective"
            className={`duration-200 font-bold lg:text-base xl:text-2xl py-3 px-6 rounded-xl border-b-8 xl:px-4 transition-all text-center
              ${activeSection === "objective"
                ? "bg-amber-500 text-white border-amber-700 shadow-none translate-y-1"
                : "bg-white text-gray-800 border-amber-500 shadow shadow-amber-500 hover:scale-105"
              }`}
          >
            <Translate en={"Objective"} th={"วัตถุประสงค์"} enClassName="font-bungee" thClassName="font-prompt font-bold" />
          </a>

          {/* ปุ่ม การศึกษา (สีน้ำเงิน) */}
          <a
            href="#education"
            className={`duration-200 font-bold lg:text-base xl:text-2xl py-3 px-6 rounded-xl border-b-8 xl:px-4 transition-all text-center
              ${activeSection === "education"
                ? "bg-blue-500 text-white border-blue-700 shadow-none translate-y-1"
                : "bg-white text-gray-800 border-blue-500 shadow shadow-blue-500 hover:scale-105"
              }`}
          >
            <Translate en={"Education"} th={"การศึกษา"} enClassName="font-bungee" thClassName="font-prompt font-bold" />
          </a>

          {/* เมนูเปลี่ยนภาษา (Desktop) */}
          <div className="relative flex text-left items-center font-prompt lg:text-base xl:text-2xl text-gray-800">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-300 border-b-6 border-gray-600 rounded-lg shadow shadow-gray-500 transition-colors focus:outline-none"
            >
              <span className="text-xl">
                <img src={currentLang.flagUrl} alt={currentLang.name} className="w-6 h-6 rounded-full " />
              </span>
              <span className="font-bold ">{currentLang.label}</span>
            </button>

            {isOpen && (
              <div className="absolute right-0 top-full mt-2 w-40 bg-white rounded-lg shadow-lg overflow-hidden z-50 border border-gray-200">
                {languages.map((item) => (
                  <button
                    key={item.code}
                    onClick={() => {
                      setLang(item.code);
                      setIsOpen(false);
                    }}
                    className={`w-full text-left px-4 py-3 flex items-center gap-3 hover:bg-gray-300 transition-colors ${lang === item.code
                      ? "bg-blue-100 text-blue-600 font-bold"
                      : "text-gray-700"
                      }`}
                  >
                    <span className="text-xl">
                      <img src={item.flagUrl} alt={item.name} className="w-6 h-6 rounded-full" />
                    </span>
                    <span className="font-bold">{item.name}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

        </div>
      </div>

      {/* ปุ่มแฮมเบอร์เกอร์เปิดเมนู */}
      <button
        onClick={() => setMenuOpen(!menuOpen)}
        className="lg:hidden text-2xl font-bold"
      >
        ☰
      </button>

      {/* ================= MOBILE DROPDOWN MENU ================= */}
      {menuOpen && (
        <>
          <div
            className="fixed inset-0 z-30"
            onClick={() => {
              setMenuOpen(false);
              setIsOpen(false);
            }}
          />

          {/* MOBILE DROPDOWN MENU */}
          <div
            className="lg:hidden absolute left-0 right-0 top-full px-6 py-6 rounded-b-2xl bg-gray-100 shadow-xl animate-slideDown z-40"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex flex-col gap-3">
              <a
                href="#about"
                className={`duration-200 font-bold md:text-xl xl:text-2xl py-3 px-6 rounded-xl border-b-8 transition-all
            ${activeSection === "about"
                    ? "bg-blue-500 text-white border-blue-700 shadow-none translate-y-1"
                    : "bg-white text-gray-800 border-blue-500 shadow shadow-blue-500"
                  }`}
                onClick={() => setMenuOpen(false)}
              >
                <Translate
                  en={"Personal Record"}
                  th={"ประวัติส่วนตัว"}
                  enClassName="font-bungee"
                  thClassName="font-prompt font-bold"
                />
              </a>

              <a
                href="#skills"
                className={`duration-200 font-bold md:text-xl xl:text-2xl py-3 px-6 rounded-xl border-b-8 transition-all
            ${activeSection === "skills"
                    ? "bg-red-500 text-white border-red-700 shadow-none translate-y-1"
                    : "bg-white text-gray-800 border-red-500 shadow shadow-red-500"
                  }`}
                onClick={() => setMenuOpen(false)}
              >
                <Translate
                  en={"Skills"}
                  th={"ทักษะ"}
                  enClassName="font-bungee"
                  thClassName="font-prompt font-bold"
                />
              </a>

              <a
                href="#objective"
                className={`duration-200 font-bold md:text-xl xl:text-2xl py-3 px-6 rounded-xl border-b-8 transition-all
            ${activeSection === "objective"
                    ? "bg-amber-500 text-white border-amber-700 shadow-none translate-y-1"
                    : "bg-white text-gray-800 border-amber-500 shadow shadow-amber-500"
                  }`}
                onClick={() => setMenuOpen(false)}
              >
                <Translate
                  en={"Objective"}
                  th={"วัตถุประสงค์"}
                  enClassName="font-bungee"
                  thClassName="font-prompt font-bold"
                />
              </a>

              <a
                href="#education"
                className={`duration-200 font-bold md:text-xl xl:text-2xl py-3 px-6 rounded-xl border-b-8 transition-all
            ${activeSection === "education"
                    ? "bg-blue-500 text-white border-blue-700 shadow-none translate-y-1"
                    : "bg-white text-gray-800 border-blue-500 shadow shadow-blue-500"
                  }`}
                onClick={() => setMenuOpen(false)}
              >
                <Translate
                  en={"Education"}
                  th={"การศึกษา"}
                  enClassName="font-bungee"
                  thClassName="font-prompt font-bold"
                />
              </a>
            </div>

            {/* เมนูเปลี่ยนภาษา */}
            <div className="relative flex justify-end text-left items-center font-prompt lg:text-base xl:text-2xl text-gray-800 mt-3">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-300 border-b-6 border-gray-600 rounded-lg shadow shadow-gray-500 transition-colors focus:outline-none"
              >
                <span className="text-xl">
                  <img
                    src={currentLang.flagUrl}
                    alt={currentLang.name}
                    className="w-6 h-6 rounded-full"
                  />
                </span>

                <span className="font-bold">
                  {currentLang.label}
                </span>
              </button>

              {isOpen && (
                <div className="absolute right-0 top-full mt-2 w-40 bg-white rounded-lg shadow-lg overflow-hidden z-50 border border-gray-200">
                  {languages.map((item) => (
                    <button
                      key={item.code}
                      onClick={() => {
                        setLang(item.code);
                        setIsOpen(false);
                      }}
                      className={`w-full text-left px-4 py-3 flex items-center gap-3 hover:bg-gray-300 transition-colors
                  ${lang === item.code
                          ? "bg-blue-100 text-blue-600 font-bold"
                          : "text-gray-700"
                        }`}
                    >
                      <span className="text-xl">
                        <img
                          src={item.flagUrl}
                          alt={item.name}
                          className="w-6 h-6 rounded-full"
                        />
                      </span>

                      <span className="font-bold">
                        {item.name}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  )
}