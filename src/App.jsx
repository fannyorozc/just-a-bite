import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Check, Flame, Copy, ArrowRight } from 'lucide-react';

const InstagramIcon = ({ className = 'w-5 h-5' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const PAPAS = [
  { id: 'fuego', name: 'Fuego', tag: 'Intenso y picoso', emoji: '🔥' },
  { id: 'habanero', name: 'Habanero', tag: 'Picor extremo', emoji: '🌶️' },
  { id: 'jalapeno', name: 'Jalapeño', tag: 'Clásico crujiente', emoji: '🫑' },
  { id: 'chipotle-limon', name: 'Chipotle Limón', tag: 'Ahumado y acidito', emoji: '🍋' },
];

const GOMITAS = [
  { id: 'gomitas-enchiladas', name: 'Gomitas Enchiladas', tag: 'Picosito', emoji: '🌶️' },
  { id: 'panditas-enchilados', name: 'Panditas Enchilados', tag: 'Clásico', emoji: '🧸' },
  { id: 'panditas', name: 'Panditas', tag: 'Dulce', emoji: '🍬' },
  { id: 'manguitos-enchilados', name: 'Manguitos Enchilados', tag: 'Favorito', emoji: '🥭' },
  { id: 'gusanitos', name: 'Gusanitos ', tag: 'Ácido/Dulce', emoji: '🐛' },
  { id: 'pelon-pelo-rico', name: 'Pelón Pelo Rico', tag: 'Tamarindo', emoji: '🤎' },
  { id: 'Aritos', name: 'Aritos', tag: 'Los más pedidos', emoji: '🍑' },
  { id: 'Tiritas', name: 'Tiritas', tag: 'Popular', emoji: '🍒' },
];
const SALSAS = [
  { id: 'chamoy-casa', name: 'Chamoy de la Casa', desc: 'Agridulce y espeso' },
  { id: 'salsa-picante', name: 'Salsa Picante', desc: 'El toque picoso exacto' },
  { id: 'salsa-negra', name: 'Salsa Negra / Limón', desc: 'Acidito irresistible' },
];

export default function App() {
  const [selectedChips, setSelectedChips] = useState('');
  const [selectedToppings, setSelectedToppings] = useState([]);
  const [selectedSauces, setSelectedSauces] = useState([]);
  const [copied, setCopied] = useState(false);

  const toggleTopping = (name) => {
    if (selectedToppings.includes(name)) {
      setSelectedToppings(selectedToppings.filter((item) => item !== name));
    } else if (selectedToppings.length < 3) {
      setSelectedToppings([...selectedToppings, name]);
    }
  };

  const toggleSauce = (name) => {
    if (selectedSauces.includes(name)) {
      setSelectedSauces(selectedSauces.filter((item) => item !== name));
    } else {
      setSelectedSauces([...selectedSauces, name]);
    }
  };

  const selectAllSauces = () => {
    if (selectedSauces.length === SALSAS.length) {
      setSelectedSauces([]);
    } else {
      setSelectedSauces(SALSAS.map((s) => s.name));
    }
  };

  const orderSummary = `¡Hola Just a Bite! 🍟✨ Quiero pedir un vaso con:\n• Papas: ${
    selectedChips || 'Por definir'
  }\n• Toppings (${selectedToppings.length}/3): ${
    selectedToppings.length ? selectedToppings.join(', ') : 'Por definir'
  }\n• Salsas: ${selectedSauces.length ? selectedSauces.join(', ') : 'Sin salsa'}`;

  const handleOrderInstagram = () => {
    navigator.clipboard.writeText(orderSummary);
    setCopied(true);
    setTimeout(() => {
      setCopied(false);
      window.open('https://instagram.com/justabite.mx', '_blank');
    }, 900);
  };

  const isOrderReady = selectedChips !== '' && selectedToppings.length > 0;

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#1C1917] font-sans selection:bg-[#E11D64] selection:text-white overflow-x-hidden">
      {/* NAVBAR */}
      <nav className="sticky top-0 z-50 backdrop-blur-md bg-[#FAF8F5]/85 border-b border-[#E11D64]/10 px-6 py-3 flex justify-between items-center max-w-6xl mx-auto">
        <div className="flex items-center gap-3">
          <img
            src="/logo.jpg"
            alt="Just a Bite Logo"
            className="h-11 w-11 rounded-full object-cover border border-[#E11D64]/20"
          />
          <div>
            <span className="font-serif font-extrabold text-xl text-[#E11D64] tracking-tight block leading-none">
              Just a Bite
            </span>
            <span className="text-[11px] uppercase tracking-widest text-stone-500 font-semibold">
              Snack Bar
            </span>
          </div>
        </div>

        <a
          href="#arma-tu-vaso"
          className="bg-[#E11D64] hover:bg-[#be1552] text-white text-sm font-bold px-4 py-2 rounded-full transition-transform active:scale-95 shadow-md shadow-[#E11D64]/20"
        >
          Armar mi vaso
        </a>
      </nav>

      {/* HERO SECTION */}
      <section className="max-w-6xl mx-auto px-6 pt-10 pb-16 grid md:grid-cols-2 gap-10 items-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="space-y-6"
        >
          <div className="inline-flex items-center gap-2 bg-[#E11D64]/10 text-[#E11D64] px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" /> Nuevo • @justabite.mx
          </div>

          <h1 className="font-serif text-5xl sm:text-6xl font-black tracking-tight leading-[1.05] text-[#1C1917]">
            Tus papas favoritas,{' '}
            <span className="text-[#E11D64] italic">nivel adicción.</span>
          </h1>

          <p className="text-stone-600 text-lg leading-relaxed max-w-md">
            Elige entre nuestros <strong className="text-stone-900">4 sabores de papas</strong>,
            corónalas con <strong className="text-stone-900">3 combinaciones de gomitas</strong> y
            báñalas en nuestras salsas especiales.
          </p>

          <div className="flex flex-wrap gap-4 pt-2">
            <a
              href="#arma-tu-vaso"
              className="inline-flex items-center gap-2 bg-[#E11D64] hover:bg-[#c81757] text-white font-bold px-7 py-4 rounded-2xl shadow-lg shadow-[#E11D64]/25 transition-all hover:-translate-y-0.5"
            >
              Armar mi combinación <ArrowRight className="w-5 h-5" />
            </a>
            <a
              href="https://instagram.com/justabite.mx"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 bg-white border border-stone-200 hover:border-[#E11D64] text-stone-800 font-bold px-6 py-4 rounded-2xl transition-colors"
            >
              <InstagramIcon className="w-5 h-5 text-[#E11D64]" /> @justabite.mx
            </a>
          </div>
        </motion.div>

        {/* TARJETA VISUAL CON VIDEO */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="relative mx-auto w-full max-w-sm"
        >
          <div className="relative rounded-[2.2rem] overflow-hidden shadow-2xl border-4 border-white aspect-[9/14] bg-stone-900">
            <video
              src="/video.mp4"
              poster="/hero-cup.jpg"
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex flex-col justify-end p-6 text-white pointer-events-none">
              <span className="text-xs font-bold uppercase tracking-widest text-[#ff7aa8]">
                Edición Lanzamiento
              </span>
              <p className="font-serif text-2xl font-bold leading-snug">
                4 Sabores + 3 Toppings + Todas las salsas
              </p>
            </div>
          </div>

          {/* Badge flotante animado */}
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
            className="absolute -bottom-4 -left-4 bg-white px-4 py-3 rounded-2xl shadow-xl border border-stone-100 flex items-center gap-3"
          >
            <span className="text-2xl">🍟</span>
            <div>
              <p className="text-xs text-stone-500 font-semibold">4 sabores disponibles</p>
              <p className="text-sm font-extrabold text-[#E11D64]">¡Elige tu favorito!</p>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* CONFIGURADOR INTERACTIVO */}
      <section id="arma-tu-vaso" className="max-w-5xl mx-auto px-6 py-10 space-y-14">
        {/* PASO 1: SABOR DE PAPAS */}
        <div>
          <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-widest text-[#E11D64]">
                Paso 1
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-black text-stone-900">
                Elige tus papas
              </h2>
            </div>

            <div className="bg-white px-4 py-2 rounded-full border border-stone-200 font-bold text-sm flex items-center gap-2 shadow-sm">
              <span>Sabor:</span>
              <span className="text-[#E11D64] text-base">
                {selectedChips || 'Elige 1'}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {PAPAS.map((chip) => {
              const isSelected = selectedChips === chip.name;
              return (
                <motion.button
                  key={chip.id}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => setSelectedChips(chip.name)}
                  className={`relative p-5 rounded-3xl border-2 text-left transition-all flex items-center justify-between ${
                    isSelected
                      ? 'border-[#E11D64] bg-[#E11D64]/5 shadow-md shadow-[#E11D64]/10'
                      : 'border-stone-200 bg-white hover:border-[#E11D64]/50'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-3xl">{chip.emoji}</span>
                    <div>
                      <p className="font-bold text-stone-900 leading-tight">{chip.name}</p>
                      <span className="text-xs text-stone-500 font-medium">{chip.tag}</span>
                    </div>
                  </div>

                  <div
                    className={`w-6 h-6 rounded-full flex items-center justify-center border shrink-0 transition-colors ${
                      isSelected
                        ? 'bg-[#E11D64] border-[#E11D64] text-white'
                        : 'border-stone-300 bg-white'
                    }`}
                  >
                    {isSelected && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* PASO 2: 3 GOMITAS */}
        <div>
          <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-widest text-[#E11D64]">
                Paso 2
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-black text-stone-900">
                Elige tus 3 complementos
              </h2>
            </div>

            <div className="bg-white px-4 py-2 rounded-full border border-stone-200 font-bold text-sm flex items-center gap-2 shadow-sm">
              <span>Seleccionados:</span>
              <span className="text-[#E11D64] text-base">{selectedToppings.length} / 3</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {GOMITAS.map((item) => {
              const isSelected = selectedToppings.includes(item.name);
              const isDisabled = !isSelected && selectedToppings.length >= 3;

              return (
                <motion.button
                  key={item.id}
                  whileTap={{ scale: isDisabled ? 1 : 0.97 }}
                  onClick={() => toggleTopping(item.name)}
                  disabled={isDisabled}
                  className={`relative p-5 rounded-3xl border-2 text-left transition-all flex items-center justify-between ${
                    isSelected
                      ? 'border-[#E11D64] bg-[#E11D64]/5 shadow-md shadow-[#E11D64]/10'
                      : isDisabled
                      ? 'border-stone-200/60 bg-stone-100/50 opacity-50 cursor-not-allowed'
                      : 'border-stone-200 bg-white hover:border-[#E11D64]/50'
                  }`}
                >
                  <div className="flex items-center gap-3.5">
                    <span className="text-3xl">{item.emoji}</span>
                    <div>
                      <p className="font-bold text-stone-900 leading-tight">{item.name}</p>
                      <span className="text-xs text-stone-500 font-medium">{item.tag}</span>
                    </div>
                  </div>

                  <div
                    className={`w-7 h-7 rounded-full flex items-center justify-center border transition-colors ${
                      isSelected
                        ? 'bg-[#E11D64] border-[#E11D64] text-white'
                        : 'border-stone-300 bg-white'
                    }`}
                  >
                    {isSelected && <Check className="w-4 h-4 stroke-[3]" />}
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* PASO 3: SALSAS */}
        <div>
          <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-widest text-[#E11D64]">
                Paso 3
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-black text-stone-900">
                Báñalo en salsa
              </h2>
              <p className="text-stone-500 text-sm mt-1">
                Elige una, combina o ¡pónselas todas!
              </p>
            </div>

            <button
              onClick={selectAllSauces}
              className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider bg-stone-900 text-white px-4 py-2.5 rounded-full hover:bg-[#E11D64] transition-colors"
            >
              <Flame className="w-3.5 h-3.5" />
              {selectedSauces.length === SALSAS.length ? 'Quitar todas' : '¡Pónselas todas!'}
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {SALSAS.map((sauce) => {
              const active = selectedSauces.includes(sauce.name);
              return (
                <motion.button
                  key={sauce.id}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => toggleSauce(sauce.name)}
                  className={`p-5 rounded-3xl border-2 text-left transition-all flex items-center justify-between ${
                    active
                      ? 'border-[#E11D64] bg-[#E11D64] text-white shadow-lg shadow-[#E11D64]/20'
                      : 'border-stone-200 bg-white text-stone-900 hover:border-[#E11D64]/50'
                  }`}
                >
                  <div>
                    <p className="font-bold text-lg">{sauce.name}</p>
                    <p className={`text-xs ${active ? 'text-white/85' : 'text-stone-500'}`}>
                      {sauce.desc}
                    </p>
                  </div>
                  <div
                    className={`w-7 h-7 rounded-full flex items-center justify-center border ${
                      active ? 'bg-white text-[#E11D64] border-white' : 'border-stone-300'
                    }`}
                  >
                    {active && <Check className="w-4 h-4 stroke-[3]" />}
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* RESUMEN Y ENVÍO A INSTAGRAM */}
        <motion.div
          layout
          className="bg-stone-900 text-white rounded-[2rem] p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl"
        >
          <div className="space-y-2 text-center md:text-left">
            <span className="text-xs uppercase tracking-widest text-[#ff7aa8] font-bold">
              Tu combinación lista
            </span>
            <h3 className="font-serif text-2xl font-bold">
              {selectedChips ? `Papas ${selectedChips}` : 'Elige tus papas'}
              {selectedToppings.length > 0 ? ` + ${selectedToppings.join(' + ')}` : ''}
            </h3>
            <p className="text-sm text-stone-400">
              {selectedToppings.length === 0
                ? 'Selecciona tus papas y hasta 3 gomitas arriba'
                : `Salsas: ${
                    selectedSauces.length > 0 ? selectedSauces.join(', ') : 'Ninguna seleccionada'
                  }`}
            </p>
          </div>

          <button
            onClick={handleOrderInstagram}
            disabled={!isOrderReady}
            className="w-full md:w-auto shrink-0 inline-flex items-center justify-center gap-2.5 bg-[#E11D64] hover:bg-[#ff2674] disabled:bg-stone-700 disabled:text-stone-400 text-white font-bold px-7 py-4 rounded-2xl transition-all shadow-lg shadow-[#E11D64]/30 cursor-pointer"
          >
            {copied ? (
              <>
                <Copy className="w-5 h-5" /> ¡Pedido copiado! Abriendo IG...
              </>
            ) : (
              <>
                <InstagramIcon className="w-5 h-5" /> Pedir por DM en @justabite.mx
              </>
            )}
          </button>
        </motion.div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-stone-200/80 py-8 text-center text-sm text-stone-500">
        <p className="font-serif font-bold text-[#E11D64] text-base mb-1">Just a Bite Snack Bar</p>
        <p>
          Síguenos en Instagram como{' '}
          <a
            href="https://instagram.com/justabite.mx"
            target="_blank"
            rel="noreferrer"
            className="underline font-semibold text-stone-700"
          >
            @justabite.mx
          </a>
        </p>
      </footer>
    </div>
  );
}