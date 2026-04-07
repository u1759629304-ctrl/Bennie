import { motion, useScroll, useTransform } from 'motion/react';
import { Heart, Star, Sun, ArrowRight, Calendar, Users, Sparkles } from 'lucide-react';
import { useRef } from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export default function App() {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);

  return (
    <div className="min-h-screen bg-[#fafafa] font-sans selection:bg-sunflower-400 selection:text-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 md:px-12 bg-white/80 backdrop-blur-md border-b border-gray-100">
        <div className="flex items-center gap-2">
          <Sun className="w-8 h-8 text-sunflower-500" />
          <span className="font-display text-2xl font-semibold text-gray-900 tracking-tight">
            Stichting Loek
          </span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-600">
          <a href="#missie" className="hover:text-sunflower-500 transition-colors">Onze Missie</a>
          <a href="#momenten" className="hover:text-sunflower-500 transition-colors">Mooie Momenten</a>
          <a href="#benefiet" className="hover:text-sunflower-500 transition-colors">Benefietavond</a>
        </div>
        <button className="bg-sunflower-500 hover:bg-sunflower-600 text-white px-6 py-2.5 rounded-full font-medium transition-all transform hover:scale-105 shadow-lg shadow-sunflower-500/30 flex items-center gap-2">
          <Heart className="w-4 h-4" />
          Steun Loek
        </button>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-sunflower-100 via-white to-white"></div>
        
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid lg:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-sunflower-50 border border-sunflower-100 text-sunflower-600 font-medium text-sm mb-6">
              <Sparkles className="w-4 h-4" />
              Onderdeel van Stichting Zonnebloem
            </div>
            <h1 className="font-display text-5xl md:text-7xl font-semibold text-gray-900 leading-[1.1] mb-6">
              Voor een leven vol <span className="text-transparent bg-clip-text bg-gradient-to-r from-sunflower-500 to-orange-400">kleur en avontuur</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-600 mb-8 leading-relaxed">
              Wij zetten ons met hart en ziel in voor Loek. Ons doel is simpel: zijn levenskwaliteit verbeteren, zorgen voor de beste medische ondersteuning en samen onvergetelijke momenten creëren.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <button className="bg-gray-900 hover:bg-gray-800 text-white px-8 py-4 rounded-full font-medium transition-all flex items-center gap-2">
                Lees ons verhaal
                <ArrowRight className="w-4 h-4" />
              </button>
              <button className="bg-white hover:bg-gray-50 text-gray-900 border border-gray-200 px-8 py-4 rounded-full font-medium transition-all flex items-center gap-2">
                Bekijk de benefietavond
              </button>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
            className="relative"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-sunflower-400 to-orange-300 rounded-[2.5rem] transform rotate-3 scale-105 opacity-20 blur-2xl"></div>
            <img 
              src="https://i.imgur.com/2xOA2M0.png" 
              alt="Loek" 
              referrerPolicy="no-referrer"
              className="relative z-10 w-full h-auto rounded-[2.5rem] shadow-2xl object-cover aspect-[4/3]"
            />
            
            {/* Floating Badge */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-6 -left-6 bg-white p-4 rounded-2xl shadow-xl z-20 flex items-center gap-4"
            >
              <div className="w-12 h-12 bg-sunflower-100 rounded-full flex items-center justify-center text-sunflower-500">
                <Heart className="w-6 h-6 fill-current" />
              </div>
              <div>
                <p className="text-sm text-gray-500 font-medium">Liefde & Zorg</p>
                <p className="text-gray-900 font-semibold">24/7 Ondersteuning</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Mission Section (Bento Grid) */}
      <section id="missie" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="font-display text-4xl md:text-5xl font-semibold text-gray-900 mb-6">Wat we doen voor Loek</h2>
            <p className="text-lg text-gray-600">
              Loek heeft intensieve, 24/7 begeleiding nodig. Stichting Loek zorgt ervoor dat hij niet alleen de juiste zorg krijgt, maar ook kan genieten van de dingen die het leven mooi maken.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <motion.div 
              whileHover={{ y: -5 }}
              className="bg-gray-50 rounded-3xl p-8 border border-gray-100"
            >
              <div className="w-14 h-14 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center mb-6">
                <Heart className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Medische Zorg</h3>
              <p className="text-gray-600">
                We ondersteunen in de dagelijkse medische behoeften en hulpmiddelen die Loek nodig heeft voor een comfortabel leven.
              </p>
            </motion.div>

            <motion.div 
              whileHover={{ y: -5 }}
              className="bg-sunflower-50 rounded-3xl p-8 border border-sunflower-100 md:col-span-2 relative overflow-hidden"
            >
              <div className="relative z-10">
                <div className="w-14 h-14 bg-sunflower-200 text-sunflower-600 rounded-2xl flex items-center justify-center mb-6">
                  <Star className="w-7 h-7" />
                </div>
                <h3 className="text-2xl font-semibold text-gray-900 mb-3">Kwaliteit van Leven</h3>
                <p className="text-gray-700 max-w-md text-lg">
                  Wij zoren voor professionele 24/7 begeleiding, om te voorkomen dat Loek snel zijn poep gaat eten, nadat hij in zijn broek heeft gepoept.
                </p>
              </div>
              <Sun className="absolute -right-10 -bottom-10 w-64 h-64 text-sunflower-200 opacity-50" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Moments Section */}
      <section id="momenten" className="py-24 bg-gray-900 text-white overflow-hidden relative">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gray-800 border border-gray-700 text-sunflower-400 font-medium text-sm mb-6">
                <Sparkles className="w-4 h-4" />
                Skydiven zonder parachute
              </div>
              <h2 className="font-display text-4xl md:text-5xl font-semibold mb-6">
                Skydiven zonder parachute
              </h2>
              <p className="text-xl text-gray-300 mb-6 leading-relaxed">
                Stichting Loek zorgt voor leuke activiteiten voor Loek. Hier zie je het moment waarin Loek zelf mocht skydiven, zonder een parachute. Wees maar gerust, hij landde zacht op de grond. Hij landde namelijk op een snelweg, en bij toen hij bijna de grond raakte ward hij geraakt door een auto, die zijn val brak.
              </p>
              <p className="text-lg text-gray-400 mb-8 leading-relaxed">
                We geloven dat een beperking geen belemmering hoeft te zijn voor avontuur. We organiseren geweldige uitjes om Loek de wereld te laten ontdekken op zijn eigen unieke manier.
              </p>
              <ul className="space-y-4">
                {[
                  'Speciale dagjes uit',
                  'Aangepaste avonturen',
                  'Samen met professionele begeleiding',
                  'Onvergetelijke herinneringen'
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-gray-300">
                    <div className="w-6 h-6 rounded-full bg-sunflower-500/20 flex items-center justify-center text-sunflower-400">
                      <Sparkles className="w-3 h-3" />
                    </div>
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="absolute inset-0 bg-sunflower-500 rounded-[2.5rem] transform -rotate-3 scale-105 opacity-20 blur-xl"></div>
              <img 
                src="https://i.imgur.com/pcvYTyr.png" 
                alt="Loek op avontuur" 
                referrerPolicy="no-referrer"
                className="relative z-10 w-full h-auto rounded-[2.5rem] shadow-2xl object-cover aspect-[4/3] border border-gray-800"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Benefiet Section */}
      <section id="benefiet" className="py-24 bg-sunflower-400 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 mix-blend-overlay"></div>
        <div className="max-w-4xl mx-auto px-6 md:px-12 text-center relative z-10">
          <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto mb-8 shadow-xl">
            <Calendar className="w-10 h-10 text-sunflower-500" />
          </div>
          <h2 className="font-display text-4xl md:text-6xl font-semibold text-gray-900 mb-6">
            Grote Benefietavond voor Loek
          </h2>
          <p className="text-xl md:text-2xl text-gray-900/80 mb-10">
            Help ons om de benodigde fondsen in te zamelen voor Loek's verzorging, hulpmiddelen en begeleiding. Een avond vol warmte, verbinding en hoop.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button className="w-full sm:w-auto bg-gray-900 hover:bg-gray-800 text-white px-8 py-4 rounded-full font-medium text-lg transition-all shadow-xl shadow-gray-900/20">
              Koop Tickets
            </button>
            <button className="w-full sm:w-auto bg-white hover:bg-gray-50 text-gray-900 px-8 py-4 rounded-full font-medium text-lg transition-all shadow-xl shadow-black/5">
              Direct Doneren
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white py-12 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <Sun className="w-6 h-6 text-sunflower-500" />
            <span className="font-display text-xl font-semibold text-gray-900">
              Stichting Loek
            </span>
          </div>
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} Stichting Loek. Onderdeel van Stichting Zonnebloem.
          </p>
          <div className="flex items-center gap-4 text-gray-400">
            <Heart className="w-5 h-5 hover:text-sunflower-500 cursor-pointer transition-colors" />
            <Users className="w-5 h-5 hover:text-sunflower-500 cursor-pointer transition-colors" />
          </div>
        </div>
      </footer>
    </div>
  );
}
