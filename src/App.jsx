import React, { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Sun, 
  Moon, 
  MapPin, 
  Clock, 
  Calendar, 
  Users, 
  Coffee, 
  GlassWater, 
  Volume2, 
  VolumeX, 
  ChevronRight, 
  Sparkles,
  ArrowRight,
  CheckCircle,
  Menu,
  X
} from 'lucide-react'

// Local Cinematic Video Assets in public folder
const VIDEO_ASSETS = {
  day: "/hero-day.mp4",
  night: "/hero-night.mp4"
}

// Background sound loops (subtle rain drizzle & vinyl crackle)
const AMBIENT_AUDIO_URL = "https://www.musicforeverysoul.com/Downloads/Soundscapes/Heavy%20Rain.mp3"

export default function App() {
  const [isNight, setIsNight] = useState(true)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isReserveModalOpen, setIsReserveModalOpen] = useState(false)
  const [isAudioPlaying, setIsAudioPlaying] = useState(false)
  const [reservationSuccess, setReservationSuccess] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  // Booking Form State
  const [bookingForm, setBookingForm] = useState({
    date: "",
    time: "",
    guests: "2 guests",
    ambience: "Rain-kissed Window",
    name: "",
    email: "",
    notes: ""
  })

  const audioRef = useRef(null)
  
  // Video element references for Day/Night controls
  const dayVideoRef = useRef(null)
  const nightVideoRef = useRef(null)

  // Always play both videos continuously to keep their frames warm and transitions seamless.
  // Swapping modes will only change CSS opacity, avoiding decoder waking lag completely.
  useEffect(() => {
    const playVideos = () => {
      if (dayVideoRef.current && dayVideoRef.current.paused) {
        dayVideoRef.current.play().catch(() => {});
      }
      if (nightVideoRef.current && nightVideoRef.current.paused) {
        nightVideoRef.current.play().catch(() => {});
      }
    };

    // Play on mount
    playVideos();

    // Trigger play on first interaction to bypass strict autoplay policies
    const handleInteraction = () => {
      playVideos();
      window.removeEventListener('click', handleInteraction);
      window.removeEventListener('touchstart', handleInteraction);
      window.removeEventListener('keydown', handleInteraction);
    };

    window.addEventListener('click', handleInteraction);
    window.addEventListener('touchstart', handleInteraction);
    window.addEventListener('keydown', handleInteraction);

    return () => {
      window.removeEventListener('click', handleInteraction);
      window.removeEventListener('touchstart', handleInteraction);
      window.removeEventListener('keydown', handleInteraction);
    };
  }, []);

  // Handle Navbar styling on scroll
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true)
      } else {
        setScrolled(false)
      }
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Audio Player Toggle
  const toggleAudio = () => {
    if (!audioRef.current) {
      audioRef.current = new Audio(AMBIENT_AUDIO_URL)
      audioRef.current.loop = true
      audioRef.current.volume = 0.15
    }
    
    if (isAudioPlaying) {
      audioRef.current.pause()
    } else {
      audioRef.current.play().catch(e => console.log("Audio play blocked by browser policies", e))
    }
    setIsAudioPlaying(!isAudioPlaying)
  }

  // Handle Form Submission
  const handleBookingSubmit = (e) => {
    e.preventDefault()
    setReservationSuccess(true)
    setTimeout(() => {
      setIsReserveModalOpen(false)
      setReservationSuccess(false)
      setBookingForm({
        date: "",
        time: "",
        guests: "2 guests",
        ambience: "Rain-kissed Window",
        name: "",
        email: "",
        notes: ""
      })
    }, 2500)
  }

  // Luxury Curated Menu Data
  const MENU_DATA = {
    day: {
      category: "Daylight Selections (08:00 AM - 04:00 PM)",
      description: "Artisanal roasts, cold-pressed elixirs, and sensory morning pastries crafted in-house daily.",
      items: [
        { name: "Single-Origin Shakerato", price: "$9.50", desc: "Double shot espresso shaken over premium ice with house-infused orange blossom syrup." },
        { name: "Pistachio & Cardamom Croissant", price: "$8.00", desc: "Twice-baked flaky butter pastry filled with rich Sicilian pistachio cream and hints of cardamon." },
        { name: "The Kyoto Cold Drip", price: "$11.00", desc: "Slow-brewed over 12 hours through Kyoto-style glass towers, displaying vibrant notes of dark chocolate and jasmine." },
        { name: "Smoked Salmon & Burrata Tartine", price: "$22.00", desc: "Toasted wild yeast sourdough, hand-stretched burrata, premium smoked Atlantic salmon, caper berries, and fresh dill." },
        { name: "Rosemary Infused Honey Latte", price: "$9.00", desc: "Velvety steamed oat milk, local raw honey, organic espresso infused with fresh garden rosemary." },
        { name: "Saffron Benedict", price: "$24.00", desc: "Poached pasture eggs on toasted brioche, wilted organic spinach, saffron-infused light hollandaise." }
      ]
    },
    night: {
      category: "Nightfall Indulgences (05:00 PM - 02:00 AM)",
      description: "Atmospheric mixology, velvet-textured plates, and rich, sensory desserts designed for quiet dialogue.",
      items: [
        { name: "Nocturne Smoked Old Fashioned", price: "$24.00", desc: "Rare reserve bourbon, dark walnut bitters, demarara sugar, smoked tableside with cherrywood block shavings." },
        { name: "Lavender Dream Sour", price: "$22.00", desc: "Artisanal dry gin, fresh lavender extract, fresh lemon juice, organic egg white foam, finished with edible gold leaf." },
        { name: "Rain-Kissed Window Truffle Tartine", price: "$28.00", desc: "Sautéed wild chanterelles, fresh shaved black summer truffles, double-cream brie melt, on artisanal walnut sourdough." },
        { name: "The Velvet Cellar Charcuterie", price: "$36.00", desc: "Curated selection of aged Iberico ham, heritage cheeses, honeycomb, rain-infused fig jam, and toasted crackers." },
        { name: "Midnight Espresso Stout Cake", price: "$16.00", desc: "Decadent dark chocolate cake baked with stout beer and espresso layers, layered with rich salted espresso buttercream." },
        { name: "Oaxaca Dusk Mezcalita", price: "$23.00", desc: "Smoked mezcal, fresh squeezed lime juice, organic agave nectar, activated charcoal rim, dried blood orange wheel." }
      ]
    }
  }

  // Interactive Atmosphere Cards
  const ATMOSPHERE_STATIONS = [
    {
      title: "The Coffee Vault",
      subtitle: "Daylight Sanctuary",
      desc: "Warm brass fixtures, hand-milled walnut bars, and the rich aroma of rare single-origin beans. Designed for quiet morning work, soft light reading, and premium pours.",
      image: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80&w=1200",
      activeMode: "day"
    },
    {
      title: "The Velvet Cellar",
      subtitle: "Evening Shadowland",
      desc: "Plush emerald velvet alcoves, low-voltage amber filament lighting, and rain tapping against tall custom sound-dampened glass arches. Designed for intimate midnight confessions.",
      image: "https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&q=80&w=1200",
      activeMode: "night"
    },
    {
      title: "The Brass Counter",
      subtitle: "Mixology & Craft",
      desc: "Where liquid art takes form. Watch our master mixologists smoke glassware, infuse syrups, and hand-cut pristine crystal-clear ice blocks beneath glowing amber drop lights.",
      image: "https://images.unsplash.com/photo-1574096079513-d8259312b785?auto=format&fit=crop&q=80&w=1200",
      activeMode: "night"
    }
  ]

  return (
    <div className={`relative min-h-screen transition-colors duration-1000 ${isNight ? 'bg-[#0A0A0C] text-[#F4EFEA]' : 'bg-[#FAF8F5] text-[#1E1E24]'}`}>
      {/* Subtle Grain Texture */}
      <div className="noise-overlay" />

      {/* Floating Mood Ambient Spotlights */}
      <div className="absolute top-0 left-0 w-full overflow-hidden pointer-events-none h-[120vh]">
        <div 
          className="amber-glow-spot transition-all duration-1000"
          style={{
            top: '10%',
            left: isNight ? '10%' : '5%',
            width: isNight ? '600px' : '300px',
            height: isNight ? '600px' : '300px',
            opacity: isNight ? 0.8 : 0.2
          }}
        />
        <div 
          className="amber-glow-spot transition-all duration-1000"
          style={{
            bottom: '20%',
            right: isNight ? '5%' : '15%',
            width: isNight ? '800px' : '400px',
            height: isNight ? '800px' : '400px',
            opacity: isNight ? 0.75 : 0.15,
            background: 'radial-gradient(circle, rgba(212, 175, 55, 0.1) 0%, rgba(212, 175, 55, 0) 70%)'
          }}
        />
      </div>

      {/* Premium Liquid-Glass Navbar */}
      <motion.nav 
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-6 left-1/2 -translate-x-1/2 w-[92%] max-w-6xl z-50 rounded-full transition-all duration-500 ${
          scrolled ? 'py-3 px-6 shadow-xl' : 'py-4.5 px-8 shadow-md'
        } ${
          isNight ? 'liquid-glass-night' : 'liquid-glass-day'
        }`}
      >
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a 
            href="#" 
            className="flex items-center gap-2 group font-serif tracking-[0.2em] text-xl font-bold uppercase transition-colors duration-300"
            style={{ color: isNight ? '#F4EFEA' : '#0A0A0C' }}
          >
            <span className="relative overflow-hidden block">
              <span className="block transition-transform duration-500 group-hover:-translate-y-full">Nocturne</span>
              <span className={`absolute top-0 left-0 block transition-transform duration-500 translate-y-full group-hover:translate-y-0 ${
                isNight ? 'text-[#E5A93C]' : 'text-[#B48225]'
              }`}>Nocturne</span>
            </span>
          </a>

          {/* Centered Desktop Navigation */}
          <div className={`hidden md:flex items-center gap-8 text-xs font-medium uppercase tracking-[0.25em] ${
            isNight ? 'text-white/80' : 'text-[#0A0A0C]/80'
          }`}>
            {["Menu", "Atmosphere", "Story", "Location"].map((item) => (
              <a 
                key={item}
                href={`#${item.toLowerCase()}`}
                className="relative py-2 group overflow-hidden opacity-85 hover:opacity-100 transition-opacity duration-300"
              >
                <span>{item}</span>
                <span className={`absolute bottom-0 left-0 w-full h-[1px] transform scale-x-0 origin-left transition-transform duration-500 group-hover:scale-x-100 ${
                  isNight ? 'bg-[#E5A93C]' : 'bg-[#B48225]'
                }`} />
              </a>
            ))}
          </div>

          {/* Right Side Options */}
          <div className="flex items-center gap-4">
            {/* Ambient Sound Controller */}
            <button 
              id="sound-control-btn"
              onClick={toggleAudio}
              className={`p-2 rounded-full border transition-all duration-300 hidden sm:flex items-center justify-center ${
                isNight 
                  ? 'border-white/10 hover:bg-white/5 text-white/70 hover:text-white' 
                  : 'border-black/10 hover:bg-black/5 text-[#0A0A0C]/70 hover:text-black'
              }`}
              title="Toggle sensory ambience sound"
            >
              {isAudioPlaying ? <Volume2 size={16} className="animate-pulse" /> : <VolumeX size={16} />}
            </button>

            {/* CTA Button */}
            <button 
              id="reserve-nav-btn"
              onClick={() => setIsReserveModalOpen(true)}
              className={`relative px-5 py-2.5 rounded-full overflow-hidden text-xs font-semibold uppercase tracking-wider group transition-all duration-300 border border-transparent shadow-lg shadow-black/10 ${
                isNight 
                  ? 'bg-[#E5A93C] text-black hover:bg-white' 
                  : 'bg-[#0A0A0C] text-[#F4EFEA] hover:bg-[#B48225] hover:text-black'
              }`}
            >
              <span className="relative z-10 flex items-center gap-1.5">
                Reserve <Sparkles size={12} />
              </span>
            </button>

            {/* Mobile Hamburger */}
            <button 
              id="mobile-menu-btn"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className={`md:hidden p-2 rounded-full hover:bg-white/10 transition-colors ${
                isNight ? 'text-white hover:bg-white/10' : 'text-[#0A0A0C] hover:bg-black/5'
              }`}
            >
              {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Drawer menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-x-4 top-24 z-40 liquid-glass rounded-3xl p-8 flex flex-col gap-6 md:hidden"
          >
            <div className="flex flex-col gap-4 text-center font-serif text-xl tracking-wider">
              {["Menu", "Atmosphere", "Story", "Location"].map((item) => (
                <a 
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  onClick={() => setIsMenuOpen(false)}
                  className="py-2 hover:text-[#E5A93C] transition-colors"
                >
                  {item}
                </a>
              ))}
            </div>
            <hr className="border-white/10" />
            <button 
              onClick={() => {
                setIsMenuOpen(false)
                setIsReserveModalOpen(true)
              }}
              className="w-full py-4 rounded-full bg-[#E5A93C] text-black font-semibold uppercase text-xs tracking-widest text-center shadow-lg"
            >
              Reserve a Table
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Cinematic Hero Section */}
      <section className="relative h-screen w-full flex items-end justify-start overflow-hidden">
        {/* Background Videos with Smooth Opacity Cross-Fade */}
        <div className="absolute inset-0 w-full h-full object-cover pointer-events-none select-none z-0 bg-[#0A0A0C]">
          {/* Day Video Player */}
          <video
            ref={dayVideoRef}
            src={VIDEO_ASSETS.day}
            muted
            loop
            autoPlay
            playsInline
            preload="auto"
            style={{ 
              opacity: !isNight ? 1 : 0.002, 
              pointerEvents: !isNight ? 'auto' : 'none' 
            }}
            className="absolute inset-0 w-full h-full object-cover scale-102 transition-opacity duration-[1500ms] ease-in-out"
          />
          {/* Night Video Player */}
          <video
            ref={nightVideoRef}
            src={VIDEO_ASSETS.night}
            muted
            loop
            autoPlay
            playsInline
            preload="auto"
            style={{ 
              opacity: isNight ? 1 : 0.002, 
              pointerEvents: isNight ? 'auto' : 'none' 
            }}
            className="absolute inset-0 w-full h-full object-cover scale-102 transition-opacity duration-[1500ms] ease-in-out"
          />
        </div>

        {/* Minimal Gradient Overlay for Perfect Contrast - Not Heavy, Perfectly Blended */}
        <div className={`absolute inset-0 z-1 pointer-events-none transition-all duration-[1500ms] ease-in-out ${
          isNight 
            ? 'bg-gradient-to-t from-[#0A0A0C] via-black/25 to-[#0A0A0C]/35 lg:bg-gradient-to-r lg:from-black/60 lg:via-transparent lg:to-transparent' 
            : 'bg-gradient-to-t from-[#FAF8F5]/85 via-[#FAF8F5]/35 to-transparent lg:bg-gradient-to-r lg:from-[#FAF8F5]/90 lg:via-[#FAF8F5]/45 lg:to-transparent'
        }`} />

        {/* Soft blur gradient at bottom of hero */}
        <div className="absolute bottom-0 left-0 w-full h-32 backdrop-blur-[2px] pointer-events-none z-10" />

        {/* Hero Content (Positioned lower-left for high editorial style) */}
        <div className="container mx-auto px-6 sm:px-12 md:px-20 pb-20 sm:pb-28 relative z-20 w-full max-w-7xl">
          <div className="max-w-2xl text-left">
            {/* Tagline / Subtitle */}
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="flex items-center gap-2 mb-4"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#E5A93C]" />
              <span className={`font-sans text-[10px] sm:text-xs uppercase tracking-[0.3em] font-medium transition-colors duration-1000 ${
                isNight ? 'text-white/80' : 'text-[#0A0A0C]/80'
              }`}>
                {isNight ? "Whiskey, Jazz & Shadows" : "Artisanal Coffee & Daylight Solitude"}
              </span>
            </motion.div>

            {/* Headline */}
            <h1 className={`font-serif text-5xl sm:text-6xl md:text-7xl font-light tracking-tight leading-[1.08] mb-6 transition-colors duration-1000 ${
              isNight ? 'text-[#F4EFEA]' : 'text-[#0A0A0C]'
            }`}>
              <motion.span 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.0, delay: 0.4 }}
                className="block"
              >
                {isNight ? "Evenings" : "Mornings"}
              </motion.span>
              <motion.span 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.0, delay: 0.6 }}
                className={`block italic font-normal transition-colors duration-1000 ${
                  isNight ? 'text-[#E5A93C]' : 'text-[#D4AF37]'
                }`}
              >
                {isNight ? "Made Softer." : "Made Still."}
              </motion.span>
            </h1>

            {/* Subheadline */}
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.0, delay: 0.8 }}
              className={`font-sans text-sm sm:text-base md:text-lg font-light leading-relaxed mb-8 max-w-lg transition-colors duration-1000 ${
                isNight ? 'text-[#F4EFEA]/80' : 'text-[#0A0A0C]/80'
              }`}
            >
              {isNight 
                ? "Seasonal plates, warm light, and quiet conversations in the heart of the city." 
                : "Artisanal roasts, sunlit alcoves, and quiet spaces crafted for deep focus."}
            </motion.p>

            {/* CTA Elements */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.0, delay: 1.0 }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 sm:gap-6"
            >
              <button 
                id="hero-reserve-btn"
                onClick={() => setIsReserveModalOpen(true)}
                className={`px-8 py-4 rounded-full font-semibold text-xs uppercase tracking-widest transition-all duration-300 shadow-xl flex items-center justify-center gap-2 group ${
                  isNight 
                    ? 'bg-white text-black hover:bg-[#E5A93C] hover:text-black' 
                    : 'bg-[#0A0A0C] text-[#F4EFEA] hover:bg-[#E5A93C] hover:text-black'
                }`}
              >
                Reserve a Table
                <ArrowRight size={14} className="transform transition-transform duration-300 group-hover:translate-x-1" />
              </button>

              <a 
                href="#menu" 
                className={`px-6 py-4 rounded-full font-semibold text-xs uppercase tracking-widest transition-all duration-300 flex items-center justify-center gap-2 border ${
                  isNight 
                    ? 'border-white/20 text-white hover:border-white/60 hover:bg-white/5' 
                    : 'border-black/20 text-[#0A0A0C] hover:border-black/60 hover:bg-black/5'
                }`}
              >
                Explore Curated Menu
              </a>
            </motion.div>
          </div>
        </div>

        {/* Floating Day/Night Sensory Toggle Button */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2"
        >
          <button 
            id="day-night-toggle"
            onClick={() => setIsNight(!isNight)}
            className={`flex items-center gap-3 py-2.5 px-5 rounded-full text-xs font-semibold tracking-wider shadow-lg transition-all duration-500 group active:scale-95 border ${
              isNight
                ? 'liquid-glass border-white/10 hover:border-[#E5A93C] text-white'
                : 'liquid-glass-day border-black/10 hover:border-[#E5A93C] text-[#0A0A0C]'
            }`}
            title="Toggle Day/Night Mood of the Lounge"
          >
            <span className="relative flex h-2 w-2 items-center justify-center">
              <span className={`absolute inline-flex h-full w-full animate-ping rounded-full opacity-75 ${isNight ? 'bg-[#E5A93C]' : 'bg-[#D4AF37]'}`}></span>
              <span className={`relative inline-flex h-2 w-2 rounded-full ${isNight ? 'bg-[#E5A93C]' : 'bg-[#D4AF37]'}`}></span>
            </span>
            <div className="flex items-center gap-1.5">
              {isNight ? (
                <>
                  <Sun size={14} className="text-[#E5A93C] group-hover:rotate-45 transition-transform duration-700" />
                  <span className="uppercase text-[10px] tracking-widest">Shift to Daylight</span>
                </>
              ) : (
                <>
                  <Moon size={14} className="text-[#D4AF37] group-hover:-translate-x-0.5 transition-transform duration-500" />
                  <span className="uppercase text-[10px] tracking-widest">Shift to Nightfall</span>
                </>
              )}
            </div>
          </button>
          <span className={`text-[9px] uppercase tracking-[0.2em] opacity-40 font-semibold transition-colors duration-1000 ${
            isNight ? 'text-white' : 'text-[#0A0A0C]'
          }`}>Press to change ambience</span>
        </motion.div>

        {/* Ambient audio status for mobile/desktop bottom right */}
        <div className={`absolute bottom-8 right-8 z-20 hidden sm:flex items-center gap-2 text-[9px] tracking-widest uppercase transition-colors duration-1000 ${
          isNight ? 'text-white/50' : 'text-[#0A0A0C]/50'
        }`}>
          <span>Rain Soundscape</span>
          <span className={`w-1.5 h-1.5 rounded-full ${isAudioPlaying ? 'bg-green-500 animate-pulse' : 'bg-white/20'}`} />
        </div>
      </section>

      {/* Brand Concept Story Section */}
      <section id="story" className="py-24 sm:py-32 relative overflow-hidden">
        <div className="container mx-auto px-6 sm:px-12 md:px-20 max-w-7xl relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            
            {/* Story Visuals */}
            <div className="lg:col-span-6 relative">
              <div className={`absolute -top-10 -left-10 w-40 h-40 rounded-full filter blur-3xl pointer-events-none transition-all duration-1000 ${
                isNight ? 'bg-[#E5A93C]/5' : 'bg-[#D4AF37]/10'
              }`} />
              <div className={`absolute -bottom-10 -right-10 w-40 h-40 rounded-full filter blur-3xl pointer-events-none transition-all duration-1000 ${
                isNight ? 'bg-[#E5A93C]/5' : 'bg-[#D4AF37]/10'
              }`} />
              
              <div className={`relative overflow-hidden rounded-3xl border shadow-2xl transition-all duration-1000 ${
                isNight ? 'border-white/10' : 'border-black/5'
              }`}>
                <motion.div 
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                  className="aspect-[4/5] bg-neutral-900"
                >
                  <img 
                    src={isNight 
                      ? "https://images.unsplash.com/photo-1543007630-9710e4a00a20?auto=format&fit=crop&q=80&w=1000" // Cozy lounge aesthetic
                      : "https://images.unsplash.com/photo-1498804103079-a6351b050096?auto=format&fit=crop&q=80&w=1000" // Sunlit chic cafe
                    } 
                    alt="Nocturne Ambience"
                    className="w-full h-full object-cover brightness-95 filter transition-all duration-1000"
                  />
                </motion.div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
                
                {/* Floating Glass Stamp */}
                <div className={`absolute bottom-6 left-6 p-5 rounded-2xl max-w-xs transition-all duration-1000 ${
                  isNight ? 'liquid-glass' : 'liquid-glass-day'
                }`}>
                  <p className={`font-serif italic text-base transition-colors duration-1000 ${isNight ? 'text-white' : 'text-[#0A0A0C]'}`}>
                    {isNight 
                      ? '"Warm lights, thick rain, cold gin, and absolute stillness."'
                      : '"Golden rays, rich espresso, turning pages, and quiet focus."'}
                  </p>
                  <span className={`block mt-2 font-sans text-[9px] uppercase tracking-widest font-semibold transition-colors duration-1000 ${
                    isNight ? 'text-[#E5A93C]' : 'text-[#B48225]'
                  }`}>— Nocturne Ethos</span>
                </div>
              </div>
            </div>

            {/* Story Text */}
            <div className="lg:col-span-6 text-left">
              <span className={`font-sans text-[10px] uppercase tracking-[0.3em] font-semibold transition-colors duration-1000 ${
                isNight ? 'text-[#E5A93C]' : 'text-[#B48225]'
              }`}>The Philosophy</span>
              <h2 className={`font-serif text-4xl sm:text-5xl font-light tracking-tight leading-tight mt-3 mb-6 transition-colors duration-1000 ${
                isNight ? 'text-[#F4EFEA]' : 'text-[#0A0A0C]'
              }`}>
                A sanctuary for those who appreciate the <span className={`italic font-normal transition-colors duration-1000 ${
                  isNight ? 'text-[#E5A93C]' : 'text-[#B48225]'
                }`}>quiet hours</span>.
              </h2>
              <div className={`space-y-6 font-sans text-sm sm:text-base font-light leading-relaxed transition-colors duration-1000 ${
                isNight ? 'text-white/70' : 'text-[#0A0A0C]/70'
              }`}>
                <p>
                  Nocturne was conceived as a duality. When the city wakes, we are a sun-kissed pavilion of precision roasts, flaky laminated doughs, and calm morning sunlight. Here, the hum of typewriters and gentle page turns create an inspiring morning ritual.
                </p>
                <p>
                  As the sun dips behind the high rises, the atmosphere deepens. The lights fade to an amber filament glow, and our cocktail lab takes over. Our master mixologists currate complex, smoke-infused cocktails, and lay down plates of delicate nocturnal bites.
                </p>
                <p>
                  We believe in premium spacing. No crowded tables, no screaming audio, no rushing waiters. Every booth is an isolated bubble of serene luxury, crafted specifically for long, quiet conversations.
                </p>
              </div>

              {/* Stats / Accolades */}
              <div className={`grid grid-cols-3 gap-6 pt-10 border-t mt-10 transition-colors duration-1000 ${
                isNight ? 'border-white/10' : 'border-black/10'
              }`}>
                <div>
                  <span className={`block font-serif text-3xl transition-colors duration-1000 ${
                    isNight ? 'text-[#E5A93C]' : 'text-[#B48225]'
                  }`}>08 AM</span>
                  <span className={`text-[10px] uppercase tracking-widest font-semibold transition-colors duration-1000 ${
                    isNight ? 'text-white/60' : 'text-[#0A0A0C]/60'
                  }`}>Morning Pour</span>
                </div>
                <div>
                  <span className={`block font-serif text-3xl transition-colors duration-1000 ${
                    isNight ? 'text-[#E5A93C]' : 'text-[#B48225]'
                  }`}>02 AM</span>
                  <span className={`text-[10px] uppercase tracking-widest font-semibold transition-colors duration-1000 ${
                    isNight ? 'text-white/60' : 'text-[#0A0A0C]/60'
                  }`}>Midnight Bell</span>
                </div>
                <div>
                  <span className={`block font-serif text-3xl transition-colors duration-1000 ${
                    isNight ? 'text-[#E5A93C]' : 'text-[#B48225]'
                  }`}>4.9★</span>
                  <span className={`text-[10px] uppercase tracking-widest font-semibold transition-colors duration-1000 ${
                    isNight ? 'text-white/60' : 'text-[#0A0A0C]/60'
                  }`}>Awwward Vibe</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Premium Curated Menu Section */}
      <section id="menu" className="py-24 sm:py-32 relative">
        {/* Soft blur bottom gradient background */}
        <div className="absolute -bottom-20 left-1/2 -translate-x-1/2 w-4/5 h-[300px] rounded-full bg-[#E5A93C]/5 filter blur-[120px] pointer-events-none" />

        <div className="container mx-auto px-6 sm:px-12 md:px-20 max-w-7xl relative z-10">
          
          {/* Header */}
          <div className="max-w-3xl mx-auto text-center mb-16">
            <span className={`font-sans text-[10px] uppercase tracking-[0.3em] font-semibold transition-colors duration-1000 ${
              isNight ? 'text-[#E5A93C]' : 'text-[#B48225]'
            }`}>Sensory Tastings</span>
            <h2 className="font-serif text-4xl sm:text-5xl font-light mt-3 mb-4">Curated Taste Profiles</h2>
            <p className={`font-sans text-sm sm:text-base font-light max-w-xl mx-auto transition-colors duration-1000 ${
              isNight ? 'text-white/60' : 'text-[#0A0A0C]/60'
            }`}>
              Our menu adapts dynamically with the sky. Toggle the switch above to preview our daytime café creations vs evening lounge mixology.
            </p>

            {/* Menu Manual Filter Switch */}
            <div className="flex justify-center items-center gap-3 mt-8">
              <button 
                id="menu-day-btn"
                onClick={() => setIsNight(false)}
                className={`flex items-center gap-2 py-2 px-5 rounded-full text-xs tracking-wider transition-all duration-300 font-semibold ${
                  !isNight 
                    ? 'bg-[#E5A93C] text-black shadow-md' 
                    : (isNight 
                        ? 'bg-white/5 text-white/60 hover:text-white border border-white/5' 
                        : 'bg-black/5 text-black/60 hover:text-black border border-black/5')
                }`}
              >
                <Coffee size={14} /> Cafe (Day)
              </button>
              <button 
                id="menu-night-btn"
                onClick={() => setIsNight(true)}
                className={`flex items-center gap-2 py-2 px-5 rounded-full text-xs tracking-wider transition-all duration-300 font-semibold ${
                  isNight 
                    ? 'bg-[#E5A93C] text-black shadow-md' 
                    : (!isNight 
                        ? 'bg-black/5 text-black/60 hover:text-black border border-black/5' 
                        : 'bg-white/5 text-white/60 hover:text-white border border-white/5')
                }`}
              >
                <GlassWater size={14} /> Lounge (Night)
              </button>
            </div>
          </div>

          {/* Dynamic Content Loader */}
          <AnimatePresence mode="wait">
            <motion.div
              key={isNight ? "night-menu-container" : "day-menu-container"}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className={`rounded-[32px] p-8 sm:p-12 md:p-16 max-w-5xl mx-auto shadow-2xl relative overflow-hidden transition-all duration-1000 ${
                isNight ? 'glass-card' : 'glass-card-day'
              }`}
            >
              {/* Category Header */}
              <div className={`border-b pb-8 mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6 text-left transition-colors duration-1000 ${
                isNight ? 'border-white/10' : 'border-black/10'
              }`}>
                <div>
                  <h3 className={`font-serif text-2xl sm:text-3xl font-light transition-colors duration-1000 ${
                    isNight ? 'text-[#E5A93C]' : 'text-[#B48225]'
                  }`}>
                    {isNight ? MENU_DATA.night.category : MENU_DATA.day.category}
                  </h3>
                  <p className={`font-sans text-xs sm:text-sm font-light mt-2 max-w-xl transition-colors duration-1000 ${
                    isNight ? 'text-white/60' : 'text-[#0A0A0C]/60'
                  }`}>
                    {isNight ? MENU_DATA.night.description : MENU_DATA.day.description}
                  </p>
                </div>
                <div className={`text-[10px] uppercase tracking-widest font-semibold border py-1.5 px-4 rounded-full self-start md:self-auto transition-all duration-1000 ${
                  isNight ? 'border-[#E5A93C]/20 bg-[#E5A93C]/5 text-[#E5A93C]' : 'border-[#B48225]/25 bg-[#B48225]/5 text-[#B48225]'
                }`}>
                  Adapts Daily
                </div>
              </div>

              {/* Menu Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10 text-left">
                {(isNight ? MENU_DATA.night.items : MENU_DATA.day.items).map((item, idx) => (
                  <motion.div 
                    key={item.name}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: idx * 0.05 }}
                    className="group"
                  >
                    <div className="flex justify-between items-baseline gap-4 mb-2">
                      <h4 className={`font-serif text-lg sm:text-xl font-medium transition-colors duration-300 ${
                        isNight ? 'text-white group-hover:text-[#E5A93C]' : 'text-[#0A0A0C] group-hover:text-[#B48225]'
                      }`}>
                        {item.name}
                      </h4>
                      <span className={`w-auto h-[1px] flex-grow mx-2 border-dashed border-t transition-colors duration-300 ${
                        isNight ? 'border-white/10 group-hover:border-[#E5A93C]/30' : 'border-black/10 group-hover:border-[#B48225]/30'
                      }`} />
                      <span className={`font-serif text-lg font-semibold transition-colors duration-1000 ${
                        isNight ? 'text-[#E5A93C]' : 'text-[#B48225]'
                      }`}>{item.price}</span>
                    </div>
                    <p className={`font-sans text-xs sm:text-sm font-light leading-relaxed group-hover:text-opacity-80 transition-colors duration-300 ${
                      isNight ? 'text-white/50 group-hover:text-white/70' : 'text-[#0A0A0C]/50 group-hover:text-[#0A0A0C]/70'
                    }`}>
                      {item.desc}
                    </p>
                  </motion.div>
                ))}
              </div>

              {/* Bottom Reservation Reminder */}
              <div className={`border-t pt-10 mt-12 flex flex-col sm:flex-row items-center justify-between gap-6 text-left transition-colors duration-1000 ${
                isNight ? 'border-white/10' : 'border-black/10'
              }`}>
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 transition-colors duration-1000 ${
                    isNight ? 'bg-[#E5A93C]/10 text-[#E5A93C]' : 'bg-[#B48225]/10 text-[#B48225]'
                  }`}>
                    <Clock size={16} />
                  </div>
                  <div>
                    <span className={`block text-xs uppercase tracking-widest font-semibold transition-colors duration-1000 ${
                      isNight ? 'text-white/40' : 'text-[#0A0A0C]/40'
                    }`}>Seating Capacity</span>
                    <span className={`block text-xs sm:text-sm font-light transition-colors duration-1000 ${
                      isNight ? 'text-white/70' : 'text-[#0A0A0C]/70'
                    }`}>Highly limited tables. We advise booking 3 days prior.</span>
                  </div>
                </div>
                <button 
                  onClick={() => setIsReserveModalOpen(true)}
                  className={`px-6 py-3 rounded-full font-semibold text-xs uppercase tracking-widest transition-all duration-300 flex items-center gap-1.5 shadow-lg ${
                    isNight 
                      ? 'bg-[#E5A93C] text-black hover:bg-white hover:text-black' 
                      : 'bg-[#0A0A0C] text-[#F4EFEA] hover:bg-[#E5A93C] hover:text-black'
                  }`}
                >
                  Reserve Table <ChevronRight size={14} />
                </button>
              </div>
            </motion.div>
          </AnimatePresence>

        </div>
      </section>

      {/* Atmospheric Space Station / Parallax Cards */}
      <section id="atmosphere" className={`py-24 sm:py-32 relative overflow-hidden transition-colors duration-1000 ${
        isNight ? 'bg-black/40' : 'bg-black/[0.02]'
      }`}>
        <div className="container mx-auto px-6 sm:px-12 md:px-20 max-w-7xl relative z-10">
          
          <div className="max-w-3xl mx-auto text-center mb-16">
            <span className={`font-sans text-[10px] uppercase tracking-[0.3em] font-semibold transition-colors duration-1000 ${
              isNight ? 'text-[#E5A93C]' : 'text-[#B48225]'
            }`}>The Space</span>
            <h2 className="font-serif text-4xl sm:text-5xl font-light mt-3">Sensory Atmospheres</h2>
            <p className={`font-sans text-xs sm:text-sm font-light mt-3 max-w-md mx-auto transition-colors duration-1000 ${
              isNight ? 'text-white/50' : 'text-[#0A0A0C]/50'
            }`}>
              Every detail is calibrated to evoke stillness—low-lux glowing lights, soft textured walls, and sound-engineered acoustic vaults.
            </p>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {ATMOSPHERE_STATIONS.map((station, index) => (
              <motion.div
                key={station.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, delay: index * 0.15 }}
                className={`rounded-3xl overflow-hidden shadow-xl flex flex-col h-full group transition-all duration-1000 ${
                  isNight ? 'glass-card' : 'glass-card-day'
                }`}
              >
                {/* Image Container with slow zoom */}
                <div className="aspect-[4/3] overflow-hidden relative">
                  <img 
                    src={station.image} 
                    alt={station.title} 
                    className="w-full h-full object-cover transition-transform duration-[2s] ease-out group-hover:scale-108"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent pointer-events-none" />
                  <span className={`absolute bottom-4 left-4 font-sans text-[9px] uppercase tracking-[0.25em] font-semibold py-1 px-3.5 rounded-full border backdrop-blur-md transition-all duration-1000 ${
                    isNight 
                      ? 'text-[#E5A93C] bg-black/40 border-white/5' 
                      : 'text-[#B48225] bg-white/60 border-black/5'
                  }`}>
                    {station.subtitle}
                  </span>
                </div>

                {/* Text Content */}
                <div className="p-6 sm:p-8 flex flex-col justify-between flex-grow text-left">
                  <div>
                    <h3 className={`font-serif text-xl sm:text-2xl font-semibold mb-3 transition-colors duration-300 ${
                      isNight ? 'text-white group-hover:text-[#E5A93C]' : 'text-[#0A0A0C] group-hover:text-[#B48225]'
                    }`}>
                      {station.title}
                    </h3>
                    <p className={`font-sans text-xs sm:text-sm font-light leading-relaxed mb-6 transition-colors duration-1000 ${
                      isNight ? 'text-white/60' : 'text-[#0A0A0C]/60'
                    }`}>
                      {station.desc}
                    </p>
                  </div>
                  <button 
                    onClick={() => setIsReserveModalOpen(true)}
                    className={`text-[10px] uppercase tracking-widest font-bold flex items-center gap-1.5 transition-colors duration-300 w-fit self-start ${
                      isNight 
                        ? 'text-[#E5A93C] hover:text-white' 
                        : 'text-[#B48225] hover:text-[#0A0A0C]'
                    }`}
                  >
                    View Ambience Seating <ArrowRight size={12} className="transform transition-transform duration-300 group-hover:translate-x-1" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* Details & Location Section */}
      <section id="location" className="py-24 sm:py-32 relative">
        <div className="container mx-auto px-6 sm:px-12 md:px-20 max-w-7xl relative z-10">
          
          <div className={`rounded-[32px] overflow-hidden shadow-2xl transition-all duration-1000 ${
            isNight ? 'glass-card' : 'glass-card-day'
          }`}>
            <div className="grid grid-cols-1 lg:grid-cols-12">
              
              {/* Left Form / Times */}
              <div className="lg:col-span-7 p-8 sm:p-12 md:p-16 text-left flex flex-col justify-between">
                <div>
                  <span className={`font-sans text-[10px] uppercase tracking-[0.3em] font-semibold transition-colors duration-1000 ${
                    isNight ? 'text-[#E5A93C]' : 'text-[#B48225]'
                  }`}>Visit Nocturne</span>
                  <h2 className={`font-serif text-3xl sm:text-4xl font-light mt-3 mb-8 transition-colors duration-1000 ${
                    isNight ? 'text-white' : 'text-[#0A0A0C]'
                  }`}>Hours & Sanctuary Location</h2>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-12">
                    
                    {/* Location */}
                    <div className="flex gap-4">
                      <div className={`w-10 h-10 rounded-full border flex items-center justify-center shrink-0 transition-colors duration-1000 ${
                        isNight ? 'border-white/10 text-[#E5A93C]' : 'border-black/10 text-[#B48225]'
                      }`}>
                        <MapPin size={16} />
                      </div>
                      <div>
                        <h4 className={`font-serif text-lg font-medium mb-1 transition-colors duration-1000 ${
                          isNight ? 'text-white' : 'text-[#0A0A0C]'
                        }`}>Our Location</h4>
                        <p className={`font-sans text-xs sm:text-sm font-light leading-relaxed transition-colors duration-1000 ${
                          isNight ? 'text-white/50' : 'text-[#0A0A0C]/50'
                        }`}>
                          14 Velvet Shadows Lane,<br />
                          Midtown District, NYC
                        </p>
                        <a 
                          href="https://maps.google.com" 
                          target="_blank" 
                          rel="noreferrer"
                          className={`inline-block text-[10px] uppercase tracking-widest font-semibold transition-colors mt-2 ${
                            isNight ? 'text-[#E5A93C] hover:text-white' : 'text-[#B48225] hover:text-[#0A0A0C]'
                          }`}
                        >
                          View Directions
                        </a>
                      </div>
                    </div>

                    {/* Operational Hours */}
                    <div className="flex gap-4">
                      <div className={`w-10 h-10 rounded-full border flex items-center justify-center shrink-0 transition-colors duration-1000 ${
                        isNight ? 'border-white/10 text-[#E5A93C]' : 'border-black/10 text-[#B48225]'
                      }`}>
                        <Clock size={16} />
                      </div>
                      <div>
                        <h4 className={`font-serif text-lg font-medium mb-1 transition-colors duration-1000 ${
                          isNight ? 'text-white' : 'text-[#0A0A0C]'
                        }`}>Hours of Service</h4>
                        <div className={`font-sans text-xs sm:text-sm font-light leading-relaxed space-y-1 transition-colors duration-1000 ${
                          isNight ? 'text-white/50' : 'text-[#0A0A0C]/50'
                        }`}>
                          <p><strong className={isNight ? 'text-white/70' : 'text-[#0A0A0C]/75'}>Day Café:</strong> 08:00 AM – 04:00 PM</p>
                          <p><strong className={isNight ? 'text-white/70' : 'text-[#0A0A0C]/75'}>Night Lounge:</strong> 05:00 PM – 02:00 AM</p>
                          <p className={`text-[10px] italic transition-colors duration-1000 ${
                            isNight ? 'text-[#E5A93C]' : 'text-[#B48225]'
                          }`}>Closed between 4PM-5PM for mood transition</p>
                        </div>
                      </div>
                    </div>

                  </div>
                </div>

                <div className={`border-t pt-8 flex flex-col sm:flex-row gap-6 items-center justify-between transition-colors duration-1000 ${
                  isNight ? 'border-white/10' : 'border-black/10'
                }`}>
                  <div className={`font-sans text-xs font-light transition-colors duration-1000 ${
                    isNight ? 'text-white/50' : 'text-[#0A0A0C]/50'
                  }`}>
                    <p>Phone: +1 (212) 555-0199</p>
                    <p>Email: reserve@nocturnelounge.com</p>
                  </div>
                  <button 
                    onClick={() => setIsReserveModalOpen(true)}
                    className={`px-8 py-4 rounded-full font-semibold text-xs uppercase tracking-widest transition-all duration-300 flex items-center gap-2 shadow-lg ${
                      isNight 
                        ? 'bg-white text-black hover:bg-[#E5A93C] hover:text-black' 
                        : 'bg-[#0A0A0C] text-[#F4EFEA] hover:bg-[#E5A93C] hover:text-black'
                    }`}
                  >
                    Reserve Now <Sparkles size={12} />
                  </button>
                </div>
              </div>

              {/* Right Static map / luxury image container */}
              <div className="lg:col-span-5 relative min-h-[300px] lg:min-h-full">
                <img 
                  src={isNight 
                    ? "https://images.unsplash.com/photo-1542181961-9590d0c79dab?auto=format&fit=crop&q=80&w=1000" // Premium cocktail counter at night
                    : "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=1000" // Sunlit chic coffee corner
                  }
                  alt="Nocturne Corner" 
                  className="absolute inset-0 w-full h-full object-cover brightness-75 transition-all duration-1000"
                />
                <div className={`absolute inset-0 pointer-events-none hidden lg:block transition-all duration-1000 ${
                  isNight 
                    ? 'bg-gradient-to-r from-[#0A0A0C] via-transparent to-transparent' 
                    : 'bg-gradient-to-r from-[#FAF8F5] via-transparent to-transparent'
                }`} />
                <div className={`absolute inset-0 pointer-events-none lg:hidden transition-all duration-1000 ${
                  isNight 
                    ? 'bg-gradient-to-t from-[#0A0A0C] via-transparent to-transparent' 
                    : 'bg-gradient-to-t from-[#FAF8F5] via-transparent to-transparent'
                }`} />
                
                {/* Floating Glass tag */}
                <div className={`absolute bottom-6 right-6 p-4 rounded-xl flex items-center gap-3 transition-all duration-1000 ${
                  isNight ? 'liquid-glass' : 'liquid-glass-day'
                }`}>
                  <span className="h-2.5 w-2.5 rounded-full bg-green-500 animate-pulse" />
                  <span className={`font-sans text-[10px] uppercase tracking-widest font-semibold transition-colors duration-1000 ${
                    isNight ? 'text-white' : 'text-[#0A0A0C]'
                  }`}>We are open tonight</span>
                </div>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* Elegant Editorial Footer */}
      <footer className={`border-t py-12 sm:py-16 relative overflow-hidden transition-all duration-1000 ${
        isNight 
          ? 'border-white/5 bg-black/60' 
          : 'border-black/5 bg-black/95'
      }`}>
        <div className="container mx-auto px-6 sm:px-12 md:px-20 max-w-7xl relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 text-left mb-12">
            
            <div className="md:col-span-2">
              <span className="font-serif tracking-[0.2em] text-2xl font-bold uppercase text-[#E5A93C]">Nocturne</span>
              <p className="font-sans text-xs sm:text-sm font-light text-white/50 leading-relaxed mt-4 max-w-sm">
                A dual sensory sanctuary catering to the silent work hours of daylight and the warm, smoke-filled dialouges of midnight.
              </p>
              
              {/* Sound controller bottom */}
              <button 
                onClick={toggleAudio}
                className="mt-6 flex items-center gap-2 py-2 px-4 rounded-full border border-white/10 hover:border-white/20 transition-all text-[10px] uppercase tracking-widest text-white/70"
              >
                {isAudioPlaying ? <Volume2 size={12} className="text-[#E5A93C]" /> : <VolumeX size={12} />}
                <span>{isAudioPlaying ? "Mute Ambience" : "Play Ambience Sound"}</span>
              </button>
            </div>

            <div>
              <h5 className="font-serif text-sm font-semibold uppercase tracking-widest text-[#E5A93C] mb-4">Sanctuary Sections</h5>
              <ul className="font-sans text-xs space-y-2.5 font-light text-white/50">
                <li><a href="#menu" className="hover:text-[#E5A93C] transition-colors">Curated Menu</a></li>
                <li><a href="#atmosphere" className="hover:text-[#E5A93C] transition-colors">Interactive Spaces</a></li>
                <li><a href="#story" className="hover:text-[#E5A93C] transition-colors">Our Philosophy</a></li>
                <li><a href="#location" className="hover:text-[#E5A93C] transition-colors">Location & Service Hours</a></li>
              </ul>
            </div>

            <div>
              <h5 className="font-serif text-sm font-semibold uppercase tracking-widest text-[#E5A93C] mb-4">Connect</h5>
              <ul className="font-sans text-xs space-y-2.5 font-light text-white/50">
                <li><a href="https://instagram.com" className="hover:text-[#E5A93C] transition-colors">Instagram</a></li>
                <li><a href="https://facebook.com" className="hover:text-[#E5A93C] transition-colors">Facebook</a></li>
                <li><a href="https://spotify.com" className="hover:text-[#E5A93C] transition-colors">Spotify Playlist</a></li>
                <li><a href="#" className="hover:text-[#E5A93C] transition-colors">Press Inquiries</a></li>
              </ul>
            </div>

          </div>

          <div className="border-t border-white/5 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs font-light text-white/30">
            <p>© {new Date().getFullYear()} Nocturne Sanctuary. Crafted for the quiet few.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-[#E5A93C] transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-[#E5A93C] transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Dynamic Immersive Glassmorphic Reservation Modal */}
      <AnimatePresence>
        {isReserveModalOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 md:p-8"
          >
            {/* Backdrop Blur blur */}
            <div 
              className="absolute inset-0 bg-black/85 backdrop-blur-md" 
              onClick={() => setIsReserveModalOpen(false)}
            />

            {/* Modal Box */}
            <motion.div 
              initial={{ scale: 0.95, y: 20, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.95, y: 20, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 180 }}
              className="w-full max-w-xl liquid-glass rounded-[32px] overflow-hidden shadow-2xl relative z-10 border border-white/10"
            >
              {/* Close Button */}
              <button 
                onClick={() => setIsReserveModalOpen(false)}
                className="absolute top-6 right-6 p-2 rounded-full hover:bg-white/10 transition-colors text-white/80 hover:text-white"
                aria-label="Close modal"
              >
                <X size={18} />
              </button>

              <div className="p-8 sm:p-10 text-left">
                
                {/* Reservation Success View */}
                <AnimatePresence mode="wait">
                  {reservationSuccess ? (
                    <motion.div 
                      key="success"
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      className="py-16 text-center flex flex-col items-center justify-center gap-6"
                    >
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: "spring", damping: 12, stiffness: 200, delay: 0.2 }}
                        className="w-16 h-16 rounded-full bg-[#E5A93C]/20 border border-[#E5A93C] flex items-center justify-center text-[#E5A93C]"
                      >
                        <CheckCircle size={32} />
                      </motion.div>
                      <div>
                        <h3 className="font-serif text-2xl sm:text-3xl text-white mb-2">Reservation Secured</h3>
                        <p className="font-sans text-xs sm:text-sm font-light text-white/60 max-w-sm mx-auto leading-relaxed">
                          We have reserved a beautiful <strong className="text-[#E5A93C]">{bookingForm.ambience}</strong> table for you. A sensory confirmation has been sent to your email.
                        </p>
                      </div>
                      <div className="glass-pill py-2 px-5 rounded-full text-[10px] tracking-widest uppercase font-semibold text-[#E5A93C]">
                        See you soon
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div key="form">
                      <div className="mb-8 pr-10">
                        <span className="font-sans text-[9px] uppercase tracking-[0.25em] font-semibold text-[#E5A93C]">Private Reserve</span>
                        <h3 className="font-serif text-2xl sm:text-3xl font-light text-white mt-1">Request Table Seating</h3>
                        <p className="font-sans text-xs font-light text-white/60 mt-2">
                          Experience handcrafted intimacy. Select your preferred sensory seating zone.
                        </p>
                      </div>

                      <form onSubmit={handleBookingSubmit} className="space-y-5">
                        
                        {/* Seating Ambience Picker */}
                        <div>
                          <label className="block text-[10px] uppercase tracking-widest font-semibold text-white/60 mb-2">Preferred Mood Zone</label>
                          <div className="grid grid-cols-3 gap-2.5">
                            {[
                              { name: "Rain-kissed Window", label: "By the Window", icon: <Sun size={12} /> },
                              { name: "Velvet Alcove", label: "Velvet Alcove", icon: <Moon size={12} /> },
                              { name: "The Brass Counter", label: "The Bar", icon: <Sparkles size={12} /> }
                            ].map((zone) => (
                              <button
                                key={zone.name}
                                type="button"
                                onClick={() => setBookingForm({ ...bookingForm, ambience: zone.name })}
                                className={`p-3.5 rounded-xl border text-center flex flex-col items-center justify-center gap-1.5 transition-all duration-300 ${
                                  bookingForm.ambience === zone.name
                                    ? 'border-[#E5A93C] bg-[#E5A93C]/10 text-white shadow-inner'
                                    : 'border-white/5 bg-white/5 text-white/60 hover:text-white hover:border-white/20'
                                }`}
                              >
                                <span className={bookingForm.ambience === zone.name ? 'text-[#E5A93C]' : 'text-white/40'}>{zone.icon}</span>
                                <span className="text-[9px] tracking-wider uppercase font-semibold leading-tight">{zone.label}</span>
                              </button>
                            ))}
                          </div>
                        </div>

                        {/* Guest Count & Date Grid */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          {/* Guest Selector */}
                          <div>
                            <label className="block text-[10px] uppercase tracking-widest font-semibold text-white/60 mb-2">Party Size</label>
                            <div className="relative">
                              <Users className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/40" size={14} />
                              <select 
                                required
                                value={bookingForm.guests}
                                onChange={(e) => setBookingForm({ ...bookingForm, guests: e.target.value })}
                                className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-10 pr-4 text-xs text-white/80 focus:border-[#E5A93C] focus:outline-none transition-colors appearance-none"
                              >
                                <option className="bg-[#121216]" value="1 guest">1 guest (Solitude)</option>
                                <option className="bg-[#121216]" value="2 guests">2 guests (Dialogue)</option>
                                <option className="bg-[#121216]" value="3 guests">3 guests (Gathering)</option>
                                <option className="bg-[#121216]" value="4 guests">4 guests (Salon)</option>
                              </select>
                            </div>
                          </div>

                          {/* Date input */}
                          <div>
                            <label className="block text-[10px] uppercase tracking-widest font-semibold text-white/60 mb-2">Preferred Date</label>
                            <div className="relative">
                              <Calendar className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/40" size={14} />
                              <input 
                                required
                                type="date" 
                                value={bookingForm.date}
                                onChange={(e) => setBookingForm({ ...bookingForm, date: e.target.value })}
                                className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-10 pr-4 text-xs text-white/80 focus:border-[#E5A93C] focus:outline-none transition-colors"
                              />
                            </div>
                          </div>
                        </div>

                        {/* Preferred Time selection */}
                        <div>
                          <label className="block text-[10px] uppercase tracking-widest font-semibold text-white/60 mb-2">Preferred Hour</label>
                          <div className="grid grid-cols-4 gap-2">
                            {["09:00 AM", "11:30 AM", "02:00 PM", "05:30 PM", "07:00 PM", "09:30 PM", "11:00 PM"].map((t) => (
                              <button
                                key={t}
                                type="button"
                                onClick={() => setBookingForm({ ...bookingForm, time: t })}
                                className={`py-2 rounded-lg border text-[10px] font-semibold transition-all duration-300 ${
                                  bookingForm.time === t
                                    ? 'border-[#E5A93C] bg-[#E5A93C]/10 text-white'
                                    : 'border-white/5 bg-white/5 text-white/60 hover:text-white hover:border-white/10'
                                }`}
                              >
                                {t}
                              </button>
                            ))}
                          </div>
                        </div>

                        {/* Personal info fields */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-[10px] uppercase tracking-widest font-semibold text-white/60 mb-2">Name</label>
                            <input 
                              required
                              type="text" 
                              placeholder="E.g. Gabriel Vance"
                              value={bookingForm.name}
                              onChange={(e) => setBookingForm({ ...bookingForm, name: e.target.value })}
                              className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-xs text-white/80 focus:border-[#E5A93C] focus:outline-none transition-colors"
                            />
                          </div>
                          <div>
                            <label className="block text-[10px] uppercase tracking-widest font-semibold text-white/60 mb-2">Email Address</label>
                            <input 
                              required
                              type="email" 
                              placeholder="E.g. gabriel@vance.com"
                              value={bookingForm.email}
                              onChange={(e) => setBookingForm({ ...bookingForm, email: e.target.value })}
                              className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-xs text-white/80 focus:border-[#E5A93C] focus:outline-none transition-colors"
                            />
                          </div>
                        </div>

                        {/* Special requests */}
                        <div>
                          <label className="block text-[10px] uppercase tracking-widest font-semibold text-white/60 mb-2">Sensory Notes (Optional)</label>
                          <textarea 
                            rows="2"
                            placeholder="E.g. Requesting a quiet candle-lit area near the vinyl soundboard..."
                            value={bookingForm.notes}
                            onChange={(e) => setBookingForm({ ...bookingForm, notes: e.target.value })}
                            className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-xs text-white/80 focus:border-[#E5A93C] focus:outline-none transition-colors resize-none"
                          />
                        </div>

                        {/* Submit Button */}
                        <button
                          type="submit"
                          className="w-full py-4 rounded-xl bg-[#E5A93C] hover:bg-white text-black font-semibold uppercase text-xs tracking-widest text-center shadow-lg transition-colors duration-300 flex items-center justify-center gap-2 group"
                        >
                          Confirm Private Reserve
                          <ChevronRight size={14} className="transform transition-transform duration-300 group-hover:translate-x-1" />
                        </button>
                      </form>
                    </motion.div>
                  )}
                </AnimatePresence>

              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
