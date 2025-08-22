"use client"

import type React from "react"
import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import {
  Star,
  Phone,
  Mail,
  MapPin,
  Clock,
  Users,
  Leaf,
  Award,
  ChevronLeft,
  ChevronRight,
  Menu,
  X,
  Share2,
  Instagram,
  MessageCircle,
} from "lucide-react"

const heroImages = [
  "/luxury-spa-hero-1.png",
  "/luxury-spa-hero-2.png",
  "/luxury-spa-hero-3.png",
  "/luxury-spa-hero-4.png",
]

const reviews = [
  {
    name: "Анна",
    text: "Лучший массаж в Москве! Чувствую себя обновлённой.",
    rating: 5,
    avatar: "А",
  },
  {
    name: "Сергей",
    text: "SPA-пакет для двоих — незабываемый подарок. Рекомендую!",
    rating: 5,
    avatar: "С",
  },
  {
    name: "Ирина",
    text: "Атмосфера, сервис и качество на высоте.",
    rating: 5,
    avatar: "И",
  },
  {
    name: "Михаил",
    text: "Хаммам превзошел все ожидания. Обязательно вернусь!",
    rating: 5,
    avatar: "М",
  },
  {
    name: "Елена",
    text: "Профессиональные мастера и уютная атмосфера. Спасибо!",
    rating: 5,
    avatar: "Е",
  },
]

const services = [
  {
    title: "Тайский массаж",
    price: "2000 руб",
    duration: "60 мин",
    image: "/thai-massage-spa.png",
    description: "Традиционный тайский массаж для восстановления энергии",
  },
  {
    title: "Хаммам",
    price: "1500 руб",
    duration: "45 мин",
    image: "/hammam-steam-room.png",
    description: "Турецкая баня с паровыми процедурами",
  },
  {
    title: 'SPA-пакет "Romantic for Two"',
    price: "4500 руб",
    duration: "120 мин",
    image: "/couples-spa-romantic-massage.png",
    description: "Романтический SPA-пакет для двоих",
  },
]

export default function HarmonySpaPage() {
  const [isBookingOpen, setIsBookingOpen] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const [sliderStates, setSliderStates] = useState({
    currentImageIndex: 0,
    currentReviewIndex: 0,
  })

  const [bookingData, setBookingData] = useState({
    name: "",
    phone: "",
    email: "",
    service: "",
    date: "",
    time: "",
    message: "",
  })
  const [errors, setErrors] = useState<Record<string, string>>({})

  const heroIntervalRef = useRef<NodeJS.Timeout | null>(null)
  const reviewIntervalRef = useRef<NodeJS.Timeout | null>(null)

  useEffect(() => {
    heroIntervalRef.current = setInterval(() => {
      setSliderStates((prev) => ({
        ...prev,
        currentImageIndex: (prev.currentImageIndex + 1) % heroImages.length,
      }))
    }, 4000)

    return () => {
      if (heroIntervalRef.current) clearInterval(heroIntervalRef.current)
    }
  }, [])

  useEffect(() => {
    reviewIntervalRef.current = setInterval(() => {
      setSliderStates((prev) => ({
        ...prev,
        currentReviewIndex: (prev.currentReviewIndex + 1) % reviews.length,
      }))
    }, 5000)

    return () => {
      if (reviewIntervalRef.current) clearInterval(reviewIntervalRef.current)
    }
  }, [])

  const shareService = (service: (typeof services)[0]) => {
    if (navigator.share) {
      navigator.share({
        title: `${service.title} - Harmony SPA`,
        text: `${service.description} - ${service.price}`,
        url: window.location.href + "#services",
      })
    } else {
      // Fallback for browsers without Web Share API
      const text = `${service.title} в Harmony SPA - ${service.description}. Цена: ${service.price}. Забронировать: ${window.location.href}#booking`
      navigator.clipboard.writeText(text)
      alert("Ссылка скопирована в буфер обмена!")
    }
  }

  const formatPhoneNumber = (value: string) => {
    const cleaned = value.replace(/\D/g, "")
    const match = cleaned.match(/^(\d{1})(\d{3})(\d{3})(\d{2})(\d{2})$/)
    if (match) {
      return `+${match[1]} (${match[2]}) ${match[3]}-${match[4]}-${match[5]}`
    }
    return value
  }

  const validateForm = () => {
    const newErrors: Record<string, string> = {}

    if (!bookingData.name.trim()) newErrors.name = "Имя обязательно"
    if (!bookingData.phone.trim()) newErrors.phone = "Телефон обязателен"
    if (!bookingData.service) newErrors.service = "Выберите услугу"
    if (!bookingData.date) newErrors.date = "Выберите дату"
    if (!bookingData.time) newErrors.time = "Выберите время"

    if (bookingData.phone && !/^\+?[78][\s\-()]*[\d\s\-()]{10,}$/.test(bookingData.phone)) {
      newErrors.phone = "Некорректный номер телефона"
    }

    if (bookingData.email && !/\S+@\S+\.\S+/.test(bookingData.email)) {
      newErrors.email = "Некорректный email"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (validateForm()) {
      setIsBookingOpen(true)
      setBookingData({
        name: "",
        phone: "",
        email: "",
        service: "",
        date: "",
        time: "",
        message: "",
      })
      setErrors({})
    }
  }

  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth", block: "start" })
    setIsMobileMenuOpen(false)
  }

  const nextImage = () => {
    setSliderStates((prev) => ({
      ...prev,
      currentImageIndex: (prev.currentImageIndex + 1) % heroImages.length,
    }))
  }

  const prevImage = () => {
    setSliderStates((prev) => ({
      ...prev,
      currentImageIndex: (prev.currentImageIndex - 1 + heroImages.length) % heroImages.length,
    }))
  }

  const nextReview = () => {
    setSliderStates((prev) => ({
      ...prev,
      currentReviewIndex: (prev.currentReviewIndex + 1) % reviews.length,
    }))
  }

  const prevReview = () => {
    setSliderStates((prev) => ({
      ...prev,
      currentReviewIndex: (prev.currentReviewIndex - 1 + reviews.length) % reviews.length,
    }))
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 backdrop-blur-md bg-background/80 border-b border-primary/20">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="text-2xl font-bold text-primary">Harmony SPA</div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-6">
            <button
              onClick={() => scrollToSection("home")}
              className="hover:text-primary transition-colors duration-300"
            >
              Главная
            </button>
            <button
              onClick={() => scrollToSection("services")}
              className="hover:text-primary transition-colors duration-300"
            >
              Услуги
            </button>
            <button
              onClick={() => scrollToSection("booking")}
              className="hover:text-primary transition-colors duration-300"
            >
              Бронирование
            </button>
            <button
              onClick={() => scrollToSection("contacts")}
              className="hover:text-primary transition-colors duration-300"
            >
              Контакты
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-primary"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </Button>
          </div>

          <Button
            onClick={() => scrollToSection("booking")}
            className="hidden md:block bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg hover:shadow-xl transition-all duration-300"
          >
            Забронировать
          </Button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-background/95 backdrop-blur-md border-t border-primary/20">
            <div className="container mx-auto px-4 py-4 space-y-4">
              <button
                onClick={() => scrollToSection("home")}
                className="block w-full text-left hover:text-primary transition-colors"
              >
                Главная
              </button>
              <button
                onClick={() => scrollToSection("services")}
                className="block w-full text-left hover:text-primary transition-colors"
              >
                Услуги
              </button>
              <button
                onClick={() => scrollToSection("booking")}
                className="block w-full text-left hover:text-primary transition-colors"
              >
                Бронирование
              </button>
              <button
                onClick={() => scrollToSection("contacts")}
                className="block w-full text-left hover:text-primary transition-colors"
              >
                Контакты
              </button>
              <Button
                onClick={() => scrollToSection("booking")}
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
              >
                Забронировать
              </Button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
        {heroImages.map((image, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-all duration-1000 ease-in-out ${
              index === sliderStates.currentImageIndex ? "opacity-100 scale-100" : "opacity-0 scale-105"
            }`}
            style={{
              backgroundImage: `url(${image})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          />
        ))}
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/50 to-black/70"></div>

        <button
          onClick={prevImage}
          className="absolute left-8 top-1/2 transform -translate-y-1/2 z-10 w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/30 transition-all duration-300 group"
        >
          <ChevronLeft className="w-6 h-6 text-white group-hover:scale-110 transition-transform" />
        </button>
        <button
          onClick={nextImage}
          className="absolute right-8 top-1/2 transform -translate-y-1/2 z-10 w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/30 transition-all duration-300 group"
        >
          <ChevronRight className="w-6 h-6 text-white group-hover:scale-110 transition-transform" />
        </button>

        <div className="relative z-10 text-center max-w-4xl mx-auto px-4">
          <div className="animate-fade-in-up">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 text-white animate-slide-up">Harmony SPA</h1>
            <p className="text-xl md:text-2xl mb-8 text-gray-200 animate-slide-up animation-delay-200">
              Место вашей перезагрузки
            </p>
            <p className="text-lg mb-12 text-gray-300 max-w-2xl mx-auto animate-slide-up animation-delay-400">
              Массажи, сауна, хаммам и спа-программы для души и тела
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up animation-delay-600">
              <Button
                onClick={() => scrollToSection("booking")}
                size="lg"
                className="bg-primary text-primary-foreground hover:bg-primary/90 text-lg px-8 py-4 shadow-2xl hover:shadow-primary/25 hover:scale-105 transition-all duration-300"
              >
                Забронировать процедуру
              </Button>
              <Button
                onClick={() => scrollToSection("services")}
                variant="outline"
                size="lg"
                className="border-2 border-white/50 text-white hover:bg-white hover:text-primary text-lg px-8 py-4 backdrop-blur-sm hover:scale-105 transition-all duration-300"
              >
                Посмотреть услуги
              </Button>
            </div>

            <div className="flex justify-center gap-4 mt-8 animate-slide-up animation-delay-800">
              <a
                href="https://instagram.com/harmonyspa"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/30 hover:scale-110 transition-all duration-300 group"
              >
                <Instagram className="w-6 h-6 text-white group-hover:text-primary" />
              </a>
              <a
                href="https://t.me/harmonyspa"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/30 hover:scale-110 transition-all duration-300 group"
              >
                <MessageCircle className="w-6 h-6 text-white group-hover:text-primary" />
              </a>
            </div>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-2 z-10">
          {heroImages.map((_, index) => (
            <button
              key={index}
              onClick={() => setSliderStates((prev) => ({ ...prev, currentImageIndex: index }))}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === sliderStates.currentImageIndex
                  ? "bg-primary scale-125 shadow-lg"
                  : "bg-white/50 hover:bg-white/75 hover:scale-110"
              }`}
            />
          ))}
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 bg-gradient-to-br from-card to-card/80 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width%3D%2260%22 height%3D%2260%22 viewBox%3D%220 0 60 60%22 xmlns%3D%22http%3A//www.w3.org/2000/svg%22%3E%3Cg fill%3D%22none%22 fillRule%3D%22evenodd%22%3E%3Cg fill%3D%22%23d4a574%22 fillOpacity%3D%220.05%22%3E%3Ccircle cx%3D%2230%22 cy%3D%2230%22 r%3D%222%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-50"></div>
        <div className="container mx-auto px-4 relative">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="scroll-reveal">
              <h2 className="text-4xl font-bold mb-6 text-card-foreground">О нас</h2>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                Мы более 10 лет создаём пространство для вашего отдыха и гармонии. Наши мастера — сертифицированные
                специалисты, а все процедуры выполняются с использованием натуральных масел и косметики.
              </p>

              <div className="grid grid-cols-3 gap-4 mb-8">
                <div className="text-center p-4 bg-background/50 rounded-lg hover:bg-background/80 hover:scale-105 transition-all duration-300 group">
                  <div className="text-3xl font-bold text-primary mb-2 group-hover:scale-110 transition-transform">
                    10+
                  </div>
                  <div className="text-sm text-muted-foreground">лет опыта</div>
                </div>
                <div className="text-center p-4 bg-background/50 rounded-lg hover:bg-background/80 hover:scale-105 transition-all duration-300 group">
                  <div className="text-3xl font-bold text-primary mb-2 group-hover:scale-110 transition-transform">
                    1000+
                  </div>
                  <div className="text-sm text-muted-foreground">довольных клиентов</div>
                </div>
                <div className="text-center p-4 bg-background/50 rounded-lg hover:bg-background/80 hover:scale-105 transition-all duration-300 group">
                  <div className="text-3xl font-bold text-primary mb-2 group-hover:scale-110 transition-transform">
                    15+
                  </div>
                  <div className="text-sm text-muted-foreground">сертификатов</div>
                </div>
              </div>
            </div>
            <div className="scroll-reveal">
              <img
                src="/luxury-spa-team-massage.png"
                alt="Интерьер SPA и команда"
                className="rounded-lg shadow-2xl w-full h-96 object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-background relative">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12 scroll-reveal">Наши услуги</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <Card
                key={index}
                className="bg-card border-primary/20 hover:border-primary hover:shadow-2xl hover:shadow-primary/10 hover:-translate-y-2 transition-all duration-300 scroll-reveal group"
              >
                <CardHeader className="p-0 overflow-hidden">
                  <img
                    src={service.image || "/placeholder.svg"}
                    alt={service.title}
                    className="w-full h-48 object-cover rounded-t-lg group-hover:scale-110 transition-transform duration-500"
                  />
                </CardHeader>
                <CardContent className="p-6">
                  <CardTitle className="text-xl mb-2 text-card-foreground group-hover:text-primary transition-colors">
                    {service.title}
                  </CardTitle>
                  <CardDescription className="mb-4 text-muted-foreground">{service.description}</CardDescription>
                  <div className="flex justify-between items-center mb-4">
                    <Badge
                      variant="secondary"
                      className="bg-primary text-primary-foreground group-hover:scale-110 transition-transform"
                    >
                      {service.price}
                    </Badge>
                    <span className="text-sm text-muted-foreground flex items-center group-hover:text-primary transition-colors">
                      <Clock className="w-4 h-4 mr-1 group-hover:animate-pulse" />
                      {service.duration}
                    </span>
                  </div>
                  <div className="space-y-2">
                    <Button
                      onClick={() => scrollToSection("booking")}
                      className="w-full bg-primary text-primary-foreground hover:bg-primary/90 hover:scale-105 transition-all duration-300"
                    >
                      Забронировать
                    </Button>
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        className="flex-1 border-primary/50 text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300 bg-transparent"
                      >
                        Подробнее
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => shareService(service)}
                        className="border-primary/50 text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300 bg-transparent"
                      >
                        <Share2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-gradient-to-br from-card to-card/80 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width%3D%22100%22 height%3D%22100%22 viewBox%3D%220 0 100 100%22 xmlns%3D%22http%3A//www.w3.org/2000/svg%22%3E%3Cg fill%3D%22%23d4a574%22 fillOpacity%3D%220.03%22%3E%3Cpath d%3D%22M50 5L60 35L90 35L70 55L80 85L50 70L20 85L30 55L10 35L40 35Z%22 fill%3D%22%23d4a574%22 fillOpacity%3D%220.03%22/%3E%3C/g%3E%3C/svg%3E')] opacity-30"></div>
        <div className="container mx-auto px-4 relative">
          <h2 className="text-4xl font-bold text-center mb-12 text-card-foreground scroll-reveal">Наши преимущества</h2>
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { icon: Leaf, title: "Натуральные масла", description: "Только качественные натуральные продукты" },
              {
                icon: Users,
                title: "Сертифицированные мастера",
                description: "Опытные специалисты с международными сертификатами",
              },
              {
                icon: Star,
                title: "Атмосфера полного релакса",
                description: "Уютная обстановка для максимального расслабления",
              },
              { icon: Award, title: "10 лет опыта", description: "Проверенное качество и надежность" },
            ].map((benefit, index) => (
              <div key={index} className="text-center scroll-reveal group">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-primary/25 transition-all duration-300 animate-pulse-slow">
                  <benefit.icon className="w-8 h-8 text-primary-foreground group-hover:animate-bounce" />
                </div>
                <h3 className="text-xl font-semibold mb-2 text-card-foreground group-hover:text-primary transition-colors">
                  {benefit.title}
                </h3>
                <p className="text-muted-foreground">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Booking Section */}
      <section id="booking" className="py-20 bg-background">
        <div className="container mx-auto px-4 max-w-2xl">
          <h2 className="text-4xl font-bold text-center mb-12 scroll-reveal">Онлайн-бронирование</h2>
          <Card className="bg-card border-primary/20 shadow-2xl scroll-reveal">
            <CardHeader>
              <CardTitle className="text-2xl text-center text-card-foreground">Забронировать процедуру</CardTitle>
              <CardDescription className="text-center">
                Заполните форму, и мы свяжемся с вами для подтверждения
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleBookingSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="name">Имя *</Label>
                    <Input
                      id="name"
                      value={bookingData.name}
                      onChange={(e) => {
                        setBookingData({ ...bookingData, name: e.target.value })
                        if (errors.name) setErrors({ ...errors, name: "" })
                      }}
                      className={`bg-input text-foreground border-primary/20 focus:border-primary transition-all duration-300 ${
                        errors.name ? "border-red-500 focus:border-red-500" : ""
                      }`}
                      aria-invalid={!!errors.name}
                      aria-describedby={errors.name ? "name-error" : undefined}
                    />
                    {errors.name && (
                      <p id="name-error" className="text-red-500 text-sm mt-1">
                        {errors.name}
                      </p>
                    )}
                  </div>
                  <div>
                    <Label htmlFor="phone">Телефон *</Label>
                    <Input
                      id="phone"
                      type="tel"
                      value={bookingData.phone}
                      onChange={(e) => {
                        const formatted = formatPhoneNumber(e.target.value)
                        setBookingData({ ...bookingData, phone: formatted })
                        if (errors.phone) setErrors({ ...errors, phone: "" })
                      }}
                      placeholder="+7 (999) 999-99-99"
                      className={`bg-input text-foreground border-primary/20 focus:border-primary transition-all duration-300 ${
                        errors.phone ? "border-red-500 focus:border-red-500" : ""
                      }`}
                      aria-invalid={!!errors.phone}
                      aria-describedby={errors.phone ? "phone-error" : undefined}
                    />
                    {errors.phone && (
                      <p id="phone-error" className="text-red-500 text-sm mt-1">
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>
                <div>
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    value={bookingData.email}
                    onChange={(e) => {
                      setBookingData({ ...bookingData, email: e.target.value })
                      if (errors.email) setErrors({ ...errors, email: "" })
                    }}
                    className={`bg-input text-foreground border-primary/20 focus:border-primary transition-all duration-300 ${
                      errors.email ? "border-red-500 focus:border-red-500" : ""
                    }`}
                    aria-invalid={!!errors.email}
                    aria-describedby={errors.email ? "email-error" : undefined}
                  />
                  {errors.email && (
                    <p id="email-error" className="text-red-500 text-sm mt-1">
                      {errors.email}
                    </p>
                  )}
                </div>
                <div>
                  <Label htmlFor="service">Выберите услугу *</Label>
                  <Select
                    value={bookingData.service}
                    onValueChange={(value) => {
                      setBookingData({ ...bookingData, service: value })
                      if (errors.service) setErrors({ ...errors, service: "" })
                    }}
                  >
                    <SelectTrigger
                      className={`bg-input text-foreground border-primary/20 focus:border-primary transition-all duration-300 ${
                        errors.service ? "border-red-500 focus:border-red-500" : ""
                      }`}
                      aria-invalid={!!errors.service}
                      aria-describedby={errors.service ? "service-error" : undefined}
                    >
                      <SelectValue placeholder="Выберите услугу" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="thai-massage">Тайский массаж - 2000 руб</SelectItem>
                      <SelectItem value="hammam">Хаммам - 1500 руб</SelectItem>
                      <SelectItem value="romantic-spa">SPA-пакет "Romantic for Two" - 4500 руб</SelectItem>
                    </SelectContent>
                  </Select>
                  {errors.service && (
                    <p id="service-error" className="text-red-500 text-sm mt-1">
                      {errors.service}
                    </p>
                  )}
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="date">Дата *</Label>
                    <Input
                      id="date"
                      type="date"
                      value={bookingData.date}
                      onChange={(e) => {
                        setBookingData({ ...bookingData, date: e.target.value })
                        if (errors.date) setErrors({ ...errors, date: "" })
                      }}
                      min={new Date().toISOString().split("T")[0]}
                      className={`bg-input text-foreground border-primary/20 focus:border-primary transition-all duration-300 ${
                        errors.date ? "border-red-500 focus:border-red-500" : ""
                      }`}
                      aria-invalid={!!errors.date}
                      aria-describedby={errors.date ? "date-error" : undefined}
                    />
                    {errors.date && (
                      <p id="date-error" className="text-red-500 text-sm mt-1">
                        {errors.date}
                      </p>
                    )}
                  </div>
                  <div>
                    <Label htmlFor="time">Время *</Label>
                    <Select
                      value={bookingData.time}
                      onValueChange={(value) => {
                        setBookingData({ ...bookingData, time: value })
                        if (errors.time) setErrors({ ...errors, time: "" })
                      }}
                    >
                      <SelectTrigger
                        className={`bg-input text-foreground border-primary/20 focus:border-primary transition-all duration-300 ${
                          errors.time ? "border-red-500 focus:border-red-500" : ""
                        }`}
                        aria-invalid={!!errors.time}
                        aria-describedby={errors.time ? "time-error" : undefined}
                      >
                        <SelectValue placeholder="Выберите время" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="10:00">10:00</SelectItem>
                        <SelectItem value="12:00">12:00</SelectItem>
                        <SelectItem value="14:00">14:00</SelectItem>
                        <SelectItem value="16:00">16:00</SelectItem>
                        <SelectItem value="18:00">18:00</SelectItem>
                        <SelectItem value="20:00">20:00</SelectItem>
                      </SelectContent>
                    </Select>
                    {errors.time && (
                      <p id="time-error" className="text-red-500 text-sm mt-1">
                        {errors.time}
                      </p>
                    )}
                  </div>
                </div>
                <div>
                  <Label htmlFor="message">Дополнительные пожелания</Label>
                  <Textarea
                    id="message"
                    value={bookingData.message}
                    onChange={(e) => setBookingData({ ...bookingData, message: e.target.value })}
                    className="bg-input text-foreground border-primary/20 focus:border-primary transition-all duration-300"
                    rows={3}
                  />
                </div>
                <Button
                  type="submit"
                  className="w-full bg-primary text-primary-foreground hover:bg-primary/90 text-lg py-3 hover:scale-105 hover:shadow-lg transition-all duration-300"
                >
                  Забронировать
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Reviews Section */}
      <section className="py-20 bg-card relative overflow-hidden">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12 text-card-foreground scroll-reveal">
            Отзывы наших клиентов
          </h2>

          <div className="relative max-w-4xl mx-auto">
            <div className="overflow-hidden">
              <div
                className="flex transition-transform duration-500 ease-in-out"
                style={{ transform: `translateX(-${sliderStates.currentReviewIndex * 100}%)` }}
              >
                {reviews.map((review, index) => (
                  <div key={index} className="w-full flex-shrink-0 px-4">
                    <Card className="bg-background border-primary/20 shadow-lg max-w-2xl mx-auto">
                      <CardContent className="p-8 text-center">
                        <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4 text-primary-foreground text-xl font-bold">
                          {review.avatar}
                        </div>
                        <div className="flex justify-center mb-4">
                          {[...Array(review.rating)].map((_, i) => (
                            <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                          ))}
                        </div>
                        <p className="text-foreground mb-6 italic text-lg">"{review.text}"</p>
                        <p className="text-primary font-semibold text-xl">— {review.name}</p>
                      </CardContent>
                    </Card>
                  </div>
                ))}
              </div>
            </div>

            <button
              onClick={prevReview}
              className="absolute left-0 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-primary/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-primary/30 transition-all duration-300 group"
            >
              <ChevronLeft className="w-6 h-6 text-primary group-hover:scale-110 transition-transform" />
            </button>
            <button
              onClick={nextReview}
              className="absolute right-0 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-primary/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-primary/30 transition-all duration-300 group"
            >
              <ChevronRight className="w-6 h-6 text-primary group-hover:scale-110 transition-transform" />
            </button>

            <div className="flex justify-center mt-8 space-x-2">
              {reviews.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setSliderStates((prev) => ({ ...prev, currentReviewIndex: index }))}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === sliderStates.currentReviewIndex
                      ? "bg-primary scale-125"
                      : "bg-primary/30 hover:bg-primary/50"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contacts Section */}
      <section id="contacts" className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12 scroll-reveal">Контакты</h2>
          <div className="grid md:grid-cols-2 gap-12">
            <div className="scroll-reveal">
              <h3 className="text-2xl font-semibold mb-6 text-primary">Свяжитесь с нами</h3>
              <div className="space-y-4">
                <div className="flex items-center group hover:text-primary transition-colors cursor-pointer">
                  <Phone className="w-6 h-6 text-primary mr-3 group-hover:animate-pulse" />
                  <span>+7 916-318-78-21</span>
                </div>
                <div className="flex items-center group hover:text-primary transition-colors cursor-pointer">
                  <Mail className="w-6 h-6 text-primary mr-3 group-hover:animate-pulse" />
                  <span>info@harmonyspa.com</span>
                </div>
                <div className="flex items-center group hover:text-primary transition-colors cursor-pointer">
                  <MapPin className="w-6 h-6 text-primary mr-3 group-hover:animate-pulse" />
                  <span>г. Москва, ул. Краснопрудная, 15</span>
                </div>
              </div>
              <div className="mt-8">
                <h4 className="text-lg font-semibold mb-4 text-primary">Режим работы</h4>
                <div className="space-y-2 text-muted-foreground">
                  <div>Пн-Пт: 10:00 - 22:00</div>
                  <div>Сб-Вс: 9:00 - 23:00</div>
                </div>
              </div>
            </div>
            <div className="scroll-reveal">
              <div className="bg-gradient-to-br from-card to-card/80 rounded-lg p-8 h-96 flex items-center justify-center border border-primary/20 hover:border-primary/40 transition-colors">
                <div className="text-center text-muted-foreground">
                  <MapPin className="w-16 h-16 mx-auto mb-4 text-primary animate-pulse-slow" />
                  <h4 className="text-xl font-semibold mb-2 text-card-foreground">Наш адрес</h4>
                  <p className="text-lg">г. Москва, ул. Краснопрудная, 15</p>
                  <p className="text-sm mt-2">Удобное расположение в центре города</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-card via-card/90 to-card border-t border-primary/20 py-12 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width%3D%2240%22 height%3D%2240%22 viewBox%3D%220 0 40 40%22 xmlns%3D%22http%3A//www.w3.org/2000/svg%22%3E%3Cg fill%3D%22%23d4a574%22 fillOpacity%3D%220.03%22%3E%3Cpath d%3D%22M20 20L0 0h40L20 20z%22/%3E%3C/g%3E%3C/svg%3E')] opacity-50"></div>
        <div className="container mx-auto px-4 relative">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="text-2xl font-bold text-primary mb-4">Harmony SPA</div>
              <p className="text-muted-foreground">Место вашей перезагрузки</p>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-card-foreground">Быстрые ссылки</h4>
              <div className="space-y-2">
                <button
                  onClick={() => scrollToSection("home")}
                  className="block hover:text-primary transition-colors duration-300"
                >
                  Главная
                </button>
                <button
                  onClick={() => scrollToSection("services")}
                  className="block hover:text-primary transition-colors duration-300"
                >
                  Услуги
                </button>
                <button
                  onClick={() => scrollToSection("booking")}
                  className="block hover:text-primary transition-colors duration-300"
                >
                  Бронирование
                </button>
                <button
                  onClick={() => scrollToSection("contacts")}
                  className="block hover:text-primary transition-colors duration-300"
                >
                  Контакты
                </button>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-card-foreground">Услуги</h4>
              <div className="space-y-2 text-muted-foreground">
                <div>Тайский массаж</div>
                <div>Хаммам</div>
                <div>SPA-программы</div>
                <div>Парные процедуры</div>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-card-foreground">Социальные сети</h4>
              <div className="space-y-2">
                <a
                  href="https://instagram.com/harmonyspa"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block hover:text-primary transition-all duration-300 hover:scale-105 hover:translate-x-1"
                >
                  Instagram
                </a>
                <a
                  href="https://facebook.com/harmonyspa"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block hover:text-primary transition-all duration-300 hover:scale-105 hover:translate-x-1"
                >
                  Facebook
                </a>
                <a
                  href="https://t.me/harmonyspa"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block hover:text-primary transition-all duration-300 hover:scale-105 hover:translate-x-1"
                >
                  Telegram
                </a>
              </div>
            </div>
          </div>
          <div className="border-t border-primary/20 mt-8 pt-8 text-center text-muted-foreground">
            <p>&copy; 2025 Harmony SPA. Все права защищены.</p>
          </div>
        </div>
      </footer>

      {/* Booking Confirmation Dialog */}
      <Dialog open={isBookingOpen} onOpenChange={setIsBookingOpen}>
        <DialogContent className="bg-card border-primary/20">
          <DialogHeader>
            <DialogTitle className="text-2xl text-center text-primary">Бронирование принято!</DialogTitle>
            <DialogDescription className="text-center text-lg">
              Ваше бронирование принято. Администратор свяжется с вами для подтверждения.
            </DialogDescription>
          </DialogHeader>
          <div className="text-center py-4">
            <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
              <Star className="w-8 h-8 text-primary-foreground" />
            </div>
            <p className="text-muted-foreground mb-6">Спасибо за выбор Harmony SPA! Мы ценим ваше доверие.</p>
            <Button
              onClick={() => setIsBookingOpen(false)}
              className="bg-primary text-primary-foreground hover:bg-primary/90 hover:scale-105 transition-all duration-300"
            >
              Закрыть
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
