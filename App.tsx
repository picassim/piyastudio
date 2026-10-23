import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Globe, 
  Film, 
  Sparkles, 
  Layers, 
  Cpu, 
  Music, 
  Mail, 
  MessageCircle, 
  Camera,
  Menu, 
  X,
  ChevronRight,
  ExternalLink,
  Play,
  Pause,
  CheckCircle2,
  Send,
  Volume2,
  Users,
  Palette,
  MonitorPlay,
  Sun,
  Moon,
  Radio
} from 'lucide-react';

import featherImg from './src/assets/PiyaFeather.png';
import featherCleanImg from './src/assets/PiyaFeatherClean.png';
import textWhiteImg from './src/assets/PiyaTextWhite.png';
import textImg from './src/assets/PiyaText.png';
import logoAlpha from './src/assets/PiyaLogoAlpha.png';
import { HeroCinematicLogo } from './src/components/HeroCinematicLogo';
import { FeatherCursor } from './src/components/FeatherCursor';

// Custom YouTube SVG
const YoutubeIcon: React.FC<{ className?: string }> = ({ className = "w-5 h-5" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
  </svg>
);

// Oak Acorn (Meşe Palamudu) SVG for Zazaki / Dersim Heritage
const AcornIcon: React.FC<{ className?: string }> = ({ className = "w-4 h-4" }) => (
  <svg 
    viewBox="0 0 24 24" 
    className={`inline-block ${className}`} 
    fill="none" 
    xmlns="http://www.w3.org/2000/svg"
    aria-label="Meşe Palamudu (Oak Acorn)"
  >
    {/* Oak Stem */}
    <path 
      d="M12 2C12.3 2 12.6 2.2 12.7 2.6L13.1 4.2C13.4 4.3 13.8 4.4 14.2 4.6" 
      stroke="#78350f" 
      strokeWidth="1.6" 
      strokeLinecap="round" 
    />
    {/* Textured Cap (Cupule) */}
    <path 
      d="M4.5 9C4.5 6.6 7.8 4.8 12 4.8C16.2 4.8 19.5 6.6 19.5 9C19.5 10.1 18.6 10.9 17.2 11.3C15.6 11.7 13.9 11.9 12 11.9C10.1 11.9 8.4 11.7 6.8 11.3C5.4 10.9 4.5 10.1 4.5 9Z" 
      fill="#92400e" 
      stroke="#78350f" 
      strokeWidth="0.8"
    />
    <path 
      d="M7 7C8.5 6.2 10.2 5.8 12 5.8C13.8 5.8 15.5 6.2 17 7M6.2 8.8C8 8.1 10 7.7 12 7.7C14 7.7 16 8.1 17.8 8.8M6.5 10.5C8.2 9.9 10 9.5 12 9.5C14 9.5 15.8 9.9 17.5 10.5" 
      stroke="#b45309" 
      strokeWidth="0.9" 
      strokeLinecap="round" 
      fill="none"
    />
    {/* Nut Body */}
    <path 
      d="M5.8 11.2C5.5 12.3 5.7 14.6 7 17.2C8.4 19.9 10.4 22.2 12 22.8C13.6 22.2 15.6 19.9 17 17.2C18.3 14.6 18.5 12.3 18.2 11.2C16.4 11.8 14.2 12.1 12 12.1C9.8 12.1 7.6 11.8 5.8 11.2Z" 
      fill="#d97706" 
      stroke="#b45309" 
      strokeWidth="0.8"
    />
    {/* Golden Nut Highlight */}
    <path 
      d="M8.8 13.8C8.5 15.2 9 17.2 10 18.8" 
      stroke="#fde047" 
      strokeWidth="1.3" 
      strokeLinecap="round" 
      opacity="0.85" 
    />
  </svg>
);

// Pomegranate (Nar / Henar) SVG for Sorani Kurdish Heritage
const PomegranateIcon: React.FC<{ className?: string }> = ({ className = "w-4 h-4" }) => (
  <svg
    viewBox="0 0 24 24"
    className={`inline-block ${className}`}
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-label="Nar (Pomegranate)"
  >
    {/* Pomegranate Crown (Calyx) */}
    <path
      d="M8.5 5.2L9.6 2.2L11.2 4.3L12 1.8L12.8 4.3L14.4 2.2L15.5 5.2H8.5Z"
      fill="#dc2626"
      stroke="#991b1b"
      strokeWidth="0.8"
      strokeLinejoin="round"
    />
    {/* Rich Ruby Pomegranate Body */}
    <path
      d="M12 4.8C7.2 4.8 3.8 8.3 3.8 13.1C3.8 17.8 7.3 21.6 12 22.2C16.7 21.6 20.2 17.8 20.2 13.1C20.2 8.3 16.8 4.8 12 4.8Z"
      fill="url(#pomegranateGrad)"
      stroke="#7f1d1d"
      strokeWidth="0.9"
    />
    {/* Inner Seed Chamber Window (Ruby Arils / Nar Taneleri) */}
    <path
      d="M11.8 10.2C14.2 10.2 16.2 12.1 16.2 14.6C16.2 17.1 14.2 19 11.8 19C9.8 19 8.2 17.4 8.2 15.2C8.2 12.4 9.7 10.2 11.8 10.2Z"
      fill="#450a0a"
      stroke="#fca5a5"
      strokeWidth="0.7"
    />
    {/* Glowing Ruby Pomegranate Seeds (Taneler) */}
    <circle cx="11.2" cy="12.8" r="1.15" fill="#ef4444" />
    <circle cx="13.5" cy="13.1" r="1.1" fill="#f87171" />
    <circle cx="10.4" cy="15.0" r="1.2" fill="#dc2626" />
    <circle cx="12.7" cy="15.3" r="1.25" fill="#ef4444" />
    <circle cx="14.4" cy="15.4" r="1.0" fill="#fca5a5" />
    <circle cx="11.6" cy="17.2" r="1.15" fill="#f87171" />
    <circle cx="13.6" cy="17.1" r="1.05" fill="#dc2626" />
    {/* Glossy Highlight on Left Rind */}
    <path
      d="M6.4 9.6C5.5 11.1 5.4 13.3 6.0 15.4"
      stroke="#fecaca"
      strokeWidth="1.2"
      strokeLinecap="round"
      opacity="0.75"
    />
    <defs>
      <radialGradient id="pomegranateGrad" cx="35%" cy="30%" r="70%">
        <stop offset="0%" stopColor="#ef4444" />
        <stop offset="55%" stopColor="#dc2626" />
        <stop offset="100%" stopColor="#7f1d1d" />
      </radialGradient>
    </defs>
  </svg>
);

// The EXACT 30 particles from the Piya Studio logo graphic with fluid wave motion & digital glitch parameters
const LOGO_NATIVE_PARTICLES = [
  { id: 1, x: 178, y: 6, width: 11, height: 10, color: "#ec9314", rx: 1.5, distanceX: -42, duration: 2.6, delay: 0, wave1: 2.1, wave2: 2.1, wave3: 2.4, glitchX: -2.5, stretch: 1.25 },
  { id: 2, x: 165, y: 19, width: 18, height: 13, color: "#08ab35", rx: 1.5, distanceX: -46, duration: 2.8, delay: 0.15, wave1: 1.1, wave2: -0.8, wave3: -2.4, glitchX: 3.5, stretch: 1.25 },
  { id: 3, x: 146, y: 22, width: 11, height: 10, color: "#15eada", rx: 1.5, distanceX: -50, duration: 3.0, delay: 0.28, wave1: -1.5, wave2: -3.1, wave3: 0, glitchX: -0.5, stretch: 1.25 },
  { id: 4, x: 120, y: 27, width: 11, height: 9, color: "#37bef4", rx: 1.5, distanceX: -56, duration: 3.2, delay: 0.4, wave1: -1.9, wave2: -3.0, wave3: 2.4, glitchX: 3.5, stretch: 1.25 },
  { id: 5, x: 140, y: 39, width: 14, height: 10, color: "#2ace51", rx: 1.5, distanceX: -52, duration: 2.7, delay: 0.52, wave1: 0.5, wave2: -0.7, wave3: -2.5, glitchX: -2.5, stretch: 1.25 },
  { id: 6, x: 109, y: 47, width: 12, height: 10, color: "#0f9d46", rx: 1.5, distanceX: -60, duration: 2.9, delay: 0.65, wave1: 2.2, wave2: 2.2, wave3: 0.1, glitchX: 5.5, stretch: 1.25 },
  { id: 7, x: 125, y: 57, width: 15, height: 10, color: "#50b5ff", rx: 1.5, distanceX: -56, duration: 3.1, delay: 0.78, wave1: 0.7, wave2: 3.4, wave3: 2.4, glitchX: -2.5, stretch: 1.25 },
  { id: 8, x: 88, y: 58, width: 12, height: 9, color: "#7154ed", rx: 1.5, distanceX: -64, duration: 3.3, delay: 0.9, wave1: -1.8, wave2: 2.1, wave3: -2.5, glitchX: 3.5, stretch: 1.25 },
  { id: 9, x: 48, y: 74, width: 12, height: 10, color: "#14a342", rx: 1.5, distanceX: -74, duration: 2.8, delay: 1.05, wave1: -1.7, wave2: -0.8, wave3: 0.1, glitchX: -0.5, stretch: 1.25 },
  { id: 10, x: 72, y: 79, width: 12, height: 9, color: "#ec9314", rx: 1.5, distanceX: -68, duration: 3.0, delay: 1.18, wave1: 0.9, wave2: -3.1, wave3: 2.3, glitchX: 3.5, stretch: 1.25 },
  { id: 11, x: 91, y: 79, width: 17, height: 9, color: "#1d8d4c", rx: 1.5, distanceX: -64, duration: 3.2, delay: 1.3, wave1: 2.2, wave2: -3.0, wave3: -2.5, glitchX: -2.5, stretch: 1.25 },
  { id: 12, x: 77, y: 97, width: 61, height: 9, color: "#187094", rx: 3.5, distanceX: -68, duration: 3.4, delay: 1.42, wave1: 0.2, wave2: -0.7, wave3: 0.2, glitchX: 5.5, stretch: 1.35 },
  { id: 13, x: 50, y: 98, width: 11, height: 10, color: "#03cfa4", rx: 1.5, distanceX: -74, duration: 2.7, delay: 1.55, wave1: -2.0, wave2: 2.2, wave3: 2.3, glitchX: -2.5, stretch: 1.25 },
  { id: 14, x: 25, y: 106, width: 12, height: 9, color: "#5d42b4", rx: 1.5, distanceX: -80, duration: 2.9, delay: 1.68, wave1: -1.3, wave2: 3.4, wave3: -2.5, glitchX: 3.5, stretch: 1.25 },
  { id: 15, x: 76, y: 111, width: 12, height: 10, color: "#ec9314", rx: 1.5, distanceX: -68, duration: 3.1, delay: 1.8, wave1: 1.3, wave2: 2.0, wave3: 0.2, glitchX: -0.5, stretch: 1.25 },
  { id: 16, x: 91, y: 115, width: 17, height: 10, color: "#8721b6", rx: 1.5, distanceX: -64, duration: 3.3, delay: 1.92, wave1: 2.0, wave2: -0.9, wave3: 2.3, glitchX: 3.5, stretch: 1.25 },
  { id: 17, x: 39, y: 117, width: 13, height: 10, color: "#842b76", rx: 1.5, distanceX: -76, duration: 2.8, delay: 2.05, wave1: -0.2, wave2: -3.1, wave3: -2.5, glitchX: -2.5, stretch: 1.25 },
  { id: 18, x: 58, y: 125, width: 12, height: 11, color: "#9721b5", rx: 1.5, distanceX: -72, duration: 3.0, delay: 2.18, wave1: -2.2, wave2: -3.0, wave3: 0.3, glitchX: 5.5, stretch: 1.25 },
  { id: 19, x: 78, y: 137, width: 26, height: 7, color: "#187094", rx: 3.5, distanceX: -68, duration: 3.2, delay: 0.2, wave1: -0.9, wave2: -0.6, wave3: 2.3, glitchX: -2.5, stretch: 1.35 },
  { id: 20, x: 61, y: 138, width: 12, height: 9, color: "#862586", rx: 1.5, distanceX: -72, duration: 3.4, delay: 0.42, wave1: 1.7, wave2: 2.2, wave3: -2.6, glitchX: 3.5, stretch: 1.25 },
  { id: 21, x: 63, y: 156, width: 23, height: 7, color: "#08a265", rx: 3.5, distanceX: -70, duration: 2.7, delay: 0.62, wave1: 1.8, wave2: 3.4, wave3: 0.3, glitchX: -0.5, stretch: 1.35 },
  { id: 22, x: 24, y: 163, width: 12, height: 10, color: "#ec9314", rx: 1.5, distanceX: -80, duration: 2.9, delay: 0.82, wave1: -0.7, wave2: 2.0, wave3: 2.2, glitchX: 3.5, stretch: 1.25 },
  { id: 23, x: 38, y: 167, width: 12, height: 9, color: "#78257a", rx: 1.5, distanceX: -76, duration: 3.1, delay: 1.02, wave1: -2.2, wave2: -0.9, wave3: -2.6, glitchX: -2.5, stretch: 1.25 },
  { id: 24, x: 52, y: 176, width: 11, height: 9, color: "#9e6720", rx: 1.5, distanceX: -74, duration: 3.3, delay: 1.22, wave1: -0.5, wave2: -3.1, wave3: 0.4, glitchX: 5.5, stretch: 1.25 },
  { id: 25, x: 68, y: 176, width: 56, height: 9, color: "#06547f", rx: 3.5, distanceX: -70, duration: 3.5, delay: 1.42, wave1: 1.9, wave2: -3.0, wave3: 2.2, glitchX: -2.5, stretch: 1.35 },
  { id: 26, x: 95, y: 192, width: 16, height: 12, color: "#049c4b", rx: 1.5, distanceX: -62, duration: 2.8, delay: 1.62, wave1: 1.5, wave2: -0.5, wave3: -2.6, glitchX: 3.5, stretch: 1.25 },
  { id: 27, x: 61, y: 202, width: 11, height: 10, color: "#592668", rx: 1.5, distanceX: -70, duration: 3.0, delay: 1.82, wave1: -1.1, wave2: 2.3, wave3: 0.4, glitchX: -0.5, stretch: 1.25 },
  { id: 28, x: 22, y: 203, width: 12, height: 9, color: "#712373", rx: 1.5, distanceX: -82, duration: 3.3, delay: 2.02, wave1: -2.1, wave2: 3.4, wave3: 2.2, glitchX: 3.5, stretch: 1.25 },
  { id: 29, x: 88, y: 210, width: 10, height: 9, color: "#7b247c", rx: 1.5, distanceX: -64, duration: 2.8, delay: 2.22, wave1: 0, wave2: 1.9, wave3: -2.6, glitchX: -2.5, stretch: 1.25 },
  { id: 30, x: 102, y: 211, width: 16, height: 8, color: "#871cac", rx: 1.5, distanceX: -60, duration: 3.0, delay: 0.32, wave1: 2.1, wave2: -1.0, wave3: 0.5, glitchX: 5.5, stretch: 1.25 }
];

// --- Types ---
type Language = 'tr' | 'ku' | 'ckb' | 'zaz' | 'en' | 'de';

interface Content {
  nav: {
    about: string;
    content: string;
    pipeline: string;
    services: string;
    contact: string;
  };
  hero: {
    badge: string;
    title: string;
    highlight: string;
    subtitle: string;
    exploreCta: string;
    contactCta: string;
  };
  about: {
    badge: string;
    title: string;
    meaningTitle: string;
    meaningText: string;
    philosophyTitle: string;
    philosophyText: string;
    feature1: { title: string; desc: string };
    feature2: { title: string; desc: string };
  };
  contentSection: {
    badge: string;
    title: string;
    subtitle: string;
    watchButton: string;
    previewButton: string;
  };
  pipeline: {
    badge: string;
    title: string;
    subtitle: string;
    steps: {
      number: string;
      title: string;
      desc: string;
      tag: string;
    }[];
  };
  services: {
    badge: string;
    title: string;
    items: {
      title: string;
      desc: string;
      tag: string;
    }[];
  };
  stats: {
    number: string;
    label: string;
  }[];
  contact: {
    badge: string;
    title: string;
    text: string;
    formName: string;
    formEmail: string;
    formMessage: string;
    button: string;
    successMsg: string;
  };
  footer: {
    tagline: string;
    copyright: string;
  };
}

// --- Translations ---
const translations: Record<Language, Content> = {
  tr: {
    nav: { about: 'Hakkımızda', content: 'İçeriklerimiz', pipeline: 'Üretim Süreci', services: 'Hizmetler', contact: 'İletişim' },
    hero: {
      badge: 'Geleneksel Çizgi Sanatı × İleri Yapay Zeka',
      title: 'Birlikte Yeni Dünyalar',
      highlight: 'Canlandırıyoruz',
      subtitle: 'Piya Studio; klasik animasyon tekniklerini modern dijital teknolojiler ve yapay zeka araçlarıyla birleştiren yeni nesil yaratıcı prodüksiyon stüdyosudur.',
      exploreCta: 'Kanallarımızı Keşfet',
      contactCta: 'Projelerimiz İçin Ulaşın'
    },
    about: {
      badge: 'Felsefemiz & Hikayemiz',
      title: 'Sanat, Teknoloji ve Çok Dilli Kültür',
      meaningTitle: 'Piya: Birlikte Olmanın Gücü',
      meaningText: 'Piya, Zazaca ve Kürtçede "birlikte" demektir. Biz bu kadim kelimenin ruhunu stüdyomuzun merkezine koyduk. Farklı kültürleri, dilleri ve yaratıcı disiplinleri bir araya getirerek evrensel hikayeler anlatıyoruz.',
      philosophyTitle: 'Klasik Teknikler & Profesyonel Yapay Zeka',
      philosophyText: 'Klasik çizim ve animasyon tekniklerini modern dijital araçlarla sentezliyoruz. Bütün yapay zeka araçlarını iş akışlarımıza en kullanışlı, estetik ve profesyonel biçimde entegre ederek hayal gücümüzün sınırlarını genişletiyoruz.',
      feature1: { title: 'Çok Dilli Masal & Çizgi Evrenler', desc: 'Türkçe, Kürtçe, Zazaca, İngilizce ve Almanca dillerinde özgün çocuk içerikleri ve kültürel anlatılar.' },
      feature2: { title: 'Yapay Zeka Destekli Hibrit İş Akışı', desc: 'Konsept tasarımdan storyboard’a, karakter animasyonundan dublaja kadar optimize edilmiş üretim.' }
    },
    contentSection: {
      badge: 'Orijinal Prodüksiyonlarımız',
      title: 'Milyonlarca Çocuğa Ulaşan Kanallarımız',
      subtitle: 'Piya Studio bünyesinde hazırlanan, çocukların gelişimine katkı sağlayan ve neşeli dünyalar sunan YouTube serilerimiz.',
      watchButton: 'YouTube’da İzle',
      previewButton: 'Hızlı Önizleme'
    },
    pipeline: {
      badge: 'Yaratım Metodolojisi',
      title: 'Fikirden Ekrana Animasyon Macerası',
      subtitle: 'Klasik ustalık ile en güncel yapay zeka teknolojilerini harmanladığımız 4 aşamalı üretim modelimiz.',
      steps: [
        { number: '01', title: 'Klasik Eskiz & Karakter Tasarımı', desc: 'Geleneksel çizim prensipleriyle karakteristik, duygu yüklü kahramanlar ve mekanlar tasarlanır.', tag: 'Geleneksel Sanat' },
        { number: '02', title: 'Yapay Zeka ile Konsept & Storyboard', desc: 'Gelişmiş AI modelleriyle sahne varyasyonları, renk paletleri ve görsel akış rekor hızda oluşturulur.', tag: 'AI Gücü' },
        { number: '03', title: '2D & 3D Dijital Animasyon', desc: 'Hareket dinamiği, rigging ve keyframe teknikleriyle karakterler yaşayan birer figüre dönüştürülür.', tag: 'Dijital İcra' },
        { number: '04', title: 'Çok Dilli Dublaj & Müzik Tasarımı', desc: 'Farklı dillerdeki yerel seslendirmenler, çocuk şarkıları ve atmosfer sesleri ile yapım tamamlanır.', tag: 'Ses & Dil' }
      ]
    },
    services: {
      badge: 'Neler Sunuyoruz?',
      title: 'Stüdyo Hizmetlerimiz',
      items: [
        { title: 'Çizgi Dizi & YouTube Prodüksiyonu', desc: 'Uçtan uca senaryo, karakter tasarımı, animasyon ve bölüm tamamlama.', tag: 'Prodüksiyon' },
        { title: 'Çocuk Şarkıları & Eğitici Animasyonlar', desc: 'Ritmik, eğlenceli ve pedagojik standartlara uygun müzikal görsel içerikler.', tag: 'Eğitim & Müzik' },
        { title: 'Çok Dilli Seslendirme & Yerelleştirme', desc: 'Kürtçe, Zazaca, Türkçe ve global dillerde profesyonel dublaj ve çeviri.', tag: 'Kültür & Dil' },
        { title: 'Yapay Zeka Destekli Görsel Tasarım', desc: 'Stüdyolar ve markalar için AI destekli hızlı konsept ve görsel geliştirme.', tag: 'Yeni Nesil AI' }
      ]
    },
    stats: [
      { number: '3+', label: 'Aktif YouTube Kanalı' },
      { number: '6', label: 'Desteklenen Dil' },
      { number: '100%', label: 'Özgün Animasyon & Müzik' },
      { number: 'AI + Sanat', label: 'Hibrit Üretim Modeli' }
    ],
    contact: {
      badge: 'Birlikte Üretelim',
      title: 'Yeni Bir Projeniz Mi Var?',
      text: 'Animasyon projeleriniz, ortak yapımlar veya kurumsal iş birlikleri için bize dilediğiniz dilde yazabilirsiniz.',
      formName: 'Adınız Soyadınız',
      formEmail: 'E-posta Adresiniz',
      formMessage: 'Mesajınız veya Projeniz Hakkında Bilgi...',
      button: 'Mesajı Gönder',
      successMsg: 'Teşekkürler! Mesajınız başarıyla iletildi. En kısa sürede dönüş yapacağız.'
    },
    footer: {
      tagline: 'Klasik teknikler, dijital zanaat ve yapay zeka ile canlanan hikayeler.',
      copyright: '© 2026 Piya Studio. Tüm hakları saklıdır.'
    }
  },
  ku: {
    nav: { about: 'Derbarê Me', content: 'Naverokên Me', pipeline: 'Pêvajoya Hilberînê', services: 'Xizmet', contact: 'Têkilî' },
    hero: {
      badge: 'Hunerê Klasîk ê Xêzkirinê × Zekaya Çêkirî (AI)',
      title: 'Em Bi Hev Re Cîhanên Nû',
      highlight: 'Zindî Dikin',
      subtitle: 'Piya Studio; stûdyoyeke nifşê nû ye ku teknîkên anîmasyonê yên klasîk bi teknolojiyên dîjîtal û amûrên zekaya çêkirî re digihîne hev.',
      exploreCta: 'Kanalên Me Bibînin',
      contactCta: 'Bi Me Re Têkevin Têkiliyê'
    },
    about: {
      badge: 'Felsefe & Çîroka Me',
      title: 'Huner, Teknolojî û Çanda Pirzimanî',
      meaningTitle: 'Piya: Hêza Bi Hev Re Bûnê',
      meaningText: 'Piya di Zazakî û Kurmancî de tê wateya "bi hev re". Me ev ruhê kevnar danî navenda stûdyoya xwe. Em çand, ziman û hişên afirîner tînin cem hev û çîrokên gerdûnî vedibêjin.',
      philosophyTitle: 'Teknîkên Klasîk & Zekaya Çêkirî ya Profesyonel',
      philosophyText: 'Em teknîkên klasîk ên xêzkirin û anîmasyonê bi amûrên dîjîtal ên nûjen re hevgirtî dikin. Hemû amûrên zekaya çêkirî (AI) bi awayê herî kêrhatî, estetîk û profesyonel di nav karê xwe de bi kar tînin.',
      feature1: { title: 'Çîrok & Anîmasyonên Pirzimanî', desc: 'Bi Kurmancî, Zazakî, Tirkî, Îngilîzî û Elmanî naverokên resen ên ji bo zarokan.' },
      feature2: { title: 'Pêvajoya Hilberînê ya bi AI', desc: 'Ji sêwirana karakteran heta bi dengdanê hilberîneke bilez û bi kalîte.' }
    },
    contentSection: {
      badge: 'Hilberînên Me yên Xwezayî',
      title: 'Kanalên Me yên ji bo Zarokan',
      subtitle: 'Rêzefîlmên anîmasyonî û stranên zarokan ên Piya Studio ku li ser YouTube tên pêşkêşkirin.',
      watchButton: 'Li YouTube Temaşe Bike',
      previewButton: 'Pêşdîtin'
    },
    pipeline: {
      badge: 'Rêbaza Afirandinê',
      title: 'Ji Fikrê Heta Ekranê',
      subtitle: 'Modela me ya 4-gave ku hostatiya klasîk û zekaya çêkirî digihîne hev.',
      steps: [
        { number: '01', title: 'Xêzkirina Klasîk & Sêwirana Karakteran', desc: 'Karakterên xwedî hest û can bi prensîbên kevneşopî tên xêzkirin.', tag: 'Hunerê Klasîk' },
        { number: '02', title: 'Bi AI Sêwirana Konsept & Storyboard', desc: 'Rêxistina dîmen û rengan bi modelên nûjen ên AI di leza rekorê de tê afirandin.', tag: 'Hêza AI' },
        { number: '03', title: 'Anîmasyona Dîjîtal a 2D & 3D', desc: 'Tevgera leheng û hewaya dîmenan bi hostatiya anîmasyonê tê zindîkirin.', tag: 'Pêkanîna Dîjîtal' },
        { number: '04', title: 'Dengdan & Muzîka Pirzimanî', desc: 'Dengên xwemalî yên pirzimanî, stran û atmosfer têne zêdekirin.', tag: 'Deng & Ziman' }
      ]
    },
    services: {
      badge: 'Em Çi Pêşkêş Dikin?',
      title: 'Xizmetên Stûdyoyê',
      items: [
        { title: 'Rêzefîlm & Hilberîna YouTube', desc: 'Senaryo, sêwirana karakteran û pêvajoya tam a anîmasyonê.', tag: 'Hilberîn' },
        { title: 'Stranên Zarokan & Fêrkarî', desc: 'Naverokên muzîkal û hînkar ên bi standardên bilind.', tag: 'Zarok & Muzîk' },
        { title: 'Dengdan & Dublaja Pirzimanî', desc: 'Bi Kurdî, Zazakî, Tirkî û zimanên din dengdana profesyonel.', tag: 'Ziman & Çand' },
        { title: 'Sêwirana Vîzyonê bi Alîkariya AI', desc: 'Ji bo marqe û saziyan pêşxistina projeyên bi AI-ê.', tag: 'Teknolojî' }
      ]
    },
    stats: [
      { number: '3+', label: 'Kanalên YouTube yên Çalak' },
      { number: '6', label: 'Zimanên Piştgirîkirî' },
      { number: '100%', label: 'Xwemalî & Orîjînal' },
      { number: 'AI + Huner', label: 'Modela Nûjen' }
    ],
    contact: {
      badge: 'Bi Hev Re Biafirînin',
      title: 'Projeyek We Heye?',
      text: 'Ji bo projeyên we yên anîmasyonê û hevkariyan hûn dikarin bi her zimanî bi me re têkiliyê deynin.',
      formName: 'Nav û Paşnavê We',
      formEmail: 'Navnîşana E-posteyê',
      formMessage: 'Peyama we an jî agahiyên projeyê...',
      button: 'Peyamê Bişîne',
      successMsg: 'Spas! Peyama we gihaşt me. Em ê di demeke kurt de vegerin.'
    },
    footer: {
      tagline: 'Çîrokên ku bi teknîkên klasîk, hostatiya dîjîtal û zekaya çêkirî zindî dibin.',
      copyright: '© 2026 Piya Studio. Hemû maf parastî ne.'
    }
  },
  zaz: {
    nav: { about: 'Heqa Ma De', content: 'Naverokê Ma', pipeline: 'Pêvajoya Viraştişî', services: 'Xizmetî', contact: 'Têkilî' },
    hero: {
      badge: 'Hunerê Resmî yo Klasîk × Zekayo Çêkerde (AI)',
      title: 'Ma Pîya Cîhananê Neweyan',
      highlight: 'Gan Danê',
      subtitle: 'Piya Studio; stûdyoyê do newe yo ke teknîkanê anîmasyonî yê klasîkan bi teknolojiyanê dîjîtalan û amûranê zekayê çêkerdeyî re tîno pîya.',
      exploreCta: 'Kanalanê Ma Bivînê',
      contactCta: 'Ma De Têkilî Ronê'
    },
    about: {
      badge: 'Felsefe & Çîroka Ma',
      title: 'Huner, Teknolojî û Kulturê Zafziwanî',
      meaningTitle: 'Piya: Qewetê Pîya Biyene',
      meaningText: 'Piya, Zazakî û Kurmanckî de manaya "pîya" (bi yewbîn ra) de ya. Ma na felsefe kerd merkezê stûdyoyê xo. Ma kulturan û ziwananê cîyayan tînenê pîya û hikayeyanê gerdûnîyan vanê.',
      philosophyTitle: 'Teknîkê Klasîkî & AI-yo Profesyonel',
      philosophyText: 'Ma teknîkanê resimkerdiş û anîmasyonî yê klasîkan bi amûranê modernan ê dîjîtalî ra sentez kenê. Pêro amûranê zekayê çêkerdeyî (AI) bi hawayê herî profesyonel entegre kenê.',
      feature1: { title: 'Xêzefîlmê Zafziwanî', desc: 'Zazakî, Kurmanckî, Tirkî, Îngilîzkî û Almankî de naverokê orîjînalî yê qijan.' },
      feature2: { title: 'Viraştişê bi Hetkarîya AI', desc: 'Dizaynê karakteran ra heta bi vengdayîşî viraştişo lezgin û bi qalîte.' }
    },
    contentSection: {
      badge: 'Viraştişê Ma yê Orîjînalî',
      title: 'Kanalê Ma yê YouTube',
      subtitle: 'Rêzefîlmê anîmasyonî û deyîrê qijan ê Piya Studio ke YouTube de yenê weşanayene.',
      watchButton: 'YouTube de Biewnê',
      previewButton: 'Verqeyd'
    },
    pipeline: {
      badge: 'Rêbaza Viraştişî',
      title: 'Fikrî ra Heta bi Ekran',
      subtitle: 'Modelê ma yo 4-gave yo ke hostatîya klasîke û AI ano pêser.',
      steps: [
        { number: '01', title: 'Xêzkerdişo Klasîk & Karakterî', desc: 'Karakterê zerrîweşî bi prensîbanê tradîsyonelan yenê xêzkerdene.', tag: 'Hunerê Klasîk' },
        { number: '02', title: 'Konsept & Storyboard bi AI', desc: 'Planê dîmenan û rengî bi modelanê AI reyna lez virazîyenê.', tag: 'Qewetê AI' },
        { number: '03', title: 'Anîmasyono Dîjîtal ê 2D & 3D', desc: 'Karakterî bi teknîkanê anîmasyonî gan gênê û fînayê têgêrayîş.', tag: 'İcrayo Dîjîtal' },
        { number: '04', title: 'Vengdayîş & Muzîko Zafziwan', desc: 'Bi ziwananê cîyayan deyîrê qijan û vengi tênê vilakerdene.', tag: 'Veng & Ziwan' }
      ]
    },
    services: {
      badge: 'Ma Çi Kenê?',
      title: 'Xizmetê Stûdyoyî',
      items: [
        { title: 'Viraştişê Çizgidizi & YouTube', desc: 'Senaryo, dizaynê karakteran û anîmasyon heta peynî.', tag: 'Hilberîn' },
        { title: 'Deyîrê Qijan & Animasyonê Musedî', desc: 'Naverokê muzîkalî yê perwerdeyî bi standardê berzî.', tag: 'Qijî & Muzîk' },
        { title: 'Vengdayîş & Dublajê Zafziwanî', desc: 'Zazakî, Kurmanckî, Tirkî û ziwananê bînan de dublajo profesyonel.', tag: 'Kultur & Ziwan' },
        { title: 'Dizaynê Vîzyonî bi AI', desc: 'Şîrket û markayan rê bi ardimê AI projeyê neweyî.', tag: 'AI-yo Newe' }
      ]
    },
    stats: [
      { number: '3+', label: 'Kanalê YouTube yê Aktîf' },
      { number: '6', label: 'Ziwanê Piştgirîkî' },
      { number: '100%', label: 'Orîjînal & Xwemalî' },
      { number: 'AI + Huner', label: 'Modelê Pîya' }
    ],
    contact: {
      badge: 'Ma Pîya Biviraşê',
      title: 'Yew Projeyê Şima Esto?',
      text: 'Seba projeyanê anîmasyonî û hevkariyan şima şenê bi her ziwanî ma rê binusê.',
      formName: 'Name û Peyname',
      formEmail: 'Adresa E-postayî',
      formMessage: 'Peyamê şima an zî heqa projeyî de melumat...',
      button: 'Peyam Bişawê',
      successMsg: 'Weş bê! Peyamê şima ma rê reşa. Ma do lezgan agêrê.'
    },
    footer: {
      tagline: 'Hikayeyê ke bi teknîkê klasîkî, hostatîya dîjîtale û zekayê çêkerdeyî gan gênê.',
      copyright: '© 2026 Piya Studio. Heqê ma parastî yê.'
    }
  },
  en: {
    nav: { about: 'About', content: 'Our Content', pipeline: 'Production Pipeline', services: 'Services', contact: 'Contact' },
    hero: {
      badge: 'Traditional Animation Artistry × Advanced AI',
      title: 'Bringing New Worlds',
      highlight: 'To Life Together',
      subtitle: 'Piya Studio is a next-generation creative studio bridging classical animation techniques with modern digital tools and state-of-the-art AI workflows.',
      exploreCta: 'Explore Channels',
      contactCta: 'Start a Project'
    },
    about: {
      badge: 'Philosophy & Story',
      title: 'Art, Technology and Multilingual Culture',
      meaningTitle: 'Piya: The Spirit of Togetherness',
      meaningText: 'Piya means "together" in Zazaki and Kurdish. We placed this timeless ethos at the core of our studio. By uniting diverse cultures, languages, and creative talents, we tell imaginative universal stories.',
      philosophyTitle: 'Classical Craft & Professional AI Integration',
      philosophyText: 'We synthesize classical drawing and animation fundamentals with cutting-edge digital craftsmanship. We seamlessly integrate the full spectrum of AI tools into our pipeline in the most utilitarian, artistic, and professional manner.',
      feature1: { title: 'Multilingual Animation Universes', desc: 'Original kids series and cultural narratives crafted in Kurdish, Zazaki, Turkish, English, and German.' },
      feature2: { title: 'AI-Enhanced Hybrid Production', desc: 'From character design and environment generation to voice synthesis and dubbing.' }
    },
    contentSection: {
      badge: 'Original Productions',
      title: 'Channels Reaching Millions of Kids',
      subtitle: 'Our popular YouTube series crafted by Piya Studio, providing educational, musical, and whimsical worlds for children.',
      watchButton: 'Watch on YouTube',
      previewButton: 'Quick Preview'
    },
    pipeline: {
      badge: 'Creative Methodology',
      title: 'From Conception to Screen',
      subtitle: 'Our 4-stage pipeline uniting traditional animation mastery with generative AI efficiency.',
      steps: [
        { number: '01', title: 'Traditional Sketching & Character Design', desc: 'Crafting expressive characters and emotional depth with classical illustration principles.', tag: 'Handmade Art' },
        { number: '02', title: 'AI Concept Art & Storyboarding', desc: 'Exploring boundless visual directions, color palettes, and cinematic layouts with AI speed.', tag: 'AI Speed' },
        { number: '03', title: '2D & 3D Digital Animation', desc: 'Giving life, timing, and weight to characters through modern digital rigging and keyframing.', tag: 'Digital Craft' },
        { number: '04', title: 'Multilingual Voice Acting & Music', desc: 'Authentic local voices across multiple tongues, joyful nursery songs, and rich audio design.', tag: 'Sound & Lore' }
      ]
    },
    services: {
      badge: 'What We Deliver',
      title: 'Studio Capabilities',
      items: [
        { title: 'Animated Series & YouTube IP Production', desc: 'Full-cycle story, character conception, episodic animation, and channel management.', tag: 'Full IP' },
        { title: 'Kids Music & Educational Cartoons', desc: 'Engaging, pedagogical, and catchy musical animation series tailored for global youth.', tag: 'Music & Ed' },
        { title: 'Multilingual Dubbing & Localization', desc: 'Authentic voice acting in Kurdish, Zazaki, Turkish, and world languages.', tag: 'Localization' },
        { title: 'AI Pipeline Strategy for Studios', desc: 'Consulting and implementing advanced AI generation tools into high-end animation workflows.', tag: 'AI Advisory' }
      ]
    },
    stats: [
      { number: '3+', label: 'Active YouTube Channels' },
      { number: '6', label: 'Languages Supported' },
      { number: '100%', label: 'Original Art & Sound' },
      { number: 'AI + Craft', label: 'Hybrid Studio Pipeline' }
    ],
    contact: {
      badge: 'Let’s Collaborate',
      title: 'Have a Project in Mind?',
      text: 'Reach out for co-productions, animation inquiries, or creative partnerships in your preferred language.',
      formName: 'Your Full Name',
      formEmail: 'Email Address',
      formMessage: 'Tell us about your project or vision...',
      button: 'Send Message',
      successMsg: 'Thank you! Your message was received. We will get back to you shortly.'
    },
    footer: {
      tagline: 'Stories animated through classical craft, digital artistry, and intelligent AI.',
      copyright: '© 2026 Piya Studio. All rights reserved.'
    }
  },
  de: {
    nav: { about: 'Über uns', content: 'Unsere Inhalte', pipeline: 'Produktionsablauf', services: 'Leistungen', contact: 'Kontakt' },
    hero: {
      badge: 'Traditionelle Zeichentrickkunst × Fortgeschrittene KI',
      title: 'Gemeinsam erschaffen wir',
      highlight: 'Neue Welten',
      subtitle: 'Piya Studio verbindet klassische Animationstechniken mit modernen digitalen Methoden und zukunftsweisenden KI-Werkzeugen zu einzigartigen Produktionen.',
      exploreCta: 'Kanäle Entdecken',
      contactCta: 'Projekt Starten'
    },
    about: {
      badge: 'Philosophie & Vision',
      title: 'Kunst, Technologie und Mehrsprachigkeit',
      meaningTitle: 'Piya: Die Kraft des Miteinanders',
      meaningText: 'Piya bedeutet auf Zazaki und Kurdisch "zusammen". Diese Philosophie bildet das Herz unseres Studios: Wir vereinen unterschiedliche Kulturen, Sprachen und Disziplinen, um universelle Geschichten zu erzählen.',
      philosophyTitle: 'Klassisches Handwerk & Professionelle KI-Integration',
      philosophyText: 'Wir verbinden klassische Zeichen- und Animationstechniken mit moderner digitaler Handwerkskunst. Alle KI-Tools integrieren wir höchst nützlich und professionell in unseren Arbeitsprozess.',
      feature1: { title: 'Mehrsprachige Kinder- & Zeichentrickserien', desc: 'Inhalte auf Kurdisch, Zazaki, Türkisch, Englisch und Deutsch mit authentischer Kulturvermittlung.' },
      feature2: { title: 'KI-optimierte Hybrid-Produktion', desc: 'Vom Character Design bis zur mehrsprachigen Synchronisation mit höchster Effizienz.' }
    },
    contentSection: {
      badge: 'Originalproduktionen',
      title: 'Unsere YouTube-Kanäle für Kinder',
      subtitle: 'Erfolgreiche YouTube-Serien von Piya Studio, die Kindern Freude, Musik und lehrreiche Unterhaltung bieten.',
      watchButton: 'Auf YouTube Ansehen',
      previewButton: 'Vorschau'
    },
    pipeline: {
      badge: 'Methodik',
      title: 'Von der Idee auf den Bildschirm',
      subtitle: 'Unser 4-Stufen-Modell, das traditionelle Meisterschaft und KI-Power vereint.',
      steps: [
        { number: '01', title: 'Klassische Skizzen & Charakterdesign', desc: 'Ausdrucksstarke Figuren nach traditionellen Animationsprinzipien.', tag: 'Handwerk' },
        { number: '02', title: 'KI-gestützte Concept Art & Storyboards', desc: 'Rasante Entwicklung von Farbstimmungen und visuellen Sequenzen.', tag: 'KI-Tempo' },
        { number: '03', title: '2D & 3D Digitale Animation', desc: 'Dynamische Bewegungen und ausdrucksstarkes Rigging für lebendige Welten.', tag: 'Digitalkunst' },
        { number: '04', title: 'Mehrsprachige Synchronisation & Musik', desc: 'Professionelle Sprecher, Kinderlieder und detailreiches Sounddesign.', tag: 'Ton & Sprache' }
      ]
    },
    services: {
      badge: 'Unser Angebot',
      title: 'Studio-Dienstleistungen',
      items: [
        { title: 'Zeichentrick- & YouTube-Produktion', desc: 'Komplette Betreuung von der Story bis zur fertigen Episode.', tag: 'Produktion' },
        { title: 'Kinderlieder & Pädagogische Clips', desc: 'Eingängige Musik und farbenfrohe Animationen mit Lerneffekt.', tag: 'Musik & Kind' },
        { title: 'Mehrsprachige Synchronisation', desc: 'Lokalisierung auf Kurdisch, Zazaki, Türkisch, Englisch und Deutsch.', tag: 'Sprachen' },
        { title: 'KI-Beratung für Animationsstudios', desc: 'Integration modernster KI-Tools in kreative Produktionspipelines.', tag: 'KI-Beratung' }
      ]
    },
    stats: [
      { number: '3+', label: 'Aktive YouTube-Kanäle' },
      { number: '6', label: 'Unterstützte Sprachen' },
      { number: '100%', label: 'Originale Kunst & Musik' },
      { number: 'KI + Handwerk', label: 'Hybrides Modell' }
    ],
    contact: {
      badge: 'Zusammenarbeiten',
      title: 'Haben Sie ein Projekt?',
      text: 'Kontaktieren Sie uns gern in Ihrer bevorzugten Sprache für Co-Produktionen oder Animationsanfragen.',
      formName: 'Ihr Name',
      formEmail: 'E-Mail-Adresse',
      formMessage: 'Erzählen Sie uns von Ihrem Vorhaben...',
      button: 'Nachricht Senden',
      successMsg: 'Vielen Dank! Ihre Nachricht wurde empfangen. Wir melden uns zeitnah bei Ihnen.'
    },
    footer: {
      tagline: 'Geschichten, lebendig gemacht durch traditionelle Kunst, digitales Können und künstliche Intelligenz.',
      copyright: '© 2026 Piya Studio. Alle Rechte vorbehalten.'
    }
  },
  ckb: {
    nav: { about: 'دەربارەی ئێمە', content: 'بەرهەمەکانمان', pipeline: 'پرۆسەی بەرهەمهێنان', services: 'خزمەتگوزارییەکان', contact: 'پەیوەندی' },
    hero: {
      badge: 'هونەری وێنەکێشانی کلاسیکی × زیرەکیی دەستکردی پێشکەوتوو',
      title: 'پێکەوە جیهانی نوێ',
      highlight: 'دەبوژێنینەوە',
      subtitle: 'پیا ستۆدیۆ (Piya Studio)؛ ستۆدیۆیەکی داهێنەرانەی نەوەی نوێیە کە تەکنیکە کلاسیکییەکانی ئەنیمەیشن لەگەڵ تەکنەلۆژیای دیجیتاڵی و ئامرازەکانی زیرەکیی دەستکرد تێکەڵ دەکات.',
      exploreCta: 'کەناڵەکانمان ببینە',
      contactCta: 'پەیوەندیمان پێوە بکە'
    },
    about: {
      badge: 'فەلسەفە و چیرۆکی ئێمە',
      title: 'هونەر، تەکنەلۆژیا و کولتوری فرەزمان',
      meaningTitle: 'پیا (Piya): هێزی پێکەوەبوون',
      meaningText: 'پیا لە زمانی زازاکی و کوردیدا بە واتای "پێکەوە" دێت. ئێمە ڕۆحی ئەم وشە دێرینەمان کردووەتە ناوەندی ستۆدیۆکەمان. بە کۆکردنەوەی کولتور، زمان و بەهرە جیاوازەکان چیرۆکی جیهانی دەگێڕینەوە.',
      philosophyTitle: 'تەکنیکی کلاسیکی و زیرەکیی دەستکردی پیشەیی',
      philosophyText: 'ئێمە تەکنیکە کلاسیکییەکانی وێنەکێشان و ئەنیمەیشن لەگەڵ ئامرازە دیجیتاڵییە مۆدێرنەکان ئاوێتە دەکەین و هەموو ئامرازەکانی زیرەکیی دەستکرد (AI) بە شێوەیەکی هونەری و پیشەیی بەکاردەهێنین.',
      feature1: { title: 'جیهانی چیرۆک و ئەنیمەیشنی فرەزمان', desc: 'بەرهەمی ڕەسەنی منداڵان بە زمانەکانی کوردی (کرمانجی و سۆرانی)، زازاکی، تورکی، ئینگلیزی و ئەڵمانی.' },
      feature2: { title: 'بەرهەمهێنانی تێکەڵ بە پشتگیریی AI', desc: 'لە دیزاینی کارەکتەر و ستۆری بۆردەوە تا دەنگدان و دۆبلاژی پیشەیی.' }
    },
    contentSection: {
      badge: 'بەرهەمە ڕەسەنەکانمان',
      title: 'کەناڵەکانمان بۆ ملیۆنان منداڵ',
      subtitle: 'زنجیرە ئەنیمەیشن و گۆرانییە منداڵانەکانی پیا ستۆدیۆ لە یوتیوب کە جیهانێکی پڕ لە شادی و فێربوون پێشکەش دەکەن.',
      watchButton: 'لە یوتیوب بیبینە',
      previewButton: 'پێشبینین'
    },
    pipeline: {
      badge: 'شێوازی داهێنان',
      title: 'لە بیرۆکەوە تا سەر شاشە',
      subtitle: 'مۆدێلی ٤ قۆناغیی بەرهەمهێنانمان کە کارامەیی کلاسیکی و زیرەکیی دەستکرد کۆدەکاتەوە.',
      steps: [
        { number: '01', title: 'سکێچی کلاسیکی و دیزاینی کارەکتەر', desc: 'کێشانی کارەکتەری پڕ لە هەست و زیندوو بە بنەما هونەرییە ڕەسەنەکان.', tag: 'هونەری کلاسیک' },
        { number: '02', title: 'کۆنسێپت و ستۆری بۆرد بە AI', desc: 'دروستکردنی دیمەن و ڕەنگەکان بە خێراییەکی بێهاوتا بە یارمەتیی زیرەکیی دەستکرد.', tag: 'هێزی AI' },
        { number: '03', title: 'ئەنیمەیشنی دیجیتاڵی 2D و 3D', desc: 'بەخشینی ژیان و جووڵەی نەرم بە کارەکتەرەکان لە ڕێگەی تەکنەلۆژیای مۆدێرن.', tag: 'جێبەجێکردنی دیجیتاڵ' },
        { number: '04', title: 'دۆبلاژ و موزیکی فرەزمان', desc: 'تۆمارکردنی دەنگی ڕەسەن بە چەندین زمان لەگەڵ گۆرانیی منداڵان و کاریگەریی دەنگی.', tag: 'دەنگ و زمان' }
      ]
    },
    services: {
      badge: 'چی پێشکەش دەکەین؟',
      title: 'خزمەتگوزارییەکانی ستۆدیۆ',
      items: [
        { title: 'بەرهەمهێنانی زنجیرە ئەنیمەیشن و یوتیوب', desc: 'سیناریۆ، دیزاینی کارەکتەر و بەرهەمهێنانی تەواوەتی زنجیرەکان.', tag: 'بەرهەمهێنان' },
        { title: 'گۆرانیی منداڵان و ئەنیمەیشنی پەروەردەیی', desc: 'بەرهەمی موزیکی و پەروەردەیی بە ستانداردی جیهانی بۆ منداڵان.', tag: 'موزیک و پەروەردە' },
        { title: 'دۆبلاژ و وەرگێڕانی فرەزمان', desc: 'دۆبلاژی پیشەیی بە کوردی (سۆرانی و کرمانجی)، زازاکی، تورکی و زمانە جیهانییەکان.', tag: 'کولتور و زمان' },
        { title: 'دیزاینی بینراو بە یارمەتیی AI', desc: 'پەرەپێدانی خێرای کۆنسێپت و دیزاین بۆ ستۆدیۆ و براندەکان.', tag: 'تەکنەلۆژیای AI' }
      ]
    },
    stats: [
      { number: '3+', label: 'کەناڵی چالاکی یوتیوب' },
      { number: '6', label: 'زمانی پاڵپشتیکراو' },
      { number: '100%', label: 'ئەنیمەیشن و موزیکی ڕەسەن' },
      { number: 'AI + هونەر', label: 'مۆدێلی بەرهەمهێنانی تێکەڵ' }
    ],
    contact: {
      badge: 'پێکەوە بەرهەم بهێنین',
      title: 'پرۆژەیەکی نوێت هەیە؟',
      text: 'بۆ پرۆژەکانی ئەنیمەیشن، هاوبەشیی بەرهەمهێنان یان هەر داواکارییەک دەتوانن بە هەر زمانێک نامەمان بۆ بنێرن.',
      formName: 'ناوی سیانی',
      formEmail: 'ناونیشانی ئیمەیڵ',
      formMessage: 'نامەکەت یان زانیاری دەربارەی پرۆژەکەت...',
      button: 'ناردنی نامە',
      successMsg: 'سوپاس! نامەکەت بە سەرکەوتوویی گەیشت. لە زووترین کاتدا وەڵامت دەدەینەوە.'
    },
    footer: {
      tagline: 'چیرۆکەکان بە تەکنیکی کلاسیکی، هونەری دیجیتاڵی و زیرەکیی دەستکرد زیندوو دەبنەوە.',
      copyright: '© 2026 Piya Studio. هەموو مافەکان پارێزراون.'
    }
  }
};

const languages: { code: Language; displayCode: string; label: string; isAcorn?: boolean; isPomegranate?: boolean; flag: string }[] = [
  { code: 'tr', displayCode: 'TR', label: 'Türkçe', flag: '🇹🇷' },
  { code: 'zaz', displayCode: 'ZA', label: 'Zazakî', isAcorn: true, flag: '🌰' },
  { code: 'ku', displayCode: 'KU', label: 'Kurmancî', flag: '☀️' },
  { code: 'ckb', displayCode: 'SO', label: 'Soranî', isPomegranate: true, flag: '🔴' },
  { code: 'en', displayCode: 'EN', label: 'English', flag: '🇬🇧' },
  { code: 'de', displayCode: 'DE', label: 'Deutsch', flag: '🇩🇪' }
];

// YouTube Channels Details with User-Specified Exact Video Links
const channels = [
  {
    id: 'simorekids',
    name: 'Simore Kids',
    handle: '@SimoreKids',
    url: 'https://www.youtube.com/@SimoreKids',
    videoId: 'bh7iG6yXOVU',
    videoTitle: 'Zonê Ma',
    videoUrl: 'https://www.youtube.com/watch?v=bh7iG6yXOVU',
    badge: 'Çok Dilli Çizgi Dizi & Şarkı',
    descTr: 'Kürtçe, Zazaca ve çok dilli eğitici çizgi seriler, neşeli çocuk şarkıları ve rengarenk animasyon maceraları.',
    descEn: 'Multilingual educational cartoon series, joyful nursery rhymes, and colorful adventures for kids.',
    tag: 'Eğitici & Kültürel',
    color: 'from-cyan-500/20 via-sky-500/10 to-transparent',
    accentColor: '#06b6d4',
    subscribers: '100K+'
  },
  {
    id: 'pinpinokids',
    name: 'Pinpinok Kids',
    handle: '@PinpinokKids',
    url: 'https://www.youtube.com/@Pinpinokids',
    videoId: 'B_yv0aYLSUY',
    videoTitle: 'Kurdî Hilbijêre',
    videoUrl: 'https://www.youtube.com/watch?v=B_yv0aYLSUY',
    badge: 'Müzikli Masallar & Eğlence',
    descTr: 'Çocukların hayal dünyasını zenginleştiren ritmik melodiler, danslı klipler ve eğlenceli karakterler.',
    descEn: 'Lively rhythm songs, dance clips, and imaginative characters that enrich children’s creativity.',
    tag: 'Müzik & Macera',
    color: 'from-amber-500/20 via-orange-500/10 to-transparent',
    accentColor: '#f59e0b',
    subscribers: '80K+'
  },
  {
    id: 'sapsiriktv',
    name: 'Şapşirik TV',
    handle: '@SapsirikTV',
    url: 'https://www.youtube.com/@SapsirikTV',
    videoId: 'Bo9H6JotSlk',
    videoTitle: 'Kar Yağıyor Çocuk Şarkısı | Lapa Lapa Yağan Kar Beni Mutlu Ediyor',
    videoUrl: 'https://www.youtube.com/watch?v=Bo9H6JotSlk',
    badge: 'Komedi & Macera Animasyonu',
    descTr: 'Kahkaha dolu komik hikayeler, sevimli afacan karakterler ve ailece izlenebilecek çizgi animasyonlar.',
    descEn: 'Laugh-out-loud cartoon comedy, mischievous cute characters, and wholesome family animation.',
    tag: 'Komedi & Aile',
    color: 'from-purple-500/20 via-indigo-500/10 to-transparent',
    accentColor: '#8b5cf6',
    subscribers: '120K+'
  }
];

export const App: React.FC = () => {
  const [lang, setLang] = useState<Language>('tr');
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    try {
      const saved = localStorage.getItem('piya_theme');
      return saved === 'light' || saved === 'dark' ? saved : 'dark';
    } catch {
      return 'dark';
    }
  });
  const [scrolled, setScrolled] = useState(false);
  const [activePreview, setActivePreview] = useState<string | null>(null);
  const [formSent, setFormSent] = useState(false);
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });

  const isLight = theme === 'light';
  const toggleTheme = () => {
    setTheme((prev) => {
      const next = prev === 'dark' ? 'light' : 'dark';
      try {
        localStorage.setItem('piya_theme', next);
      } catch {}
      return next;
    });
  };

  const t = translations[lang];
  const featherSrc = featherImg || '/PiyaFeather.png';
  const featherCleanSrc = featherCleanImg || '/PiyaFeatherClean.png';
  const textSrc = isLight ? (textImg || '/PiyaText.png') : (textWhiteImg || textImg || '/PiyaTextWhite.png');
  const logoSrc = logoAlpha || '/PiyaLogoAlpha.png';

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name || !formState.email) return;
    setFormSent(true);
    setTimeout(() => {
      setFormSent(false);
      setFormState({ name: '', email: '', message: '' });
    }, 4500);
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 relative overflow-x-hidden ${
      isLight ? 'bg-[#f8fafc] text-slate-900 selection:bg-cyan-500/20 selection:text-cyan-900' : 'bg-[#080c14] text-slate-100 selection:bg-cyan-500/30 selection:text-cyan-200'
    }`}>
      {/* Interactive Feather Cursor with Glowing Digital Particle Trail */}
      <FeatherCursor />
      
      {/* =========================================================
          BACKGROUND ANIMATED ATMOSPHERE & WATERMARK LOGO
      ========================================================= */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        {/* Ambient Peacock Radial Gradients */}
        <div className="absolute -top-[20%] left-1/2 -translate-x-1/2 w-[900px] h-[600px] bg-gradient-to-b from-cyan-600/15 via-teal-700/10 to-transparent rounded-full blur-[140px] animate-glow-pulse" />
        <div className="absolute top-[35%] -left-[15%] w-[650px] h-[650px] bg-gradient-to-tr from-purple-600/10 via-indigo-600/5 to-transparent rounded-full blur-[160px]" />
        <div className="absolute top-[60%] -right-[15%] w-[600px] h-[600px] bg-gradient-to-bl from-amber-500/10 via-orange-600/5 to-transparent rounded-full blur-[150px]" />

        {/* Ambient Subtle Grid Pattern */}
        <div 
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage: `radial-gradient(rgba(255,255,255,0.4) 1px, transparent 1px)`,
            backgroundSize: '36px 36px'
          }}
        />

        {/* Floating Giant Logo Watermark with Smooth Breathing Animation */}
        <motion.div
          animate={{
            y: [0, -18, 0],
            rotate: [0, 1.5, 0],
            opacity: [0.05, 0.09, 0.05]
          }}
          transition={{
            duration: 9,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute top-[18%] right-[-5%] w-[580px] h-[580px] lg:w-[750px] lg:h-[750px] select-none pointer-events-none"
        >
          <img 
            src={logoSrc} 
            alt="Piya Studio Ambient Watermark"
            className="w-full h-full object-contain filter drop-shadow-[0_0_60px_rgba(6,182,212,0.25)]"
          />
        </motion.div>
      </div>

      {/* =========================================================
          TOP NAVIGATION BAR
      ========================================================= */}
      <header 
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          scrolled 
            ? isLight
              ? 'bg-white/90 backdrop-blur-xl py-3 border-b border-slate-200/80 shadow-md shadow-slate-900/5'
              : 'bg-[#090d16]/90 backdrop-blur-xl py-3 border-b border-white/10 shadow-2xl shadow-black/60' 
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 flex justify-between items-center">
          
          {/* Animated Logo + Brand Title */}
          <a href="#" className="flex items-center gap-3.5 group">
            <motion.div 
              whileHover={{ scale: 1.06, rotate: 2 }}
              whileTap={{ scale: 0.96 }}
              className="relative p-1.5 rounded-2xl bg-white shadow-lg shadow-white/20 border border-white/80 flex items-center justify-center transition-all duration-300 group-hover:shadow-[0_0_20px_rgba(255,255,255,0.45)]"
            >
              <img 
                src={featherSrc} 
                alt="Piya Studio Logo" 
                className="h-10 sm:h-11 w-auto object-contain transition-transform duration-300 group-hover:scale-105" 
              />
              <span className="absolute -bottom-1 -right-1 w-2.5 h-2.5 bg-emerald-400 rounded-full border-2 border-[#080c14] animate-pulse" />
            </motion.div>
            
            <div className="flex flex-col">
              <div className="flex items-center gap-1.5">
                <span className={`text-xl sm:text-2xl font-bold tracking-tight font-sans transition-colors ${
                  isLight ? 'text-slate-950 group-hover:text-cyan-600' : 'text-white group-hover:text-cyan-300'
                }`}>
                  PIYA
                </span>
                <span className="text-xl sm:text-2xl font-bold tracking-tight font-sans text-gradient-gold">
                  STUDIO
                </span>
              </div>
              <span className={`text-[10px] font-mono tracking-widest uppercase -mt-0.5 ${
                isLight ? 'text-slate-500' : 'text-slate-400'
              }`}>
                Animation & IP Craft
              </span>
            </div>
          </a>

          {/* Minimal Desktop Navigation: Multilingual Selector + Theme Toggle + Contact Button */}
          <div className="hidden sm:flex items-center gap-3.5">
            {/* Multilingual Selector Pills with Oak Acorn for Zazaki (ZA) */}
            <div className={`flex items-center rounded-full p-1 shadow-inner backdrop-blur-md transition-colors ${
              isLight ? 'bg-slate-100 border border-slate-200' : 'bg-white/5 border border-white/10'
            }`}>
              <div className="px-2 text-slate-400 flex items-center gap-1">
                <Globe size={14} className="text-cyan-400" />
              </div>
              {languages.map((l) => (
                <button
                  key={l.code}
                  onClick={() => setLang(l.code)}
                  className={`px-2.5 py-1 text-xs font-semibold rounded-full transition-all duration-200 flex items-center gap-1.5 ${
                    lang === l.code
                      ? 'bg-gradient-to-r from-cyan-500 to-teal-500 text-black font-bold shadow-md shadow-cyan-500/25'
                      : isLight
                        ? 'text-slate-600 hover:text-slate-950 hover:bg-slate-200/60'
                        : 'text-slate-300 hover:text-white hover:bg-white/10'
                  }`}
                  title={`${l.label} (${l.displayCode})`}
                >
                  {l.isAcorn ? (
                    <span className="inline-flex items-center scale-110 drop-shadow-[0_0_4px_rgba(217,119,6,0.6)]">
                      <AcornIcon className="w-3.5 h-3.5" />
                    </span>
                  ) : l.isPomegranate ? (
                    <span className="inline-flex items-center scale-110 drop-shadow-[0_0_4px_rgba(220,38,38,0.65)]">
                      <PomegranateIcon className="w-3.5 h-3.5" />
                    </span>
                  ) : (
                    <span>{l.flag}</span>
                  )}
                  <span>{l.displayCode}</span>
                </button>
              ))}
            </div>

            {/* Theme Switcher Toggle (Deep Night <-> Minimal Light) */}
            <button
              onClick={toggleTheme}
              className={`p-2 rounded-full border transition-all duration-200 flex items-center justify-center ${
                isLight
                  ? 'bg-white hover:bg-slate-100 text-amber-500 border-slate-200 shadow-sm hover:scale-105'
                  : 'bg-white/5 hover:bg-white/10 text-cyan-300 border-white/10 shadow-inner hover:scale-105'
              }`}
              title={isLight ? 'Deep Night Teması' : 'Minimal Light Teması'}
              aria-label="Toggle Color Theme"
            >
              {isLight ? <Moon size={16} /> : <Sun size={16} />}
            </button>
          </div>

          {/* Minimal Mobile Bar: Theme Toggle + Language Selector */}
          <div className="flex sm:hidden items-center gap-2">
            <button
              onClick={toggleTheme}
              className={`p-1.5 rounded-full border transition-colors ${
                isLight
                  ? 'bg-white text-amber-500 border-slate-200 shadow-sm'
                  : 'bg-white/5 text-cyan-300 border-white/10'
              }`}
              title={isLight ? 'Deep Night Teması' : 'Minimal Light Teması'}
              aria-label="Toggle Color Theme"
            >
              {isLight ? <Moon size={14} /> : <Sun size={14} />}
            </button>

            <div className="relative flex items-center">
              {lang === 'ckb' && (
                <span className="absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none inline-flex items-center">
                  <PomegranateIcon className="w-3.5 h-3.5" />
                </span>
              )}
              {lang === 'zaz' && (
                <span className="absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none inline-flex items-center">
                  <AcornIcon className="w-3.5 h-3.5" />
                </span>
              )}
              <select
                value={lang}
                onChange={(e) => setLang(e.target.value as Language)}
                className={`border text-xs font-semibold rounded-full py-1.5 appearance-none pr-6 outline-none cursor-pointer ${
                  lang === 'ckb' || lang === 'zaz' ? 'pl-7' : 'px-2.5'
                } ${
                  isLight
                    ? 'bg-white border-slate-200 text-slate-800 shadow-sm'
                    : 'bg-white/10 border-white/15 text-white'
                }`}
              >
                {languages.map(l => (
                  <option key={l.code} value={l.code} className={isLight ? 'bg-white text-slate-900' : 'bg-slate-900 text-white'}>
                    {l.isPomegranate || l.isAcorn ? `${l.label} (${l.displayCode})` : `${l.flag} ${l.label} (${l.displayCode})`}
                  </option>
                ))}
              </select>
              <Globe size={12} className="absolute right-2 top-1/2 -translate-y-1/2 text-cyan-400 pointer-events-none" />
            </div>
          </div>
        </div>
      </header>

      <main className="relative z-10">
        
        {/* =========================================================
            HERO SECTION WITH PROMINENT ANIMATED LOGO
        ========================================================= */}
        <section className="relative min-h-screen flex items-center justify-center pt-20 sm:pt-24 pb-16 px-5 sm:px-8">
          <div className="max-w-6xl mx-auto w-full flex flex-col items-center text-center">
            
            {/* Top Technology Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className={`inline-flex items-center gap-2.5 px-4 py-2 rounded-full text-xs sm:text-sm font-sans mb-4 sm:mb-5 shadow-lg transition-colors ${
                isLight
                  ? 'bg-white/80 backdrop-blur-md border border-slate-200 text-slate-700 shadow-slate-200/50'
                  : 'bg-slate-900/60 backdrop-blur-md border border-white/10 text-slate-200 shadow-black/40 hover:border-cyan-500/30'
              }`}
            >
              <Sparkles size={15} className="text-amber-400 animate-spin" style={{ animationDuration: '6s' }} />
              <span className="tracking-wide font-medium">{t.hero.badge}</span>
            </motion.div>

            {/* ====================================================
                CINEMATIC CENTERPIECE: 3D FLOATING & TILT, AMBIENT PULSE, NEON WAVE & DIGITAL PIXEL STREAM
            ==================================================== */}
            <HeroCinematicLogo
              featherCleanSrc={featherCleanSrc}
              textSrc={textSrc}
              nativeParticles={LOGO_NATIVE_PARTICLES}
              isLightMode={isLight}
            />

            {/* Main Headline with Balanced Color Harmony */}
            <motion.h1 
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight max-w-4xl leading-[1.12] mb-6 drop-shadow-sm"
            >
              <span className={isLight ? "text-slate-950" : "text-white"}>
                {t.hero.title}{' '}
              </span>
              <span className="text-gradient-peacock block sm:inline drop-shadow-[0_0_30px_rgba(6,182,212,0.35)]">
                {t.hero.highlight}
              </span>
            </motion.h1>

            {/* Subtitle with Refined Contrast & Readability */}
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className={`text-base sm:text-lg md:text-xl font-normal max-w-2xl mx-auto leading-relaxed mb-10 antialiased ${
                isLight ? 'text-slate-600' : 'text-slate-300'
              }`}
            >
              {t.hero.subtitle}
            </motion.p>

            {/* Call To Action Buttons */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4 sm:gap-5 justify-center w-full max-w-md"
            >
              <a
                href="#content"
                className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full font-bold text-sm bg-gradient-to-r from-cyan-400 via-teal-400 to-emerald-400 text-slate-950 hover:shadow-lg hover:shadow-cyan-400/30 hover:scale-[1.02] transition-all duration-300"
              >
                <MonitorPlay size={18} />
                <span>{t.hero.exploreCta}</span>
              </a>

              <a
                href="#about"
                className={`inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full font-bold text-sm transition-all duration-300 ${
                  isLight
                    ? 'bg-white border border-slate-300 text-slate-800 hover:bg-slate-100 shadow-sm'
                    : 'glass-panel border border-white/20 text-white hover:bg-white/10 hover:border-cyan-400/40'
                }`}
              >
                <Sparkles size={18} className="text-cyan-500" />
                <span>{t.nav.about}</span>
              </a>
            </motion.div>

            {/* Quick Stats Strip */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className={`grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 mt-16 w-full max-w-4xl pt-10 border-t ${
                isLight ? 'border-slate-200' : 'border-white/10'
              }`}
            >
              {t.stats.map((stat, i) => (
                <div key={i} className={`flex flex-col items-center p-3 rounded-2xl transition-colors ${
                  isLight ? 'bg-white border border-slate-200 shadow-sm' : 'bg-white/[0.02] border border-white/5'
                }`}>
                  <span className="text-2xl sm:text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-500 to-amber-500 font-mono">
                    {stat.number}
                  </span>
                  <span className={`text-xs sm:text-sm mt-1 font-medium ${
                    isLight ? 'text-slate-600' : 'text-slate-400'
                  }`}>{stat.label}</span>
                </div>
              ))}
            </motion.div>

          </div>
        </section>


        {/* =========================================================
            FEATURED CONTENT: YOUTUBE ANIMATION CHANNELS
        ========================================================= */}
        <section id="content" className="py-24 px-5 sm:px-8 relative">
          <div className="max-w-7xl mx-auto">
            
            <div className="flex flex-col items-center text-center mb-16">
              <span className={`text-xs font-mono font-semibold uppercase tracking-widest px-3 py-1 rounded-full mb-3 ${
                isLight ? 'bg-cyan-100 text-cyan-800 border border-cyan-300' : 'text-cyan-400 bg-cyan-950/60 border border-cyan-500/30'
              }`}>
                {t.contentSection.badge}
              </span>
              <h2 className={`text-3xl sm:text-5xl font-extrabold tracking-tight mb-4 ${
                isLight ? 'text-slate-950' : 'text-white'
              }`}>
                {t.contentSection.title}
              </h2>
              <p className={`max-w-2xl text-base sm:text-lg ${
                isLight ? 'text-slate-600' : 'text-slate-400'
              }`}>
                {t.contentSection.subtitle}
              </p>
            </div>

            {/* Three Channel Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {channels.map((ch, idx) => (
                  <motion.div
                    key={ch.id}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.15, duration: 0.6 }}
                    className={`group relative rounded-3xl p-6 sm:p-7 flex flex-col justify-between overflow-hidden transition-all duration-300 hover:shadow-2xl border ${
                      isLight 
                        ? 'bg-white border-slate-200/90 shadow-md hover:border-cyan-500/50 hover:shadow-cyan-500/10'
                        : 'glass-panel border-white/10 hover:border-cyan-400/50 hover:shadow-cyan-500/15'
                    }`}
                  >
                    {/* Top Ambient Light Accent */}
                    <div className={`absolute top-0 left-0 right-0 h-36 bg-gradient-to-b ${ch.color} pointer-events-none opacity-40`} />

                    <div>
                      {/* Digital Stream Header: Tag + Tech Readout */}
                      <div className="flex items-center justify-between mb-4 relative z-10">
                        <div className="flex items-center gap-2">
                          <span className={`text-[11px] font-mono font-semibold px-2.5 py-1 rounded-full border ${
                            isLight ? 'bg-slate-100 text-cyan-800 border-slate-200' : 'bg-white/10 text-cyan-300 border-white/10'
                          }`}>
                            {ch.tag}
                          </span>
                          <span className="text-[10px] font-mono text-slate-400">
                            SYS.0{idx + 1}
                          </span>
                        </div>
                        <div className="flex items-center gap-1.5 text-xs text-red-500 font-semibold px-2.5 py-1 rounded-full bg-red-500/10 border border-red-500/20">
                          <YoutubeIcon className="w-3.5 h-3.5 text-red-500" />
                          <span>{ch.subscribers}</span>
                        </div>
                      </div>

                      {/* Animated Channel Art Showcase Banner with Real YouTube Thumbnail */}
                      <div 
                        onClick={() => setActivePreview(ch.id)}
                        className={`relative aspect-video rounded-2xl overflow-hidden mb-5 border transition-all cursor-pointer group/thumb ${
                          isLight ? 'bg-slate-100 border-slate-200 group-hover:border-cyan-500/50' : 'bg-slate-900 border-white/10 group-hover:border-cyan-400/50'
                        }`}
                        title={`${ch.name} video önizlemesini aç`}
                      >
                        {/* Real YouTube Video Thumbnail */}
                        <img 
                          src={`https://img.youtube.com/vi/${ch.videoId}/hqdefault.jpg`}
                          alt={`${ch.name} Video Önizleme`}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover/thumb:scale-105"
                          loading="lazy"
                        />

                        {/* High-tech Gradient Overlay */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                        {/* Top Badges over Thumbnail */}
                        <div className="absolute top-3 left-3 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/20 text-white text-[10px] font-mono font-bold">
                          <Film size={12} className="text-cyan-400" />
                          <span>4K VIDEO</span>
                        </div>

                        {/* Bottom Info over Thumbnail */}
                        <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between gap-2">
                          <span className="text-xs font-bold text-white drop-shadow-md truncate">
                            {ch.videoTitle}
                          </span>
                          <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-red-600 text-white font-bold shrink-0">
                            HD
                          </span>
                        </div>

                        {/* Interactive Play Hover Overlay */}
                        <div className="absolute inset-0 bg-black/40 backdrop-blur-[1px] opacity-0 group-hover/thumb:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-2">
                          <span className="p-3.5 bg-red-600 rounded-full text-white shadow-xl transform scale-95 group-hover/thumb:scale-110 transition-transform flex items-center justify-center">
                            <Play size={22} fill="currentColor" />
                          </span>
                        </div>
                      </div>

                      {/* Title & Description */}
                      <div className="relative z-10 mb-5">
                        <div className="flex items-center justify-between mb-1.5">
                          <h3 className={`text-2xl font-bold transition-colors ${
                            isLight ? 'text-slate-900 group-hover:text-cyan-600' : 'text-white group-hover:text-cyan-300'
                          }`}>
                            {ch.name}
                          </h3>
                          <span className={`text-xs font-mono ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>{ch.handle}</span>
                        </div>
                        <p className={`text-xs sm:text-sm leading-relaxed ${isLight ? 'text-slate-600' : 'text-slate-300'}`}>
                          {lang === 'en' ? ch.descEn : ch.descTr}
                        </p>
                      </div>

                    </div>

                    {/* Actions: Direct Link + Modal */}
                    <div className={`flex items-center gap-3 pt-4 border-t relative z-10 ${
                      isLight ? 'border-slate-200' : 'border-white/10'
                    }`}>
                      <a
                        href={ch.videoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-bold text-xs bg-red-600 hover:bg-red-500 text-white transition-colors shadow-md shadow-red-600/20"
                        title={`${ch.videoTitle} videosunu YouTube'da aç`}
                      >
                        <YoutubeIcon className="w-4 h-4" />
                        <span>{t.contentSection.watchButton}</span>
                        <ExternalLink size={13} />
                      </a>

                      <button
                        onClick={() => setActivePreview(ch.id)}
                        className={`inline-flex items-center justify-center gap-1.5 py-3 px-3.5 rounded-xl text-xs font-semibold border transition-colors ${
                          isLight
                            ? 'bg-slate-100 hover:bg-slate-200 text-slate-800 border-slate-200'
                            : 'bg-white/5 hover:bg-white/15 text-slate-200 border-white/10'
                        }`}
                        title={t.contentSection.previewButton}
                      >
                        <Play size={14} className="text-cyan-400" />
                        <span>{t.contentSection.previewButton}</span>
                      </button>
                    </div>
                  </motion.div>
              ))}
            </div>

          </div>
        </section>


        {/* =========================================================
            ABOUT SECTION: PHILOSOPHY & PIYA IDENTITY
        ========================================================= */}
        <section id="about" className={`py-24 px-5 sm:px-8 relative ${
          isLight ? 'bg-gradient-to-b from-transparent via-slate-100/60 to-transparent' : 'bg-gradient-to-b from-transparent via-slate-900/40 to-transparent'
        }`}>
          <div className="max-w-7xl mx-auto">
            
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
              
              {/* Left Column: Visual Showcase with Animated Logo & Highlights */}
              <motion.div 
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
                className="lg:col-span-5 relative"
              >
                <div className={`relative rounded-3xl p-8 overflow-hidden shadow-2xl border transition-colors ${
                  isLight
                    ? 'bg-white border-slate-200/90 shadow-slate-200/70'
                    : 'glass-panel border-white/10 shadow-black/50'
                }`}>
                  {/* Subtle Background Glow */}
                  <div className={`absolute top-0 right-0 w-48 h-48 rounded-full blur-3xl pointer-events-none ${
                    isLight ? 'bg-cyan-500/10' : 'bg-cyan-500/15'
                  }`} />
                  <div className={`absolute bottom-0 left-0 w-48 h-48 rounded-full blur-3xl pointer-events-none ${
                    isLight ? 'bg-amber-500/10' : 'bg-amber-500/15'
                  }`} />

                  {/* Logo Display inside About */}
                  <div className="flex flex-col items-center text-center mb-8">
                    <motion.div
                      animate={{ y: [0, -8, 0] }}
                      transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                      className={`p-4 rounded-2xl shadow-xl border mb-4 transition-colors ${
                        isLight ? 'bg-slate-50 border-slate-200 shadow-slate-200/60' : 'bg-white shadow-white/10 border-white/90'
                      }`}
                    >
                      <img 
                        src={logoSrc} 
                        alt="Piya Studio Emblem" 
                        className="w-32 h-auto object-contain"
                      />
                    </motion.div>
                    <h4 className={`text-xl font-bold tracking-wide transition-colors ${
                      isLight ? 'text-slate-900' : 'text-white'
                    }`}>PIYA STUDIO</h4>
                    <span className="text-xs font-mono text-cyan-500 mt-1 uppercase tracking-widest font-semibold">
                      Animation • Production • Multilingual IP
                    </span>
                  </div>

                  {/* Key Strengths Checklist */}
                  <div className="space-y-4">
                    <div className={`flex items-start gap-3 p-3.5 rounded-xl border transition-colors ${
                      isLight ? 'bg-slate-50 border-slate-200' : 'bg-white/[0.02] border-white/5'
                    }`}>
                      <div className="p-2 rounded-lg bg-cyan-500/20 text-cyan-500 mt-0.5">
                        <Palette size={18} />
                      </div>
                      <div>
                        <h5 className={`text-sm font-bold ${isLight ? 'text-slate-900' : 'text-white'}`}>{t.about.feature1.title}</h5>
                        <p className={`text-xs mt-0.5 ${isLight ? 'text-slate-600' : 'text-slate-400'}`}>{t.about.feature1.desc}</p>
                      </div>
                    </div>

                    <div className={`flex items-start gap-3 p-3.5 rounded-xl border transition-colors ${
                      isLight ? 'bg-slate-50 border-slate-200' : 'bg-white/[0.02] border-white/5'
                    }`}>
                      <div className="p-2 rounded-lg bg-amber-500/20 text-amber-500 mt-0.5">
                        <Cpu size={18} />
                      </div>
                      <div>
                        <h5 className={`text-sm font-bold ${isLight ? 'text-slate-900' : 'text-white'}`}>{t.about.feature2.title}</h5>
                        <p className={`text-xs mt-0.5 ${isLight ? 'text-slate-600' : 'text-slate-400'}`}>{t.about.feature2.desc}</p>
                      </div>
                    </div>
                  </div>

                </div>
              </motion.div>

              {/* Right Column: Detailed Philosophy Story */}
              <motion.div 
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
                className="lg:col-span-7 flex flex-col justify-center"
              >
                <span className={`text-xs font-mono font-semibold uppercase tracking-widest px-3 py-1 rounded-full self-start mb-4 border ${
                  isLight
                    ? 'text-amber-800 bg-amber-100 border-amber-300'
                    : 'text-amber-400 bg-amber-950/60 border-amber-500/30'
                }`}>
                  {t.about.badge}
                </span>

                <h2 className={`text-3xl sm:text-5xl font-extrabold tracking-tight mb-8 ${
                  isLight ? 'text-slate-950' : 'text-white'
                }`}>
                  {t.about.title}
                </h2>

                {/* Section 1: Piya Meaning */}
                <div className={`mb-8 p-6 rounded-2xl border transition-colors ${
                  isLight
                    ? 'bg-cyan-50/70 border-cyan-200'
                    : 'bg-cyan-950/30 border-cyan-500/20'
                }`}>
                  <div className={`flex items-center gap-2.5 font-bold text-lg mb-2 ${
                    isLight ? 'text-cyan-800' : 'text-cyan-300'
                  }`}>
                    <Users size={20} />
                    <h3>{t.about.meaningTitle}</h3>
                  </div>
                  <p className={`text-sm sm:text-base leading-relaxed ${
                    isLight ? 'text-slate-700' : 'text-slate-300'
                  }`}>
                    {t.about.meaningText}
                  </p>
                </div>

                {/* Section 2: Classical + AI Philosophy */}
                <div className={`p-6 rounded-2xl border transition-colors ${
                  isLight
                    ? 'bg-amber-50/70 border-amber-200'
                    : 'bg-amber-950/20 border-amber-500/20'
                }`}>
                  <div className={`flex items-center gap-2.5 font-bold text-lg mb-2 ${
                    isLight ? 'text-amber-800' : 'text-amber-300'
                  }`}>
                    <Sparkles size={20} />
                    <h3>{t.about.philosophyTitle}</h3>
                  </div>
                  <p className={`text-sm sm:text-base leading-relaxed ${
                    isLight ? 'text-slate-700' : 'text-slate-300'
                  }`}>
                    {t.about.philosophyText}
                  </p>
                </div>

              </motion.div>

            </div>

          </div>
        </section>


        {/* =========================================================
            PRODUCTION PIPELINE: 4-STAGE MODERN WORKFLOW
        ========================================================= */}
        <section id="pipeline" className="py-24 px-5 sm:px-8 relative">
          <div className="max-w-7xl mx-auto">
            
            <div className="flex flex-col items-center text-center mb-16">
              <span className={`text-xs font-mono font-semibold uppercase tracking-widest px-3 py-1 rounded-full border mb-3 ${
                isLight
                  ? 'text-emerald-800 bg-emerald-100 border-emerald-300'
                  : 'text-emerald-400 bg-emerald-950/60 border-emerald-500/30'
              }`}>
                {t.pipeline.badge}
              </span>
              <h2 className={`text-3xl sm:text-5xl font-extrabold tracking-tight mb-4 ${
                isLight ? 'text-slate-950' : 'text-white'
              }`}>
                {t.pipeline.title}
              </h2>
              <p className={`max-w-2xl text-base sm:text-lg ${
                isLight ? 'text-slate-600' : 'text-slate-400'
              }`}>
                {t.pipeline.subtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {t.pipeline.steps.map((st, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.6 }}
                  className={`rounded-3xl p-7 flex flex-col justify-between border transition-all duration-300 group ${
                    isLight
                      ? 'bg-white border-slate-200/90 shadow-md shadow-slate-100 hover:border-cyan-400 hover:shadow-xl hover:shadow-cyan-500/10'
                      : 'glass-panel border-white/10 hover:border-cyan-400/40'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <span className={`text-4xl font-extrabold font-mono transition-colors ${
                        isLight
                          ? 'text-slate-300 group-hover:text-cyan-600'
                          : 'text-slate-700 group-hover:text-cyan-400'
                      }`}>
                        {st.number}
                      </span>
                      <span className={`text-[11px] font-mono px-2.5 py-1 rounded-full border ${
                        isLight
                          ? 'bg-slate-100 border-slate-200 text-slate-700'
                          : 'bg-white/5 border-white/10 text-slate-300'
                      }`}>
                        {st.tag}
                      </span>
                    </div>

                    <h3 className={`text-lg font-bold mb-3 transition-colors ${
                      isLight
                        ? 'text-slate-900 group-hover:text-cyan-700'
                        : 'text-white group-hover:text-cyan-300'
                    }`}>
                      {st.title}
                    </h3>
                    <p className={`text-sm leading-relaxed ${
                      isLight ? 'text-slate-600' : 'text-slate-400'
                    }`}>
                      {st.desc}
                    </p>
                  </div>

                  <div className={`mt-8 pt-4 border-t flex items-center gap-2 text-xs font-mono transition-colors ${
                    isLight
                      ? 'border-slate-100 text-slate-500 group-hover:text-slate-700'
                      : 'border-white/5 text-slate-500 group-hover:text-slate-300'
                  }`}>
                    <CheckCircle2 size={14} className="text-emerald-500" />
                    <span>Piya Quality Standard</span>
                  </div>
                </motion.div>
              ))}
            </div>

          </div>
        </section>


        {/* =========================================================
            CONTACT SECTION
        ========================================================= */}
        <section id="contact" className="py-24 px-5 sm:px-8 relative">
          <div className="max-w-4xl mx-auto">
            
            <div className={`rounded-3xl p-8 sm:p-12 border relative overflow-hidden shadow-2xl transition-colors ${
              isLight
                ? 'bg-white border-slate-200 shadow-slate-200/80'
                : 'glass-panel border-white/15 shadow-black/60'
            }`}>
              <div className="absolute -top-24 -right-24 w-72 h-72 bg-gradient-to-br from-cyan-500/20 to-purple-600/20 rounded-full blur-3xl pointer-events-none" />

              <div className="text-center mb-10">
                <span className={`text-xs font-mono font-semibold uppercase tracking-widest px-3 py-1 rounded-full border mb-3 inline-block ${
                  isLight
                    ? 'text-cyan-800 bg-cyan-100 border-cyan-300'
                    : 'text-cyan-400 bg-cyan-950/60 border-cyan-500/30'
                }`}>
                  {t.contact.badge}
                </span>
                <h2 className={`text-3xl sm:text-4xl font-extrabold tracking-tight mb-3 ${
                  isLight ? 'text-slate-950' : 'text-white'
                }`}>
                  {t.contact.title}
                </h2>
                <p className={`text-sm sm:text-base max-w-xl mx-auto ${
                  isLight ? 'text-slate-600' : 'text-slate-300'
                }`}>
                  {t.contact.text}
                </p>
              </div>

              {/* Quick Contact Link Card */}
              <div className="grid grid-cols-1 gap-4 mb-8">
                <a 
                  href="mailto:contact@piyastudio.com" 
                  className={`flex items-center gap-3.5 p-4 rounded-2xl border transition-all ${
                    isLight
                      ? 'bg-slate-50 border-slate-200 hover:border-cyan-400 hover:bg-slate-100'
                      : 'bg-white/[0.03] border-white/10 hover:border-cyan-400/40 hover:bg-white/[0.06]'
                  }`}
                >
                  <div className="p-2.5 rounded-xl bg-cyan-500/20 text-cyan-500">
                    <Mail size={20} />
                  </div>
                  <div className="flex flex-col">
                    <span className={`text-xs font-mono ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>E-Posta</span>
                    <span className={`text-sm font-semibold ${isLight ? 'text-slate-900' : 'text-white'}`}>contact@piyastudio.com</span>
                  </div>
                </a>
              </div>

              {/* Message Form */}
              <form onSubmit={handleFormSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className={`block text-xs font-mono mb-1.5 ${isLight ? 'text-slate-700' : 'text-slate-400'}`}>{t.contact.formName}</label>
                    <input 
                      type="text" 
                      required
                      value={formState.name}
                      onChange={(e) => setFormState(prev => ({ ...prev, name: e.target.value }))}
                      placeholder="Kasım Ürün"
                      className={`w-full px-4 py-3 rounded-xl border text-sm transition-colors focus:outline-none focus:border-cyan-400 ${
                        isLight
                          ? 'bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400 focus:bg-white'
                          : 'bg-slate-900/80 border-white/10 text-white placeholder-slate-600'
                      }`}
                    />
                  </div>
                  <div>
                    <label className={`block text-xs font-mono mb-1.5 ${isLight ? 'text-slate-700' : 'text-slate-400'}`}>{t.contact.formEmail}</label>
                    <input 
                      type="email" 
                      required
                      value={formState.email}
                      onChange={(e) => setFormState(prev => ({ ...prev, email: e.target.value }))}
                      placeholder="ad@ornek.com"
                      className={`w-full px-4 py-3 rounded-xl border text-sm transition-colors focus:outline-none focus:border-cyan-400 ${
                        isLight
                          ? 'bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400 focus:bg-white'
                          : 'bg-slate-900/80 border-white/10 text-white placeholder-slate-600'
                      }`}
                    />
                  </div>
                </div>

                <div>
                  <label className={`block text-xs font-mono mb-1.5 ${isLight ? 'text-slate-700' : 'text-slate-400'}`}>{t.contact.formMessage}</label>
                  <textarea 
                    rows={4}
                    required
                    value={formState.message}
                    onChange={(e) => setFormState(prev => ({ ...prev, message: e.target.value }))}
                    placeholder="Animasyon projeniz, çizgi dizi fikriniz veya iş birliği talebiniz..."
                    className={`w-full px-4 py-3 rounded-xl border text-sm transition-colors resize-none focus:outline-none focus:border-cyan-400 ${
                      isLight
                        ? 'bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400 focus:bg-white'
                        : 'bg-slate-900/80 border-white/10 text-white placeholder-slate-600'
                    }`}
                  />
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
                  <span className={`text-xs font-mono ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>
                    Kürtçe, Zazaca, Türkçe, İngilizce ve Almanca yanıt verebiliriz.
                  </span>

                  <button 
                    type="submit"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full font-bold text-sm bg-gradient-to-r from-cyan-400 via-teal-400 to-amber-400 text-slate-950 hover:shadow-lg hover:shadow-cyan-400/25 transition-all"
                  >
                    <Send size={16} />
                    <span>{t.contact.button}</span>
                  </button>
                </div>

                {formSent && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-4 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-sm flex items-center gap-2"
                  >
                    <CheckCircle2 size={18} className="text-emerald-400" />
                    <span>{t.contact.successMsg}</span>
                  </motion.div>
                )}
              </form>

            </div>

          </div>
        </section>

      </main>

      {/* =========================================================
          INTERACTIVE CHANNEL PREVIEW MODAL
      ========================================================= */}
      <AnimatePresence>
        {activePreview && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
            onClick={() => setActivePreview(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className={`border rounded-3xl max-w-2xl w-full p-6 sm:p-8 relative shadow-2xl overflow-hidden transition-colors ${
                isLight ? 'bg-white border-slate-200 text-slate-900 shadow-2xl' : 'bg-[#0b101c] border-white/20 text-white shadow-2xl'
              }`}
            >
              <button 
                onClick={() => setActivePreview(null)}
                className={`absolute top-5 right-5 p-2 rounded-full transition-colors ${
                  isLight ? 'bg-slate-100 hover:bg-slate-200 text-slate-700' : 'bg-white/10 hover:bg-white/20 text-white'
                }`}
              >
                <X size={20} />
              </button>

              {(() => {
                const selected = channels.find(c => c.id === activePreview);
                if (!selected) return null;

                return (
                  <div>
                    {/* Header */}
                    <div className="flex items-center justify-between mb-4 pr-8">
                      <div className="flex items-center gap-3">
                        <div className="p-2.5 rounded-xl bg-red-600/20 text-red-500">
                          <YoutubeIcon className="w-6 h-6 text-red-500" />
                        </div>
                        <div>
                          <h3 className={`text-xl sm:text-2xl font-bold ${isLight ? 'text-slate-900' : 'text-white'}`}>
                            {selected.videoTitle}
                          </h3>
                          <span className="text-xs font-mono text-cyan-500 font-semibold">
                            {selected.name} ({selected.handle})
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Real Embedded YouTube Video Player for the User-Provided Exact Video */}
                    <div className="relative aspect-video rounded-2xl overflow-hidden mb-5 bg-black border border-white/10 shadow-2xl">
                      <iframe
                        src={`https://www.youtube.com/embed/${selected.videoId}?autoplay=1&rel=0`}
                        title={selected.videoTitle}
                        className="w-full h-full border-0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        referrerPolicy="strict-origin-when-cross-origin"
                        allowFullScreen
                      />
                    </div>

                    {/* Action Buttons */}
                    <div className={`flex flex-col sm:flex-row items-center justify-between gap-3 pt-4 border-t ${
                      isLight ? 'border-slate-200' : 'border-white/10'
                    }`}>
                      <a
                        href={selected.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`text-xs font-mono hover:underline ${
                          isLight ? 'text-slate-600 hover:text-cyan-600' : 'text-slate-400 hover:text-cyan-400'
                        }`}
                      >
                        {selected.handle} • YouTube Kanalı
                      </a>

                      <div className="flex items-center gap-3 w-full sm:w-auto">
                        <button
                          onClick={() => setActivePreview(null)}
                          className={`flex-1 sm:flex-none px-5 py-2.5 rounded-xl text-xs font-semibold transition-colors ${
                            isLight ? 'bg-slate-100 text-slate-700 hover:bg-slate-200' : 'bg-white/10 text-white hover:bg-white/20'
                          }`}
                        >
                          Kapat
                        </button>

                        <a
                          href={selected.videoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 sm:flex-none px-5 py-2.5 rounded-xl text-xs font-bold bg-red-600 hover:bg-red-500 text-white transition-colors flex items-center justify-center gap-2 shadow-md shadow-red-600/30"
                        >
                          <YoutubeIcon className="w-4 h-4" />
                          <span>YouTube'da İzle</span>
                          <ExternalLink size={14} />
                        </a>
                      </div>
                    </div>

                  </div>
                );
              })()}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* =========================================================
          FOOTER SECTION WITH LOGO & SOCIAL
      ========================================================= */}
      <footer className={`py-16 border-t text-sm relative z-10 transition-colors ${
        isLight
          ? 'bg-slate-100 border-slate-200 text-slate-600'
          : 'bg-[#060910] border-white/10 text-slate-400'
      }`}>
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-12">
            
            {/* Left: Brand with animated Logo */}
            <div className="flex items-center gap-4">
              <motion.div
                whileHover={{ rotate: 5, scale: 1.05 }}
                className={`p-1.5 rounded-2xl shadow-md border ${
                  isLight ? 'bg-white border-slate-200 shadow-slate-200/50' : 'bg-white shadow-white/15 border-white/80'
                }`}
              >
                <img 
                  src={featherSrc} 
                  alt="Piya Studio Logo" 
                  className="h-10 sm:h-11 w-auto object-contain"
                />
              </motion.div>
              <div className="flex flex-col">
                <span className={`text-xl font-bold tracking-tight ${isLight ? 'text-slate-900' : 'text-white'}`}>PIYA STUDIO</span>
                <span className={`text-xs font-mono ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>
                  {t.footer.tagline}
                </span>
              </div>
            </div>

            {/* Middle: Language Quick Switcher with Pomegranate for Sorani & Oak Acorn for Zazaki */}
            <div className={`flex flex-wrap items-center justify-center gap-1.5 p-1.5 rounded-full border transition-colors ${
              isLight ? 'bg-white border-slate-200 shadow-sm' : 'bg-white/5 border-white/10'
            }`}>
              {languages.map(l => (
                <button
                  key={l.code}
                  onClick={() => setLang(l.code)}
                  className={`px-3 py-1 text-xs rounded-full transition-colors flex items-center gap-1.5 ${
                    lang === l.code 
                      ? 'bg-cyan-500 text-black font-bold' 
                      : isLight 
                        ? 'text-slate-600 hover:text-slate-900' 
                        : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {l.isAcorn ? (
                    <span className="inline-flex items-center text-amber-500">
                      <AcornIcon className="w-3.5 h-3.5" />
                    </span>
                  ) : l.isPomegranate ? (
                    <span className="inline-flex items-center">
                      <PomegranateIcon className="w-3.5 h-3.5" />
                    </span>
                  ) : (
                    <span>{l.flag}</span>
                  )}
                  <span>{l.label} ({l.displayCode})</span>
                </button>
              ))}
            </div>

            {/* Right: Social & Channel Links */}
            <div className="flex items-center gap-3">
              <a
                href="https://www.youtube.com/@SimoreKids"
                target="_blank"
                rel="noopener noreferrer"
                className={`p-3 rounded-full hover:bg-red-600 hover:text-white transition-colors border ${
                  isLight ? 'bg-white border-slate-200 text-slate-700 shadow-sm' : 'bg-white/5 border-white/10 text-slate-300'
                }`}
                title="Simore Kids YouTube"
              >
                <YoutubeIcon className="w-5 h-5" />
              </a>
              <a
                href="https://www.youtube.com/@Pinpinokids"
                target="_blank"
                rel="noopener noreferrer"
                className={`p-3 rounded-full hover:bg-amber-500 hover:text-black transition-colors border ${
                  isLight ? 'bg-white border-slate-200 text-slate-700 shadow-sm' : 'bg-white/5 border-white/10 text-slate-300'
                }`}
                title="Pinpinok Kids YouTube"
              >
                <YoutubeIcon className="w-5 h-5" />
              </a>
              <a
                href="https://www.youtube.com/@SapsirikTV"
                target="_blank"
                rel="noopener noreferrer"
                className={`p-3 rounded-full hover:bg-purple-600 hover:text-white transition-colors border ${
                  isLight ? 'bg-white border-slate-200 text-slate-700 shadow-sm' : 'bg-white/5 border-white/10 text-slate-300'
                }`}
                title="Şapşirik TV YouTube"
              >
                <YoutubeIcon className="w-5 h-5" />
              </a>
              <a
                href="mailto:contact@piyastudio.com"
                className={`p-3 rounded-full hover:bg-cyan-500 hover:text-black transition-colors border ${
                  isLight ? 'bg-white border-slate-200 text-slate-700 shadow-sm' : 'bg-white/5 border-white/10 text-slate-300'
                }`}
                title="Email Piya Studio"
              >
                <Mail size={18} />
              </a>
            </div>

          </div>

          <div className={`flex flex-col sm:flex-row justify-between items-center gap-4 pt-8 border-t text-xs ${
            isLight ? 'border-slate-200 text-slate-500' : 'border-white/5 text-slate-500'
          }`}>
            <p>{t.footer.copyright}</p>
            <p className="font-mono">Piya (Bi hev re / Pîya / Together / Zusammen)</p>
          </div>
        </div>
      </footer>

    </div>
  );
};

export default App;
