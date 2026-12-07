"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface Product {
  id: number;
  title: string;
  emoji: string;
  badge?: string;
  features: string[];
  isAvailable: boolean;
}

const products: Product[] = [
  {
    id: 1,
    title: "Napolyon Kirazı",
    emoji: "🍒",
    badge: "Sezonda",
    features: [
      "İhracat kalitesinde",
      "Büyük boy",
      "Tatlı & Sulu",
      "Günlük hasat",
    ],
    isAvailable: true,
  },
  {
    id: 2,
    title: "Kara Ekşi Üzüm Yaprağı",
    emoji: "🍇",
    badge: "Sezonda",
    features: [
      "İnce damarlı",
      "Dolmalık & Salamuralık",
      "Doğal üretim",
      "Mevsiminde taze",
    ],
    isAvailable: true,
  },
  {
    id: 3,
    title: "Doğal Çilek",
    emoji: "🍓",
    badge: "Sezonda",
    features: ["Mevsiminde hasat", "Yoğun aroma", "Tatlı", "Taze teslimat"],
    isAvailable: true,
  },
  {
    id: 4,
    title: "Kurutulmuş Meyveler",
    emoji: "☀️",
    badge: "Yakında",
    features: [
      "Güneşte kurutulmuş",
      "Katkısız & Şekersiz",
      "Doğal atıştırmalık",
    ],
    isAvailable: false,
  },
  {
    id: 5,
    title: "Geleneksel Ev Eriştesi",
    emoji: "🌾",
    badge: "Yakında",
    features: ["Köy yumurtası ile", "Elde kesilmiş", "Besleyici & Doğal"],
    isAvailable: false,
  },
];

const reasons = [
  {
    icon: "🌱",
    title: "Doğrudan Üretici",
    desc: "Aracıları ortadan kaldırarak emeğimizi doğrudan size sunuyoruz.",
  },
  {
    icon: "🚜",
    title: "Günlük Hasat",
    desc: "Siparişiniz üzerine sabahın ilk ışıklarıyla toplanır.",
  },
  {
    icon: "❤️",
    title: "Aile İşletmesi",
    desc: "Anne-kız sevgisi ve titizliğiyle yürütülen samimi üretim.",
  },
  {
    icon: "📦",
    title: "Özenli Paketleme",
    desc: "Tazeliğini koruyan özel korumalı ambalajlar.",
  },
  {
    icon: "🌿",
    title: "Doğal Üretim",
    desc: "Kimyasal katkılardan uzak, geleneksel yöntemlerle tarım.",
  },
  {
    icon: "🍒",
    title: "Mevsiminde Hasat",
    desc: "Sadece zamanı geldiğinde olgunlaşan en lezzetli meyveler.",
  },
];

const timeline = [
  { month: "Mayıs", product: "Doğal Çilek", emoji: "🍓", status: "Sezon Sonu" },
  {
    month: "Haziran",
    product: "Napolyon Kirazı",
    emoji: "🍒",
    status: "Aktif Sezon",
  },
  {
    month: "Haziran - Temmuz",
    product: "Kara Ekşi Üzüm Yaprağı",
    emoji: "🍇",
    status: "Aktif Sezon",
  },
];

const testimonials = [
  {
    name: "Selin Y.",
    comment:
      "Kirazlar gerçekten dalından yeni kopmuş gibi taptazeydi. Paketleme harika.",
    rating: 5,
  },
  {
    name: "Ahmet K.",
    comment:
      "Üzüm yaprakları tam aradığımız gibi incecik ve damarsızdı. Emeğinize sağlık.",
    rating: 5,
  },
  {
    name: "Merve D.",
    comment:
      "Doğal lezzeti ve aile işletmesi sıcaklığını hissediyorsunuz. Artık her sezon buradayız.",
    rating: 5,
  },
];

const faqs = [
  {
    q: "Siparişlerimi nasıl verebilirim?",
    a: "Siparişlerinizi web sitemizdeki WhatsApp butonu üzerinden veya Instagram DM aracılığıyla doğrudan bizimle iletişime geçerek kolayca oluşturabilirsiniz.",
  },
  {
    q: "Teslimat hangi bölgelere ve nasıl yapılıyor?",
    a: "Tüm Türkiye'ye özel korumalı paketleme ve anlaşmalı hızlı kargolarımızla gönderim sağlıyoruz.",
  },
  {
    q: "Ürünler günlük mü toplanıyor?",
    a: "Evet, sipariş aldığımız günün sabahında bahçemizden taze olarak hasat ediyor ve bekletmeden paketleyip kargoya veriyoruz.",
  },
  {
    q: "Kargo esnasında ürünler zarar görür mü?",
    a: "Meyvelerimizin ezilmemesi ve tazeliğini kaybetmemesi için soğuk zinciri koruyan özel havalı ve destekli paket sistemleri kullanmaktayız.",
  },
  {
    q: "Mevsim dışında ürün satışı yapıyor musunuz?",
    a: "Doğallık ilkemiz gereği yalnızca mevsiminde yetişen taze ürünlerin satışını yapıyoruz. Mevsim dışı dönemlerde kurutulmuş ve salamura ürünlerimiz stokta olabilmektedir.",
  },
];

export default function Home() {
  const [scrolled, setScrolled] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-cream text-textDark transition-colors duration-300 selection:bg-cherry selection:text-white">
      {/* --- HEADER (STICKY NAVBAR) --- */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-cream/80 backdrop-blur-md shadow-sm border-b border-gray-100 py-4"
            : "bg-transparent py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <a href="#" className="flex items-center gap-2 group">
            <span className="text-2xl">🍒</span>
            <span className="font-bold text-lg md:text-xl tracking-tight text-cherry group-hover:opacity-80 transition-opacity">
              Fazilet Hanım'ın Bahçesi
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
            <a
              href="#hikayemiz"
              className="hover:text-cherry transition-colors"
            >
              Hikayemiz
            </a>
            <a
              href="#urunlerimiz"
              className="hover:text-cherry transition-colors"
            >
              Ürünlerimiz
            </a>
            <a
              href="#neden-biz"
              className="hover:text-cherry transition-colors"
            >
              Neden Biz?
            </a>
            <a
              href="#takvim"
              className="hover:text-cherry transition-colors"
            >
              Mevsim Takvimi
            </a>
            <a
              href="#iletisim"
              className="hover:text-cherry transition-colors"
            >
              İletişim
            </a>
          </nav>

          <div className="flex items-center gap-4">
            <a
              href="https://wa.me/905433183151"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-leaf hover:bg-leaf-dark text-white px-5 py-2.5 rounded-premium text-xs font-semibold tracking-wide transition-all shadow-md hover:scale-[1.02]"
            >
              Hızlı Sipariş
            </a>
          </div>
        </div>
      </header>

      {/* --- HERO ALANI --- */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-cream z-10" />
          <img
            src="img/IMG_5383.jpg"
            alt="Kiraz Bahçesi ve Gün Doğumu"
            className="w-full h-full object-cover scale-105 filter blur-[1px]"
            loading="eager"
          />
        </div>

        <div className="relative z-20 max-w-4xl mx-auto text-center px-6 mt-12 md:mt-0">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block bg-white/20 backdrop-blur-md text-white text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-6 border border-white/20">
              Konya Hadim Bademli'den
            </span>
            <h1 className="text-4xl md:text-7xl font-extrabold text-white leading-tight mb-6">
              Dalından Sofranıza <br className="hidden md:inline" />
              <span className="text-rose-300">Doğal Lezzetler</span>
            </h1>
            <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto font-light mb-10 leading-relaxed">
              Bereketli topraklarımızda yetiştirdiğimiz tamamen doğal ve taze
              ürünleri, hiçbir aracı olmadan doğrudan kapınıza ulaştırıyoruz.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <a
              href="https://wa.me/905433183151"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto bg-cherry hover:bg-cherry-dark text-white px-8 py-4 rounded-premium text-base font-semibold shadow-xl transition-all hover:scale-[1.03]"
            >
              🍒 Sipariş Ver
            </a>
            <a
              href="https://www.instagram.com/fazilethaniminbahcesi"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto bg-white/10 hover:bg-white/20 text-white border border-white/30 backdrop-blur-sm px-8 py-4 rounded-premium text-base font-semibold transition-all hover:scale-[1.03]"
            >
              📱 Instagram'da Takip Et
            </a>
          </motion.div>
        </div>

        {/* Hero Altı Bilgi Kartları */}
        <div className="absolute bottom-10 left-0 right-0 z-20 hidden lg:block">
          <div className="max-w-5xl mx-auto px-6 grid grid-cols-4 gap-4">
            {[
              { emoji: "🍒", title: "Günlük Hasat" },
              { emoji: "🌿", title: "Doğal Üretim" },
              { emoji: "❤️", title: "Anne-Kız İşletmesi" },
              { emoji: "🚜", title: "Üreticiden Doğrudan" },
            ].map((item, idx) => (
              <div
                key={idx}
                className="bg-white/80 backdrop-blur-md p-4 rounded-premium border border-white/20 shadow-lg flex items-center gap-3"
              >
                <span className="text-2xl">{item.emoji}</span>
                <span className="font-semibold text-sm text-textDark">
                  {item.title}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- HİKAYEMİZ --- */}
      <section id="hikayemiz" className="py-24 md:py-32 max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative rounded-premium overflow-hidden shadow-2xl group aspect-[4/5]"
          >
            <img
              src="img/2.jpg"
              alt="Fazilet Hanım ve Kızı Bahçede"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
            <p className="absolute bottom-6 left-6 text-white font-medium text-lg flex items-center gap-2">
              <span>🌾</span> Toprağın Kadın Eliyle Buluştuğu Yer
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <span className="text-leaf font-bold tracking-widest text-xs uppercase block">
              Biz Kimiz?
            </span>
            <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight">
              Toprağımızın Hikâyesi
            </h2>
            <div className="h-1 w-20 bg-cherry rounded" />

            <div className="text-gray-600 space-y-4 text-base md:text-lg leading-relaxed font-light">
              <p>Merhaba,</p>
              <p>
                Biz Fazilet Hanım ve kızı olarak Konya’nın Hadim ilçesine bağlı,
                tertemiz havasıyla bilinen Bademli Mahallesi'nde yıllardır
                sevgiyle üretim yapıyoruz.
              </p>
              <p>
                Bahçemizde yetişen her bir meyve, toprağa verdiğimiz emeğin,
                döktüğümüz alın terinin ve doğaya duyduğumuz derin saygının
                birer meyvesidir.
              </p>
              <p>
                En büyük amacımız; hiçbir kimyasal kalıntı barındırmayan, araya
                hiçbir aracı sokmadan hazırladığımız taptaze mahsullerimizi
                doğrudan sizin sofranıza taşımaktır. Bu yüzden sabahın ilk
                ışıklarıyla hasat ettiğimiz ürünleri, aynı gün özenle seçip
                paketliyoruz.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* --- ÜRÜNLERİMİZ --- */}
      <section
        id="urunlerimiz"
        className="py-24 bg-stone-100 transition-colors"
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-cherry font-bold tracking-widest text-xs uppercase block mb-3">
              Taze Mahsuller
            </span>
            <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight">
              Bahçemin Eşsiz Ürünleri
            </h2>
            <p className="text-gray-500 mt-4 text-sm md:text-base">
              Mevsiminde toplanan, lezzeti ve kalitesiyle fark yaratan doğal
              lezzetlerimiz.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                whileHover={{ y: -6 }}
                transition={{ duration: 0.4 }}
                className={`bg-white p-8 rounded-premium shadow-md border ${
                  product.isAvailable
                    ? "border-transparent"
                    : "border-dashed border-gray-200"
                } relative flex flex-col justify-between`}
              >
                {product.badge && (
                  <span
                    className={`absolute top-6 right-6 text-[10px] font-extrabold tracking-widest uppercase px-3 py-1 rounded-full ${
                      product.isAvailable
                        ? "bg-cherry-light text-cherry"
                        : "bg-zinc-100 text-zinc-400"
                    }`}
                  >
                    {product.badge}
                  </span>
                )}

                <div>
                  <span className="text-5xl block mb-6">{product.emoji}</span>
                  <h3 className="text-xl font-bold mb-4">{product.title}</h3>
                  <ul className="space-y-2.5 mb-8">
                    {product.features.map((feat, index) => (
                      <li
                        key={index}
                        className="flex items-center gap-2 text-sm text-gray-600"
                      >
                        <span className="text-leaf">✓</span> {feat}
                      </li>
                    ))}
                  </ul>
                </div>

                {product.isAvailable ? (
                  <a
                    href="https://wa.me/905433183151"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full text-center bg-leaf hover:bg-leaf-dark text-white py-3 rounded-premium text-xs font-semibold tracking-wide transition-all block"
                  >
                    Sipariş Ver
                  </a>
                ) : (
                  <button
                    disabled
                    className="w-full text-center bg-zinc-100 text-zinc-400 py-3 rounded-premium text-xs font-semibold tracking-wide block cursor-not-allowed"
                  >
                    Yakında Stoklarda
                  </button>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* --- NEDEN BİZ? --- */}
      <section id="neden-biz" className="py-24 max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-leaf font-bold tracking-widest text-xs uppercase block mb-3">
            Farkımız
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight">
            Neden Bizi Tercih Etmelisiniz?
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((reason, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="bg-white p-8 rounded-premium border border-stone-200/60 shadow-sm flex flex-col gap-4 hover:shadow-md transition-shadow"
            >
              <span className="text-4xl">{reason.icon}</span>
              <h3 className="text-lg font-bold">{reason.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                {reason.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* --- MEVSİM TAKVİMİ --- */}
      <section
        id="takvim"
        className="py-24 bg-cherry-light transition-colors"
      >
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-cherry font-bold tracking-widest text-xs uppercase block mb-3">
              Hasat Zamanı
            </span>
            <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight">
              Mevsim Takvimimiz
            </h2>
          </div>

          <div className="relative border-l-2 border-cherry/20 ml-4 md:ml-32 space-y-12">
            {timeline.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative pl-8 md:pl-12"
              >
                <div className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full bg-cherry border-4 border-white" />
                <div className="hidden md:block absolute -left-36 top-1 text-right w-28 font-bold text-gray-400 text-sm">
                  {item.month}
                </div>

                <div className="bg-white p-6 rounded-premium shadow-sm border border-stone-200/50 flex items-center justify-between">
                  <div>
                    <span className="md:hidden block text-xs font-bold text-cherry mb-1">
                      {item.month}
                    </span>
                    <h3 className="font-bold text-lg flex items-center gap-2">
                      <span>{item.emoji}</span> {item.product}
                    </h3>
                  </div>
                  <span className="text-[10px] font-extrabold tracking-widest uppercase bg-leaf/10 text-leaf px-3 py-1 rounded-full">
                    {item.status}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* --- GALERİ --- */}
      <section className="py-24 max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-leaf font-bold tracking-widest text-xs uppercase block mb-3">
            Albüm
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight">
            Bahçemizden Kareler
          </h2>
        </div>

        <div className="columns-1 sm:columns-2 md:columns-3 lg:columns-4 gap-6 space-y-6">
          {[
            "img/3.jpg",
            "img/4.jpg",
            "img/IMG_5576.jpg",
            "img/IMG_5585.jpg",
            "img/IMG_5592.jpg",
            "img/IMG_5630.jpg",
            "img/IMG_5631.jpg",
            "img/1.jpg",
            "img/2.jpg",
            "img/5.jpg",
            "img/6.jpg",
            "img/7.jpg",
            "img/8.jpg",
            "img/9.jpg",
            "img/10.jpg",
            "img/1.jpg",
          ].map((src, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3 }}
              className="break-inside-avoid bg-white rounded-premium overflow-hidden shadow-sm hover:shadow-lg border border-stone-200/50"
            >
              <img
                src={src}
                alt={`Galeri Görseli ${index + 1}`}
                className="w-full h-auto object-cover"
                loading="lazy"
              />
            </motion.div>
          ))}
        </div>
      </section>

      {/* --- MÜŞTERİ YORUMLARI --- */}
      <section className="py-24 bg-stone-50 border-t border-b border-stone-200/50 transition-colors">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-cherry font-bold tracking-widest text-xs uppercase block mb-3">
              Güven
            </span>
            <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight">
              Sofralardan Yorumlar
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((test, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-premium shadow-sm border border-stone-100 flex flex-col justify-between"
              >
                <div>
                  <div className="flex gap-1 text-amber-500 mb-4">
                    {Array.from({ length: test.rating }).map((_, i) => (
                      <span key={i}>★</span>
                    ))}
                  </div>
                  <p className="text-gray-600 italic text-sm md:text-base leading-relaxed mb-6">
                    "{test.comment}"
                  </p>
                </div>
                <h4 className="font-bold text-sm text-textDark">
                  — {test.name}
                </h4>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- INSTAGRAM FEED MOCK --- */}
      <section className="py-24 max-w-7xl mx-auto px-6 text-center">
        <span className="text-rose-500 font-bold tracking-widest text-xs uppercase block mb-3">
          Sosyal Medya
        </span>
        <h2 className="text-3xl md:text-5xl font-extrabold mb-10 tracking-tight">
          Bahçemizden En Yeni Kareler
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
          {[
            { src: "img/IMG_5565.jpg", alt: "Kiraz bahçesinden güneş ışığı" },
            { src: "img/IMG_5576.jpg", alt: "Dallardaki olgun kirazlar" },
            { src: "img/IMG_5585.jpg", alt: "Taze toplanan kirazlar" },
            { src: "img/IMG_5631.jpg", alt: "Büyük boy Napolyon kirazları" },
          ].map((post, i) => (
            <a
              key={i}
              href="https://www.instagram.com/fazilethaniminbahcesi"
              target="_blank"
              rel="noopener noreferrer"
              className="aspect-square bg-zinc-200 rounded-premium overflow-hidden relative group"
            >
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity z-10 flex flex-col items-center justify-end pb-4 gap-1">
                <span className="text-white font-semibold text-sm">Gönderiyi Gör</span>
                <span className="text-white/70 text-xs">@fazilethaniminbahcesi</span>
              </div>
              <img
                src={post.src}
                alt={post.alt}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />
            </a>
          ))}
        </div>

        <a
          href="https://www.instagram.com/fazilethaniminbahcesi"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-600 to-pink-500 text-white px-8 py-4 rounded-premium text-sm font-semibold hover:shadow-lg hover:scale-[1.02] transition-all"
        >
          <span>📸</span> @fazilethaniminbahcesi Takip Et
        </a>
      </section>

      {/* --- SIK SORULAN SORULAR --- */}
      <section className="py-24 max-w-3xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-leaf font-bold tracking-widest text-xs uppercase block mb-3">
            Merak Edilenler
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight">
            Sık Sorulan Sorular
          </h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openFaq === index;
            return (
              <div
                key={index}
                className="border-b border-stone-200 pb-4"
              >
                <button
                  onClick={() => setOpenFaq(isOpen ? null : index)}
                  className="w-full text-left py-4 flex justify-between items-center text-base md:text-lg font-bold hover:text-cherry transition-colors"
                >
                  <span>{faq.q}</span>
                  <span className="text-xl">{isOpen ? "−" : "+"}</span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <p className="text-sm md:text-base text-gray-500 leading-relaxed pb-4">
                        {faq.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </section>

      {/* --- İLETİŞİM ALANI --- */}
      <section
        id="iletisim"
        className="py-24 bg-zinc-900 text-white relative overflow-hidden"
      >
        <div className="absolute -right-20 -bottom-20 w-80 h-80 rounded-full bg-cherry/10 blur-3xl pointer-events-none" />
        <div className="absolute -left-20 -top-20 w-80 h-80 rounded-full bg-leaf/10 blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 relative z-10">
          <div>
            <span className="text-cherry-light text-cherry font-bold tracking-widest text-xs uppercase block mb-3">
              Bize Ulaşın
            </span>
            <h2 className="text-3xl md:text-5xl font-extrabold mb-6 tracking-tight">
              Sizi Dinlemekten <br />
              Mutluluk Duyarız
            </h2>
            <p className="text-gray-400 text-base md:text-lg mb-8 font-light leading-relaxed">
              Ürünlerimiz hakkında bilgi almak, özel siparişlerinizi iletmek
              veya bahçemizi ziyaret etmek için bize her zaman ulaşabilirsiniz.
            </p>

            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <span className="text-2xl">📍</span>
                <div>
                  <h4 className="font-bold text-sm">Bahçe Adresimiz</h4>
                  <p className="text-sm text-gray-400">
                    Bademli Mahallesi, Hadim / Konya
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-2xl">🟢</span>
                <div>
                  <h4 className="font-bold text-sm">WhatsApp Sipariş Hattı</h4>
                  <p className="text-sm text-gray-400">+90 543 318 31 51</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-2xl">📧</span>
                <div>
                  <h4 className="font-bold text-sm">E-Posta Adresimiz</h4>
                  <p className="text-sm text-gray-400">
                    bilgi@fazilethaniminbahcesi.com
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-zinc-800/80 backdrop-blur-md p-8 rounded-premium border border-zinc-700/50 shadow-xl flex flex-col justify-between">
            <div>
              <h3 className="text-xl font-bold mb-6">
                Doğrudan Mesaj Gönderin
              </h3>
              <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                <input
                  type="text"
                  placeholder="Adınız Soyadınız"
                  className="w-full bg-zinc-900 border border-zinc-700 px-4 py-3.5 rounded-premium text-sm focus:outline-none focus:border-cherry transition-colors"
                />
                <input
                  type="email"
                  placeholder="E-Posta Adresiniz"
                  className="w-full bg-zinc-900 border border-zinc-700 px-4 py-3.5 rounded-premium text-sm focus:outline-none focus:border-cherry transition-colors"
                />
                <textarea
                  rows={4}
                  placeholder="Mesajınız veya Sipariş Talebiniz"
                  className="w-full bg-zinc-900 border border-zinc-700 px-4 py-3.5 rounded-premium text-sm focus:outline-none focus:border-cherry transition-colors resize-none"
                />
                <button
                  type="submit"
                  className="w-full bg-cherry hover:bg-cherry-dark text-white py-3.5 rounded-premium text-sm font-semibold transition-colors"
                >
                  Gönder
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* --- FOOTER --- */}
      <footer className="py-12 bg-zinc-950 text-gray-500 text-center text-sm border-t border-zinc-900">
        <div className="max-w-7xl mx-auto px-6 space-y-6">
          <div className="flex justify-center items-center gap-2 text-white font-bold text-lg">
            <span>🍒</span> Fazilet Hanım'ın Bahçesi
          </div>
          <p className="text-gray-400 max-w-sm mx-auto font-light">
            "Dalından Sofranıza Doğal Lezzetler"
          </p>
          <div className="flex justify-center gap-6 text-xs font-semibold">
            <a href="#hikayemiz" className="hover:text-white transition-colors">
              Hikayemiz
            </a>
            <a
              href="#urunlerimiz"
              className="hover:text-white transition-colors"
            >
              Ürünlerimiz
            </a>
            <a href="#iletisim" className="hover:text-white transition-colors">
              İletişim
            </a>
          </div>
          <div className="h-px w-20 bg-zinc-800 mx-auto" />
          <p className="text-xs">
            &copy; {new Date().getFullYear()} Fazilet Hanım'ın Bahçesi. Tüm
            hakları saklıdır.
          </p>
        </div>
      </footer>
    </div>
  );
}