"use client"

import Image from 'next/image'
import { useState, useEffect, useCallback, useRef } from "react"
import Translate from '@/components/common/translate'
import { FaFacebook, FaInstagram, FaEnvelope } from "react-icons/fa";

interface ScrollRevealProps {
  children: React.ReactNode;
  delay?: string;
}

function ScrollReveal({ children, delay = "delay-0" }: ScrollRevealProps) {
  const [isIntersecting, setIsIntersecting] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsIntersecting(true);
          observer.unobserve(entry.target);
        }
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
      }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`transition-all duration-1000 ease-out transform ${delay} ${isIntersecting
        ? "opacity-100 translate-y-0 filter blur-0"
        : "opacity-0 translate-y-16 filter blur-[2px]"
        }`}
    >
      {children}
    </div>
  );
}

export default function Homepage() {

  const [data, setData] = useState({
    header_en: "Hello, I'm Beam, a web development enthusiast.",
    header_th: "สวัสดีครับ ผมชื่อบีม เป็นผู้ที่ชื่นชอบการพัฒนาเว็บไซต์",
    title_en: "Personal Record",
    title_th: "ประวัติส่วนตัว",
    cms_en: "Hello, my name is Juthaphat Buaphan, call me Beam. I'm a student at Chiang Rai Rajabhat University. I'm studying web development. I love web development I'm always improving myself with the times.",
    cms_th: "สวัสดีครับ ผมชื่อ จุฑาภัทร บัวผัน เรียกผมว่า บีม ก็ได้ครับ ผมเป็นนักศึกษาที่มหาวิทยาลัยราชภัฏเชียงราย กำลังศึกษาด้านการพัฒนาเว็บไซต์ ผมรักการพัฒนาเว็บไซต์และพัฒนาตัวเองอยู่เสมอให้ทันยุคสมัย",
  })

  const [education, setEducation] = useState([
    {
      title_en: "Bachelor of Information Science",
      title_th: "วิทยาศาสตรบัณฑิต",
      branch_en: "Information technology (IT)",
      branch_th: "เทคโนโลยีสารสนเทศ",
      university_en: "Chiang Rai Rajabhat University",
      university_th: "มหาวิทยาลัยราชภัฏเชียงราย",
      year: "2022 - 2026"
    },
    {
      title_en: "High School Diploma",
      title_th: "ประกาศนียบัตรมัธยมปลาย",
      branch_en: "Business computers",
      branch_th: "คอมพิวเตอร์ธุรกิจ",
      university_en: "MaeSai Vocational College",
      university_th: "วิทยาลัยอาชีวะเเม่สาย",
      year: "2019 - 2022"
    },
  ]);

  const [objective, setObjective] = useState({
    cms_en: "To work in a position related to information technology where I can apply my knowledge and skills in android development and web development.",
    cms_th: "เพื่อทำงานในตำแหน่งที่เกี่ยวข้องกับเทคโนโลยีสารสนเทศ ที่สามารถนำความรู้และทักษะด้านการพัฒนาแอนดรอยด์และการพัฒนาเว็บไซต์ไปใช้ได้ครับ",
    image: "/assets/bg-obj.jpg",
    alt: "Objective Image"
  })

  const [imageUser, setImageUser] = useState([
    { image: "/assets/img_me.jpg", alt: "Juthaphat Profile" },
    { image: "/assets/image_me1.jpg", alt: "Juthaphat Profile" },
    { image: "/assets/image_me2.jpg", alt: "Juthaphat Profile" },
  ])

  const [imageskill, setImageskill] = useState([
    { image: "/assets/Tailwind_CSS_Logo.png", alt: "Skill 1", delay: "delay-0" },
    { image: "/assets/nextjs-original.png", alt: "Skill 2", delay: "delay-100" },
    { image: "/assets/sql.png", alt: "Skill 3", delay: "delay-200" },
    { image: "/assets/PHP-logo.png", alt: "Skill 4", delay: "delay-300" },
    { image: "/assets/JavaScript.png", alt: "Skill 6", delay: "delay-400" }
  ]);

  const [currentIndex, setCurrentIndex] = useState(0);
  const totalImages = imageUser.length;

  const nextSlide = useCallback(() => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % totalImages);
  }, [totalImages]);

  const prevSlide = useCallback(() => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + totalImages) % totalImages);
  }, [totalImages]);

  const getImageStyle = (index: number) => {
    const relIndex = (index - currentIndex + totalImages) % totalImages;
    if (relIndex === 0) return "z-[3] translate-x-0 scale-85 opacity-100 cursor-pointer";
    if (relIndex === 1 || (totalImages === 2 && relIndex === 1)) {
      return "z-[1] translate-x-[120px] md:translate-x-[150px] scale-[0.6] opacity-60 cursor-pointer";
    }
    if (relIndex === totalImages - 1) {
      return "z-[1] -translate-x-[120px] md:-translate-x-[150px] scale-[0.6] opacity-60 cursor-pointer";
    }
    return "z-[0] translate-x-0 scale-[0.4] opacity-0 pointer-events-none";
  };

  const handleImageClick = (index: number) => {
    const relIndex = (index - currentIndex + totalImages) % totalImages;
    if (relIndex === 1) nextSlide();
    else if (relIndex === totalImages - 1) prevSlide();
  };

  useEffect(() => {
    const timer = setInterval(() => {
      nextSlide();
    }, 5000);
    return () => clearInterval(timer);
  }, [nextSlide, currentIndex]);

  return (
    <div className="mt-4 xl:mt-10 overflow-x-hidden">

      {/* ================= SECTION: ABOUT ================= */}
      <div id="about" className="bg-gray-100 rounded-2xl mx-3 md:mx-5 border-b-8 border-gray-500 mb-10">
        <div className="px-4 py-6 md:px-6 md:py-10 xl:px-10 xl:py-18">

          <ScrollReveal>
            <div className="flex flex-col items-center mb-10 lg:mb-16">
              <div className="bg-white rounded-2xl px-6 py-4 md:px-10 md:py-8 border-b-8 border-blue-500 shadow shadow-blue-500">
                <h1 className="text-2xl md:text-3xl xl:text-4xl font-prompt items-center text-center">
                  <Translate en={data.title_en} th={data.title_th} enClassName="font-bungee" thClassName="font-prompt font-bold" />
                </h1>
              </div>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 xl:grid-cols-2 gap-x-8 gap-y-10">
            <ScrollReveal delay="delay-100">
              <div className="h-full px-4 pt-6 pb-8 md:px-12 md:pt-20 bg-white rounded-2xl md:rounded-4xl border-b-8 border-red-500 shadow shadow-red-500">
                <div>
                  <p className="text-2xl md:text-3xl xl:text-4xl text-gray-700 font-prompt font-bold mb-5 lg:mb-10 xl:mb-20">
                    <Translate en={data.header_en} th={data.header_th} />
                  </p>
                  <p className="text-xl md:text-2xl xl:text-3xl text-gray-700 font-prompt">
                    <Translate en={data.cms_en} th={data.cms_th} />
                  </p>
                </div>
                <div className="flex justify-center md:justify-end mt-10 md:mt-20 xl:mt-40 mb-2 gap-x-4 font-prompt">
                  <a href="https://www.facebook.com/juthaphat.buaphan" target="_blank" rel="noopener noreferrer"
                    className="flex items-center gap-x-3 px-4 py-3 text-blue-500 font-bold text-2xl rounded-xl border-2 border-blue-700 shadow shadow-blue-700 hover:bg-blue-500 hover:text-white transition-colors">
                    <FaFacebook className="text-2xl" />
                    <p className="hidden md:block">Facebook</p>
                  </a>
                  <a href="https://www.instagram.com/beam_juthaphat/" target="_blank" rel="noopener noreferrer"
                    className="flex items-center gap-x-3 px-4 py-3 text-pink-500 font-bold text-2xl rounded-xl border-2 border-pink-700 shadow shadow-pink-700 hover:bg-pink-500 hover:text-white transition-colors">
                    <FaInstagram className="text-2xl" />
                    <p className="hidden md:block">Instagram</p>
                  </a>
                  <a href="https://mail.google.com/mail/u/0/?fs=1&to=juthaphat15@gmail.com&tf=cm" target="_blank" rel="noopener noreferrer"
                    className="flex items-center gap-x-3 px-4 py-3 text-amber-500 font-bold text-2xl rounded-xl border-2 border-amber-700 shadow shadow-amber-700 hover:bg-amber-500 hover:text-white transition-colors">
                    <FaEnvelope className="text-2xl" />
                    <p className="hidden md:block">Email</p>
                  </a>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay="delay-300">
              <div className="col-span-1 rounded-2xl">
                <div className="relative flex flex-col items-center justify-center h-full rounded-2xl p-[3px]">
                  <div className="relative flex h-[300px] md:h-[480px] lg:h-[480px] w-full max-w-[500px] items-center justify-center overflow-hidden sm:overflow-visible">
                    <div className="relative flex h-full w-full items-center justify-center">
                      {imageUser.map((item, index: number) => {
                        const dynamicClasses = getImageStyle(index);
                        return (
                          <div key={index} className={`absolute transition-all duration-500 ease-in-out ${dynamicClasses}`} onClick={() => handleImageClick(index)}>
                            <Image src={item.image} alt={item.alt} width={500} height={580} className="h-full rounded-lg shadow-xl w-full" draggable={false} />
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <div className="bg-gray-500/20 backdrop-blur-md border border-white/50 px-5 py-2.5 rounded-full flex justify-center items-center gap-3 z-10 font-prompt shadow-lg backdrop-saturate-150 mt-4">
                    {imageUser.map((_, index) => (
                      <button key={index} onClick={() => setCurrentIndex(index)} title={`ไปที่รูปภาพที่ ${index + 1}`}
                        className={`h-3 rounded-full transition-all duration-300 ${currentIndex === index ? "bg-gray-500 w-10 shadow-[0_2px_10px_rgba(0,0,0,0.2)]" : "bg-gray-400/50 w-3 hover:bg-gray-500/70 active:scale-95"}`} />
                    ))}
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>

        </div>
      </div>

      {/* ================= SECTION: SKILLS ================= */}
      <div id="skills" className="bg-gray-100 rounded-2xl mx-3 md:mx-5 border-b-8 border-gray-500 mb-10">
        <div className="px-4 py-6 md:px-6 md:py-10 xl:px-10 xl:py-18">

          <ScrollReveal>
            <div className="flex flex-col items-center xl:items-start mb-10">
              <div className="bg-white rounded-2xl px-6 py-4 md:px-10 md:py-8 border-b-8 border-red-500 shadow shadow-red-500">
                <h1 className="text-2xl md:text-3xl xl:text-4xl items-center text-center">
                  <Translate en={"skills"} th={"ทักษะ"} enClassName="font-bungee" thClassName="font-prompt font-bold" />
                </h1>
              </div>
            </div>
          </ScrollReveal>

          <div className="flex flex-col md:grid md:grid-cols-2 xl:flex xl:flex-row md:justify-items-center md:content-center justify-center items-center gap-x-24 gap-y-12">
            {imageskill.map((item, index: number) => {
              return (
                // 🔴 แสดงผลไอคอนทักษะแบบเรียงลำดับเหลื่อมเวลากัน (Staggered Animation)
                <ScrollReveal key={index} delay={item.delay}>
                  <div className="relative transition-all duration-500 ease-in-out">
                    <Image src={item.image} alt={item.alt} width={250} height={250} className="w-[150px] h-[150px] lg:w-[200px] lg:h-[200px] xl:w-[250px] xl:h-[250px] object-contain hover:scale-110 duration-150" draggable={false} />
                  </div>
                </ScrollReveal>
              );
            })}
          </div>

        </div>
      </div>

      {/* ================= SECTION: OBJECTIVE ================= */}
      <div id="objective" className="grid grid-cols-1 lg:grid-cols-2 mx-3 md:mx-5 mb-10 gap-x-8 gap-y-6">

        <ScrollReveal>
          <div className="bg-gray-100 rounded-2xl border-b-8 border-gray-500 h-full">
            <div className="px-4 py-6 md:px-6 md:py-10 xl:px-10 xl:py-18">
              <div className="flex flex-col items-center lg:items-start mb-16">
                <div className="bg-white rounded-2xl px-6 py-4 md:px-10 md:py-8 border-b-8 border-amber-500 shadow shadow-amber-500">
                  <h1 className="text-2xl md:text-3xl xl:text-4xl font-bungee items-center text-center">
                    <Translate en={"OBJECTIVE"} th={"วัตถุประสงค์"} enClassName="font-bungee" thClassName="font-prompt font-bold" />
                  </h1>
                </div>
              </div>
              <p className="text-xl md:text-2xl xl:text-3xl text-gray-700 font-prompt xl:mb-10">
                <Translate en={objective.cms_en} th={objective.cms_th} />
              </p>
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal delay="delay-200">
          <div className="relative w-full h-64 md:h-96 lg:h-full min-h-[300px] rounded-2xl overflow-hidden border-b-8 border-gray-500">
            <Image src={objective.image} alt={objective.alt} fill className="object-cover hover:scale-110 duration-200" draggable={false} />
          </div>
        </ScrollReveal>

      </div>

      {/* ================= SECTION: EDUCATION ================= */}
      <div id="education" className="bg-gray-100 rounded-2xl mx-3 md:mx-5 border-b-8 border-gray-500 mb-10">
        <div className="px-4 py-6 md:px-6 md:py-10 xl:px-10 xl:py-18">

          <ScrollReveal>
            <div className="flex flex-col items-center lg:items-start mb-5">
              <div className="bg-white rounded-2xl px-6 py-4 md:px-10 md:py-8 border-b-8 border-blue-500 shadow shadow-blue-500">
                <h1 className="text-2xl md:text-3xl xl:text-4xl font-bungee items-center text-center">
                  <Translate en={"EDUCATION"} th={"การศึกษา"} enClassName="font-bungee" thClassName="font-prompt font-bold" />
                </h1>
              </div>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-8">
            {education.map((item, index: number) => {
              return (
                // 🔴 การ์ดการศึกษาแต่ละอันจะทยอยลอยขึ้นมาเหลื่อมกันเล็กน้อย
                <ScrollReveal key={index} delay={index === 1 ? "delay-200" : "delay-0"}>
                  <div className="bg-white lg:mt-10 p-6 md:p-10 rounded-2xl w-full border-b-8 border-gray-500 hover:scale-105 duration-200">
                    <div className="text-xl md:text-3xl font-prompt text-gray-700 font-bold mb-5">
                      <Translate en={item.title_en} th={item.title_th} />
                    </div>
                    <div className="text-lg md:text-2xl font-prompt text-gray-700 mb-2">
                      <Translate en={item.university_en} th={item.university_th} />
                    </div>
                    <div className="text-lg md:text-2xl font-prompt text-gray-700 mb-2">
                      <Translate en={item.branch_en} th={item.branch_th} />
                    </div>
                    <div className="bg-white border-b-6 border-amber-500 shadow-amber-500 shadow w-fit px-5 py-2 rounded-xl mt-5">
                      <div className="text-lg md:text-2xl font-prompt font-bold text-gray-700">
                        {item.year}
                      </div>
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>

        </div>
      </div>

    </div>
  )
}