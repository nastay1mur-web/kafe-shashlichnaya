/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Flame, 
  Beef, 
  Leaf, 
  Truck, 
  Clock, 
  ShieldCheck, 
  MapPin, 
  Phone, 
  Instagram, 
  Send, 
  ShoppingCart, 
  Menu as MenuIcon, 
  X,
  Star,
  ChevronRight,
  Timer
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Types ---
interface MenuItem {
  id: number;
  name: string;
  description: string;
  price: number;
  weight: string;
  image: string;
  category: 'meat' | 'veg' | 'spicy' | 'set' | 'drink';
  badge?: string;
}

// --- Data ---
const MENU_ITEMS: MenuItem[] = [
  {
    id: 1,
    name: "Классический шашлык из свинины",
    description: "Сочный, румяный, с хрустящей корочкой. Тот самый вкус детства на природе. Подается с лавашом, свежим луком и соусом.",
    price: 450,
    weight: "250г",
    image: "https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?auto=format&fit=crop&q=80&w=800",
    category: 'meat',
    badge: 'Хит'
  },
  {
    id: 2,
    name: "Шашлык из баранины на ребрышках",
    description: "Мягкое мясо с легкой сладостью и ароматом костра. Маринад из трав и гранатового сока.",
    price: 680,
    weight: "300г",
    image: "https://images.unsplash.com/photo-1603360946369-dc9bb6258143?auto=format&fit=crop&q=80&w=800",
    category: 'meat'
  },
  {
    id: 3,
    name: "Люля-кебаб из говядины и баранины",
    description: "Ручная лепка, сочное сочетание двух видов мяса, обжаренное на мангале до золотистого цвета. С лавашем и зеленью.",
    price: 390,
    weight: "200г",
    image: "https://images.unsplash.com/photo-1560614382-3334f7477fe5?auto=format&fit=crop&q=80&w=800",
    category: 'meat'
  },
  {
    id: 4,
    name: "Куриные крылья BBQ",
    description: "Острые, пряные, липкие от соуса — идеально под пенное. Выбор соуса: медово-горчичный или терияки.",
    price: 320,
    weight: "350г",
    image: "https://images.unsplash.com/photo-1567620832903-9fc6debc209f?auto=format&fit=crop&q=80&w=800",
    category: 'spicy'
  },
  {
    id: 5,
    name: "Ассорти «Мясное пиршество»",
    description: "Свинина, курица, люля и баранья котлета на одной тарелке. Чтобы попробовать всё и сразу. На 2–3 человека.",
    price: 1850,
    weight: "1.2кг",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=800",
    category: 'meat',
    badge: 'Для компании'
  },
  {
    id: 6,
    name: "Картошечка с мангала",
    description: "Печеная картошка с салом, укропом и чесночком в фольге. Нежнейшая серединка и поджаристая шкурка.",
    price: 180,
    weight: "200г",
    image: "https://images.unsplash.com/photo-1518310383802-640c2de311b2?auto=format&fit=crop&q=80&w=800",
    category: 'veg'
  },
  {
    id: 7,
    name: "Овощи гриль",
    description: "Цукини, баклажаны, перцы и помидоры, запеченные на углях. Сбрызнуты оливковым маслом и розмарином.",
    price: 290,
    weight: "250г",
    image: "https://images.unsplash.com/photo-1533777324565-a040eb52facd?auto=format&fit=crop&q=80&w=800",
    category: 'veg'
  },
  {
    id: 8,
    name: "Лаваш с сыром и зеленью",
    description: "Хрустящий, тягучий, горячий. Сытная закуска, пока ждете основное блюдо. Сливочный сыр и свежий укроп.",
    price: 250,
    weight: "180г",
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=80&w=800",
    category: 'veg'
  },
  {
    id: 9,
    name: "Домашний лимонад «Таежный»",
    description: "Освежающий микс лимона, мяты и имбиря. Лучший друг шашлыка в жару. Подается в кувшине.",
    price: 350,
    weight: "1л",
    image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&q=80&w=800",
    category: 'drink'
  },
  {
    id: 10,
    name: "Сет «Уголек»",
    description: "600г свинины, 400г крыльев, 2 порции картошки, лаваш, зелень, 3 соуса. Собрали всё самое любимое!",
    price: 2100,
    weight: "1.8кг",
    image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&q=80&w=800",
    category: 'set',
    badge: 'Выгодно'
  }
];

const REVIEWS = [
  { id: 1, name: "Иван", text: "Шашлык тает во рту. Отдельный респект за соус из граната. Доставили за 45 минут, всё было горячее.", date: "заказывал в пятницу" },
  { id: 2, name: "Марина", text: "Лучшие люля в городе! Мясо сочное, специй в меру. Теперь заказываем только здесь на все праздники.", date: "заказывала вчера" },
  { id: 3, name: "Алексей", text: "Сет «Уголек» — это спасение для мужской компании. Мяса много, картошечка как из костра. Рекомендую!", date: "заказывал 3 дня назад" },
  { id: 4, name: "Елена", text: "Овощи гриль просто божественные. Даже не думала, что доставка может привезти их такими хрустящими.", date: "заказывала в субботу" }
];

// --- Components ---

const Badge = ({ children, className }: { children: React.ReactNode, className?: string }) => (
  <span className={`px-2 py-1 text-[10px] font-bold uppercase tracking-wider rounded ${className}`}>
    {children}
  </span>
);

const SectionTitle = ({ children, subtitle }: { children: React.ReactNode, subtitle?: string }) => (
  <div className="mb-12 text-center">
    {subtitle && <p className="text-brand-orange text-sm font-bold uppercase tracking-[0.2em] mb-2">{subtitle}</p>}
    <h2 className="text-4xl md:text-6xl chopped-text">{children}</h2>
  </div>
);

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const [showPopup, setShowPopup] = useState(false);
  const [deliveryTime, setDeliveryTime] = useState(42);

  useEffect(() => {
    const timer = setTimeout(() => setShowPopup(true), 5000);
    const interval = setInterval(() => {
      setDeliveryTime(prev => Math.max(30, prev + (Math.random() > 0.5 ? 1 : -1)));
    }, 10000);
    return () => {
      clearTimeout(timer);
      clearInterval(interval);
    };
  }, []);

  const addToCart = () => setCartCount(prev => prev + 1);

  return (
    <div className="min-h-screen selection:bg-brand-orange selection:text-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 w-full z-50 glass-card">
        <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-brand-orange rounded-lg flex items-center justify-center">
              <Flame className="text-white" size={24} />
            </div>
            <span className="text-2xl font-display font-black tracking-tighter">ШАШЛЫЧНАЯ</span>
          </div>

          <div className="hidden md:flex items-center gap-8 text-sm font-bold uppercase tracking-widest">
            <a href="#menu" className="hover:text-brand-orange transition-colors">Меню</a>
            <a href="#about" className="hover:text-brand-orange transition-colors">Почему мы</a>
            <a href="#reviews" className="hover:text-brand-orange transition-colors">Отзывы</a>
            <a href="#contacts" className="hover:text-brand-orange transition-colors">Контакты</a>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden sm:flex flex-col items-end mr-4">
              <span className="text-xs text-white/50 uppercase font-bold">Заказать</span>
              <a href="tel:+79991234567" className="text-lg font-bold hover:text-brand-orange transition-colors">+7 (999) 123-45-67</a>
            </div>
            <button 
              onClick={addToCart}
              className="relative p-3 bg-brand-orange rounded-full hover:scale-110 transition-transform"
            >
              <ShoppingCart size={20} />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-white text-brand-orange text-[10px] font-black w-5 h-5 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
            <button className="md:hidden p-2" onClick={() => setIsMenuOpen(true)}>
              <MenuIcon size={24} />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            className="fixed inset-0 z-[60] bg-brand-black flex flex-col p-8"
          >
            <button className="self-end p-2" onClick={() => setIsMenuOpen(false)}>
              <X size={32} />
            </button>
            <div className="flex flex-col gap-8 mt-12 text-4xl font-display font-black uppercase">
              <a href="#menu" onClick={() => setIsMenuOpen(false)}>Меню</a>
              <a href="#about" onClick={() => setIsMenuOpen(false)}>Почему мы</a>
              <a href="#reviews" onClick={() => setIsMenuOpen(false)}>Отзывы</a>
              <a href="#contacts" onClick={() => setIsMenuOpen(false)}>Контакты</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <header className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&q=80&w=2000" 
            alt="Grilling meat" 
            className="w-full h-full object-cover opacity-40 scale-105"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-brand-black/20 via-brand-black/60 to-brand-black" />
        </div>

        <div className="relative z-10 text-center px-4 max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-brand-orange/20 border border-brand-orange/30 rounded-full mb-8">
              <Timer size={16} className="text-brand-orange" />
              <span className="text-xs font-bold uppercase tracking-widest text-brand-orange">
                Среднее время доставки: {deliveryTime} минуты
              </span>
            </div>
            <h1 className="text-6xl md:text-9xl mb-6 chopped-text leading-none">
              МЯСО С <span className="text-brand-orange">ДЫМКОМ</span>
            </h1>
            <p className="text-xl md:text-2xl text-brand-beige/80 mb-12 max-w-2xl mx-auto font-medium">
              Доставим за 60 минут или шашлык за наш счет. Настоящий вкус костра в каждой порции.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a 
                href="#menu" 
                className="w-full sm:w-auto px-12 py-5 bg-brand-orange text-white font-black uppercase tracking-widest rounded-xl hover:bg-brand-orange/90 hover:scale-105 transition-all shadow-lg shadow-brand-orange/20"
              >
                Заказать с доставкой
              </a>
              <a 
                href="#contacts" 
                className="w-full sm:w-auto px-12 py-5 border-2 border-white/20 hover:border-brand-orange text-white font-black uppercase tracking-widest rounded-xl transition-all"
              >
                Забронировать столик
              </a>
            </div>
          </motion.div>
        </div>

        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/30"
        >
          <div className="w-6 h-10 border-2 border-white/20 rounded-full flex justify-center p-2">
            <div className="w-1 h-2 bg-white/20 rounded-full" />
          </div>
        </motion.div>
      </header>

      {/* Why Us */}
      <section id="about" className="py-24 relative overflow-hidden">
        <div className="fire-gradient absolute inset-0 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <SectionTitle subtitle="Наши принципы">Почему выбирают нас</SectionTitle>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: <Flame />, title: "Открытый огонь", desc: "Готовим только на березовых дровах для того самого аромата." },
              { icon: <Beef />, title: "Собственный маринад", desc: "12 часов в кефире или луке по секретному рецепту." },
              { icon: <Truck />, title: "Быстрая доставка", desc: "Привезем горячим в специальных термопакетах." },
              { icon: <ShieldCheck />, title: "Свежее мясо", desc: "Никакой заморозки. Только парное мясо от проверенных фермеров." }
            ].map((item, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -10 }}
                className="glass-card p-8 rounded-3xl text-center group"
              >
                <div className="w-16 h-16 bg-brand-orange/10 rounded-2xl flex items-center justify-center mx-auto mb-6 text-brand-orange group-hover:bg-brand-orange group-hover:text-white transition-colors">
                  {React.cloneElement(item.icon as React.ReactElement, { size: 32 })}
                </div>
                <h3 className="text-xl mb-3">{item.title}</h3>
                <p className="text-brand-beige/60 text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Menu Grid */}
      <section id="menu" className="py-24 bg-brand-graphite/30 wood-texture">
        <div className="max-w-7xl mx-auto px-4">
          <SectionTitle subtitle="Наше меню">Хиты продаж</SectionTitle>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
            {MENU_ITEMS.map((item) => (
              <motion.div 
                key={item.id}
                layout
                className="glass-card rounded-2xl overflow-hidden flex flex-col group"
              >
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={item.image} 
                    alt={item.name} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-3 left-3 flex flex-col gap-2">
                    {item.badge && <Badge className="bg-brand-orange text-white">{item.badge}</Badge>}
                    <div className="flex gap-1">
                      {item.category === 'meat' && <Badge className="bg-red-600 text-white">🥩 Мясо</Badge>}
                      {item.category === 'spicy' && <Badge className="bg-orange-600 text-white">🔥 Остро</Badge>}
                      {item.category === 'veg' && <Badge className="bg-emerald-600 text-white">🌿 Свежее</Badge>}
                    </div>
                  </div>
                  <div className="absolute bottom-3 right-3 bg-brand-black/80 backdrop-blur-md px-2 py-1 rounded text-[10px] font-bold">
                    {item.weight}
                  </div>
                </div>
                
                <div className="p-5 flex-grow flex flex-col">
                  <h3 className="text-lg mb-2 leading-tight min-h-[3rem]">{item.name}</h3>
                  <p className="text-brand-beige/50 text-xs mb-6 line-clamp-3">
                    {item.description}
                  </p>
                  
                  <div className="mt-auto flex items-center justify-between">
                    <span className="text-2xl font-display font-black text-brand-orange">{item.price} ₽</span>
                    <button 
                      onClick={addToCart}
                      className="p-3 bg-white/10 rounded-xl hover:bg-brand-orange hover:text-white transition-all"
                    >
                      <ShoppingCart size={18} />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Special Offer Banner */}
      <section className="py-24 px-4">
        <div className="max-w-7xl mx-auto relative rounded-[3rem] overflow-hidden bg-brand-orange p-12 md:p-24 group">
          <div className="absolute inset-0 z-0">
            <img 
              src="https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=1200" 
              alt="Big set" 
              className="w-full h-full object-cover opacity-20 group-hover:scale-105 transition-transform duration-1000"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="relative z-10 max-w-2xl">
            <h2 className="text-5xl md:text-8xl mb-6 leading-none">СОБЕРИ ДРУЗЕЙ</h2>
            <p className="text-xl md:text-2xl mb-8 font-bold opacity-90">
              Сет «Большой Котел»: 1.5 кг мяса, 3 соуса, лаваш, овощи. Хватит на всех!
            </p>
            <div className="flex items-center gap-8">
              <span className="text-5xl md:text-7xl font-display font-black">2900 ₽</span>
              <button 
                onClick={addToCart}
                className="px-12 py-5 bg-brand-black text-white font-black uppercase tracking-widest rounded-2xl hover:scale-105 transition-transform"
              >
                Заказать
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-24 bg-brand-black">
        <div className="max-w-7xl mx-auto px-4">
          <SectionTitle subtitle="Как мы это делаем">Процесс приготовления</SectionTitle>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { img: "https://images.unsplash.com/photo-1594041680534-e8c8cdebd679?auto=format&fit=crop&q=80&w=800", title: "Только парное мясо", text: "Отбираем лучшие куски вручную каждое утро." },
              { img: "https://images.unsplash.com/photo-1551135049-8a33b5883817?auto=format&fit=crop&q=80&w=800", title: "Маринад по-домашнему", text: "Никакой химии, только натуральные специи и время." },
              { img: "https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?auto=format&fit=crop&q=80&w=800", title: "Жарка на углях", text: "Контролируем каждый градус для идеальной прожарки." }
            ].map((step, i) => (
              <div key={i} className="group">
                <div className="h-80 rounded-3xl overflow-hidden mb-6">
                  <img src={step.img} alt={step.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" referrerPolicy="no-referrer" />
                </div>
                <h3 className="text-2xl mb-2">{step.title}</h3>
                <p className="text-brand-beige/60">{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Atmosphere */}
      <section className="py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 flex flex-col lg:flex-row items-center gap-16">
          <div className="flex-1">
            <SectionTitle subtitle="Наш зал">Атмосфера</SectionTitle>
            <p className="text-2xl mb-8 leading-relaxed">
              «Приходи есть шашлык руками! У нас не принято стесняться».
            </p>
            <p className="text-brand-beige/60 mb-12 text-lg">
              Деревянные столы, бумажные скатерти, оранжевый свет и аромат костра. Мы создали место, где еда — это главное событие. Никакого пафоса, только честный вкус.
            </p>
            <div className="flex items-center gap-4">
              <div className="flex -space-x-4">
                {[1,2,3,4].map(i => (
                  <img key={i} src={`https://i.pravatar.cc/100?img=${i+10}`} className="w-12 h-12 rounded-full border-4 border-brand-black" alt="User" />
                ))}
              </div>
              <span className="text-sm font-bold uppercase tracking-widest text-brand-orange">Более 500 гостей каждые выходные</span>
            </div>
          </div>
          <div className="flex-1 grid grid-cols-2 gap-4">
            <img src="https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=600" className="rounded-3xl h-64 w-full object-cover mt-12" alt="Interior" referrerPolicy="no-referrer" />
            <img src="https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&q=80&w=600" className="rounded-3xl h-64 w-full object-cover" alt="Interior" referrerPolicy="no-referrer" />
            <img src="https://images.unsplash.com/photo-1550966841-3ee71011e0e7?auto=format&fit=crop&q=80&w=600" className="rounded-3xl h-64 w-full object-cover -mt-12" alt="Interior" referrerPolicy="no-referrer" />
            <img src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=600" className="rounded-3xl h-64 w-full object-cover" alt="Interior" referrerPolicy="no-referrer" />
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section id="reviews" className="py-24 bg-brand-graphite/50">
        <div className="max-w-7xl mx-auto px-4">
          <SectionTitle subtitle="Что говорят люди">Отзывы</SectionTitle>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {REVIEWS.map((review) => (
              <div key={review.id} className="glass-card p-8 rounded-3xl flex flex-col">
                <div className="flex gap-1 mb-4 text-brand-orange">
                  {[1,2,3,4,5].map(i => <Star key={i} size={14} fill="currentColor" />)}
                </div>
                <p className="text-brand-beige/80 italic mb-6 flex-grow">"{review.text}"</p>
                <div>
                  <p className="font-bold">{review.name}</p>
                  <p className="text-[10px] uppercase tracking-widest text-brand-beige/40">{review.date}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Order Form & Contacts */}
      <section id="contacts" className="py-24">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <SectionTitle subtitle="Свяжитесь с нами">Заказать сейчас</SectionTitle>
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-brand-beige/40">Ваше имя</label>
                    <input type="text" placeholder="Иван" className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-4 focus:border-brand-orange outline-none transition-colors" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-brand-beige/40">Телефон</label>
                    <input type="tel" placeholder="+7 (___) ___-__-__" className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-4 focus:border-brand-orange outline-none transition-colors" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-brand-beige/40">Что желаете?</label>
                  <select className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-4 focus:border-brand-orange outline-none transition-colors appearance-none">
                    <option className="bg-brand-black">Выберите блюдо</option>
                    {MENU_ITEMS.map(item => (
                      <option key={item.id} className="bg-brand-black">{item.name}</option>
                    ))}
                  </select>
                </div>
                <button className="w-full py-5 bg-brand-orange text-white font-black uppercase tracking-widest rounded-xl hover:bg-brand-orange/90 transition-all">
                  Отправить заказ
                </button>
              </form>

              <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 gap-8">
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-brand-orange/10 rounded-xl flex items-center justify-center text-brand-orange shrink-0">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h4 className="text-sm mb-1">Адрес</h4>
                    <p className="text-brand-beige/60 text-sm">ул. Мангальная, 12<br />г. Москва</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-brand-orange/10 rounded-xl flex items-center justify-center text-brand-orange shrink-0">
                    <Clock size={24} />
                  </div>
                  <div>
                    <h4 className="text-sm mb-1">Время работы</h4>
                    <p className="text-brand-beige/60 text-sm">Ежедневно<br />10:00 — 02:00</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="h-[500px] lg:h-auto rounded-[3rem] overflow-hidden glass-card relative">
              <div className="absolute inset-0 bg-brand-orange/10 flex items-center justify-center">
                <div className="text-center p-8">
                  <MapPin size={48} className="text-brand-orange mx-auto mb-4" />
                  <p className="text-xl font-bold mb-4">Здесь жарится лучший шашлык</p>
                  <button className="px-8 py-3 bg-brand-orange rounded-full font-bold uppercase text-xs tracking-widest">Открыть карту</button>
                </div>
              </div>
              {/* Placeholder for real map */}
              <img 
                src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&q=80&w=1000" 
                className="w-full h-full object-cover opacity-30" 
                alt="Map"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-white/5 bg-brand-black">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-12">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-brand-orange rounded flex items-center justify-center">
                <Flame className="text-white" size={18} />
              </div>
              <span className="text-xl font-display font-black tracking-tighter">ШАШЛЫЧНАЯ</span>
            </div>
            
            <div className="flex gap-8 text-xs font-bold uppercase tracking-widest text-brand-beige/40">
              <a href="#" className="hover:text-brand-orange transition-colors">Доставка</a>
              <a href="#" className="hover:text-brand-orange transition-colors">Самовывоз</a>
              <a href="#" className="hover:text-brand-orange transition-colors">Политика</a>
            </div>

            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-brand-orange transition-colors">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-brand-orange transition-colors">
                <Send size={18} />
              </a>
            </div>
          </div>
          
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-[10px] uppercase tracking-[0.2em] text-brand-beige/20">
            <p>© 2026 ШАШЛЫЧНАЯ. ВСЕ ПРАВА ЗАЩИЩЕНЫ.</p>
            <p>СДЕЛАНО С ЛЮБОВЬЮ И ДЫМКОМ</p>
          </div>
        </div>
      </footer>

      {/* Pop-up */}
      <AnimatePresence>
        {showPopup && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="fixed bottom-8 right-8 z-[100] max-w-sm"
          >
            <div className="bg-brand-orange p-8 rounded-[2rem] shadow-2xl relative overflow-hidden group">
              <button 
                onClick={() => setShowPopup(false)}
                className="absolute top-4 right-4 text-white/50 hover:text-white"
              >
                <X size={20} />
              </button>
              <div className="relative z-10">
                <h4 className="text-2xl mb-2 leading-tight">ХОЧЕШЬ СКИДКУ 10%?</h4>
                <p className="text-sm mb-6 opacity-90 font-medium">Оставь почку (шутка, просто телефон) и получи промокод на первый заказ!</p>
                <div className="flex gap-2">
                  <input type="text" placeholder="Телефон" className="flex-grow bg-brand-black/20 border border-white/20 rounded-xl px-4 py-3 text-sm outline-none focus:border-white transition-colors" />
                  <button className="bg-brand-black text-white px-4 rounded-xl hover:scale-105 transition-transform">
                    <ChevronRight size={20} />
                  </button>
                </div>
              </div>
              <div className="absolute -bottom-4 -right-4 opacity-10 group-hover:scale-110 transition-transform duration-500">
                <Flame size={120} />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
