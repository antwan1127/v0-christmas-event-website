"use client"

import { useState, useEffect, useRef } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Volume2, VolumeX } from "lucide-react"
import Image from "next/image"

const getDecorationValue = (index: number, seed: number) => {
  const value = Math.sin((index + 1) * 12.9898 + seed * 78.233) * 43758.5453
  return value - Math.floor(value)
}

export default function HollyJollyPage() {
  const [isMusicPlaying, setIsMusicPlaying] = useState(false)
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 })
  
  const backgroundOrnaments = Array.from({ length: 15 }, (_, i) => ({
    left: getDecorationValue(i, 1) * 100,
    top: getDecorationValue(i, 2) * 100,
    animationDuration: getDecorationValue(i, 3) + 4,
    animationDelay: getDecorationValue(i, 4) * 3,
    width: getDecorationValue(i, 5) * 20 + 25,
    height: getDecorationValue(i, 6) * 20 + 25,
  }))
  
  
  const audioRef = useRef<HTMLAudioElement>(null)

  // Live countdown timer
  useEffect(() => {
    const targetDate = new Date('2026-12-25T00:00:00+02:00').getTime()
    
    const updateCountdown = () => {
      const now = new Date().getTime()
      const difference = targetDate - now
      
      if (difference > 0) {
        const days = Math.floor(difference / (1000 * 60 * 60 * 24))
        const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
        const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60))
        const seconds = Math.floor((difference % (1000 * 60)) / 1000)
        
        setTimeLeft({ days, hours, minutes, seconds })
      } else {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 })
      }
    }
    
    // Update immediately
    updateCountdown()
    
    // Update every second
    const interval = setInterval(updateCountdown, 1000)
    
    return () => clearInterval(interval)
  }, [])

  const toggleMusic = async () => {
    if (!audioRef.current) return

    if (isMusicPlaying) {
      audioRef.current.pause()
      setIsMusicPlaying(false)
      return
    }

    try {
      await audioRef.current.play()
      setIsMusicPlaying(true)
    } catch {
      setIsMusicPlaying(false)
    }
  }

  const eventImages = [
    "/images/design-mode/gallery-01.jpeg",
    "/images/design-mode/gallery-02.jpeg",
    "/images/design-mode/gallery-03.jpeg",
    "/images/design-mode/gallery-04.jpeg",
    "/images/design-mode/gallery-05.jpeg",
    "/images/design-mode/gallery-06.jpeg",
    "/images/design-mode/gallery-07.jpeg",
    "/images/design-mode/gallery-08.jpeg",
    "/images/design-mode/gallery-09.jpeg",
    "/images/design-mode/gallery-10.jpeg",
  ]

  return (
    <div className="min-h-screen bg-white overflow-hidden relative">
      {/* Elegant Wooden Frame - Removed yellow borders */}
      <div className="fixed inset-0 pointer-events-none z-30">
        
        {/* Decorative images removed for better performance */}
      </div>
  <audio ref={audioRef} loop preload="auto">
  <source src="/music/holly-jolly.mp3" type="audio/mpeg" />
  </audio>

      {/* Music control button */}
      <button
        onClick={toggleMusic}
        className="fixed top-4 right-4 sm:top-6 sm:right-6 z-50 bg-primary text-primary-foreground p-3 sm:p-4 rounded-full shadow-lg hover:scale-110 transition-transform min-h-[48px] min-w-[48px] sm:min-h-[56px] sm:min-w-[56px]"
        aria-label="Toggle music"
      >
        {isMusicPlaying ? <Volume2 size={20} className="sm:w-6 sm:h-6" /> : <VolumeX size={20} className="sm:w-6 sm:h-6" />}
      </button>



      <div className="fixed inset-0 pointer-events-none z-10">
        {backgroundOrnaments.map((ornament, i) => (
          <div
            key={`ornament-${i}`}
            className="absolute"
            style={{
              left: `${ornament.left}%`,
              top: `${ornament.top}%`,
              width: `${ornament.width}px`,
              height: `${ornament.height}px`,
            }}
          >
            <Image
              src={i % 4 === 0 ? "/images/design-mode/tree.png" : i % 4 === 1 ? "/images/design-mode/cone.png" : i % 4 === 2 ? "/images/design-mode/star.png" : "/images/design-mode/hood.png"}
              alt="Christmas decoration"
              width={60}
              height={60}
              className="w-full h-full object-contain opacity-60"
            />
          </div>
        ))}
      </div>

      <div className="fixed left-4 top-1/4 z-10 pointer-events-none">
        <Image
          src="/images/design-mode/boy.png"
          alt="Christmas boy"
          width={80}
          height={80}
          className="w-20 h-20 object-contain opacity-70"
        />
      </div>
      <div className="fixed right-4 top-1/3 z-10 pointer-events-none">
        <Image
          src="/images/design-mode/hood.png"
          alt="Christmas hood"
          width={80}
          height={80}
          className="w-20 h-20 object-contain opacity-70"
        />
      </div>

      <div className="fixed inset-0 pointer-events-none z-10">
        {[...Array(8)].map((_, i) => (
          <div
            key={`star-${i}`}
            className="absolute"
            style={{
              left: `${getDecorationValue(i, 10) * 100}%`,
              top: `${getDecorationValue(i, 11) * 100}%`,
              width: `${getDecorationValue(i, 12) * 15 + 10}px`,
              height: `${getDecorationValue(i, 13) * 15 + 10}px`,
            }}
          >
            <Image
              src="/images/design-mode/star.png"
              alt="Twinkling star"
              width={35}
              height={35}
              className="w-full h-full object-contain opacity-40"
            />
          </div>
        ))}
      </div>

      <div className="fixed top-0 left-0 right-0 z-20 h-12 flex justify-around items-center pointer-events-none">
        {[...Array(10)].map((_, i) => (
          <div
            key={i}
            className="w-3 h-3 rounded-full"
            style={{
              backgroundColor: i % 3 === 0 ? "#dc2626" : i % 3 === 1 ? "#ffd700" : "#ffffff",
            }}
          />
        ))}
      </div>

      {/* Hero Section with Tree Image */}
      <section className="relative h-screen flex items-center justify-center pt-4 pb-4 px-4">
        <div className="absolute inset-0 z-0 flex items-center justify-center">
          <Image
            src="/images/design-mode/tree.png"
            alt="Christmas Tree"
            width={800}
            height={1200}
            className="object-contain w-72 sm:w-80 md:w-96 lg:w-[600px] xl:w-[700px] h-auto"
          />
        </div>

        <div className="relative z-30 text-center px-4">
          <div className="mb-4 sm:mb-6 md:mb-8 float-animation">
            <Image
              src="/images/design-mode/final-logo-01.png"
              alt="Holly Jolly Logo"
              width={400}
              height={400}
              className="mx-auto drop-shadow-2xl w-48 sm:w-64 md:w-80 lg:w-96 xl:w-[400px] h-auto"
              priority
            />
          </div>
          <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-bold text-red-600 mb-6 sm:mb-8 md:mb-12 drop-shadow-lg leading-tight font-english">
            Welcome to
            <br />
            Holly Jolly!
          </h1>
          
          {/* Live Countdown Timer */}
          <div className="bg-gradient-to-r from-red-50 to-green-50 rounded-2xl p-6 mb-8 border-2 border-primary/20 shadow-lg">
            <h3 className="text-2xl font-bold text-primary mb-4 font-english">🎄 Event Countdown 🎄</h3>
            <div className="flex justify-center space-x-4 text-center">
              <div className="bg-white rounded-lg p-3 shadow-md min-w-[80px]">
                <div className="text-3xl font-bold text-red-600 font-english">{timeLeft.days}</div>
                <div className="text-sm text-gray-600 font-english">Days</div>
              </div>
              <div className="bg-white rounded-lg p-3 shadow-md min-w-[80px]">
                <div className="text-3xl font-bold text-green-600 font-english">{timeLeft.hours}</div>
                <div className="text-sm text-gray-600 font-english">Hours</div>
              </div>
              <div className="bg-white rounded-lg p-3 shadow-md min-w-[80px]">
                <div className="text-3xl font-bold text-blue-600 font-english">{timeLeft.minutes}</div>
                <div className="text-sm text-gray-600 font-english">Minutes</div>
              </div>
              <div className="bg-white rounded-lg p-3 shadow-md min-w-[80px]">
                <div className="text-3xl font-bold text-purple-600 font-english">{timeLeft.seconds}</div>
                <div className="text-sm text-gray-600 font-english">Seconds</div>
              </div>
            </div>
            <p className="text-sm text-gray-600 mt-4 font-english">Until the magical celebration begins!</p>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 md:py-20 lg:py-24 px-4 relative z-20">
        <div className="max-w-4xl mx-auto text-center">
          <div className="bg-gradient-to-r from-red-50 to-green-50 rounded-2xl p-8 sm:p-12 border-2 border-primary/20 shadow-lg relative z-30">
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-primary mb-6 leading-tight font-english">
              A Magical Christmas Celebration
          </h2>
            <p className="text-lg sm:text-xl text-gray-700 font-medium font-english">
              Join us for an unforgettable holiday experience!
            </p>
          </div>
        </div>
      </section>

      <section id="gallery" className="py-20 px-4 relative z-20">
        {/* Logo watermark background */}
        <div className="absolute inset-0 flex items-center justify-center opacity-10 pointer-events-none z-0">
          <Image
            src="/images/design-mode/final-logo-01.png"
            alt="Holly Jolly Logo Background"
            width={600}
            height={600}
            className="object-contain"
          />
        </div>

        <div className="max-w-7xl mx-auto relative z-30">
          <div className="bg-gradient-to-r from-red-50 to-green-50 rounded-2xl p-8 sm:p-12 border-2 border-primary/20 shadow-lg mb-12">
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-center text-primary mb-4 sm:mb-6 font-english">
              Memories from Last Year
            </h2>
            <p className="text-center text-lg sm:text-xl text-gray-700 font-medium font-english">
            Relive the joy and magic of our previous celebration!
          </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-16">
            {eventImages.slice(0, 6).map((src, index) => (
              <Card
                key={index}
                className="overflow-hidden hover:scale-105 transition-transform duration-300 slide-in-up shadow-lg bg-white/90 backdrop-blur-sm border-2 border-primary/20"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardContent className="p-0">
                  <div className="relative h-48 w-full">
                    <Image
                      src={src || "/placeholder.svg"}
                      alt={`Event photo ${index + 1}`}
                      fill
                      className="object-cover"
                    />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="mb-16">
            <Card className="shadow-2xl border-4 border-primary bg-white">
              <CardContent className="p-8 md:p-12">
                <div className="text-center mb-6 sm:mb-8">
                  <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-primary mb-3 sm:mb-4 font-english">Register Now!</h2>
                  <p className="text-lg sm:text-xl text-gray-700 font-english">
                    Secure your spot at this year's Holly Jolly celebration
                  </p>
                </div>

                <div className="space-y-4 sm:space-y-6">
                 {/* Event Information */}
{/* Event Information */}
<div className="bg-gradient-to-r from-red-50 to-green-50 border-2 border-primary/20 rounded-lg p-4 sm:p-6 mb-4 sm:mb-6">
  <div className="text-center mb-3 sm:mb-4">
    <h3 className="text-xl sm:text-2xl font-bold text-primary mb-2 font-english">
      🎄 Holly Jolly 🎄
    </h3>

    <p className="text-base sm:text-lg text-gray-700 font-semibold font-arabic">
      يوم رياضي روحي لاطفال حضانه وابتدائي وأسرهم
    </p>
  </div>

  <div className="space-y-3 text-sm text-gray-700">

    {/* Church */}
    <div className="flex items-start space-x-2">
      <span className="text-primary font-bold">📍</span>
      <span className="font-arabic">
        تابع لكنيسة مارمرقس مصر الجديدة وتحت إشراف أسرة القديس أبسخيرون القليني
      </span>
    </div>

    {/* Location */}
    <div className="flex items-start space-x-2">
      <span className="text-primary font-bold">🏫</span>
      <span className="font-arabic">
        سيقام في الـ College de la Salle بالتجمع
      </span>
    </div>

    {/* Event Date */}
    <div className="flex items-start space-x-2">
      <span className="text-primary font-bold">📅</span>
      <span className="font-arabic">
        الجمعة ٢٥ ديسمبر ٢٠٢٦
      </span>
    </div>

  </div>

  {/* Terms & Conditions */}
  <div className="mt-4 p-4 bg-white/80 rounded-lg border border-primary/30">
    <Image
      src="/images/design-mode/event-logo.png"
      alt="النور في الظلمة"
      width={260}
      height={120}
      className="mx-auto mb-4 h-auto max-h-28 w-auto object-contain"
    />
    <h4 className="text-lg font-bold text-primary mb-3 text-center font-arabic">
      الشروط والأحكام
    </h4>

    <ul className="space-y-2 text-sm text-gray-700">

      {/* Refund Deadlines */}
      <li className="flex items-start space-x-2">
        <span className="text-red-500 font-bold">•</span>
        <span className="font-arabic">
          آخر ميعاد للحجز كاش واسترداد التذاكر هو ٢٠ ديسمبر
        </span>
      </li>
      <li className="flex items-start space-x-2">
        <span className="text-red-500 font-bold">•</span>
        <span className="font-arabic">
          آخر ميعاد للحجز instapay واسترداد التذاكر هو ٢٣ ديسمبر
        </span>
      </li>

      {/* Form Validity */}
      <li className="flex items-start space-x-2">
        <span className="text-blue-500 font-bold">•</span>
        <span className="font-arabic">
          صلاحية الفورم أسبوعين من تاريخ التسجيل
        </span>
      </li>

      {/* Ticket Price */}
      <li className="flex items-start space-x-2">
        <span className="text-blue-500 font-bold">•</span>
        <span className="font-arabic">
          سعر التذكرة الواحدة لكل فرد في العائلة ٢٥٠ جنيه
        </span>
      </li>

      {/* InstaPay */}
<li className="flex items-start space-x-2">
  <span className="text-green-500 font-bold">•</span>
  <span className="font-arabic">
    في حالة الدفع عن طريق InstaPay، يتم استلام التذاكر عند الباب يوم الإيفنت
  </span>
</li>

      {/* Registered People Only */}
      <li className="flex items-start space-x-2">
        <span className="text-red-500 font-bold">•</span>
        <span className="font-arabic">
          الدخول بالتذاكر لنفس الأشخاص المسجلين في الفورم (ممنوع استبدال التذاكر)
        </span>
      </li>

      {/* Family */}
      <li className="flex items-start space-x-2">
        <span className="text-green-500 font-bold">•</span>
        <span className="font-arabic">
          نرحب بعائلة الطفل (أب وأم وأخوات فقط)
        </span>
      </li>

      {/* Parent Required */}
      <li className="flex items-start space-x-2">
        <span className="text-green-500 font-bold">•</span>
        <span className="font-arabic">
          يشترط وجود أحد الأبوين
        </span>
      </li>

      {/* Siblings Age */}
      <li className="flex items-start space-x-2">
        <span className="text-blue-500 font-bold">•</span>
        <span className="font-arabic">
          الأخوات بداية من ٣ سنين لهم تذكرة كاملة
        </span>
      </li>

      {/* No Tickets At Door */}
      <li className="flex items-start space-x-2">
        <span className="text-red-500 font-bold">•</span>
        <span className="font-arabic">
          نعتذر، لا يوجد تذاكر يوم الحفلة على الباب
        </span>
      </li>

      {/* No Bus */}
      <li className="flex items-start space-x-2">
        <span className="text-red-500 font-bold">•</span>
        <span className="font-arabic">
          لا يوجد باص
        </span>
      </li>

    </ul>
  </div>
</div>

                  <div className="rounded-lg border-2 border-red-200 bg-red-50 p-5 text-center">
                    <h3 className="mb-3 text-xl font-bold text-red-600 font-arabic">التواصل معنا</h3>
                    <p className="font-arabic text-gray-700">المكالمات الهاتفية:</p>
                    <p className="font-arabic text-gray-700">الجمعة والسبت: طوال اليوم</p>
                    <p className="font-arabic text-gray-700">من الأحد إلى الخميس: من ٢ مساءً حتى ١١ مساءً</p>
                    <p className="mb-3 font-arabic text-gray-700">واتساب: 24/7</p>
                    <div className="flex flex-wrap justify-center gap-4">
                      <a href="tel:+201043436043" className="font-bold text-red-600 underline">01043436043</a>
                      <a href="tel:+201096447756" className="font-bold text-red-600 underline">01096447756</a>
                    </div>
                  </div>

                </div>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {eventImages.slice(6).map((src, index) => (
              <Card
                key={index + 6}
                className="overflow-hidden hover:scale-105 transition-transform duration-300 slide-in-up shadow-lg bg-white/90 backdrop-blur-sm border-2 border-primary/20"
                style={{ animationDelay: `${(index + 6) * 0.1}s` }}
              >
                <CardContent className="p-0">
                  <div className="relative h-48 w-full">
                    <Image
                      src={src || "/placeholder.svg"}
                      alt={`Event photo ${index + 5}`}
                      fill
                      className="object-cover"
                    />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-100 text-gray-800 py-12 px-4 border-t-2 border-primary">
        <div className="max-w-7xl mx-auto text-center">
          <Image
            src="/images/design-mode/final-logo-01.png"
            alt="Holly Jolly Logo"
            width={150}
            height={150}
            className="mx-auto mb-6"
          />
          <h3 className="text-3xl font-bold mb-4 text-primary font-english">Holly Jolly Christmas Event</h3>
          <p className="text-xl mb-2 text-gray-600 font-english">Spreading joy and Christmas cheer!</p>
          <p className="text-lg opacity-90 font-english">© 2026 Holly Jolly. All rights reserved. 🎅🎄✨</p>
        </div>
      </footer>

    </div>
  )
}
