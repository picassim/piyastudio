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
  Radio,
  Gamepad2,
  Maximize2,
  Minimize2,
  RotateCcw,
  Link2,
  Check,
  Snowflake
} from 'lucide-react';

import featherImg from './src/assets/PiyaFeather.svg';
import featherCleanImg from './src/assets/PiyaFeatherClean.svg';
import textWhiteImg from './src/assets/PiyaTextWhite.svg';
import textImg from './src/assets/PiyaText.svg';
import origLogoImg from './src/assets/PiyaLogo.svg';
import origLogoDarkImg from './src/assets/PiyaLogoDark.svg';
import { HeroCinematicLogo } from './src/components/HeroCinematicLogo';
import { PiyaLiquidLogo } from './src/components/PiyaLiquidLogo';
import { PiyaScreensaverModal } from './src/components/PiyaScreensaverModal';
import { PiyaIntroScreensaver } from './src/components/PiyaIntroScreensaver';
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

// The EXACT 10 rounded pixel squares from the new Piya Studio v5 vector logo (in viewBox 160 50 575 680)
const LOGO_NATIVE_PARTICLES = [
  { id: 10, x: 472.905, y: 119.705, width: 30.59, height: 30.59, color: "#FDA517", rx: 5.8, distanceX: -74, duration: 2.7, delay: 0, wave1: 3.6, wave2: 3.4, wave3: -3.2, glitchX: -4.2, stretch: 1.18 },
  { id: 9,  x: 373.905, y: 119.705, width: 30.59, height: 30.59, color: "#03F4CF", rx: 5.8, distanceX: -88, duration: 2.9, delay: 0.22, wave1: -2.8, wave2: -5.2, wave3: 2.2, glitchX: 5.5, stretch: 1.18 },
  { id: 8,  x: 324.405, y: 169.305, width: 30.59, height: 30.59, color: "#03B4FC", rx: 5.8, distanceX: -96, duration: 3.1, delay: 0.44, wave1: -3.4, wave2: 4.5, wave3: 4.0, glitchX: -3.8, stretch: 1.18 },
  { id: 7,  x: 250.205, y: 194.005, width: 30.59, height: 30.59, color: "#36C345", rx: 5.8, distanceX: -112, duration: 2.8, delay: 0.66, wave1: 3.8, wave2: -2.5, wave3: -4.2, glitchX: 6.2, stretch: 1.18 },
  { id: 6,  x: 274.905, y: 268.205, width: 30.59, height: 30.59, color: "#FD8A07", rx: 5.8, distanceX: -102, duration: 3.0, delay: 0.88, wave1: 2.2, wave2: -5.4, wave3: 3.8, glitchX: -4.5, stretch: 1.18 },
  { id: 5,  x: 177.74,  y: 270.04,  width: 26.92, height: 26.92, color: "#3C289A", rx: 5.8, distanceX: -124, duration: 3.2, delay: 1.1, wave1: -3.6, wave2: 3.8, wave3: -4.0, glitchX: 5.2, stretch: 1.18 },
  { id: 4,  x: 225.405, y: 317.705, width: 30.59, height: 30.59, color: "#03929D", rx: 5.8, distanceX: -116, duration: 2.9, delay: 1.32, wave1: 3.2, wave2: 5.2, wave3: -3.5, glitchX: -4.0, stretch: 1.18 },
  { id: 3,  x: 202.54,  y: 393.84,  width: 26.92, height: 26.92, color: "#FDA416", rx: 5.8, distanceX: -120, duration: 3.1, delay: 1.54, wave1: -2.4, wave2: -4.8, wave3: 3.6, glitchX: 5.8, stretch: 1.18 },
  { id: 2,  x: 349.205, y: 392.005, width: 30.59, height: 30.59, color: "#037165", rx: 5.8, distanceX: -92, duration: 2.8, delay: 1.76, wave1: 3.5, wave2: -3.2, wave3: -4.0, glitchX: -3.6, stretch: 1.18 },
  { id: 1,  x: 274.905, y: 416.705, width: 30.59, height: 30.59, color: "#7D24BC", rx: 5.8, distanceX: -106, duration: 3.0, delay: 1.98, wave1: -3.0, wave2: 4.2, wave3: 3.2, glitchX: 5.4, stretch: 1.18 }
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
      { number: '3+', label: 'YouTube Kanalı' },
      { number: '6', label: 'Desteklenen Dil' },
      { number: '100%', label: 'Özgün Animasyon' },
      { number: 'AI + Sanat', label: 'Hibrit Üretim' }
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
      { number: '3+', label: 'Kanalên YouTube' },
      { number: '6', label: 'Zimanên Çalak' },
      { number: '100%', label: 'Anîmasyona Resen' },
      { number: 'AI + Huner', label: 'Modela Hîbrît' }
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
      { number: '3+', label: 'Kanalê YouTube' },
      { number: '6', label: 'Ziwanê Aktîfî' },
      { number: '100%', label: 'Anîmasyono Orîjînal' },
      { number: 'AI + Huner', label: 'Modelê Hîbrît' }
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
      { number: '3+', label: 'YouTube Channels' },
      { number: '6', label: 'Languages' },
      { number: '100%', label: 'Original Animation' },
      { number: 'AI + Art', label: 'Hybrid Pipeline' }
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
        { number: '01', title: 'Klassische Skizzen & Charakterdesign', desc: 'Ausdrucksstarke Figuren nach traditionellen Animationsprinien.', tag: 'Handwerk' },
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
      { number: '3+', label: 'YouTube-Kanäle' },
      { number: '6', label: 'Sprachen' },
      { number: '100%', label: 'Original-Animation' },
      { number: 'KI + Kunst', label: 'Hybrides Modell' }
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
      { number: '3+', label: 'کەناڵی یوتیوب' },
      { number: '6', label: 'زمانی چالاک' },
      { number: '100%', label: 'ئەنیمەیشنی ڕەسەن' },
      { number: 'AI + هونەر', label: 'مۆدێلی تێکەڵ' }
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

// YouTube Channels Details with Language-Specific Identity (Simore: Zazakî, Pinpinok: Kurmancî, Şapşirik: Türkçe)
const channels: Array<{
  id: string;
  name: string;
  handle: string;
  url: string;
  videoId: string;
  videoTitle: string;
  videoUrl: string;
  tags: string[];
  subscribers: string;
  desc: Record<Language, string>;
}> = [
  {
    id: 'simorekids',
    name: 'Simore Kids',
    handle: '@SimoreKids',
    url: 'https://www.youtube.com/@SimoreKids',
    videoId: 'bh7iG6yXOVU',
    videoTitle: 'Zonê Ma',
    videoUrl: 'https://www.youtube.com/watch?v=bh7iG6yXOVU',
    tags: ['Zazakî', 'Eğitici & Şarkı'],
    subscribers: '100K+',
    desc: {
      tr: 'Zazakî (Zazaca) çocuk şarkıları, eğitici çizgi diziler ve kültürel animasyon maceraları.',
      zaz: 'Bi Zazakî deyîrê domanan, rêzefîlmê perwerdeyî û macerayê anîmasyonî yê rengînî.',
      ku: 'Bi Zazakî stranên zarokan, rêzefîlmên perwerdeyî û serpêhatiyên anîmasyonê.',
      ckb: 'گۆرانی منداڵان بە زازاکی، زنجیرە کارتۆنی پەروەردەیی و سەرکێشی ئەنیمەیشن.',
      en: 'Zazaki animated series, educational children’s songs, and colorful cultural adventures.',
      de: 'Kinderlieder auf Zazaki, lehrreiche Zeichentrickserien und farbenfrohe Animationsabenteuer.'
    }
  },
  {
    id: 'pinpinokids',
    name: 'Pinpinok Kids',
    handle: '@PinpinokKids',
    url: 'https://www.youtube.com/@Pinpinokids',
    videoId: 'B_yv0aYLSUY',
    videoTitle: 'Kurdî Hilbijêre',
    videoUrl: 'https://www.youtube.com/watch?v=B_yv0aYLSUY',
    tags: ['Kurmancî', 'Müzik & Masal'],
    subscribers: '80K+',
    desc: {
      tr: 'Kurmancî çocuk şarkıları, müzikli masallar ve çocukların hayal dünyasını zenginleştiren eğlenceli animasyonlar.',
      zaz: 'Bi Kurmancî deyîrê domanan, sanikê muzîkînî û anîmasyonê keyfînî.',
      ku: 'Bi Kurmancî stranên zarokan, çîrokên bi muzîk û anîmasyonên rengîn ku xeyala zarokan dewlemend dikin.',
      ckb: 'گۆرانی منداڵان بە کورمانجی، چیرۆکی میوزیکی و ئەنیمەیشنی ڕەنگاوڕەنگ بۆ منداڵان.',
      en: 'Kurmanji nursery rhymes, musical tales, and imaginative animated characters for children.',
      de: 'Kinderlieder auf Kurmandschi, musikalische Märchen und fantasievolle Animationen für Kinder.'
    }
  },
  {
    id: 'sapsiriktv',
    name: 'Şapşirik TV',
    handle: '@SapsirikTV',
    url: 'https://www.youtube.com/@SapsirikTV',
    videoId: 'Bo9H6JotSlk',
    videoTitle: 'Kar Yağıyor Çocuk Şarkısı | Lapa Lapa Yağan Kar Beni Mutlu Ediyor',
    videoUrl: 'https://www.youtube.com/watch?v=Bo9H6JotSlk',
    tags: ['Türkçe', 'Şarkı & Komedi'],
    subscribers: '120K+',
    desc: {
      tr: 'Türkçe eğlenceli çocuk şarkıları, neşeli karakterler ve ailece izlenebilecek komik çizgi animasyonlar.',
      zaz: 'Bi Tirkî deyîrê domanan yê keyfînî, karakterê şîrînî û anîmasyonê komedî.',
      ku: 'Bi Tirkî stranên zarokan ên kêfxweş, karakterên şêrîn û anîmasyonên malbatî.',
      ckb: 'گۆرانی منداڵان بە تورکی، کارەکتەری خۆشەویست و ئەنیمەیشنی خێزانی.',
      en: 'Turkish children’s songs, cheerful characters, and family-friendly comedy animations.',
      de: 'Türkische Kinderlieder, fröhliche Charaktere und familienfreundliche Comedy-Animationen.'
    }
  }
];

const ALL_SUPPORTED_LANGS: Language[] = ['tr', 'zaz', 'ku', 'ckb', 'en', 'de'];

function detectInitialLanguage(): Language {
  if (typeof window === 'undefined') return 'en';
  try {
    const rawPath = window.location.pathname.toLowerCase();
    if (rawPath.startsWith('/oyun') || rawPath.startsWith('/pir-u-pising')) {
      return (localStorage.getItem('lang') as Language) || 'tr';
    }

    // 1. Check if URL path already specifies a valid language (e.g. /de/, /tr/, /en/)
    const pathLang = window.location.pathname.split('/').filter(Boolean)[0]?.toLowerCase();
    if (pathLang && (ALL_SUPPORTED_LANGS as string[]).includes(pathLang)) {
      localStorage.setItem('lang', pathLang);
      return pathLang as Language;
    }

    // 2. Check saved preference in localStorage
    const saved = localStorage.getItem('lang') as Language | null;
    if (saved && ALL_SUPPORTED_LANGS.includes(saved)) {
      return saved;
    }

    // 3. Auto-detect from browser language ('de', 'tr', 'en' -> fallback 'en')
    const supported = ['de', 'tr', 'en'];
    const browser = (navigator.language || 'en').slice(0, 2).toLowerCase();
    const detected = (supported.includes(browser) ? browser : 'en') as Language;
    localStorage.setItem('lang', detected);
    if (!window.location.pathname.startsWith('/' + detected)) {
      window.history.replaceState(null, '', '/' + detected + window.location.search + window.location.hash);
    }
    return detected;
  } catch {
    return 'en';
  }
}

const gameSectionCopy: Record<Language, {
  badge: string;
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
  playBtn: string;
  fullscreenBtn: string;
  restartBtn: string;
  closeBtn: string;
  copyLinkBtn: string;
  linkCopiedMsg: string;
  openDirectBtn: string;
  hint: string;
}> = {
  tr: {
    badge: 'İnteraktif Çocuk Oyunu',
    title: 'Pir u Pısing — İnteraktif Masal Oyunu',
    subtitle: 'Zazakî (Zazaca) ve Türkçe altyazı destekli, sesli ve etkileşimli geleneksel tekerleme & masal oyunu.',
    description: 'Boncuğunu geri alması için kediye yardım etmemiz lazım!',
    tags: ['Zazakî & Türkçe', 'İnteraktif Masal', 'Sesli & Eğitici'],
    playBtn: 'Oyunu Başlat',
    fullscreenBtn: 'Tam Ekran Oyna',
    restartBtn: 'Baştan Başlat',
    closeBtn: 'Tam Ekrandan Çık',
    copyLinkBtn: 'Oyun Linkini Kopyala',
    linkCopiedMsg: 'Link Kopyalandı!',
    openDirectBtn: 'Direkt Oyun Sayfası',
    hint: 'İpucu: Oyun içinde sağ üstteki "TR" butonuyla Türkçe altyazıyı açıp kapatabilirsiniz.'
  },
  zaz: {
    badge: 'Kayo İnteraktîf ê Domanan',
    title: 'Pir u Pısing — Kayo Sanıke',
    subtitle: 'Bi Zazakî û binê nuşteyê Tirkî, kayo vengîn û interaktîf ê sanıka kilame.',
    description: 'Seba ke muraya xu peyser bıgêro, ma gereke pısıngı rê ardim bıkerime!',
    tags: ['Zazakî & Tirkî', 'Sanıka İnteraktîfe', 'Vengîn & Perwerdeyî'],
    playBtn: 'Kay Bıkerê',
    fullscreenBtn: 'Ekranê Pêroyî',
    restartBtn: 'Newe ra Dest Pêkerê',
    closeBtn: 'Kay Bıqefelnê',
    copyLinkBtn: 'Lînkê Kayî Kopya Bıkerê',
    linkCopiedMsg: 'Lînk Kopya Bi!',
    openDirectBtn: 'Rîpela Kayî Akerê',
    hint: 'İpucu: Mîyanê kayî de goşeya rastî ya corêne de bi gojaga "TR" şıma şenê binê nuşteyê Tirkî akerê.'
  },
  ku: {
    badge: 'Lîstika Zarokan a Înteraktîf',
    title: 'Pir u Pısing — Lîstika Çîrokê',
    subtitle: 'Bi Zazakî û binnivîsa Tirkî, lîstika çîrokê ya bi deng û înteraktîf.',
    description: 'Ji bo ku moriya xwe bi şûn ve bigire, divê em alîkariya pisîkê bikin!',
    tags: ['Zazakî & Tirkî', 'Çîroka Înteraktîf', 'Bi Deng & Fêrkar'],
    playBtn: 'Lîstikê Dest Pê Bike',
    fullscreenBtn: 'Dîmendera Tije',
    restartBtn: 'Ji Nû Ve',
    closeBtn: 'Lîstikê Bigire',
    copyLinkBtn: 'Lînka Lîstikê Kopî Bike',
    linkCopiedMsg: 'Lînk Hat Kopîkirin!',
    openDirectBtn: 'Rûpela Lîstikê',
    hint: 'Agahî: Di nav lîstikê de bi bişkoka "TR" ya li jorê rastê hûn dikarin binnivîsa Tirkî vekin.'
  },
  ckb: {
    badge: 'یاریی منداڵانی کارلێککارانە',
    title: 'Pir u Pısing — یاریی چیرۆک',
    subtitle: 'بە زمانی زازاکی و ژێرنووسی تورکی، یارییەکی چیرۆکی دەنگدار و کارلێککارانە.',
    description: 'دەبێت یارمەتیی پشیلەکە بدەین تا موروویەکەی وەربگرێتەوە!',
    tags: ['زازاکی و تورکی', 'چیرۆکی کارلێککارانە', 'دەنگدار و پەروەردەیی'],
    playBtn: 'دەستپێکردنی یاری',
    fullscreenBtn: 'شاشەی تەواو',
    restartBtn: 'لە سەرەتاوە',
    closeBtn: 'داخستنی یاری',
    copyLinkBtn: 'کۆپیکردنی بەستەری یاری',
    linkCopiedMsg: 'بەستەر کۆپی کرا!',
    openDirectBtn: 'پەڕەی ڕاستەوخۆی یاری',
    hint: 'تێبینی: لە ناو یارییەکەدا بە دوگمەی "TR" لە سەرەوەی لای ڕاست دەتوانیت ژێرنووسی تورکی چالاک بکەیت.'
  },
  en: {
    badge: 'Interactive Kids Story Game',
    title: 'Pir u Pısing — Interactive Folktale Game',
    subtitle: 'Playable Zazaki cumulative folktale game with interactive characters, sound effects, and Turkish subtitles.',
    description: 'We need to help the cat get its bead back!',
    tags: ['Zazaki & Turkish', 'Interactive Folktale', 'Audio & Illustrated'],
    playBtn: 'Play Game',
    fullscreenBtn: 'Play Fullscreen',
    restartBtn: 'Restart',
    closeBtn: 'Exit Fullscreen',
    copyLinkBtn: 'Copy Game Link',
    linkCopiedMsg: 'Link Copied!',
    openDirectBtn: 'Direct Game Page',
    hint: 'Tip: Toggle Turkish subtitles anytime inside the game using the "TR" button in the top-right corner.'
  },
  de: {
    badge: 'Interaktives Kinderspiel',
    title: 'Pir u Pısing — Interaktives Märchenspiel',
    subtitle: 'Spielbares Zazaki-Kettenmärchen mit interaktiven Figuren, Soundeffekten und türkischen Untertiteln.',
    description: 'Wir müssen der Katze helfen, ihre Perle zurückzubekommen!',
    tags: ['Zazaki & Türkisch', 'Interaktives Märchen', 'Mit Ton & Illustration'],
    playBtn: 'Spiel Starten',
    fullscreenBtn: 'Vollbild Spielen',
    restartBtn: 'Neu Starten',
    closeBtn: 'Vollbild Beenden',
    copyLinkBtn: 'Spiel-Link Kopieren',
    linkCopiedMsg: 'Link Kopiert!',
    openDirectBtn: 'Direkte Spielseite',
    hint: 'Tipp: Mit der Schaltfläche „TR“ oben rechts im Spiel kannst du türkische Untertitel ein- und ausschalten.'
  }
};

export const App: React.FC = () => {
  const [lang, setLang] = useState<Language>(detectInitialLanguage);
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    try {
      const saved = localStorage.getItem('piya_theme');
      if (saved === 'light' || saved === 'dark') return saved;
      return 'dark';
    } catch {
      return 'dark';
    }
  });
  const [scrolled, setScrolled] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [activePreview, setActivePreview] = useState<string | null>(null);
  const [gamePlaying, setGamePlaying] = useState(true);
  const [gameFullscreen, setGameFullscreen] = useState(false);
  const [gameReloadKey, setGameReloadKey] = useState(0);
  const [gameLinkCopied, setGameLinkCopied] = useState(false);
  const [formSent, setFormSent] = useState(false);
  const [formSubmitting, setFormSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });

  const copyGameLink = async () => {
    try {
      const url = `${window.location.origin}/pir-u-pising/`;
      await navigator.clipboard.writeText(url);
      setGameLinkCopied(true);
      setTimeout(() => setGameLinkCopied(false), 3000);
    } catch {}
  };

  useEffect(() => {
    try {
      const path = window.location.pathname.toLowerCase();
      if (path.startsWith('/oyun') || path.startsWith('/pir-u-pising')) {
        window.location.replace('/pir-u-pising/index.html');
        return;
      }
      const params = new URLSearchParams(window.location.search);
      if (window.location.hash === '#game' || params.get('game') === '1' || params.get('play') === 'pir-u-pising') {
        setGamePlaying(true);
        setTimeout(() => {
          document.getElementById('game')?.scrollIntoView({ behavior: 'smooth' });
        }, 150);
      }
    } catch {}
  }, []);

  const isLight = theme === 'light';
  const [screensaverOpen, setScreensaverOpen] = useState(false);
  const [screensaverMode, setScreensaverMode] = useState<'winter' | 'logo'>('winter');
  const [storyArtMode, setStoryArtMode] = useState<'winter' | 'logo'>('winter');
  const skipIntroForGame =
    typeof window !== 'undefined' &&
    (window.location.hash === '#game' ||
      new URLSearchParams(window.location.search).get('game') === '1' ||
      new URLSearchParams(window.location.search).get('play') === 'pir-u-pising');
  const toggleTheme = () => {
    setTheme((prev) => {
      const next = prev === 'dark' ? 'light' : 'dark';
      try {
        localStorage.setItem('piya_theme', next);
      } catch {}
      return next;
    });
  };

  // Persist selected language to localStorage and sync URL path
  useEffect(() => {
    try {
      const path = window.location.pathname.toLowerCase();
      if (path.startsWith('/oyun') || path.startsWith('/pir-u-pising')) return;
      localStorage.setItem('lang', lang);
      document.documentElement.lang = lang;
      document.documentElement.dir = lang === 'ckb' ? 'rtl' : 'ltr';
      if (!window.location.pathname.startsWith('/' + lang)) {
        window.history.replaceState(null, '', '/' + lang + '/' + window.location.search + window.location.hash);
      }
    } catch {}
  }, [lang]);

  const t = translations[lang];
  const gCopy = gameSectionCopy[lang] || gameSectionCopy.tr;
  const currentLang = languages.find((l) => l.code === lang) ?? languages[0];
  const origLogoSrc = origLogoImg || '/PiyaLogo.svg';
  const featherSrc = featherImg || '/PiyaFeather.svg';
  const featherCleanSrc = featherCleanImg || '/PiyaFeatherClean.svg';
  const textSrc = isLight ? (textImg || '/PiyaText.svg') : (textWhiteImg || textImg || '/PiyaTextWhite.svg');

  // Apply theme tokens (see index.css) to the root element
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const closeDropdown = () => setLangOpen(false);
    document.addEventListener('click', closeDropdown);
    return () => document.removeEventListener('click', closeDropdown);
  }, []);

  const handleFormSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const name = formState.name.trim();
    const email = formState.email.trim();
    const message = formState.message.trim();
    if (!name || !email || !message) return;

    setFormSubmitting(true);
    setFormError(null);
    setFormSent(false);

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify({
          access_key: '2cd40ac5-6930-4b75-91ac-c4f4241e0824',
          subject: `Piya Studio - Yeni Proje / İletişim Mesajı (${name})`,
          from_name: name,
          name,
          email,
          replyto: email,
          message
        })
      });

      const result = await response.json();

      if (response.ok && result.success) {
        setFormState({ name: '', email: '', message: '' });
        setFormSent(true);
        setTimeout(() => {
          setFormSent(false);
        }, 6000);
      } else {
        setFormError(result.message || 'Mesaj gönderilirken bir hata oluştu. Lütfen tekrar deneyin.');
      }
    } catch {
      setFormError('Bağlantı hatası oluştu. Lütfen internet bağlantınızı kontrol edip tekrar deneyin.');
    } finally {
      setFormSubmitting(false);
    }
  };

  const renderLangIcon = (l: typeof languages[number]) =>
    l.isAcorn ? <AcornIcon className="w-4 h-4" /> : l.isPomegranate ? <PomegranateIcon className="w-4 h-4" /> : <span aria-hidden="true">{l.flag}</span>;

  const serviceIcons = [Film, Music, Globe, Sparkles];
  const stepColors = ['var(--gold)', 'var(--leaf)', 'var(--teal)', 'var(--indigo)'];

  return (
    <div className="piya">
      {/* Interactive Feather Cursor with Glowing Digital Particle Trail */}
      <FeatherCursor />

      {/* =========================================================
          TOP NAVIGATION BAR
      ========================================================= */}
      <header className={`site-head ${scrolled ? 'scrolled' : ''}`}>
        <div className="wrap head-row justify-between">
          <a href="#" className="brand" aria-label="Piya Studio">
            <img src={featherSrc} alt="" className="brand-icon" width={38} height={40} />
            <img src={textSrc} alt="Piya Studio" className="brand-wordmark" height={22} />
          </a>

          <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
            {/* Desktop Inline Language Switcher Pill */}
            <div
              className={`hidden md:flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border backdrop-blur-md transition-colors ${
                isLight
                  ? 'bg-white/90 border-slate-200/90 shadow-sm'
                  : 'bg-[#06070B]/92 border-white/10 shadow-lg'
              }`}
              role="group"
              aria-label="Language"
            >
              <Globe
                className={`w-4 h-4 shrink-0 mr-1 ${
                  isLight ? 'text-cyan-600' : 'text-cyan-400'
                }`}
              />
              {languages.map((l) => {
                const active = lang === l.code;
                return (
                  <button
                    key={l.code}
                    type="button"
                    onClick={() => setLang(l.code)}
                    title={l.label}
                    aria-current={active}
                    className={`px-3 py-1 rounded-full text-xs flex items-center gap-1.5 shrink-0 transition-all ${
                      active
                        ? 'bg-cyan-400 text-slate-950 font-bold shadow-[0_0_16px_rgba(6,182,212,0.55)]'
                        : isLight
                        ? 'text-slate-700 font-medium hover:text-slate-950 hover:bg-slate-100'
                        : 'text-slate-200 font-medium hover:text-white hover:bg-white/10'
                    }`}
                  >
                    {renderLangIcon(l)}
                    <span>{l.displayCode}</span>
                  </button>
                );
              })}
            </div>

            {/* Mobile Single-Button Language Selector with Vertical Dropdown */}
            <div
              className="relative md:hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setLangOpen((v) => !v)}
                aria-expanded={langOpen}
                aria-label="Dil Seçimi"
                className={`flex items-center gap-2 px-3 py-1.5 rounded-full border backdrop-blur-md text-xs font-semibold transition-all ${
                  isLight
                    ? 'bg-white/90 border-slate-200/90 text-slate-800 shadow-sm'
                    : 'bg-[#06070B]/92 border-white/10 text-white shadow-lg'
                }`}
              >
                <Globe
                  className={`w-3.5 h-3.5 shrink-0 ${
                    isLight ? 'text-cyan-600' : 'text-cyan-400'
                  }`}
                />
                <span className="flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-cyan-400 text-slate-950 font-bold shadow-[0_0_12px_rgba(6,182,212,0.45)]">
                  {renderLangIcon(currentLang)}
                  <span>{currentLang.displayCode}</span>
                </span>
                <ChevronRight
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    langOpen ? '-rotate-90' : 'rotate-90'
                  } ${isLight ? 'text-slate-500' : 'text-slate-400'}`}
                />
              </button>

              <AnimatePresence>
                {langOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -6, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -6, scale: 0.96 }}
                    transition={{ duration: 0.16 }}
                    role="menu"
                    className={`absolute right-0 top-[calc(100%+8px)] z-50 min-w-[168px] p-1.5 rounded-2xl border backdrop-blur-xl flex flex-col gap-1 ${
                      isLight
                        ? 'bg-white/95 border-slate-200 shadow-xl'
                        : 'bg-[#040509]/96 border-white/12 shadow-[0_18px_40px_rgba(0,0,0,0.55)]'
                    }`}
                  >
                    {languages.map((l) => {
                      const active = lang === l.code;
                      return (
                        <button
                          key={l.code}
                          type="button"
                          role="menuitem"
                          onClick={() => {
                            setLang(l.code);
                            setLangOpen(false);
                          }}
                          className={`w-full px-3 py-2 rounded-xl text-xs flex items-center justify-between gap-2.5 transition-all ${
                            active
                              ? 'bg-cyan-400 text-slate-950 font-bold shadow-[0_0_14px_rgba(6,182,212,0.45)]'
                              : isLight
                              ? 'text-slate-700 font-medium hover:bg-slate-100 hover:text-slate-950'
                              : 'text-slate-200 font-medium hover:bg-white/10 hover:text-white'
                          }`}
                        >
                          <span className="flex items-center gap-2">
                            {renderLangIcon(l)}
                            <span dir={l.code === 'ckb' ? 'rtl' : 'ltr'}>{l.label}</span>
                          </span>
                          <span
                            className={`text-[11px] font-bold ${
                              active
                                ? 'text-slate-950'
                                : isLight
                                ? 'text-slate-400'
                                : 'text-slate-400'
                            }`}
                          >
                            {l.displayCode}
                          </span>
                        </button>
                      );
                    })}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Ambient Screensaver Button */}
            <button
              type="button"
              onClick={() => {
                setScreensaverMode('winter');
                setScreensaverOpen(true);
              }}
              aria-label="Piya Studio Ekran Koruyucu"
              title="Kış Ekran Koruyucu"
              className={`w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center border shrink-0 transition-all backdrop-blur-md ${
                isLight
                  ? 'bg-white/90 border-slate-200/90 text-orange-500 hover:bg-slate-100 shadow-sm'
                  : 'bg-[#06070B]/92 border-white/10 text-amber-400 hover:bg-white/10 shadow-lg'
              }`}
            >
              <MonitorPlay size={17} />
            </button>

            {/* Circular Theme Toggle Button */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle Color Theme"
              title={isLight ? 'Deep Night Teması' : 'Minimal Light Teması'}
              className={`w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center border shrink-0 transition-all backdrop-blur-md ${
                isLight
                  ? 'bg-white/90 border-slate-200/90 text-cyan-600 hover:bg-slate-100 shadow-sm'
                  : 'bg-[#06070B]/92 border-white/10 text-cyan-400 hover:bg-white/10 shadow-lg'
              }`}
            >
              {isLight ? <Moon size={17} /> : <Sun size={17} />}
            </button>
          </div>
        </div>
      </header>

      <main className="relative z-10">
        {/* =========================================================
            HERO: HEADLINE + CINEMATIC PARTICLE LOGO
        ========================================================= */}
        <section className="hero">
          <div className="wrap">
            <div className="hero-grid">
              <div className="hero-copy">
                <span className="hero-divider" aria-hidden="true" />
                <h1>
                  <span className="hero-title-main">{t.hero.title}</span>
                  <em>{t.hero.highlight}</em>
                </h1>
                <p className="lead">{t.hero.subtitle}</p>
              </div>
              <div className="hero-logo">
                <HeroCinematicLogo
                  featherCleanSrc={featherCleanSrc}
                  textSrc={textSrc}
                  nativeParticles={LOGO_NATIVE_PARTICLES}
                  isLightMode={isLight}
                  onOpenScreensaver={() => {
                    setScreensaverMode('winter');
                    setScreensaverOpen(true);
                  }}
                />
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================
            INTERACTIVE KIDS GAME: PIR U PISING
        ========================================================= */}
        <section id="game">
          <div className="wrap">
            <div className="sec-head">
              <span className="eyebrow">{gCopy.badge}</span>
              <h2>{gCopy.title}</h2>
              <p className="lead">{gCopy.subtitle}</p>
            </div>

            <div
              className={`rounded-3xl border overflow-hidden transition-all shadow-xl ${
                isLight
                  ? 'bg-white border-[#E6E0D6]'
                  : 'bg-[#07080D] border-[#151B28]'
              }`}
            >
              {/* Top control bar */}
              <div
                className={`flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 border-b ${
                  isLight
                    ? 'bg-[#FAF8F5] border-[#E6E0D6]'
                    : 'bg-[#040509] border-[#151B28]'
                }`}
              >
                <div className="flex items-center gap-3 flex-wrap">
                  <span className="inline-flex items-center gap-2 font-bold text-sm text-[var(--orange)]">
                    <Gamepad2 size={18} />
                    <span>Pir u Pısing</span>
                  </span>
                  <div className="tags">
                    {gCopy.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-2 flex-wrap">
                  <button
                    type="button"
                    onClick={copyGameLink}
                    className="btn btn-ghost !py-1.5 !px-3 !text-xs"
                    title={gCopy.copyLinkBtn}
                  >
                    {gameLinkCopied ? <Check size={14} className="text-emerald-500" /> : <Link2 size={14} />}
                    <span>{gameLinkCopied ? gCopy.linkCopiedMsg : gCopy.copyLinkBtn}</span>
                  </button>
                  <a
                    href="/pir-u-pising/index.html"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-ghost !py-1.5 !px-3 !text-xs"
                    title={gCopy.openDirectBtn}
                  >
                    <ExternalLink size={14} />
                    <span>{gCopy.openDirectBtn}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setGameReloadKey((k) => k + 1)}
                    className="btn btn-ghost !py-1.5 !px-3 !text-xs"
                    title={gCopy.restartBtn}
                  >
                    <RotateCcw size={14} />
                    <span>{gCopy.restartBtn}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setGamePlaying(true);
                      setGameFullscreen(true);
                    }}
                    className="btn btn-ghost !py-1.5 !px-3 !text-xs"
                  >
                    <Maximize2 size={14} />
                    <span>{gCopy.fullscreenBtn}</span>
                  </button>
                </div>
              </div>

              {/* 16:9 Interactive Stage — Directly displays the native illustrated Pir u Pısing canvas */}
              <div
                className="relative w-full aspect-video bg-[#2b2433] overflow-hidden"
                data-hide-feather-cursor="true"
              >
                {!gameFullscreen && gamePlaying && (
                  <iframe
                    key={gameReloadKey}
                    src="/pir-u-pising/index.html"
                    title="Pir u Pısing — İnteraktif Masal Oyunu"
                    className="w-full h-full border-0 block"
                    allow="autoplay; fullscreen"
                    allowFullScreen
                  />
                )}
              </div>

              {/* Footer tip & story description bar */}
              <div
                className={`px-5 py-3.5 text-xs flex flex-col gap-1.5 ${
                  isLight
                    ? 'bg-[#FAF8F5] text-slate-600 border-t border-[#E6E0D6]'
                    : 'bg-[#040509] text-slate-300 border-t border-[#151B28]'
                }`}
              >
                <p className="text-xs sm:text-sm leading-relaxed opacity-95">{gCopy.description}</p>
                <div className="flex items-center justify-between gap-2 flex-wrap pt-1 opacity-80">
                  <span className="font-medium">{gCopy.hint}</span>
                  <span className="font-mono text-[11px]">HTML5 Canvas • 16:9 • Web Audio</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================
            FEATURED CONTENT: YOUTUBE ANIMATION CHANNELS
        ========================================================= */}
        <section id="content" className="tight-top">
          <div className="wrap">
            <div className="sec-head">
              <span className="eyebrow">{t.contentSection.badge}</span>
              <h2>{t.contentSection.title}</h2>
              <p className="lead">{t.contentSection.subtitle}</p>
            </div>
            <div className="channels">
              {channels.map(ch => (
                <article className="ch" key={ch.id}>
                  <button
                    type="button"
                    className="ch-thumb"
                    onClick={() => setActivePreview(ch.id)}
                    title={`${ch.videoTitle} – ${t.contentSection.previewButton}`}
                  >
                    <img
                      src={`https://img.youtube.com/vi/${ch.videoId}/maxresdefault.jpg`}
                      onError={(e) => {
                        const target = e.currentTarget;
                        if (!target.src.includes('hqdefault.jpg')) {
                          target.src = `https://img.youtube.com/vi/${ch.videoId}/hqdefault.jpg`;
                        }
                      }}
                      alt={`${ch.name} - ${ch.videoTitle}`}
                      loading="lazy"
                    />
                    <span className="play">
                      <YoutubeIcon className="w-5 h-5 text-red-500" />
                      <span>{ch.videoTitle}</span>
                    </span>
                  </button>
                  <div className="ch-body">
                    <div className="ch-top">
                      <div>
                        <h3>{ch.name}</h3>
                        <span className="handle">{ch.handle}</span>
                      </div>
                      <span className="reach">{ch.subscribers}</span>
                    </div>
                    <div className="tags">
                      {ch.tags.map(tag => <span key={tag}>{tag}</span>)}
                    </div>
                    <p>{ch.desc[lang] || ch.desc.tr}</p>
                    <a className="btn btn-ghost" href={ch.url} target="_blank" rel="noopener noreferrer">
                      <YoutubeIcon className="w-5 h-5 text-red-500" />
                      {t.contentSection.watchButton}
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* =========================================================
            SERVICES
        ========================================================= */}
        <section id="services" className="tight-top">
          <div className="wrap">
            <div className="sec-head">
              <span className="eyebrow">{t.services.badge}</span>
              <h2>{t.services.title}</h2>
            </div>
            <div className="services">
              {t.services.items.map((item, i) => {
                const Icon = serviceIcons[i % serviceIcons.length];
                return (
                  <div className={`svc ${i === 0 ? 'svc-feature' : ''}`} key={i}>
                    <Icon size={26} />
                    <span className="svc-tag">{item.tag}</span>
                    <h3>{item.title}</h3>
                    <p>{item.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* =========================================================
            PIPELINE
        ========================================================= */}
        <section id="pipeline" className="tight-top">
          <div className="wrap">
            <div className="sec-head">
              <span className="eyebrow">{t.pipeline.badge}</span>
              <h2>{t.pipeline.title}</h2>
              <p className="lead">{t.pipeline.subtitle}</p>
            </div>
            <ol className="steps">
              {t.pipeline.steps.map((step, i) => (
                <li className="step" key={i}>
                  <span className="num" style={{ borderColor: stepColors[i % stepColors.length] }}>{i + 1}</span>
                  <span className="kind">{step.tag}</span>
                  <h3>{step.title}</h3>
                  <p>{step.desc}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* =========================================================
            ABOUT / STORY
        ========================================================= */}
        <section id="about" className="story">
          <div className="wrap story-grid">
            <figure className={`story-art ${storyArtMode === 'winter' ? 'story-art-video' : ''}`}>
              {storyArtMode === 'winter' ? (
                <video
                  src="/media/piya-screensaver-landscape.mp4"
                  poster="/media/piya-screensaver-landscape-poster.jpg"
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-full object-cover block"
                />
              ) : (
                <div
                  className={`w-full h-full flex items-center justify-center px-6 pt-4 pb-14 ${
                    isLight
                      ? 'bg-gradient-to-br from-white via-[#fafcfe] to-[#eef5fb]'
                      : 'bg-[radial-gradient(circle_at_52%_44%,#0c1932_0%,#050a14_60%,#000000_100%)]'
                  }`}
                >
                  <PiyaLiquidLogo
                    variant="full"
                    isLightMode={isLight}
                    className="h-full w-auto max-w-[78%] object-contain"
                  />
                </div>
              )}

              <div className="story-art-controls">
                <button
                  type="button"
                  onClick={() => setStoryArtMode('winter')}
                  className={`story-pill ${storyArtMode === 'winter' ? 'active' : ''}`}
                >
                  <Snowflake size={12} />
                  <span>Kış Sahnesi</span>
                </button>
                <button
                  type="button"
                  onClick={() => setStoryArtMode('logo')}
                  className={`story-pill ${storyArtMode === 'logo' ? 'active' : ''}`}
                >
                  <Sparkles size={12} />
                  <span>Canlı Logo</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setScreensaverMode(storyArtMode);
                    setScreensaverOpen(true);
                  }}
                  className="story-pill"
                  title="Tam Ekran Ekran Koruyucu"
                  aria-label="Tam Ekran Ekran Koruyucu"
                >
                  <Maximize2 size={12} />
                </button>
              </div>
            </figure>
            <div className="story-copy">
              <span className="eyebrow">{t.about.badge}</span>
              <h2>{t.about.meaningTitle}</h2>
              <p>{t.about.meaningText}</p>
              <h3>{t.about.philosophyTitle}</h3>
              <p>{t.about.philosophyText}</p>
            </div>
          </div>
        </section>

        {/* =========================================================
            CONTACT
        ========================================================= */}
        <section id="contact">
          <div className="wrap">
            <div className="contact-card">
              <div className="contact-copy">
                <span className="eyebrow">{t.contact.badge}</span>
                <h2>{t.contact.title}</h2>
                <p className="lead">{t.contact.text}</p>
                <a className="mail" href="mailto:info@piyastudio.com">
                  <Mail size={22} />
                  <span>info@piyastudio.com</span>
                </a>
              </div>
              <form onSubmit={handleFormSubmit} className="contact-form">
                <div className="row2">
                  <div className="field">
                    <label htmlFor="contact-name">{t.contact.formName}</label>
                    <input
                      id="contact-name"
                      type="text"
                      name="name"
                      autoComplete="name"
                      required
                      placeholder="Piya Studio"
                      value={formState.name}
                      onChange={(e) => setFormState(prev => ({ ...prev, name: e.target.value }))}
                    />
                  </div>
                  <div className="field">
                    <label htmlFor="contact-email">{t.contact.formEmail}</label>
                    <input
                      id="contact-email"
                      type="email"
                      name="email"
                      autoComplete="email"
                      required
                      placeholder="piyastudioanimation@gmail.com"
                      value={formState.email}
                      onChange={(e) => setFormState(prev => ({ ...prev, email: e.target.value }))}
                    />
                  </div>
                </div>
                <div className="field">
                  <label htmlFor="contact-message">{t.contact.formMessage}</label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    required
                    placeholder={t.contact.formMessage}
                    value={formState.message}
                    onChange={(e) => setFormState(prev => ({ ...prev, message: e.target.value }))}
                  />
                </div>
                <button type="submit" className="btn btn-primary" disabled={formSubmitting}>
                  <Send size={16} />
                  <span>{formSubmitting ? 'Gönderiliyor...' : t.contact.button}</span>
                </button>
                {formSent && (
                  <p className="form-msg ok" role="status"><CheckCircle2 size={18} />Mesajınız başarıyla iletildi</p>
                )}
                {formError && (
                  <p className="form-msg err" role="alert">
                    <span>{formError}</span>
                    <button type="button" onClick={() => setFormError(null)} aria-label="Kapat"><X size={16} /></button>
                  </p>
                )}
              </form>
            </div>
          </div>
        </section>
      </main>

      {/* =========================================================
          FULLSCREEN GAME MODAL (PIR U PISING)
      ========================================================= */}
      <AnimatePresence>
        {gameFullscreen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/92 backdrop-blur-md flex flex-col items-center justify-center p-2 sm:p-6"
            data-hide-feather-cursor="true"
          >
            <div className="w-full max-w-6xl flex items-center justify-between gap-3 mb-2.5 px-2 text-white">
              <div className="flex items-center gap-2.5">
                <Gamepad2 size={20} className="text-amber-400" />
                <span className="font-bold text-base sm:text-lg">Pir u Pısing</span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setGameReloadKey((k) => k + 1)}
                  className="px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-xs font-semibold flex items-center gap-1.5 transition-colors"
                >
                  <RotateCcw size={14} />
                  <span>{gCopy.restartBtn}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setGameFullscreen(false)}
                  className="px-3.5 py-1.5 rounded-full bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold flex items-center gap-1.5 transition-colors"
                >
                  <Minimize2 size={14} />
                  <span>{gCopy.closeBtn}</span>
                </button>
              </div>
            </div>

            <div className="relative w-full max-w-6xl aspect-video rounded-2xl overflow-hidden bg-black border border-white/15 shadow-2xl">
              <iframe
                key={gameReloadKey}
                src="/pir-u-pising/index.html"
                title="Pir u Pısing — Tam Ekran Oyun"
                className="w-full h-full border-0 block"
                allow="autoplay; fullscreen"
                allowFullScreen
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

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
                isLight ? 'bg-white border-slate-200 text-slate-900 shadow-2xl' : 'bg-[#040509] border-white/20 text-white shadow-2xl'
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

                    {/* Real Embedded YouTube Video Player */}
                    <div className="relative aspect-video rounded-2xl overflow-hidden bg-black border border-white/10 shadow-2xl">
                      <iframe
                        src={`https://www.youtube.com/embed/${selected.videoId}?autoplay=1&rel=0`}
                        title={selected.videoTitle}
                        className="w-full h-full border-0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        referrerPolicy="strict-origin-when-cross-origin"
                        allowFullScreen
                      />
                    </div>
                  </div>
                );
              })()}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* =========================================================
          FOOTER
      ========================================================= */}
      <footer className="foot">
        <div className="wrap">
          <div className="foot-row">
            <a href="#" className="brand" aria-label="Piya Studio">
              <img src={featherSrc} alt="" className="brand-icon" width={38} height={40} />
              <span>
                <img src={textSrc} alt="Piya Studio" className="brand-wordmark" height={22} />
                <span className="brand-sub foot-tag">{t.footer.tagline}</span>
              </span>
            </a>
            <p className="text-sm">{t.footer.copyright}</p>
          </div>
        </div>
      </footer>

      <PiyaIntroScreensaver disabled={skipIntroForGame} />

      <PiyaScreensaverModal
        open={screensaverOpen}
        onClose={() => setScreensaverOpen(false)}
        initialMode={screensaverMode}
      />
    </div>
  );
};

export default App;
