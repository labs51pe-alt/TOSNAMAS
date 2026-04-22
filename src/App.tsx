import { useState, useMemo, useEffect, ReactNode } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  TrendingUp, 
  ShoppingBag, 
  Users, 
  Truck, 
  Percent, 
  Calculator, 
  FileText,
  ChevronRight,
  ChevronLeft,
  Info,
  AlertTriangle,
  Lightbulb,
  CheckCircle2,
  DollarSign,
  ArrowRight,
  Printer,
  Sun,
  Moon
} from 'lucide-react';

// --- Types ---
type Step = 1 | 2 | 3 | 4 | 5 | 6 | 7;

interface MetricProps {
  label: string;
  value: string;
  status?: 'good' | 'warn' | 'bad' | 'neutral';
}

const Metric = ({ label, value, status = 'neutral' }: MetricProps) => {
  const statusColors = {
    good: 'text-brand-green',
    warn: 'text-brand-amber',
    bad: 'text-brand-red',
    neutral: 'text-brand-text'
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-brand-surface border border-brand-border rounded-xl p-4 transition-colors hover:border-brand-border-strong"
    >
      <label className="text-[9px] text-brand-muted uppercase tracking-wider block mb-1 font-sans">{label}</label>
      <div className={`font-display text-xl font-black transition-all ${statusColors[status]} ${status === 'good' ? 'drop-shadow-[0_0_8px_rgba(0,232,122,0.3)] scale-110 origin-left' : ''}`}>{value}</div>
    </motion.div>
  );
};

// --- Components ---
export default function App() {
  const [step, setStep] = useState<Step>(1);
  const [isDarkMode, setIsDarkMode] = useState(true);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  // Menudeo State
  const [mCostoBase, setMCostoBase] = useState(45);
  const [mMovilidad, setMMovilidad] = useState(5);
  const [mEnvio, setMEnvio] = useState(3);
  const [mEmpaque, setMEmpaque] = useState(2);
  const [mOtros, setMOtros] = useState(0);
  const [mPrecio, setMPrecio] = useState(90);
  const [mUnidades, setMUnidades] = useState(35);
  const [mFijos, setMFijos] = useState(600);

  const mCostoTotal = mCostoBase + mMovilidad + mEnvio + mEmpaque + mOtros;

  // Mayor State
  const [mayCu, setMayCu] = useState(45);
  const [mayCm, setMayCm] = useState(35);
  const [mayMinC, setMayMinC] = useState(12);
  const [mayPv, setMayPv] = useState(70);
  const [mayMinV, setMayMinV] = useState(6);
  const [mayUn, setMayUn] = useState(24);

  // Prov State
  const [paNom, setPaNom] = useState('Proveedor A');
  const [paC, setPaC] = useState(35);
  const [paMin, setPaMin] = useState(12);
  const [paDias, setPaDias] = useState(3);
  
  const [pbNom, setPbNom] = useState('Proveedor B');
  const [pbC, setPbC] = useState(38);
  const [pbMin, setPbMin] = useState(6);
  const [pbDias, setPbDias] = useState(1);
  const [provPv, setProvPv] = useState(90);

  // Promo State
  const [prCostoBase, setPrCostoBase] = useState(45);
  const [prMovilidad, setPrMovilidad] = useState(5);
  const [prEnvio, setPrEnvio] = useState(3);
  const [prEmpaque, setPrEmpaque] = useState(2);
  const [prOtros, setPrOtros] = useState(0);
  const [prPrecio, setPrPrecio] = useState(90);
  const [prUnNormal, setPrUnNormal] = useState(35);
  const [prDesc, setPrDesc] = useState(15);
  const [prExtra, setPrExtra] = useState(20);
  const [prTargetUnits, setPrTargetUnits] = useState(20);
  const [prTipo, setPrTipo] = useState<'desc' | '2x1' | '3x2' | '2do50'>('desc');

  const prCostoTotal = prCostoBase + prMovilidad + prEnvio + prEmpaque + prOtros;

  // Precio Ideal State
  const [piCostoBase, setPiCostoBase] = useState(45);
  const [piMovilidad, setPiMovilidad] = useState(5);
  const [piEnvio, setPiEnvio] = useState(3);
  const [piEmpaque, setPiEmpaque] = useState(2);
  const [piOtros, setPiOtros] = useState(0);
  const [piFijos, setPiFijos] = useState(600);
  const [piUnidades, setPiUnidades] = useState(35);
  const [piMargen, setPiMargen] = useState(35);
  const [useFijos, setUseFijos] = useState(true);
  const [useIgv, setUseIgv] = useState(false);
  const [piPriceInput, setPiPriceInput] = useState('90');
  const [targetProfit, setTargetProfit] = useState(2500);

  const piCostoTotalReal = piCostoBase + piMovilidad + piEnvio + piEmpaque + piOtros;

  // --- UI Helpers ---
  const GuideNote = ({ children }: { children: ReactNode }) => (
    <div className="flex gap-3 p-4 bg-brand-surface-light border border-brand-border rounded-xl mb-6">
      <Info size={18} className="text-brand-green shrink-0 mt-0.5" />
      <p className="text-xs text-brand-muted leading-relaxed font-medium">{children}</p>
    </div>
  );

  // --- Calculations ---

  // Menudeo
  const menudeoMetrics = useMemo(() => {
    const gan = mPrecio - mCostoTotal;
    const mar = mPrecio > 0 ? (gan / mPrecio) * 100 : 0;
    const neta = gan * mUnidades - mFijos;
    const pte = gan > 0 ? Math.ceil(mFijos / gan) : null;
    return { gan, mar, neta, pte };
  }, [mCostoTotal, mPrecio, mUnidades, mFijos]);

  // Mayor
  const mayorMetrics = useMemo(() => {
    const gan = mayPv - mayCm;
    const mar = mayPv > 0 ? (gan / mayPv) * 100 : 0;
    const aho = mayCu - mayCm;
    const netaCant = gan * mayUn;
    return { gan, mar, aho, netaCant };
  }, [mayCu, mayCm, mayPv, mayUn]);

  // Prov
  const provComparison = useMemo(() => {
    const ganaA = provPv - paC;
    const ganaB = provPv - pbC;
    const marA = provPv > 0 ? (ganaA / provPv) * 100 : 0;
    const marB = provPv > 0 ? (ganaB / provPv) * 100 : 0;
    const invA = paC * paMin;
    const invB = pbC * pbMin;
    const aWins = paC <= pbC;
    return { ganaA, ganaB, marA, marB, invA, invB, aWins };
  }, [provPv, paC, paMin, pbC, pbMin]);

  // Promo
  const promoMetrics = useMemo(() => {
    let effectiveDesc = prDesc;
    let unitsPerPromo = 1;
    let label = 'Unidad con descuento';
    
    if (prTipo === '2x1') {
      effectiveDesc = 50;
      unitsPerPromo = 2;
      label = 'Pack 2x1';
    } else if (prTipo === '3x2') {
      effectiveDesc = 33.33;
      unitsPerPromo = 3;
      label = 'Pack 3x2';
    } else if (prTipo === '2do50') {
      effectiveDesc = 25;
      unitsPerPromo = 2;
      label = 'Llevando 2 (2do 50%)';
    }

    // Precio que paga el cliente por UNA unidad dentro de la promo
    const precioUnitPromo = prPrecio * (1 - effectiveDesc / 100);
    
    // Precio TOTAL que paga el cliente por el "Pack" de la promo
    const precioTotalPack = precioUnitPromo * unitsPerPromo;
    
    // Costo TOTAL de los productos entregados en el pack
    const costoTotalPack = prCostoTotal * unitsPerPromo;
    
    // Ganancia real que queda en el bolsillo por cada PACK vendido
    const gananciaPorPack = precioTotalPack - costoTotalPack;
    
    // Ganancia total proyectada
    const gananciaTotal = gananciaPorPack * prTargetUnits;
    
    // Comparativa vs venta normal (para el indicador de rentabilidad)
    const ganNormUnid = prPrecio - prCostoTotal;
    const ingNorm = ganNormUnid * prUnNormal;
    const ingPromo = (gananciaPorPack * (prTargetUnits)); // Asumiendo que prTargetUnits es el volumen total de promos
    
    return { 
      precioUnitPromo, 
      precioTotalPack, 
      costoTotalPack, 
      gananciaPorPack, 
      gananciaTotal,
      unitsPerPromo,
      effectiveDesc,
      label
    };
  }, [prCostoTotal, prPrecio, prDesc, prTargetUnits, prTipo]);

  // Precio Ideal
  const precioIdealMetrics = useMemo(() => {
    const fijosPorUnidad = useFijos ? (piFijos / (piUnidades || 1)) : 0;
    const costoTotal = piCostoTotalReal + fijosPorUnidad;
    
    // El margen se calcula sobre el precio SIN IGV
    // PV_sin_igv = costo / (1 - margen)
    const idealSinIgv = costoTotal / (1 - piMargen / 100);
    const montoIgv = useIgv ? idealSinIgv * 0.18 : 0;
    const idealFinal = idealSinIgv + montoIgv;
    
    return { costoTotal, idealSinIgv, montoIgv, idealFinal, fijosPorUnidad };
  }, [piCostoTotalReal, piFijos, piUnidades, piMargen, useFijos, useIgv]);

  // Sincronizar piPriceInput cuando cambia el margen
  useEffect(() => {
    setPiPriceInput(precioIdealMetrics.idealFinal.toFixed(2));
  }, [piMargen, useIgv]);

  // Total Summary
  const totalSummary = useMemo(() => {
    const total = menudeoMetrics.gan * mUnidades + mayorMetrics.gan * mayUn - mFijos;
    return { total };
  }, [menudeoMetrics.gan, mUnidades, mayorMetrics.gan, mayUn, mFijos]);

  const navItems = [
    { id: 1, label: 'Aprende', icon: Lightbulb },
    { id: 2, label: 'Precio Ideal', icon: Calculator },
    { id: 3, label: 'Menudeo', icon: ShoppingBag },
    { id: 4, label: 'Mayor', icon: Users },
    { id: 5, label: 'Proveed.', icon: Truck },
    { id: 6, label: 'Promo', icon: Percent },
    { id: 7, label: 'Resumen', icon: FileText },
  ];

  return (
    <div className="min-h-screen pb-24 lg:pb-0 transition-colors duration-300">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-brand-bg/80 backdrop-blur-xl border-b border-brand-border h-16 px-4 md:px-8 flex items-center justify-between">
        <div className="flex flex-col cursor-pointer" onClick={() => setStep(1)}>
          <h1 className="font-display font-extrabold text-xl tracking-tight text-brand-text">Gana<span className="text-brand-green">Más</span></h1>
          <span className="text-[10px] text-brand-muted uppercase tracking-[0.2em] font-medium hidden xs:block">Power to entrepreneurs</span>
        </div>
        
        <nav className="hidden lg:flex items-center gap-1 bg-brand-surface p-1 rounded-xl border border-brand-border">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setStep(item.id as Step)}
              className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all flex items-center gap-2 ${
                step === item.id 
                  ? 'bg-brand-green text-black' 
                  : 'text-brand-muted hover:text-brand-text hover:bg-brand-surface-light'
              }`}
            >
              <item.icon size={14} />
              {item.label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button 
            onClick={() => setIsDarkMode(!isDarkMode)}
            className="p-2 rounded-xl bg-brand-surface border border-brand-border text-brand-text hover:bg-brand-surface-light transition-all"
            aria-label="Toggle dark mode"
          >
            {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          <div className="lg:hidden flex items-center gap-2 bg-brand-surface px-3 py-1.5 rounded-lg border border-brand-border">
            <span className="text-brand-green font-display font-bold text-sm">{step}</span>
            <span className="text-brand-muted text-[10px] uppercase font-bold tracking-widest">{navItems[step - 1].label}</span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-3xl mx-auto px-4 pt-12">
        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="relative space-y-6">
                <div className="absolute -top-24 -left-24 w-96 h-96 bg-brand-green/20 rounded-full blur-[120px] animate-pulse pointer-events-none" />
                <div>
                  <h2 className="font-display text-3xl md:text-5xl font-extrabold leading-[0.9] tracking-tighter mb-4 text-brand-text italic">
                    ¿Qué quieres<br /><span className="text-brand-green">saber</span> hoy?
                  </h2>
                  <p className="text-brand-muted text-base md:text-lg max-w-xl leading-relaxed font-medium">
                    Domina tus números con inteligencia. Elige dónde quieres empezar y te guiaremos paso a paso.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {[
                    { 
                      title: 'Encontrar Precio Ideal', 
                      body: 'Define tu meta de ganancia y descubre a cuánto DEBES vender para no perder dinero.', 
                      id: '01',
                      target: 2,
                      icon: Calculator,
                      color: 'brand-green'
                    },
                    { 
                      title: 'Simular Venta Actual', 
                      body: 'Analiza tus números de hoy, calcula tu margen real y mira cuánto te queda en el bolsillo.', 
                      id: '02',
                      target: 3,
                      icon: ShoppingBag,
                      color: 'brand-text'
                    },
                    { 
                      title: 'Comparar Proveedores', 
                      body: 'Descubre cuál opción de compra te deja más ganancia o mejor flujo de caja.', 
                      id: '03',
                      target: 5,
                      icon: Truck,
                      color: 'brand-amber'
                    },
                    { 
                      title: 'Simular Promociones', 
                      body: 'Hagamos ofertas inteligentes: sube tus unidades sin destruir tu rentabilidad.', 
                      id: '04',
                      target: 6,
                      icon: Percent,
                      color: 'brand-green'
                    }
                  ].map((item, idx) => (
                    <motion.div 
                      key={item.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.1 + idx * 0.05 }}
                      onClick={() => setStep(item.target as Step)}
                      className="bg-brand-surface border border-brand-border p-7 rounded-[2rem] group hover:border-brand-green/40 hover:shadow-2xl hover:shadow-brand-green/10 transition-all cursor-pointer relative overflow-hidden active:scale-95"
                    >
                      <div className={`absolute -right-6 -bottom-6 opacity-[0.03] group-hover:opacity-[0.08] transition-all duration-500 text-${item.color} group-hover:scale-110 rotate-12`}>
                        <item.icon size={160} />
                      </div>
                      <div className="font-display text-xl font-black text-brand-green mb-3 opacity-20 dark:opacity-40 group-hover:opacity-100 transition-opacity">
                        {item.id}
                      </div>
                      <h3 className="font-bold text-lg text-brand-text mb-2 flex items-center gap-2 group-hover:text-brand-green transition-colors">
                        {item.title}
                        <ArrowRight size={18} className="opacity-0 group-hover:opacity-100 -translate-x-3 group-hover:translate-x-0 transition-all duration-300" />
                      </h3>
                      <p className="text-brand-muted text-[13px] leading-relaxed relative z-10 font-medium">{item.body}</p>
                    </motion.div>
                  ))}
                </div>

                <div className="bg-brand-amber-dim border border-brand-amber text-brand-amber p-6 rounded-2xl flex gap-4">
                  <div className="shrink-0 mt-1"><AlertTriangle size={20} /></div>
                  <div>
                    <h4 className="text-xs uppercase font-black tracking-widest mb-1">El error más común</h4>
                    <p className="text-sm opacity-90 leading-snug">Calcular precio con costo de proveedor y luego restar gastos. Resultado: terminas ganando menos o incluso perdiendo dinero.</p>
                  </div>
                </div>

                <div className="flex pt-6">
                  <button 
                    onClick={() => setStep(2)}
                    className="group bg-brand-green text-black px-8 py-4 rounded-xl font-bold flex items-center gap-3 transition-transform hover:scale-105 active:scale-95"
                  >
                    Empezar con mi Costo Real
                    <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div key="step2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-8 pb-12 lg:pb-24">
              <header className="space-y-2">
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-brand-green-dim border border-brand-green/20 rounded-full text-brand-green text-[9px] font-bold uppercase tracking-widest">
                  <Calculator size={12} />
                  Precio Ideal
                </div>
                <h2 className="font-display text-2xl font-extrabold tracking-tight text-brand-text">Encuentra el Precio Perfecto</h2>
                <p className="text-brand-muted font-medium text-sm">Primero definamos cuánto gastas y a cuánto deberías vender para ser rentable.</p>
              </header>

              <GuideNote>
                Este es el paso más importante. El 90% de los negocios fallan porque no saben su <strong>Costo Real</strong>. 
                Ingresa hasta el más mínimo gasto (bolsas, pasajes, publicidad) para que tu precio sea 100% seguro.
              </GuideNote>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-brand-surface border border-brand-border rounded-2xl p-6 space-y-4">
                  <h3 className="text-xs font-bold text-brand-muted uppercase tracking-widest">Gastos Variables (Cálculo del Costo Real)</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <InputField label="Costo Base" value={piCostoBase} onChange={(v) => setPiCostoBase(Number(v))} hint="Al proveedor" />
                    <InputField label="Movilidad" value={piMovilidad} onChange={(v) => setPiMovilidad(Number(v))} hint="Gasolina/pasajes" />
                    <InputField label="Envío de Compra" value={piEnvio} onChange={(v) => setPiEnvio(Number(v))} hint="Flete inicial" />
                    <InputField label="Empaque" value={piEmpaque} onChange={(v) => setPiEmpaque(Number(v))} hint="Bolsas/cajas" />
                    <InputField label="Otros" value={piOtros} onChange={(v) => setPiOtros(Number(v))} hint="Márketing/etc" />
                    <div className="flex flex-col gap-1 p-3 rounded-xl bg-brand-green-dim border border-brand-green/20">
                      <label className="text-[9px] font-bold text-brand-green uppercase tracking-widest">Costo Total Real</label>
                      <div className="font-display text-lg font-black text-brand-green">S/ {piCostoTotalReal.toFixed(2)}</div>
                    </div>
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="bg-brand-surface border border-brand-border rounded-2xl p-6 space-y-4 transition-all overflow-hidden relative">
                    <div className="flex justify-between items-center bg-brand-surface-light -m-6 mb-4 p-4 rounded-t-2xl border-b border-brand-border">
                       <h3 className="text-xs font-bold text-brand-muted uppercase tracking-widest leading-none">Gastos Fijos y Volumen</h3>
                       <div className="flex items-center gap-2">
                         <span className="text-[8px] font-black uppercase text-brand-muted tracking-tighter">¿Incluir en costo?</span>
                         <button 
                          onClick={() => setUseFijos(!useFijos)}
                          className={`w-9 h-5 rounded-full transition-all relative border border-black/5 ${useFijos ? 'bg-brand-green' : 'bg-brand-surface-light shadow-inner'}`}
                         >
                           <div className={`absolute top-0.5 w-3.5 h-3.5 rounded-full transition-all shadow-sm ${useFijos ? 'right-0.5 bg-black' : 'left-0.5 bg-brand-muted/40'}`} />
                         </button>
                       </div>
                    </div>
                    
                    <div className="space-y-4">
                      <div className={useFijos ? "" : "opacity-60 grayscale-[0.5]"}>
                        <InputField label="Gastos Fijos Mensuales (S/)" value={piFijos} onChange={(v) => { setPiFijos(Number(v)); setMFijos(Number(v)); }} hint="Alquiler, sueldos, luz..." />
                      </div>
                      <InputField label="Unidades al mes" value={piUnidades} onChange={(v) => { setPiUnidades(Number(v)); setMUnidades(Number(v)); setPrUnNormal(Number(v)); }} hint="Tu meta de ventas mensual" />
                      
                      {!useFijos && (
                        <div className="p-3 bg-brand-bg/50 rounded-xl border border-dashed border-brand-border text-center">
                          <p className="text-[9px] text-brand-muted font-medium italic leading-tight">
                            Los fijos están registrados para tus metas, pero <strong>no están sumándose</strong> al precio unitario de este producto.
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <div className="bg-brand-surface border border-brand-border rounded-3xl p-6 lg:p-8 space-y-8">
                  <div className="flex flex-col md:flex-row gap-8">
                    {/* Manual Margin Input */}
                    <div className="flex-1 space-y-4">
                      <div className="flex justify-between items-center">
                        <label className="text-[10px] font-bold text-brand-muted uppercase tracking-widest">Ajustar por Margen (%)</label>
                        <span className={`px-2 py-0.5 rounded text-[9px] font-black uppercase ${
                          piMargen >= 40 ? 'bg-brand-green/20 text-brand-green' : 
                          piMargen >= 25 ? 'bg-brand-amber/20 text-brand-amber' : 
                          'bg-red-500/20 text-red-500'
                        }`}>
                          {piMargen >= 40 ? 'Excelente' : piMargen >= 25 ? 'Saludable' : 'Peligroso'}
                        </span>
                      </div>
                      <div className="flex items-center gap-4">
                        <input 
                          type="number"
                          value={piMargen}
                          onChange={(e) => setPiMargen(Math.min(99, Math.max(-100, Number(e.target.value))))}
                          className="w-20 bg-brand-bg border border-brand-border rounded-xl p-3 font-display font-black text-brand-text text-center focus:ring-1 focus:ring-brand-green/30 outline-none"
                        />
                        <input 
                          type="range" min="0" max="80" value={piMargen} onChange={(e) => setPiMargen(Number(e.target.value))}
                          className="flex-1 h-1.5 bg-brand-surface-light rounded-lg appearance-none cursor-pointer accent-brand-green"
                        />
                      </div>
                    </div>

                    {/* Manual Price Input */}
                    <div className="flex-1 space-y-4 border-t md:border-t-0 md:border-l border-brand-border pt-6 md:pt-0 md:pl-8">
                      <div className="flex justify-between items-center">
                        <label className="text-[10px] font-bold text-brand-muted uppercase tracking-widest block font-sans">Ajustar Precio Final (S/)</label>
                        <button 
                          onClick={() => setUseIgv(!useIgv)}
                          className={`text-[8px] font-black uppercase px-2 py-1 rounded transition-all flex items-center gap-1.5 ${useIgv ? 'bg-brand-green text-black' : 'bg-brand-surface-light text-brand-muted border border-brand-border'}`}
                        >
                          {useIgv ? 'Con IGV (18%)' : 'Sin IGV'}
                        </button>
                      </div>
                      <div className="relative group">
                        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-muted font-display font-bold group-focus-within:text-brand-green transition-colors">S/</span>
                        <input 
                          type="text"
                          value={piPriceInput}
                          onChange={(e) => {
                            const raw = e.target.value.replace(/[^0-9.]/g, '');
                            setPiPriceInput(raw);
                            const newPrice = Number(raw);
                            if (newPrice > 0) {
                              // Si hay IGV, el precio ingresado es FINAL (con IGV)
                              // Primero obtenemos el precio base sin igv: base = final / 1.18
                              const priceSinIgv = useIgv ? newPrice / 1.18 : newPrice;
                              // Margen = (1 - Costo / PrecioSinIgv) * 100
                              const newMargin = (1 - precioIdealMetrics.costoTotal / priceSinIgv) * 100;
                              setPiMargen(Math.round(newMargin));
                            }
                          }}
                          className="w-full bg-brand-bg border border-brand-border rounded-2xl p-4 pl-10 font-display font-black text-2xl text-brand-text focus:ring-2 focus:ring-brand-green/20 outline-none transition-all"
                        />
                      </div>
                      <div className="flex justify-between items-center px-1">
                        <p className="text-[9px] text-brand-muted font-medium italic">Escribe el precio de venta real al público.</p>
                        {useIgv && (
                          <div className="text-[8px] text-brand-green font-bold uppercase text-right">
                             Neto: S/ {precioIdealMetrics.idealSinIgv.toFixed(2)} + IGV: S/ {precioIdealMetrics.montoIgv.toFixed(2)}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Smart Suggestion Box */}
                  <div className={`p-5 rounded-2xl border transition-all duration-500 flex items-start gap-4 ${
                    piMargen >= 40 ? 'bg-brand-green-dim border-brand-green/20' : 
                    piMargen >= 25 ? 'bg-brand-amber-dim border-brand-amber/20' : 
                    'bg-red-500/10 border-red-500/20'
                  }`}>
                    <div className={`p-2 rounded-xl shrink-0 ${
                      piMargen >= 40 ? 'bg-brand-green text-black' : 
                      piMargen >= 25 ? 'bg-brand-amber text-black' : 
                      'bg-red-500 text-white'
                    }`}>
                      {piMargen >= 40 ? <TrendingUp size={20} /> : piMargen >= 25 ? <CheckCircle2 size={20} /> : <AlertTriangle size={20} />}
                    </div>
                    <div className="space-y-1">
                      <h4 className={`text-xs font-black uppercase tracking-widest ${
                        piMargen >= 40 ? 'text-brand-green' : 
                        piMargen >= 25 ? 'text-brand-amber' : 
                        'text-red-500'
                      }`}>
                        Sugerencia Óptima: {piMargen >= 40 ? 'Escalar Negocio' : piMargen >= 25 ? 'Sostenibilidad' : 'Atención Inmediata'}
                      </h4>
                      <p className="text-sm text-brand-text font-medium leading-snug">
                        {piMargen >= 40 ? 'Tienes un margen estelar. Es el momento ideal para invertir en publicidad o mejorar tu presentación para captar más clientes.' : 
                         piMargen >= 25 ? 'Estás en la zona segura. Este margen permite cubrir tus costos y tener una ganancia decente, pero cuida los descuentos excesivos.' : 
                         'Tu margen es muy ajustado. Cualquier gasto inesperado podría causar pérdidas. Te sugerimos subir el precio o reducir tus costos variables.'}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-brand-green p-8 rounded-3xl text-black space-y-2 shadow-2xl shadow-brand-green/20">
                <span className="text-[9px] uppercase font-black tracking-widest opacity-60 font-sans">Tu Referencia: Precio Ideal Recomendado</span>
                <div className="font-display text-5xl font-black tracking-tighter italic">S/ {precioIdealMetrics.idealFinal.toFixed(2)}</div>
                <p className="font-sans font-bold opacity-70 text-sm italic">
                  Este es el precio final sugerido al cliente para ganar el {piMargen}% neto 
                  {useFijos ? ' (cubriendo fijos)' : ' (sin fijos)'}
                  {useIgv ? ' e incluyendo IGV.' : '.'}
                </p>
              </div>

              <div className="flex gap-4 pt-4">
                <button onClick={() => setStep(1)} className="flex-1 bg-brand-surface hover:bg-brand-surface-light text-brand-text py-4 rounded-xl font-bold flex items-center justify-center gap-2 border border-brand-border transition-all">
                  <ChevronLeft size={18} /> Volver
                </button>
                <button onClick={() => { setStep(3); setMPrecio(Math.round(precioIdealMetrics.ideal)); }} className="flex-1 bg-brand-green text-black py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-transform active:scale-95">
                  Analizar mi Menudeo <ChevronRight size={18} />
                </button>
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-8 pb-12 lg:pb-24"
            >
              <header className="space-y-2">
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-brand-green-dim border border-brand-green/20 rounded-full text-brand-green text-[9px] font-bold uppercase tracking-widest">
                  <ShoppingBag size={12} />
                  Venta al Menudeo
                </div>
                <h2 className="font-display text-2xl font-extrabold tracking-tight text-brand-text">Simula tu Venta Actual</h2>
                <p className="text-brand-muted font-medium text-sm">Ahora ajustemos el precio final al que vas a vender realmente.</p>
              </header>

              <GuideNote>
                Aquí comparas tu "Precio Ideal" contra lo que el mercado realmente paga. Si tu margen real baja de 20%, 
                significa que estás trabajando mucho por muy poco. ¡Ajusta tu estrategia!
              </GuideNote>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-brand-surface border border-brand-border rounded-2xl p-6 space-y-4">
                  <h3 className="text-xs font-bold text-brand-muted uppercase tracking-widest">Gastos Variables Reales</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <InputField label="Costo Base" value={mCostoBase} onChange={(v) => setMCostoBase(Number(v))} />
                    <InputField label="Extras (Envío/Empaque)" value={mMovilidad + mEnvio + mEmpaque + mOtros} onChange={(v) => setMOtros(Number(v))} hint="Otros gastos por unidad" />
                    <div className="col-span-full p-3 rounded-xl bg-brand-surface-light border border-brand-border">
                       <span className="text-[10px] text-brand-muted font-bold block uppercase tracking-tighter">Costo Total para este análisis:</span>
                       <div className="text-lg font-black text-brand-text">S/ {mCostoTotal.toFixed(2)}</div>
                    </div>
                  </div>
                </div>
                
                <div className="bg-brand-surface border border-brand-border rounded-2xl p-6 space-y-4">
                  <h3 className="text-xs font-bold text-brand-muted uppercase tracking-widest">Configuración de Venta</h3>
                  <InputField label="Precio de Venta Final (S/)" value={mPrecio} onChange={(v) => setMPrecio(Number(v))} hint="El precio que le das al cliente" />
                  <InputField label="Ventas Mensuales Reales" value={mUnidades} onChange={(v) => setMUnidades(Number(v))} hint="¿Cuántas crees vender?" />
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                <Metric label="Ganas por unidad" value={`S/ ${menudeoMetrics.gan.toFixed(2)}`} status={menudeoMetrics.gan > 0 ? 'good' : 'bad'} />
                <Metric label="Margen Real" value={`${menudeoMetrics.mar.toFixed(1)}%`} status={menudeoMetrics.mar >= 30 ? 'good' : menudeoMetrics.mar >= 15 ? 'warn' : 'bad'} />
                <Metric label="Ganancia Neta" value={`S/ ${menudeoMetrics.neta.toFixed(2)}`} status={menudeoMetrics.neta > 0 ? 'good' : 'bad'} />
                <Metric label="Pto. Equilibrio" value={`${menudeoMetrics.pte || '—'} unid.`} status={menudeoMetrics.pte && menudeoMetrics.pte <= mUnidades ? 'good' : 'warn'} />
              </div>

              <div className="bg-brand-surface border border-brand-green/20 p-6 rounded-2xl flex items-center gap-4">
                <div className="bg-brand-green-dim p-3 rounded-full text-brand-green">
                  <TrendingUp size={24} />
                </div>
                <div>
                   <h4 className="text-xs font-black uppercase text-brand-muted tracking-widest font-sans">Dato de Supervivencia</h4>
                   <p className="text-sm font-sans font-medium text-brand-text">
                    Debes vender mínimo <span className="text-brand-green font-black">{menudeoMetrics.pte || '—'} unidades</span> solo para pagar tus gastos fijos (alquiler, luz, etc). Todo lo que vendas después es tu ganancia real.
                   </p>
                </div>
              </div>

              <RecommendationBox 
                title="¿Cómo están tus números?"
                metrics={menudeoMetrics}
                costo={mCostoTotal}
                suggestedPrice={mCostoTotal / 0.65}
              />

              <div className="flex gap-4 pt-4">
                <button onClick={() => setStep(2)} className="flex-1 bg-brand-surface hover:bg-brand-surface-light text-brand-text py-4 rounded-xl font-bold flex items-center justify-center gap-2 border border-brand-border transition-all">
                  <ChevronLeft size={18} /> Volver
                </button>
                <button onClick={() => setStep(4)} className="flex-1 bg-brand-green text-black py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-transform active:scale-95">
                  Venta por Mayor <ChevronRight size={18} />
                </button>
              </div>
            </motion.div>
          )}

          {step === 4 && (
            <motion.div key="step4" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-8">
              <header className="space-y-2">
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-brand-green-dim border border-brand-green/20 rounded-full text-brand-green text-[9px] font-bold uppercase tracking-widest">
                  <Users size={12} />
                  Venta por Mayor
                </div>
                <h2 className="font-display text-2xl font-extrabold tracking-tight text-brand-text">Estrategia por Mayor</h2>
                <p className="text-brand-muted font-medium text-sm">Si alguien te compra volumen, ¿cuánta ganancia sacrificas?</p>
              </header>

              <GuideNote>
                Vender por mayor es un juego de volumen. Ganas menos por unidad, pero el dinero entra más rápido. 
                Asegúrate de que tu ganancia neta total sea mayor que vendiendo de uno en uno.
              </GuideNote>

              <div className="space-y-6">
                <div className="bg-brand-surface border border-brand-border rounded-2xl p-6 transition-colors">
                  <h3 className="text-xs font-bold text-brand-muted uppercase tracking-widest mb-4">Referencia de Costos</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <InputField label="Tu Costo Unitario Actual (S/)" value={mayCu} onChange={(v) => setMayCu(Number(v))} hint="Costo base de este producto" />
                    <InputField label="Costo Mayorista Especial (S/)" value={mayCm} onChange={(v) => setMayCm(Number(v))} hint="Si compras en gran volumen" />
                  </div>
                </div>

                <div className="bg-brand-surface border border-brand-border rounded-2xl p-6 transition-colors">
                  <h3 className="text-xs font-bold text-brand-muted uppercase tracking-widest mb-4">Tus Ventas al Por Mayor</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <InputField label="Precio Venta x Mayor (S/)" value={mayPv} onChange={setMayPv} />
                    <InputField label="Unidades Mínimas" value={mayMinV} onChange={setMayMinV} />
                    <InputField label="Ventas Proyectadas (unid)" value={mayUn} onChange={setMayUn} />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                <Metric label="Ganas por unidad" value={`S/ ${mayorMetrics.gan.toFixed(2)}`} status={mayorMetrics.gan > 0 ? 'good' : 'bad'} />
                <Metric label="Margen Mayor" value={`${mayorMetrics.mar.toFixed(1)}%`} status={mayorMetrics.mar >= 25 ? 'good' : mayorMetrics.mar >= 15 ? 'warn' : 'bad'} />
                <Metric label="Ahorro en Compra" value={`S/ ${mayorMetrics.aho.toFixed(2)}`} status="good" />
                <Metric label="Ganancia Canal" value={`S/ ${mayorMetrics.netaCant.toFixed(2)}`} status={mayorMetrics.netaCant > 0 ? 'good' : 'bad'} />
              </div>

              <div className="flex gap-4 pt-4">
                <button onClick={() => setStep(3)} className="flex-1 bg-brand-surface hover:bg-brand-surface-light text-brand-text py-4 rounded-xl font-bold flex items-center justify-center gap-2 border border-brand-border transition-all">
                  <ChevronLeft size={18} /> Volver
                </button>
                <button onClick={() => setStep(5)} className="flex-1 bg-brand-green text-black py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-transform active:scale-95">
                  Proveedores <ChevronRight size={18} />
                </button>
              </div>
            </motion.div>
          )}

          {step === 5 && (
            <motion.div key="step5" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-8 pb-12 lg:pb-24">
              <header className="space-y-2">
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-brand-green-dim border border-brand-green/20 rounded-full text-brand-green text-[9px] font-bold uppercase tracking-widest">
                  <Truck size={12} />
                  Comparador
                </div>
                <h2 className="font-display text-2xl font-extrabold tracking-tight text-brand-text">Analiza Proveedores</h2>
                <p className="text-brand-muted font-medium text-sm">Compara cuál opción de compra te deja más margen final.</p>
              </header>

              <GuideNote>
                Un proveedor te puede cobrar menos, pero quizás te pide comprar mucho volumen y estancas tu dinero. 
                Aquí comparamos la ganancia neta por unidad para que elijas al que más te hace ganar.
              </GuideNote>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div className="bg-brand-surface border border-brand-border rounded-2xl p-6 space-y-4">
                  <h3 className="font-display font-bold text-brand-green">Opcion A</h3>
                  <div className="space-y-4">
                    <InputField label="Nombre" type="text" value={paNom} onChange={(v) => setPaNom(v as string)} />
                    <InputField label="Costo x unidad (S/)" value={paC} onChange={(v) => setPaC(Number(v))} />
                    <InputField label="Mínimo compra (unid)" value={paMin} onChange={(v) => setPaMin(Number(v))} />
                    <div className="p-3 bg-brand-bg rounded-lg border border-brand-border">
                       <span className="text-[10px] uppercase font-bold text-brand-muted">Ganancia Est:</span>
                       <div className="font-bold text-brand-green">S/ {provComparison.ganaA.toFixed(2)} / u</div>
                    </div>
                  </div>
                </div>
                <div className="bg-brand-surface border border-brand-border rounded-2xl p-6 space-y-4">
                  <h3 className="font-display font-bold text-brand-amber">Opcion B</h3>
                  <div className="space-y-4">
                    <InputField label="Nombre" type="text" value={pbNom} onChange={(v) => setPbNom(v as string)} />
                    <InputField label="Costo x unidad (S/)" value={pbC} onChange={(v) => setPbC(Number(v))} />
                    <InputField label="Mínimo compra (unid)" value={pbMin} onChange={(v) => setPbMin(Number(v))} />
                    <div className="p-3 bg-brand-bg rounded-lg border border-brand-border">
                       <span className="text-[10px] uppercase font-bold text-brand-muted">Ganancia Est:</span>
                       <div className="font-bold text-brand-amber">S/ {provComparison.ganaB.toFixed(2)} / u</div>
                    </div>
                  </div>
                </div>
                <div className="bg-brand-surface border border-brand-border rounded-2xl p-6 space-y-4">
                  <h3 className="font-display font-bold text-brand-muted uppercase tracking-widest text-[10px]">Configuración de Venta</h3>
                  <div className="space-y-4">
                    <InputField label="Precio Venta Estimado (S/)" value={provPv} onChange={(v) => setProvPv(Number(v))} hint="Precio al que piensas venderlo" />
                    <div className="p-4 bg-brand-blue/10 border border-brand-blue/20 rounded-xl space-y-2">
                       <p className="text-[10px] text-brand-muted font-medium italic leading-snug">
                         Este precio se usa para comparar el margen de ganancia real entre ambos proveedores.
                       </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-brand-surface border border-brand-green/20 rounded-2xl p-8 text-center space-y-4 shadow-2xl shadow-brand-green/5">
                <h3 className="text-sm font-bold text-brand-muted uppercase tracking-widest">La mejor opción es</h3>
                <div className="font-display text-4xl font-black text-brand-green uppercase tracking-tight">
                  {provComparison.aWins ? paNom : pbNom}
                </div>
                <p className="text-brand-muted text-sm border-t border-brand-border pt-4 mt-4 leading-relaxed">
                  {provComparison.aWins 
                    ? `Esta opción te permite ganar S/ ${(provComparison.ganaA - provComparison.ganaB).toFixed(2)} más por cada venta.` 
                    : `Esta opción te permite ganar S/ ${(provComparison.ganaB - provComparison.ganaA).toFixed(2)} más por cada venta.`}
                </p>
              </div>

              <div className="flex gap-4 pt-4">
                <button onClick={() => setStep(4)} className="flex-1 bg-brand-surface hover:bg-brand-surface-light text-brand-text py-4 rounded-xl font-bold flex items-center justify-center gap-2 border border-brand-border transition-all">
                  <ChevronLeft size={18} /> Volver
                </button>
                <button onClick={() => setStep(6)} className="flex-1 bg-brand-green text-black py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-transform active:scale-95">
                  Promociones <ChevronRight size={18} />
                </button>
              </div>
            </motion.div>
          )}

          {step === 6 && (
            <motion.div key="step6" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-8 pb-12 lg:pb-24">
              <header className="space-y-2">
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-brand-green-dim border border-brand-green/20 rounded-full text-brand-green text-[9px] font-bold uppercase tracking-widest">
                  <Percent size={12} />
                  Simulador
                </div>
                <h2 className="font-display text-2xl font-extrabold tracking-tight text-brand-text">Simula Promociones</h2>
                <p className="text-brand-muted font-medium text-sm">Hagamos ofertas sin destruir tu rentabilidad.</p>
              </header>

              <GuideNote>
                Muchos creen que las ofertas son para "mover mercadería". Pero si el descuento es muy alto, 
                puedes terminar trabajando gratis. Juega con los niveles para encontrar el punto exacto.
              </GuideNote>

              <div className="bg-brand-surface border border-brand-border rounded-2xl p-6 space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 font-sans">
                  {/* CONFIGURACIÓN: DATOS FIJOS */}
                  <div className="space-y-6">
                    <div className="p-5 bg-brand-surface-light border border-brand-border rounded-xl space-y-4">
                      <h4 className="text-[10px] font-black text-brand-muted uppercase tracking-[0.2em] flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-brand-muted" />
                        1. Tus Datos Invariables
                      </h4>
                      <div className="grid grid-cols-2 gap-4">
                        <InputField label="Costo Base (S/)" value={prCostoBase} onChange={(v) => setPrCostoBase(Number(v))} />
                        <InputField label="Precio Lista (S/)" value={prPrecio} onChange={(v) => setPrPrecio(Number(v))} />
                      </div>
                      <p className="text-[9px] text-brand-muted italic mt-1 pb-1">
                        * Estos datos son fijos. El costo de tu producto NO cambia aunque des descuentos.
                      </p>
                    </div>

                    <div className="p-5 bg-brand-bg border border-brand-border rounded-xl space-y-4">
                      <h4 className="text-[10px] font-black text-brand-muted uppercase tracking-[0.2em] flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-brand-green" />
                        2. Configura tu Oferta
                      </h4>
                      <div className="grid grid-cols-2 gap-2">
                        {[
                          { id: 'desc', label: 'Dcto. %' },
                          { id: '2x1', label: '2 x 1' },
                          { id: '3x2', label: '3 x 2' },
                          { id: '2do50', label: '2do al 50%' }
                        ].map((t) => (
                          <button
                            key={t.id}
                            onClick={() => setPrTipo(t.id as any)}
                            className={`py-3 px-1 rounded-lg text-xs font-bold transition-all border ${
                              prTipo === t.id 
                                ? 'bg-brand-green text-black border-brand-green' 
                                : 'bg-brand-surface text-brand-muted border-brand-border hover:border-brand-text'
                            }`}
                          >
                            {t.label}
                          </button>
                        ))}
                      </div>
                      
                      {prTipo === 'desc' && (
                        <div className="space-y-3 pt-2">
                          <div className="flex justify-between text-[10px] font-bold text-brand-muted uppercase">
                            <span>Mueve para aplicar descuento:</span>
                            <span className="text-brand-green text-sm">{prDesc}%</span>
                          </div>
                          <input 
                            type="range" min="5" max="60" step="5" value={prDesc} 
                            onChange={(e) => setPrDesc(Number(e.target.value))} 
                            className="w-full h-1.5 bg-brand-surface-light rounded-lg accent-brand-green cursor-pointer" 
                          />
                        </div>
                      )}
                    </div>
                  </div>

                  {/* RESULTADO: ANÁLISIS DE IMPACTO */}
                  <div className="space-y-6">
                    <div className="p-6 bg-brand-surface-light border border-brand-border rounded-2xl space-y-5">
                      <h4 className="text-[10px] font-black text-brand-muted uppercase tracking-[0.2em]">3. Análisis del Pack: {promoMetrics.label}</h4>
                      
                      <div className="space-y-4">
                        <div className="bg-brand-bg p-4 rounded-xl border border-brand-border">
                          <div className="flex justify-between items-center mb-1">
                            <span className="text-[10px] uppercase font-bold text-brand-muted">Precio del Pack</span>
                            <span className="text-lg font-black text-brand-green">S/ {promoMetrics.precioTotalPack.toFixed(2)}</span>
                          </div>
                          <p className="text-[9px] text-brand-muted italic leading-tight">
                            Lo que paga el cliente por {promoMetrics.unitsPerPromo} {promoMetrics.unitsPerPromo === 1 ? 'unidad' : 'unidades'}.
                          </p>
                        </div>

                        <div className="bg-brand-bg p-4 rounded-xl border border-brand-border">
                          <div className="flex justify-between items-center mb-1">
                            <span className="text-[10px] uppercase font-bold text-brand-muted">Costo del Pack</span>
                            <span className="text-lg font-black text-brand-red">S/ {promoMetrics.costoTotalPack.toFixed(2)}</span>
                          </div>
                          <p className="text-[9px] text-brand-muted italic leading-tight">
                            Tu costo total por entregar {promoMetrics.unitsPerPromo} {promoMetrics.unitsPerPromo === 1 ? 'unidad' : 'unidades'}.
                            <br/>(Basado en tu costo unitario de S/ {prCostoTotal.toFixed(2)})
                          </p>
                        </div>

                        <div className="p-5 bg-brand-green/10 rounded-2xl border border-brand-green/40 shadow-inner">
                          <div className="flex justify-between items-center">
                             <div className="space-y-0.5">
                               <span className="text-[10px] font-black text-brand-green uppercase tracking-widest block">Ganancia Líquida</span>
                               <span className="text-[9px] text-brand-green/80 font-bold italic">Dinero real que te queda por cada venta</span>
                             </div>
                             <span className="text-3xl font-black text-brand-green">S/ {promoMetrics.gananciaPorPack.toFixed(2)}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* CALCULADORA DE VOLUMEN */}
              <div className="bg-brand-surface border border-brand-green/30 rounded-[2.5rem] p-8 space-y-6 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
                  <Calculator size={120} />
                </div>
                
                <div className="relative z-10">
                   <h3 className="font-display text-2xl font-black text-brand-text mb-2">Calculadora de Ganancia Total</h3>
                   <p className="text-brand-muted text-sm font-medium mb-6">¿Cuánto dinero te quedará neto si vendes varias de estas promos?</p>
                   
                   <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                     <div className="space-y-4">
                        <div className="flex justify-between items-center">
                          <label className="text-sm font-bold text-brand-text">Quiero vender:</label>
                          <span className="text-2xl font-display font-black text-brand-green">{prTargetUnits} <span className="text-xs">promos</span></span>
                        </div>
                        <input 
                          type="range" min="1" max="200" value={prTargetUnits} 
                          onChange={(e) => setPrTargetUnits(Number(e.target.value))} 
                          className="w-full h-2 bg-brand-surface-light rounded-lg accent-brand-green cursor-pointer" 
                        />
                        <p className="text-[10px] text-brand-muted italic">
                          Equivale a entregar <strong>{prTargetUnits * promoMetrics.unitsPerPromo} unidades</strong> de producto.
                        </p>
                     </div>

                     <div className="p-6 bg-brand-green rounded-3xl text-black shadow-xl shadow-brand-green/20">
                        <span className="text-[10px] font-black uppercase tracking-widest block mb-1 opacity-70">Ganancia Neta en tu Bolsillo</span>
                        <div className="text-4xl font-display font-black">S/ {promoMetrics.gananciaTotal.toFixed(2)}</div>
                        <div className="w-full h-px bg-black/10 my-3" />
                        <p className="text-xs font-bold opacity-80 leading-tight">
                          Si logras vender <strong>{prTargetUnits}</strong> promociones de tipo <strong>{promoMetrics.label}</strong>, esto es lo que te queda libre después de pagar los productos.
                        </p>
                     </div>
                   </div>

                   {/* TABLA DE PROYECCIONES RÁPIDAS */}
                   <div className="mt-8 pt-8 border-t border-brand-border">
                      <h4 className="text-[10px] font-black text-brand-muted uppercase tracking-[0.2em] mb-4">Proyección rápida de ganancias</h4>
                      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                        {[1, 5, 20, 50, 100].map((vol) => (
                          <div key={vol} className="bg-brand-surface-light border border-brand-border p-3 rounded-2xl text-center">
                            <div className="text-[10px] font-bold text-brand-muted uppercase">Vendes {vol}</div>
                            <div className="font-display font-black text-brand-text">S/ {(promoMetrics.gananciaPorPack * vol).toFixed(0)}</div>
                            <div className="text-[8px] text-brand-muted mt-1 italic">Ganancia neta</div>
                          </div>
                        ))}
                      </div>
                   </div>
                </div>
              </div>

              <div className="flex gap-4 pt-4">
                <button onClick={() => setStep(5)} className="flex-1 bg-brand-surface hover:bg-brand-surface-light text-brand-text py-4 rounded-xl font-bold flex items-center justify-center gap-2 border border-brand-border transition-all">
                  <ChevronLeft size={18} /> Volver
                </button>
                <button onClick={() => setStep(7)} className="flex-1 bg-brand-green text-black py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-transform active:scale-95">
                  Resumen Final <ChevronRight size={18} />
                </button>
              </div>
            </motion.div>
          )}

          {step === 7 && (
            <motion.div key="step7" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="space-y-8 pb-12 lg:pb-24">
              <header className="space-y-2">
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-brand-green-dim border border-brand-green/20 rounded-full text-brand-green text-[9px] font-bold uppercase tracking-widest">
                  <FileText size={12} />
                  Resumen Final
                </div>
                <h2 className="font-display text-2xl font-extrabold tracking-tight text-brand-text">Tu Hoja de Ruta</h2>
                <p className="text-brand-muted font-medium text-sm">Aquí tienes la salud financiera de tu emprendimiento.</p>
              </header>

              <GuideNote>
                Este es tu tablero de control. Si los números están en verde, vas por buen camino. 
                Si hay alertas, es momento de ajustar costos o subir precios. ¡Tú tienes el poder!
              </GuideNote>

              <div className="bg-brand-surface border border-brand-border rounded-3xl overflow-hidden shadow-xl shadow-black/5 dark:shadow-none transition-colors">
                <div className="bg-brand-green p-6 text-black flex justify-between items-center">
                  <div>
                    <h3 className="font-display font-black text-xl">Balance Mensual</h3>
                    <p className="text-sm font-medium opacity-70">Integrando menudeo y mayor</p>
                  </div>
                  <TrendingUp size={32} />
                </div>
                
                <div className="p-8 space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8 pb-8 border-b border-brand-border">
                    <div className="space-y-1">
                      <span className="text-[10px] uppercase font-bold text-brand-muted tracking-widest">Margen Menudeo</span>
                      <div className="font-display text-3xl font-bold text-brand-text">{menudeoMetrics.mar.toFixed(1)}%</div>
                      <div className={`text-[10px] uppercase font-bold ${menudeoMetrics.mar >= 30 ? 'text-brand-green' : 'text-brand-amber'}`}>
                        {menudeoMetrics.mar >= 30 ? 'Saludable' : 'Revisar costos'}
                      </div>
                    </div>
                    <div className="space-y-1">
                      <span className="text-[10px] uppercase font-bold text-brand-muted tracking-widest">Margen Mayor</span>
                      <div className="font-display text-3xl font-bold text-brand-text">{mayorMetrics.mar.toFixed(1)}%</div>
                      <div className={`text-[10px] uppercase font-bold ${mayorMetrics.mar >= 25 ? 'text-brand-green' : 'text-brand-amber'}`}>
                        {mayorMetrics.mar >= 25 ? 'Saludable' : 'Bajo margen'}
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="flex justify-between items-center bg-brand-surface-light p-4 rounded-xl transition-colors">
                      <span className="text-sm font-medium text-brand-muted">Ingresos Brutos Est.</span>
                      <span className="font-display font-bold text-brand-text">S/ {(mPrecio * mUnidades + mayPv * mayUn).toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between items-center bg-brand-surface-light p-4 rounded-xl transition-colors">
                      <span className="text-sm font-medium text-brand-muted">Inversión en Stock</span>
                      <span className="font-display font-bold text-brand-text">S/ {(mCostoTotal * mUnidades + mayCm * mayUn).toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between items-center bg-brand-surface-light p-4 rounded-xl transition-colors">
                      <span className="text-sm font-medium text-brand-muted">Gastos Operativos (Fijos)</span>
                      <span className="font-display font-bold text-brand-text">S/ {mFijos.toFixed(2)}</span>
                    </div>
                  </div>

                  <div className="pt-4 mt-4">
                    <div className="bg-brand-green-dim border border-brand-green/30 p-8 rounded-3xl text-center space-y-2 shadow-inner">
                       <span className="text-[9px] uppercase font-black text-brand-green tracking-widest font-sans">Ganancia Neta Final</span>
                       <div className="font-display text-5xl md:text-7xl font-black text-brand-green drop-shadow-[0_0_15px_rgba(0,232,122,0.4)] tracking-tighter italic">
                        S/ {totalSummary.total.toFixed(2)}
                       </div>
                       <p className="text-brand-green/70 text-[13px] font-sans font-bold italic mt-2">¡Felicidades! Esto es lo que realmente te queda en el bolsillo.</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Goal Projection Section */}
              <div className="bg-brand-surface border border-brand-border rounded-3xl p-8 space-y-8">
                <div className="flex flex-col gap-2">
                  <div className="inline-flex items-center gap-2 px-3 py-1 bg-brand-amber-dim border border-brand-amber/20 rounded-full text-brand-amber text-[9px] font-bold uppercase tracking-widest self-start">
                    <TrendingUp size={12} />
                    Proyector de Metas
                  </div>
                  <h3 className="font-display text-2xl font-extrabold text-brand-text italic leading-tight">¿Cuál es tu meta de ganancia al mes?</h3>
                  <p className="text-brand-muted text-sm font-medium font-sans italic">Ajusta tu meta para saber cuánto esfuerzo necesitas.</p>
                </div>

                <div className="bg-brand-surface-light p-8 rounded-2xl border border-brand-border space-y-6">
                  <div className="flex justify-between items-center bg-brand-bg px-4 py-2 rounded-xl border border-brand-border">
                    <span className="text-xs font-bold text-brand-muted uppercase font-sans">Meta de Ganancia</span>
                    <span className="font-display text-2xl font-black text-brand-green">S/ {targetProfit.toLocaleString()}</span>
                  </div>
                  
                  <input 
                    type="range" min="500" max="20000" step="500" value={targetProfit} onChange={(e) => setTargetProfit(Number(e.target.value))}
                    className="w-full h-2 bg-brand-border rounded-lg appearance-none cursor-pointer accent-brand-green"
                  />

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-brand-surface border border-brand-green/20 p-5 rounded-2xl space-y-1">
                      <span className="text-[9px] uppercase font-bold text-brand-muted font-sans">Menudeo Requerido</span>
                      <div className="font-display text-2xl font-black text-brand-green italic">
                        {Math.ceil((targetProfit + mFijos) / (menudeoMetrics.gan || 1))} unid.
                      </div>
                      <p className="text-[10px] text-brand-muted font-sans font-medium italic">Ventas de hoy para lograrlo</p>
                    </div>
                    <div className="bg-brand-surface border border-brand-amber/20 p-5 rounded-2xl space-y-1">
                      <span className="text-[9px] uppercase font-bold text-brand-muted font-sans">Al por Mayor Requerido</span>
                      <div className="font-display text-2xl font-black text-brand-amber italic">
                        {Math.ceil((targetProfit + mFijos) / (mayorMetrics.gan || 1))} unid.
                      </div>
                      <p className="text-[10px] text-brand-muted font-sans font-medium italic">Volumen para lograrlo</p>
                    </div>
                  </div>

                  <div className="bg-brand-green p-6 rounded-2xl text-black shadow-lg shadow-brand-green/20">
                     <p className="text-sm font-sans font-bold leading-snug italic">
                      "Para meter S/ {targetProfit.toLocaleString()} a tu bolsillo, el negocio debe mover hoy mismo S/ {((targetProfit + mFijos + (mCostoTotal * (targetProfit + mFijos) / (menudeoMetrics.gan || 1)))).toLocaleString(undefined, { maximumFractionDigits: 0 })} en ventas totales."
                     </p>
                  </div>
                </div>
              </div>

              <div className="flex gap-4 pt-4">
                <button onClick={() => setStep(1)} className="flex-1 bg-brand-surface hover:bg-brand-surface-light text-brand-text py-4 rounded-xl font-bold flex items-center justify-center gap-2 border border-brand-border transition-all">
                  Reiniciar
                </button>
                <button onClick={() => window.print()} className="flex-1 bg-brand-green text-black py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-transform active:scale-95 font-display shadow-lg shadow-brand-green/20">
                  <Printer size={18} /> Guardar PDF
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer Navigation (Mobile) */}
      <footer className="lg:hidden fixed bottom-0 left-0 right-0 bg-brand-bg/80 backdrop-blur-xl border-t border-brand-border p-2 flex justify-around items-center z-50 overflow-x-auto transition-colors duration-300">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setStep(item.id as Step)}
            className={`flex flex-col items-center gap-1 p-2 rounded-xl transition-all min-w-[60px] ${
              step === item.id ? 'text-brand-green bg-brand-green-dim' : 'text-brand-muted'
            }`}
          >
            <item.icon size={18} />
            <span className="text-[9px] font-black uppercase tracking-tighter">{item.label}</span>
          </button>
        ))}
      </footer>
    </div>
  );
}

// --- Helper Components ---

interface InputFieldProps {
  label: string;
  value: number | string;
  onChange: (val: number | string) => void;
  hint?: string;
  type?: 'number' | 'text';
}

function InputField({ label, value, onChange, hint, type = 'number' }: InputFieldProps) {
  return (
    <div className="flex flex-col gap-1.5 ring-1 ring-brand-border focus-within:ring-brand-green/30 p-3 rounded-xl bg-brand-surface transition-all">
      <label className="text-[10px] font-bold text-brand-muted uppercase tracking-widest">{label}</label>
      <input 
        type={type}
        value={value}
        onChange={(e) => onChange(type === 'number' ? Number(e.target.value) : e.target.value)}
        className="bg-transparent border-none outline-none font-display text-lg font-bold text-brand-text placeholder:text-brand-text/10 w-full"
      />
      {hint && <span className="text-[10px] text-brand-muted opacity-60 italic">{hint}</span>}
    </div>
  );
}

function RecommendationBox({ title, metrics, costo, suggestedPrice }: any) {
  const mar = metrics.mar;
  
  const getRec = () => {
    if (mar >= 40) return {
      body: 'Excelente margen. Tienes espacio para crecer y hacer promociones sin arriesgar tu negocio.',
      bullets: ['Puedes dar descuentos de hasta 20% y seguir ganando', 'Enfócate en volumen ahora']
    };
    if (mar >= 25) return {
      body: 'Buen margen. Tu negocio es sano pero ten cuidado con los descuentos agresivos.',
      bullets: ['Evita bajar de S/ ' + (costo / 0.8).toFixed(0) + ' el precio', 'Busca negociar con proveedores']
    };
    return {
      body: 'Margen bajo. Estás ganando poco — un gasto inesperado puede complicarte.',
      bullets: ['Sugerimos subir el precio a S/ ' + suggestedPrice.toFixed(0), 'No hagas descuentos por ahora']
    };
  };

  const rec = getRec();

  return (
    <div className="bg-brand-surface border border-brand-border p-6 rounded-2xl space-y-4">
      <div className="flex items-center gap-2">
        <div className={`p-2 rounded-lg ${mar >= 25 ? 'bg-brand-green-dim text-brand-green' : 'bg-brand-amber-dim text-brand-amber'}`}>
          <CheckCircle2 size={16} />
        </div>
        <h3 className="font-display font-bold text-brand-text">{title}</h3>
      </div>
      <p className="text-sm text-brand-muted leading-relaxed">{rec.body}</p>
      <ul className="space-y-2">
        {rec.bullets.map((b: string, i: number) => (
          <li key={i} className="flex gap-2 text-xs text-brand-green font-medium">
            <span className="shrink-0">•</span> {b}
          </li>
        ))}
      </ul>
    </div>
  );
}
