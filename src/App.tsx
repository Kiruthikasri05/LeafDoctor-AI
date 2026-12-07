import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useTranslation } from 'react-i18next';
import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import { 
  PieChart, 
  Pie, 
  Cell, 
  ResponsiveContainer, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  LineChart, 
  Line 
} from 'recharts';
import { 
  Upload, 
  Camera,
  Leaf, 
  ShieldCheck, 
  XCircle,
  AlertCircle, 
  Sun, 
  Ban, 
  RefreshCcw,
  Info,
  Activity,
  History,
  Trash2,
  Calendar,
  ChevronRight,
  ExternalLink,
  LogOut,
  Loader2,
  BarChart3,
  TrendingUp,
  Award,
  Gauge,
  AlertTriangle,
  Search,
  Shield,
  Thermometer,
  Droplets,
  CloudRain,
  Wind,
  MapPin,
  CloudSun
} from 'lucide-react';
import { analyzePlantImage, translateResult } from './lib/gemini';
import { PlantAnalysisResult, Step, HistoryItem, Fertilizer, WeatherData } from './types';
import { AuthProvider, useAuth } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Login from './components/Login';
import Signup from './components/Signup';
import LanguageSelector from './components/LanguageSelector';
import AIFarmerChat from './components/AIFarmerChat';
import { fertilizerRecommendations } from './lib/fertilizers';
import { fetchWeather, fetchWeatherByCity } from './services/weatherService';

function MainApp() {
  const { user, logout } = useAuth();
  const { t, i18n } = useTranslation();
  const [step, setStep] = useState<Step>('upload');
  const [image, setImage] = useState<string | null>(null);
  const [result, setResult] = useState<PlantAnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [isTranslating, setIsTranslating] = useState(false);
  const originalResultRef = useRef<PlantAnalysisResult | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [cameraOpen, setCameraOpen] = useState(false);
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [weatherLoading, setWeatherLoading] = useState(false);
  const [cityInput, setCityInput] = useState('');

  // Initial weather fetch based on location
  useEffect(() => {
    const initWeather = async () => {
      setWeatherLoading(true);
      if ("geolocation" in navigator) {
        navigator.geolocation.getCurrentPosition(
          async (position) => {
            const data = await fetchWeather(position.coords.latitude, position.coords.longitude);
            setWeather(data);
            setWeatherLoading(false);
          },
          async (error) => {
            console.warn("Geolocation access denied or failed", error);
            const data = await fetchWeather(12.9716, 77.5946); // Fallback to a default city if needed or mock
            setWeather(data);
            setWeatherLoading(false);
          }
        );
      } else {
        const data = await fetchWeather(12.9716, 77.5946);
        setWeather(data);
        setWeatherLoading(false);
      }
    };
    initWeather();
  }, []);

  const handleCityWeatherUpdate = async () => {
    if (!cityInput.trim()) return;
    setWeatherLoading(true);
    try {
      const data = await fetchWeatherByCity(cityInput);
      setWeather(data);
    } catch (err) {
      console.error(err);
    } finally {
      setWeatherLoading(false);
    }
  };

  // Helper to handle translation of results
  const applyTranslation = async (sourceResult: PlantAnalysisResult, targetLang: string) => {
    if (targetLang === 'en') {
      setResult(sourceResult);
      return;
    }

    setIsTranslating(true);
    try {
      const translated = await translateResult(sourceResult, targetLang);
      setResult(translated);
    } catch (err) {
      console.error("Translation implementation error:", err);
      setResult(sourceResult);
    } finally {
      setIsTranslating(false);
    }
  };

  // Handle Dynamic Translation when language changes
  useEffect(() => {
    if (originalResultRef.current) {
      applyTranslation(originalResultRef.current, i18n.language);
    }
  }, [i18n.language]);

  useEffect(() => {
    const savedHistory = localStorage.getItem('leafdoctor_history');
    if (savedHistory) {
      try {
        setHistory(JSON.parse(savedHistory));
      } catch (e) {
        console.error("Failed to parse history", e);
      }
    }
  }, []);

  const saveToHistory = (res: PlantAnalysisResult, img: string) => {
    const newItem: HistoryItem = {
      ...res,
      id: crypto.randomUUID(),
      timestamp: new Date().toISOString(),
      imageUrl: img
    };
    const updatedHistory = [newItem, ...history].slice(0, 50); // Keep last 50
    setHistory(updatedHistory);
    localStorage.setItem('leafdoctor_history', JSON.stringify(updatedHistory));
  };

  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem('leafdoctor_history');
    setSuccessMessage(t('messages.clearSuccess'));
    setTimeout(() => setSuccessMessage(null), 3000);
  };

  const viewHistoryDetail = (item: HistoryItem) => {
    const { id, timestamp, imageUrl, ...res } = item;
    
    // Set as original (assuming English or latest known state)
    originalResultRef.current = res; 
    setImage(imageUrl);
    
    // Apply current translation if needed
    if (i18n.language !== 'en') {
      applyTranslation(res, i18n.language);
    } else {
      setResult(res);
    }
    
    setStep('details');
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
        setError(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: "environment"
        }
      });

      setCameraOpen(true);
      
      // Use a small delay to ensure the modal is rendered and ref is available
      setTimeout(() => {
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      }, 100);

    } catch (error) {
      console.error("Camera access denied", error);
      alert("Camera access denied");
    }
  };

  const closeCamera = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      stream.getTracks().forEach(track => track.stop());
      videoRef.current.srcObject = null;
    }
    setCameraOpen(false);
  };

  const capturePhoto = () => {
    const canvas = canvasRef.current;
    const video = videoRef.current;

    if (!canvas || !video) return;

    const context = canvas.getContext("2d");
    if (!context) return;

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    context.drawImage(video, 0, 0);

    canvas.toBlob((blob) => {
      if (blob) {
        const file = new File([blob], "camera-image.jpg", {
          type: "image/jpeg",
        });

        const reader = new FileReader();
        reader.onloadend = () => {
          setImage(reader.result as string);
          setError(null);
          console.log("Camera image captured");
        };
        reader.readAsDataURL(file);
        
        closeCamera();
      }
    }, "image/jpeg");
  };

  const openCamera = () => {
    startCamera();
  };

  const startAnalysis = async () => {
    if (!image) return;
    setStep('analyze');
    setError(null);
    try {
      const analysisResult = await analyzePlantImage(image, 'image/jpeg');
      
      // Attach current weather data if available
      const finalResult = {
        ...analysisResult,
        weather: weather || undefined
      };

      originalResultRef.current = finalResult; // Store original English result for translation
      
      // If current language is not English, translate immediately
      if (i18n.language !== 'en') {
        const translated = await translateResult(finalResult, i18n.language);
        setResult(translated);
        saveToHistory(translated, image);
      } else {
        setResult(finalResult);
        saveToHistory(finalResult, image);
      }
      
      setStep('result');
    } catch (err) {
      setError(err instanceof Error ? err.message : t('messages.error'));
      setStep('upload');
    }
  };

  const reset = () => {
    setStep('upload');
    setImage(null);
    setResult(null);
    setError(null);
    setSuccessMessage(null);
  };

  const downloadPDF = async () => {
    try {
      console.log("Download started");

      const report = document.getElementById("leafdoctor-report");

      if (!report) {
        alert("Report section not found");
        return;
      }

      const canvas = await html2canvas(report, {
        scale: 2,
        useCORS: true,
        allowTaint: true,
        backgroundColor: "#ffffff",
        scrollY: -window.scrollY,
        onclone: (clonedDoc) => {
          // Keep safety fix for modern CSS colors (oklch/oklab) which html2canvas doesn't support
          const safeColor = "#4f6f52";
          const replaceModernColors = (text: string) => {
            if (!text) return text;
            return text
              .replace(/(oklch|oklab|color-mix)\([^)]+\)/g, safeColor)
              .replace(/--[\w-]+\s*:\s*(oklch|oklab|color-mix)\([^;]+\)/g, (match) => {
                const parts = match.split(':');
                return `${parts[0]}: ${safeColor}`;
              });
          };

          const styleElements = clonedDoc.getElementsByTagName("style");
          for (let i = 0; i < styleElements.length; i++) {
            try {
              styleElements[i].innerHTML = replaceModernColors(styleElements[i].innerHTML);
            } catch (e) {
              console.warn("Could not modify style element", e);
            }
          }

          const allElements = clonedDoc.querySelectorAll("*");
          allElements.forEach((node) => {
            const el = node as HTMLElement;
            try {
              if (el.style && el.style.cssText) {
                el.style.cssText = replaceModernColors(el.style.cssText);
              }
              const styleAttr = el.getAttribute('style');
              if (styleAttr) {
                el.setAttribute('style', replaceModernColors(styleAttr));
              }
            } catch (e) {}
          });
          
          const ignoreElements = clonedDoc.querySelectorAll('[data-html2canvas-ignore="true"]');
          ignoreElements.forEach(el => (el as HTMLElement).style.display = 'none');
        }
      });

      const imgData = canvas.toDataURL("image/png");

      const pdf = new jsPDF("p", "mm", "a4");

      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = pdf.internal.pageSize.getHeight();

      const imgWidth = pdfWidth;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;

      let heightLeft = imgHeight;
      let position = 0;

      pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);

      // Add a small footer or weather acknowledgement if present in result
      if (result?.weather) {
        pdf.setFontSize(8);
        pdf.setTextColor(150);
        pdf.text(`Weather Condition at analysis: ${result.weather.temp}°C, ${result.weather.humidity}% Humidity, Risk: ${result.weather.riskLevel}`, 10, pdfHeight - 10);
      }

      heightLeft -= pdfHeight;

      while (heightLeft > 0) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
        heightLeft -= pdfHeight;
      }

      const fileName = `LeafDoctor_Report_${Date.now()}.pdf`;

      pdf.save(fileName);

      console.log("PDF downloaded successfully");
      setSuccessMessage(t('messages.success'));
      setTimeout(() => setSuccessMessage(null), 3500);

    } catch (error) {
      console.error("PDF Error:", error);
      alert("Failed to download PDF");
    }
  };

  return (
    <div className="min-h-screen pb-12">
      {/* Header */}
      <header className="bg-white border-b border-gray-100 flex items-center justify-between px-3 sm:px-6 md:px-12 py-4 sticky top-0 z-50">
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <div className="bg-natural-primary p-1.5 sm:p-2 rounded-lg shadow-sm">
            <Leaf className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
          </div>
          <div>
            <h1 className="text-lg sm:text-xl font-bold text-natural-primary tracking-tight leading-tight">LeafDoctor AI</h1>
            <p className="text-[9px] sm:text-[10px] uppercase font-bold text-natural-accent tracking-[0.1em] sm:tracking-[0.2em] hidden sm:block">AI-Based Plant Disease Detection</p>
          </div>
        </div>
        
        <nav className="flex items-center gap-4 sm:gap-8 md:gap-10 text-[11px] sm:text-sm font-semibold">
          <button 
            onClick={() => setStep(result ? 'result' : 'upload')}
            className={`${step !== 'details' && step !== 'history' ? 'text-natural-primary pb-1 border-b-2 border-natural-primary' : 'text-natural-light hover:text-natural-primary'}`}
          >
            {t('nav.dashboard')}
          </button>
          <button 
            onClick={() => setStep('history')}
            className={`${step === 'history' ? 'text-natural-primary pb-1 border-b-2 border-natural-primary' : 'text-natural-light hover:text-natural-primary'}`}
          >
            {t('nav.history')}
          </button>
          <button 
            onClick={() => setStep('stats')}
            className={`${step === 'stats' ? 'text-natural-primary pb-1 border-b-2 border-natural-primary' : 'text-natural-light hover:text-natural-primary'}`}
          >
            {t('nav.stats')}
          </button>
          <button 
            onClick={() => setStep('details')}
            className={`${step === 'details' ? 'text-natural-primary pb-1 border-b-2 border-natural-primary' : 'text-natural-light hover:text-natural-primary'}`}
          >
            {t('nav.details')}
          </button>
        </nav>

        <div className="flex items-center gap-4 shrink-0">
          <LanguageSelector />
          <div className="relative">
            <button 
              onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
              className="flex items-center gap-2 p-1.5 pr-3 bg-natural-bg rounded-xl border border-gray-100 hover:border-natural-primary/30 transition-all"
            >
              <div className="w-8 h-8 rounded-lg bg-natural-primary flex items-center justify-center text-white font-bold text-xs">
                {user?.name.charAt(0)}
              </div>
              <span className="text-[11px] font-bold text-natural-dark hidden sm:block">{user?.name}</span>
            </button>

            {isUserMenuOpen && (
              <>
                <div 
                  className="fixed inset-0 z-10" 
                  onClick={() => setIsUserMenuOpen(false)} 
                />
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-xl border border-gray-100 py-2 z-20"
                >
                  <div className="px-4 py-2 border-b border-gray-50 mb-1">
                    <p className="text-[10px] font-bold text-natural-light uppercase tracking-widest">{t('auth.account')}</p>
                    <p className="text-xs font-semibold text-natural-dark truncate">{user?.email}</p>
                  </div>
                  <button 
                    onClick={() => {
                      setStep('history');
                      setIsUserMenuOpen(false);
                    }}
                    className="w-full text-left px-4 py-2 text-xs font-bold text-natural-dark hover:bg-natural-bg flex items-center gap-3 transition-colors"
                  >
                    <History className="w-3.5 h-3.5 text-natural-accent" /> {t('auth.history')}
                  </button>
                  <button 
                    onClick={logout}
                    className="w-full text-left px-4 py-2 text-xs font-bold text-red-600 hover:bg-red-50 flex items-center gap-3 transition-colors"
                  >
                    <LogOut className="w-3.5 h-3.5" /> {t('auth.logout')}
                  </button>
                </motion.div>
              </>
            )}
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-10">
        <AnimatePresence mode="wait">
          {step === 'history' ? (
            <motion.div
              key="history"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              className="max-w-5xl mx-auto"
            >
              <div className="flex justify-between items-center mb-10">
                <div>
                  <h2 className="text-sm font-bold text-natural-accent uppercase tracking-[0.2em] mb-2">{t('history.archive')}</h2>
                  <h1 className="text-4xl font-black text-natural-dark uppercase tracking-tight leading-none">{t('history.title')}</h1>
                </div>
                {history.length > 0 && (
                  <button 
                    onClick={clearHistory}
                    className="flex items-center gap-2 text-xs font-bold text-red-500 hover:text-red-700 transition-colors uppercase tracking-widest"
                  >
                    <Trash2 className="w-4 h-4" /> {t('history.clear')}
                  </button>
                )}
              </div>

              {history.length === 0 ? (
                <div className="dashboard-card text-center py-24 bg-natural-bg/20 border-dashed border-2">
                  <div className="w-20 h-20 bg-natural-bg rounded-full flex items-center justify-center mx-auto mb-6">
                    <History className="w-8 h-8 text-natural-primary opacity-30" />
                  </div>
                  <h2 className="text-2xl font-bold text-natural-dark mb-3">{t('history.empty')}</h2>
                  <p className="text-natural-light max-w-sm mx-auto mb-8">
                    {t('history.emptySub')}
                  </p>
                  <button onClick={() => setStep('upload')} className="btn-primary mx-auto h-12 px-8">
                    {t('nav.dashboard')}
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-4">
                  {history.map((item) => (
                    <motion.div
                      key={item.id}
                      layout
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="dashboard-card group hover:border-natural-primary/30 transition-all duration-300"
                    >
                      <div className="flex flex-col md:flex-row items-center gap-6">
                        <div className="w-full md:w-32 h-32 rounded-xl overflow-hidden bg-natural-bg shrink-0 border border-gray-100">
                          <img 
                            src={item.imageUrl} 
                            alt={item.plant} 
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                            referrerPolicy="no-referrer"
                          />
                        </div>
                        
                        <div className="flex-1 w-full">
                          <div className="flex flex-wrap items-start justify-between gap-4 mb-2">
                            <div>
                              <h3 className="text-xl font-bold text-natural-dark tracking-tight uppercase leading-none mb-1">{item.plant}</h3>
                              <p className="text-sm font-bold text-natural-primary uppercase tracking-wider">{item.disease}</p>
                            </div>
                            <div className="text-right">
                              <span className={`inline-block px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${item.status === 'Healthy' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                                {item.status === 'Healthy' ? t('dashboard.healthy') : t('dashboard.disease')}
                              </span>
                            </div>
                          </div>
                          
                          <div className="flex flex-wrap items-center gap-6 mt-4 pt-4 border-t border-gray-50">
                            <div className="flex items-center gap-2 text-natural-light">
                              <Activity className="w-3 h-3" />
                              <span className="text-[10px] font-bold uppercase tracking-widest">{item.confidence}% {t('dashboard.confidence')}</span>
                            </div>
                            <div className="flex items-center gap-2 text-natural-light">
                              <Calendar className="w-3 h-3" />
                              <span className="text-[10px] font-bold uppercase tracking-widest">{new Date(item.timestamp).toLocaleDateString()}</span>
                            </div>
                            <button 
                              onClick={() => viewHistoryDetail(item)}
                              className="ml-auto flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-natural-accent hover:text-natural-primary transition-colors"
                            >
                              {t('history.view')} <ChevronRight className="w-3 h-3" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </motion.div>
          ) : step === 'stats' ? (
            <StatsPage history={history} />
          ) : step === 'details' ? (
            <motion.div
              key="details"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              className="max-w-5xl mx-auto"
            >
              {!result ? (
                <div className="dashboard-card text-center py-20">
                  <div className="w-20 h-20 bg-natural-bg rounded-full flex items-center justify-center mx-auto mb-6">
                    <History className="w-8 h-8 text-natural-primary opacity-30" />
                  </div>
                  <h2 className="text-2xl font-bold text-natural-dark mb-4">{t('details.noData')}</h2>
                  <p className="text-natural-light max-w-sm mx-auto mb-8">
                    {t('details.noDataSub')}
                  </p>
                  <button onClick={() => setStep('upload')} className="btn-primary mx-auto h-12 px-8">
                    {t('nav.dashboard')}
                  </button>
                </div>
              ) : (
                <div id="leafdoctor-report" className="p-8 bg-white rounded-2xl shadow-sm">
                  {/* PDF Report Header - Visible only in PDF (or generally fine to show) */}
                  <div className="mb-8 border-b-2 border-natural-primary/20 pb-6">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="bg-natural-primary p-2 rounded-lg">
                        <Leaf className="w-6 h-6 text-white" />
                      </div>
                      <h1 className="text-2xl font-black text-natural-primary">LeafDoctor AI</h1>
                    </div>
                    <p className="text-xs font-bold text-natural-accent tracking-[0.2em] uppercase mb-4">AI-Based Plant Disease Detection Report</p>
                    <p className="text-[10px] font-bold text-natural-light">{new Date().toLocaleString()}</p>
                  </div>

                  <div className="space-y-8">
                    {isTranslating && (
                      <div className="bg-natural-primary/5 p-4 rounded-xl flex items-center gap-4 border border-natural-primary/10 animate-pulse" data-html2canvas-ignore="true">
                        <Loader2 className="w-5 h-5 text-natural-primary animate-spin" />
                        <p className="text-[10px] font-bold text-natural-primary uppercase tracking-widest leading-none">{t('messages.translating')}</p>
                      </div>
                    )}
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-gray-100">
                      <div>
                        {image && (
                          <div className="w-48 h-48 rounded-xl overflow-hidden mb-6 border border-gray-100 shadow-sm">
                            <img src={image} alt="Plant" className="w-full h-full object-cover" />
                          </div>
                        )}
                        <h2 className="text-sm font-bold text-natural-accent uppercase tracking-[0.2em] mb-2">{t('details.report')}</h2>
                        <h1 className="text-3xl md:text-5xl font-bold text-natural-dark tracking-tight leading-tight capitalize">
                          {result.plant}: <span className="text-natural-primary">{result.status === 'Healthy' ? t('dashboard.healthy') : result.disease}</span>
                        </h1>
                      </div>
                      <div className="flex items-center gap-4" data-html2canvas-ignore="true">
                        <div className="text-right">
                          <p className="text-[10px] font-bold text-natural-light uppercase tracking-widest">{t('dashboard.confidence')}</p>
                          <p className="text-2xl font-black text-natural-primary">{result.confidence}%</p>
                        </div>
                        <button onClick={downloadPDF} className="p-3 bg-natural-bg text-natural-primary rounded-xl hover:bg-natural-primary hover:text-white transition-all">
                          <Upload className="w-5 h-5" />
                        </button>
                      </div>
                      {/* Duplicate confidence for PDF as the above button is hidden */}
                      <div className="hidden md:block text-right" style={{ display: 'none' }} data-html2canvas-display="block">
                         <p className="text-[10px] font-bold text-natural-light uppercase tracking-widest leading-none mb-1">{t('dashboard.confidence')}</p>
                         <p className="text-2xl font-black text-natural-primary">{result.confidence}%</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <DetailCard 
                        icon={Info} 
                        title={t('dashboard.description')} 
                        content={result.summary} 
                      />
                      <DetailCard 
                        icon={AlertCircle} 
                        title={t('details.causes')} 
                        content={result.causes} 
                      />
                      <DetailCard 
                        icon={Activity} 
                        title={t('details.strategy')} 
                        content={result.treatment} 
                        variant={result.status === 'Diseased' ? 'danger' : 'default'}
                      />
                      <DetailCard 
                        icon={ShieldCheck} 
                        title={t('details.prevention')} 
                        content={result.prevention} 
                      />
                      <DetailCard 
                        icon={Sun} 
                        title={t('details.maintenance')} 
                        content={result.maintenance} 
                        highlight
                      />
                      <DetailCard 
                        icon={Ban} 
                        title={t('details.restricted')} 
                        content={result.restricted} 
                        variant="danger"
                      />
                    </div>

                    <SeverityAnalysis result={result} />
                    {result.weather && (
                      <WeatherAlert weather={result.weather} />
                    )}
                    <FertilizerSection result={result} />
                    
                    {successMessage && (
                      <motion.div 
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="bg-green-50 border border-green-100 text-green-700 px-6 py-4 rounded-xl flex items-center gap-4"
                        data-html2canvas-ignore="true"
                      >
                        <ShieldCheck className="w-6 h-6" />
                        <p className="font-semibold">{successMessage}</p>
                      </motion.div>
                    )}
                  </div>
                </div>
              )}
            </motion.div>
          ) : step === 'upload' && (
            <motion.div
              key="upload"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              className="max-w-2xl mx-auto"
            >
              <div className="dashboard-card text-center relative overflow-hidden group">
                {/* Weather Quick Status */}
                <div className="mb-6 flex flex-wrap items-center justify-between gap-4 p-4 bg-natural-bg/30 rounded-2xl border border-natural-primary/10">
                  <div className="flex items-center gap-3">
                    {weatherLoading ? (
                      <Loader2 className="w-5 h-5 text-natural-primary animate-spin" />
                    ) : (
                      <CloudSun className="w-5 h-5 text-natural-primary" />
                    )}
                    <div className="text-left">
                      <p className="text-[10px] font-black uppercase tracking-widest text-natural-light leading-none mb-1">
                        {weatherLoading ? t('weather.detecting') : weather?.city || 'Weather'}
                      </p>
                      <p className="text-xs font-bold text-natural-dark">
                        {weather ? `${weather.temp}°C | ${weather.humidity}% Humidity` : '---'}
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <div className="relative">
                      <input 
                        type="text" 
                        placeholder={t('weather.manualCity')}
                        value={cityInput}
                        onChange={(e) => setCityInput(e.target.value)}
                        className="w-32 sm:w-48 h-9 px-3 bg-white border border-gray-100 rounded-lg text-[10px] font-bold focus:border-natural-primary/30 outline-none"
                      />
                    </div>
                    <button 
                      onClick={handleCityWeatherUpdate}
                      disabled={weatherLoading}
                      className="p-2 bg-natural-primary text-white rounded-lg hover:bg-natural-primary/90 transition-all disabled:opacity-50"
                      title={t('weather.update')}
                    >
                      <RefreshCcw className={`w-4 h-4 ${weatherLoading ? 'animate-spin' : ''}`} />
                    </button>
                  </div>
                </div>

                {!image ? (
                  <div className="py-16">
                    <div className="w-24 h-24 bg-natural-bg rounded-full flex items-center justify-center mx-auto mb-8 transition-transform group-hover:scale-105 duration-300">
                      <Upload className="w-10 h-10 text-natural-primary" />
                    </div>
                    <h2 className="text-3xl font-bold text-natural-dark mb-4 tracking-tight">{t('dashboard.title')}</h2>
                    <p className="text-natural-light mb-10 max-w-sm mx-auto leading-relaxed">
                      {t('dashboard.subtitle')}
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                      <button 
                        onClick={() => fileInputRef.current?.click()}
                        className="btn-primary w-full sm:w-auto"
                      >
                        <Upload className="w-5 h-5" /> {t('dashboard.button')}
                      </button>
                      <button 
                        onClick={openCamera}
                        className="btn-outline w-full sm:w-auto border-natural-primary text-natural-primary hover:bg-natural-primary hover:text-white"
                      >
                        <Camera className="w-5 h-5" /> {t('dashboard.camera') || 'Open Camera'}
                      </button>
                    </div>
                    <input 
                      type="file" 
                      ref={fileInputRef} 
                      onChange={handleImageUpload} 
                      accept="image/*" 
                      className="hidden" 
                    />
                  </div>
                ) : (
                  <div className="space-y-8">
                    <div className="relative max-w-md mx-auto aspect-[4/3] rounded-xl overflow-hidden shadow-inner bg-gray-50 border border-gray-100">
                      <img 
                        src={image} 
                        alt="Preview" 
                        className="w-full h-full object-cover" 
                        referrerPolicy="no-referrer"
                      />
                      <button 
                        onClick={() => setImage(null)}
                        className="absolute top-4 right-4 p-2 bg-white/90 backdrop-blur-sm text-natural-danger rounded-full shadow-lg hover:bg-natural-danger hover:text-white transition-all"
                      >
                        <XCircle className="w-6 h-6" />
                      </button>
                    </div>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                      <button onClick={startAnalysis} className="btn-primary flex-1">
                        <Activity className="w-5 h-5 animate-pulse" /> START DIAGNOSTIC
                      </button>
                      <button onClick={() => setImage(null)} className="btn-outline">
                        <RefreshCcw className="w-5 h-5" /> RE-UPLOAD
                      </button>
                    </div>
                  </div>
                )}
              </div>
              
              {error && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-6 bg-red-50 border border-red-100 text-red-700 px-6 py-4 rounded-xl flex items-center gap-4"
                >
                  <AlertCircle className="w-6 h-6 border-2 border-red-700 rounded-full p-0.5" />
                  <p className="font-semibold">{error}</p>
                </motion.div>
              )}
            </motion.div>
          )}

          {step === 'analyze' && (
            <motion.div
              key="analyze"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center justify-center py-32"
            >
              <div className="relative w-28 h-28 mb-10">
                <motion.div 
                  className="absolute inset-0 border-4 border-natural-primary/20 rounded-full"
                  animate={{ scale: [1, 1.25, 1], opacity: [0.8, 0.4, 0.8] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <Leaf className="w-14 h-14 text-natural-primary animate-pulse" />
                </div>
              </div>
              <h2 className="text-3xl font-bold text-natural-dark mb-3 tracking-tight">{t('dashboard.analyzing')}</h2>
            </motion.div>
          )}

          {step === 'result' && result && (
            <motion.div
              key="result"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="max-w-5xl mx-auto space-y-8"
            >
              {isTranslating && (
                <div className="bg-natural-primary/5 p-4 rounded-xl flex items-center gap-4 border border-natural-primary/10 animate-pulse">
                  <Loader2 className="w-5 h-5 text-natural-primary animate-spin" />
                  <p className="text-[10px] font-bold text-natural-primary uppercase tracking-widest leading-none">{t('messages.translating')}</p>
                </div>
              )}
              {/* Result Overview Header */}
              <div className="dashboard-card overflow-hidden !p-0">
                <div className="flex flex-col lg:flex-row">
                  <div className="lg:w-1/3 aspect-[4/3] lg:aspect-square relative flex items-center justify-center p-6 bg-gray-50 border-r border-gray-100">
                    <img 
                      src={image!} 
                      alt="Analyzed Plant" 
                      className="w-full h-full object-cover rounded-lg shadow-sm" 
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="lg:w-2/3 p-10 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-8">
                        {result.status === 'Healthy' ? (
                          <span className="bg-green-50 text-green-700 border-2 border-green-200 status-badge flex items-center gap-2 px-4 py-1.5">
                            <ShieldCheck className="w-3.5 h-3.5" /> {t('dashboard.healthy')}
                          </span>
                        ) : (
                          <span className="bg-red-50 text-red-700 border-2 border-red-200 status-badge flex items-center gap-2 px-4 py-1.5">
                            <AlertCircle className="w-3.5 h-3.5" /> {t('dashboard.pathogen')}
                          </span>
                        )}
                        <div className="flex items-center gap-3">
                          <span className="text-[10px] font-bold text-natural-light tracking-widest uppercase">{t('dashboard.confidence')}</span>
                          <span className="text-2xl font-black text-natural-primary">{result.confidence}%</span>
                        </div>
                      </div>

                      <h2 className="text-3xl md:text-5xl font-bold text-natural-dark mb-4 tracking-tight leading-tight capitalize">
                        {result.plant} <span className="text-natural-primary">{result.status === 'Healthy' ? t('dashboard.healthy') : result.disease}</span>
                      </h2>

                      <div className="flex flex-col sm:flex-row flex-wrap gap-4 mb-8">
                        <span className="bg-natural-bg text-natural-primary px-3 py-1.5 rounded-lg text-xs font-bold border border-gray-100 whitespace-nowrap uppercase">{t('dashboard.plant')}: {result.plant}</span>
                        <span className="bg-natural-bg text-natural-primary px-3 py-1.5 rounded-lg text-xs font-bold border border-gray-100 whitespace-nowrap uppercase">{t('dashboard.leaf')}: {result.plant} {t('dashboard.leaf')}</span>
                        <span className="bg-natural-bg text-natural-primary px-3 py-1.5 rounded-lg text-xs font-bold border border-gray-100 whitespace-nowrap uppercase">{t('dashboard.disease')}: {result.disease}</span>
                      </div>
                    </div>

                    {/* Removed buttons from here */}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* AI Description Card */}
                <div className="lg:col-span-12 dashboard-card bg-natural-bg/30 border-dashed border-2">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-natural-accent flex items-center gap-3">
                      <Info className="w-4 h-4" /> {t('dashboard.description')}
                    </h3>
                  </div>
                  <p className="text-natural-dark font-medium leading-[1.8] italic font-serif text-lg">
                    "{result.summary}"
                  </p>
                </div>

                {/* Main Solution Card removed per request */}

                {/* Secondary Cards */}
                <div className="lg:col-span-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {result.immediate && (
                    <div className="dashboard-card border-b-4 border-b-natural-accent">
                      <div className="flex items-center justify-between mb-3">
                        <h4 className="text-[10px] font-bold uppercase tracking-widest text-natural-light flex items-center gap-2">
                          <Activity className="w-3 h-3" /> {t('dashboard.immediate') || 'Immediate Solution'}
                        </h4>
                      </div>
                      <p className="text-sm font-semibold">{result.immediate}</p>
                    </div>
                  )}
                  {result.status === 'Diseased' && result.prevention && (
                    <div className="dashboard-card border-b-4 border-b-natural-danger">
                      <div className="flex items-center justify-between mb-3">
                        <h4 className="text-[10px] font-bold uppercase tracking-widest text-natural-light flex items-center gap-2">
                          <Ban className="w-3 h-3" /> {t('dashboard.prevention') || 'Prevention Strategy'}
                        </h4>
                      </div>
                      <p className="text-sm font-semibold">{result.prevention}</p>
                    </div>
                  )}
                  {result.maintenance && (
                    <div className="dashboard-card bg-green-50/50 border-none">
                      <div className="flex items-center justify-between mb-3">
                        <h4 className="text-[10px] font-bold uppercase tracking-widest text-natural-primary flex items-center gap-2">
                          <Sun className="w-3 h-3" /> {t('dashboard.maintenance') || 'Maintenance Routine'}
                        </h4>
                      </div>
                      <p className="text-sm font-semibold italic text-natural-accent">"{result.maintenance}"</p>
                    </div>
                  )}
                </div>

                {/* Severity Recommendations */}
                <div className="lg:col-span-12">
                   <SeverityAnalysis result={result} />
                </div>

                {/* Weather Alert Section */}
                {result.weather && (
                  <div className="lg:col-span-12">
                    <WeatherAlert weather={result.weather} />
                  </div>
                )}

                {/* Fertilizer Recommendations */}
                <div className="lg:col-span-12">
                   <FertilizerSection result={result} isDashboard={true} />
                </div>

                {/* Action Buttons Section */}
                <div className="lg:col-span-12 flex flex-col sm:flex-row gap-4 pt-8 mt-4 border-t border-gray-100">
                  <button onClick={reset} className="btn-primary flex-1 h-14 uppercase tracking-widest text-[10px] font-bold">
                    <RefreshCcw className="w-4 h-4" /> RE-SCAN SAMPLE
                  </button>
                  <button 
                    onClick={downloadPDF}
                    className="flex-1 h-14 uppercase tracking-widest text-[10px] font-bold transition-all duration-300 flex items-center justify-center gap-2 rounded-[10px] border-2 border-natural-accent/30 bg-natural-accent/5 text-natural-accent hover:bg-natural-accent/10"
                  >
                    <Upload className="w-4 h-4" /> SAVE REPORT
                  </button>
                </div>

                {successMessage && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="lg:col-span-12 mt-4 bg-green-50 border border-green-100 text-green-700 px-6 py-4 rounded-xl flex items-center gap-4"
                  >
                    <ShieldCheck className="w-6 h-6" />
                    <p className="font-semibold">{successMessage}</p>
                  </motion.div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Camera Modal */}
      <AnimatePresence>
        {cameraOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeCamera}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-2xl bg-white rounded-3xl overflow-hidden shadow-2xl flex flex-col h-[80vh] md:h-auto"
            >
              <div className="p-4 border-b border-gray-100 flex items-center justify-between bg-white z-10">
                <div className="flex items-center gap-3">
                  <div className="bg-natural-primary p-2 rounded-lg">
                    <Camera className="w-4 h-4 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-natural-dark tracking-tight uppercase leading-none">{t('dashboard.camera') || 'Live Scan'}</h3>
                </div>
                <button 
                  onClick={closeCamera}
                  className="p-2 hover:bg-natural-bg rounded-full transition-colors"
                >
                  <XCircle className="w-5 h-5 text-natural-light hover:text-natural-danger" />
                </button>
              </div>

              <div className="relative flex-1 bg-black overflow-hidden flex items-center justify-center">
                <video 
                  ref={videoRef}
                  autoPlay 
                  playsInline 
                  className="w-full h-full object-cover"
                />
                
                {/* Crosshair Overlay */}
                <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
                  <div className="w-64 h-64 border-2 border-white/30 rounded-3xl relative">
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-8 h-1 bg-white/30 -mt-0.5" />
                    <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-1 bg-white/30 -mb-0.5" />
                    <div className="absolute left-0 top-1/2 -translate-y-1/2 h-8 w-1 bg-white/30 -ml-0.5" />
                    <div className="absolute right-0 top-1/2 -translate-y-1/2 h-8 w-1 bg-white/30 -mr-0.5" />
                  </div>
                </div>

                {/* Floating Controls */}
                <div className="camera-controls">
                  <button 
                    onClick={closeCamera}
                    className="px-6 py-2 bg-black/50 backdrop-blur-md border border-white/20 text-white rounded-full font-bold text-xs uppercase tracking-widest hover:bg-red-500/50 transition-all"
                  >
                    Close
                  </button>

                  <button 
                    onClick={capturePhoto}
                    className="capture-btn group"
                    title="Capture Photo"
                  >
                    <div className="flex flex-col items-center justify-center gap-1">
                      <Camera className="w-5 h-5 text-natural-primary" />
                      <span className="text-[10px] leading-none">CAPTURE</span>
                    </div>
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <canvas ref={canvasRef} className="hidden" />

      {/* Footer */}
      <footer className="mt-20 border-t border-gray-100 py-16 text-center bg-white">
        <div className="flex items-center justify-center gap-2 mb-6 grayscale opacity-40">
          <Leaf className="w-6 h-6" />
          <h1 className="text-lg font-bold tracking-tighter">LeafDoctor AI</h1>
        </div>
        <p className="text-[11px] uppercase tracking-[0.3em] font-bold text-natural-light mb-2">{t('footer.division') || 'LeafDoctor AI Biological Audit Division'}</p>
        <p className="text-xs text-gray-400 font-medium">{t('footer.tagline') || 'Empowering ecological intelligence through vision-based AI since 2026'}</p>
      </footer>

      {/* AI Farmer Assistant Chatbot */}
      <AIFarmerChat />
    </div>
  );
}

function WeatherAlert({ weather }: { weather: WeatherData }) {
  const { t } = useTranslation();

  const riskColor = 
    weather.riskLevel === 'Low' ? 'bg-green-500' :
    weather.riskLevel === 'Medium' ? 'bg-yellow-500' :
    weather.riskLevel === 'High' ? 'bg-orange-500' : 'bg-red-500';

  const riskBg = 
    weather.riskLevel === 'Low' ? 'bg-green-50 text-green-700' :
    weather.riskLevel === 'Medium' ? 'bg-yellow-50 text-yellow-700' :
    weather.riskLevel === 'High' ? 'bg-orange-50 text-orange-700' : 'bg-red-50 text-red-700';

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <div className="flex items-center gap-3">
        <div className="p-2 bg-blue-100 rounded-lg">
          <CloudSun className="w-5 h-5 text-blue-600" />
        </div>
        <h3 className="text-xl font-bold text-natural-dark">
          {t('weather.title')}
        </h3>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Weather Metrics */}
        <div className="lg:col-span-2 dashboard-card grid grid-cols-2 sm:grid-cols-4 gap-4 p-6 bg-white border border-gray-100 shadow-sm rounded-2xl relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50/50 rounded-bl-[100px] -mr-8 -mt-8 group-hover:scale-105 transition-all" />
          
          <div className="flex flex-col items-center justify-center p-4 rounded-xl bg-gray-50 border border-gray-100 hover:border-blue-200 transition-all">
            <Thermometer className="w-6 h-6 text-orange-500 mb-2" />
            <p className="text-[10px] font-bold text-natural-light uppercase tracking-widest mb-1">{t('weather.temp')}</p>
            <p className="text-xl font-black text-natural-dark">{weather.temp}°C</p>
          </div>

          <div className="flex flex-col items-center justify-center p-4 rounded-xl bg-gray-50 border border-gray-100 hover:border-blue-200 transition-all">
            <Droplets className="w-6 h-6 text-blue-500 mb-2" />
            <p className="text-[10px] font-bold text-natural-light uppercase tracking-widest mb-1">{t('weather.humidity')}</p>
            <p className="text-xl font-black text-natural-dark">{weather.humidity}%</p>
          </div>

          <div className="flex flex-col items-center justify-center p-4 rounded-xl bg-gray-50 border border-gray-100 hover:border-blue-200 transition-all">
            <CloudRain className="w-6 h-6 text-indigo-500 mb-2" />
            <p className="text-[10px] font-bold text-natural-light uppercase tracking-widest mb-1">{t('weather.rain')}</p>
            <p className="text-xl font-black text-natural-dark">{weather.rainProbability}%</p>
          </div>

          <div className="flex flex-col items-center justify-center p-4 rounded-xl bg-gray-50 border border-gray-100 hover:border-blue-200 transition-all">
            <Wind className="w-6 h-6 text-slate-500 mb-2" />
            <p className="text-[10px] font-bold text-natural-light uppercase tracking-widest mb-1">{t('weather.wind')}</p>
            <p className="text-xl font-black text-natural-dark">{weather.windSpeed} km/h</p>
          </div>
        </div>

        {/* Risk Card */}
        <div className={`dashboard-card flex flex-col justify-center border-l-8 ${riskColor.replace('bg-', 'border-')} ${riskBg.split(' ')[0]} relative group shadow-sm`}>
          <div className="absolute top-2 right-2 opacity-10">
            <AlertTriangle className="w-12 h-12" />
          </div>
          
          <div className="flex items-start gap-4 mb-3">
             <div className="flex flex-col">
                <p className="text-[10px] font-black uppercase tracking-widest leading-none text-natural-light mb-1">{t('weather.risk')}</p>
                <div className={`px-3 py-1 rounded-full text-xs font-black uppercase tracking-widest ${riskBg}`}>
                   {t(`weather.${weather.riskLevel.toLowerCase()}`)}
                </div>
             </div>
          </div>
          
          <div>
            <p className="text-[10px] font-black uppercase tracking-widest leading-none text-natural-light mb-2">{t('weather.recommendation')}</p>
            <p className="text-sm font-bold text-natural-dark leading-snug">{weather.recommendation}</p>
          </div>

          <div className="mt-4 pt-4 border-t border-natural-light/10 flex items-center gap-2">
            <MapPin className="w-3 h-3 text-natural-light" />
            <span className="text-[10px] font-black uppercase tracking-widest text-natural-light">{weather.city}</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function App() {
  const [authView, setAuthView] = useState<'login' | 'signup'>('login');

  return (
    <AuthProvider>
      <ProtectedRoute 
        fallback={
          authView === 'login' ? (
            <Login onSwitchToSignup={() => setAuthView('signup')} />
          ) : (
            <Signup onSwitchToLogin={() => setAuthView('login')} />
          )
        }
      >
        <MainApp />
      </ProtectedRoute>
    </AuthProvider>
  );
}

function DetailCard({ icon: Icon, title, content, variant = 'default', highlight = false }: { 
  icon: any, 
  title: string, 
  content: string, 
  variant?: 'default' | 'danger',
  highlight?: boolean
}) {
  const { i18n } = useTranslation();
  
  return (
    <motion.div 
      whileHover={{ y: -3 }}
      className={`dashboard-card flex flex-col gap-4 ${variant === 'danger' ? 'bg-[#FFF9F8] border-[#FFE5E0]' : ''} ${highlight ? 'border-2 border-natural-accent' : ''}`}
    >
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${highlight ? 'bg-natural-primary text-white' : 'bg-natural-bg text-natural-primary'}`}>
            <Icon className="w-5 h-5" />
          </div>
          <h3 className="text-lg font-bold text-natural-dark tracking-tight leading-none uppercase">{title}</h3>
        </div>
      </div>
      <div className="text-sm leading-relaxed text-natural-dark whitespace-pre-line space-y-2 font-medium opacity-90">
        {content}
      </div>
    </motion.div>
  );
}

function FertilizerSection({ result, isDashboard = false }: { result: PlantAnalysisResult, isDashboard?: boolean }) {
  const { t } = useTranslation();
  
  // Use AI-generated fertilizers if available, otherwise fallback to static mapping
  const fertilizers = result.fertilizers?.length > 0 ? result.fertilizers : fertilizerRecommendations[result.disease] || fertilizerRecommendations['Healthy'];

  const downloadFertilizerPDF = async () => {
    const report = document.getElementById("fertilizer-report");
    if (!report) return;
    
    try {
      const canvas = await html2canvas(report, { scale: 2 });
      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF("p", "mm", "a4");
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const imgHeight = (canvas.height * pdfWidth) / canvas.width;
      
      pdf.setFontSize(18);
      pdf.text("LeafDoctor AI - Fertilizer Guide", 10, 20);
      pdf.setFontSize(10);
      pdf.text(`Plant: ${result.plant} | Disease: ${result.disease}`, 10, 30);
      pdf.text(`Date: ${new Date().toLocaleString()}`, 10, 35);
      
      pdf.addImage(imgData, "PNG", 0, 45, pdfWidth, imgHeight);
      pdf.save(`Fertilizer_Guide_${Date.now()}.pdf`);
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-green-100 rounded-lg">
            <Leaf className="w-5 h-5 text-natural-primary" />
          </div>
          <h3 className="text-xl font-bold text-natural-dark">
            {result.status === 'Healthy' ? t('fertilizer.healthyTitle') : t('fertilizer.title')}
          </h3>
        </div>
        
        <button 
          onClick={downloadFertilizerPDF}
          className="flex items-center gap-2 px-4 py-2 bg-natural-primary text-white rounded-xl text-xs font-bold hover:bg-natural-primary/90 transition-all shadow-sm"
          data-html2canvas-ignore="true"
        >
          <Upload className="w-4 h-4" /> {t('fertilizer.download')}
        </button>
      </div>
      
      <div id="fertilizer-report" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {fertilizers.map((fert, idx) => (
          <div key={idx}>
            <FertilizerCard fertilizer={fert} index={idx} />
          </div>
        ))}
      </div>
    </div>
  );
}

function SeverityAnalysis({ result }: { result: PlantAnalysisResult }) {
  const { t } = useTranslation();
  
  if (result.status === 'Healthy') return null;

  const severityColor = 
    result.severity === 'Mild' ? 'bg-green-500' : 
    result.severity === 'Moderate' ? 'bg-orange-500' : 
    'bg-red-500';

  const severityTextColor = 
    result.severity === 'Mild' ? 'text-green-600' : 
    result.severity === 'Moderate' ? 'text-orange-600' : 
    'text-red-600';

  const severityBgLight = 
    result.severity === 'Mild' ? 'bg-green-50' : 
    result.severity === 'Moderate' ? 'bg-orange-50' : 
    'bg-red-50';

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <div className="p-2 bg-red-100 rounded-lg">
          <AlertCircle className="w-5 h-5 text-red-600" />
        </div>
        <h3 className="text-xl font-bold text-natural-dark">
          {t('dashboard.analysisTitle')}
        </h3>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Severity Meter Card */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="dashboard-card bg-white overflow-hidden relative group"
        >
          <div className="flex flex-col items-center justify-center p-6">
             <div className="relative w-48 h-24 overflow-hidden mb-4">
                {/* Gauge Background */}
                <div className="absolute inset-0 w-48 h-48 rounded-full border-[16px] border-gray-100" style={{ clipPath: 'inset(0 0 50% 0)' }} />
                {/* Gauge Fill */}
                <motion.div 
                  initial={{ rotate: -90 }}
                  animate={{ rotate: -90 + (result.infectionPercentage * 1.8) }}
                  transition={{ duration: 1.5, ease: "easeOut" }}
                  className={`absolute inset-0 w-48 h-48 rounded-full border-[16px] ${severityColor} origin-center shadow-[0_0_20px_rgba(0,0,0,0.1)]`}
                  style={{ 
                    clipPath: 'inset(0 0 50% 0)',
                    filter: `drop-shadow(0 0 8px ${result.severity === 'Mild' ? '#22c55e' : result.severity === 'Moderate' ? '#f97316' : '#ef4444'}40)`
                  }}
                />
                <div className="absolute inset-0 flex items-end justify-center pb-2">
                   <div className="text-center z-10">
                      <span className="text-3xl font-black text-natural-dark tracking-tighter drop-shadow-sm">{result.infectionPercentage}%</span>
                      <p className="text-[10px] font-black text-natural-light uppercase tracking-widest leading-none">{t('dashboard.infection')}</p>
                   </div>
                </div>
             </div>
             
             <div className="flex gap-8 mt-4 w-full justify-center">
                <div className="text-center" title={t(`dashboard.${result.severity.toLowerCase()}Tooltip`)}>
                   <p className="text-[10px] font-bold text-natural-light uppercase tracking-widest mb-1">{t('dashboard.severity')}</p>
                   <span className={`text-lg font-black uppercase tracking-tight ${severityTextColor} cursor-help`}>
                      {result.severity === 'Mild' ? '🟢 ' : result.severity === 'Moderate' ? '🟠 ' : '🔴 '}
                      {t(`dashboard.${result.severity.toLowerCase()}`)}
                   </span>
                </div>
             </div>
          </div>
        </motion.div>

        {/* Action/Recommendation Card */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className={`dashboard-card flex flex-col justify-center border-l-8 ${severityColor.replace('bg-', 'border-')} ${severityBgLight} relative`}
        >
          <div className="absolute top-2 right-2 opacity-20">
             <Shield className="w-12 h-12" />
          </div>
          
          {result.severity === 'Severe' && (
            <div className="flex items-center gap-2 mb-4 p-3 bg-red-600 text-white rounded-xl shadow-lg shadow-red-600/20 animate-pulse">
               <AlertTriangle className="w-5 h-5" />
               <div className="flex flex-col">
                  <span className="text-[10px] font-black uppercase tracking-widest leading-none">{t('dashboard.highRisk')}</span>
                  <span className="text-xs font-medium">{t('dashboard.immediateAction')}</span>
               </div>
            </div>
          )}
          
          <div className="flex items-start gap-4 relative z-10">
             <div className={`p-3 rounded-2xl ${severityColor} text-white shadow-lg`}>
                <Gauge className="w-6 h-6" />
             </div>
             <div>
                <p className="text-[10px] font-bold text-natural-light uppercase tracking-widest mb-1">{t('dashboard.recommendation')}</p>
                <p className="text-lg font-bold text-natural-dark leading-tight">{result.severityRecommendation}</p>
             </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

function FertilizerCard({ fertilizer, index }: { fertilizer: Fertilizer; index: number }) {
  const { t } = useTranslation();
  
  const TypeIcon = fertilizer.type === 'Organic' ? Leaf : fertilizer.type === 'Chemical' ? Activity : Activity; // Defaulting to Activity for Bio if icon not specified

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all group overflow-hidden relative"
    >
      <div className="absolute top-0 right-0 w-24 h-24 bg-natural-primary/5 rounded-bl-[100px] -mr-8 -mt-8 group-hover:scale-110 transition-transform" />
      
      <div className="flex items-start justify-between mb-4">
        <div>
          <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest mb-2 ${
            fertilizer.type === 'Organic' ? 'bg-green-100 text-green-700' : 
            fertilizer.type === 'Chemical' ? 'bg-blue-100 text-blue-700' : 'bg-purple-100 text-purple-700'
          }`}>
            {fertilizer.type === 'Organic' && <Leaf className="w-3 h-3" />}
            {fertilizer.type === 'Chemical' && <Activity className="w-3 h-3" />}
            {fertilizer.type === 'Bio' && <Activity className="w-3 h-3" />}
            {fertilizer.type}
          </span>
          <h4 className="text-lg font-bold text-natural-dark leading-tight">{fertilizer.name}</h4>
        </div>
      </div>

      <div className="space-y-3 relative z-10">
        <div className="flex flex-col gap-1">
          <p className="text-[10px] font-bold text-natural-light uppercase tracking-widest">{t('fertilizer.usage')}</p>
          <p className="text-sm font-medium text-natural-dark">{fertilizer.usage}</p>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="flex flex-col gap-1">
            <p className="text-[10px] font-bold text-natural-light uppercase tracking-widest">{t('fertilizer.quantity')}</p>
            <p className="text-sm font-medium text-natural-dark">{fertilizer.quantity}</p>
          </div>
          <div className="flex flex-col gap-1">
            <p className="text-[10px] font-bold text-natural-light uppercase tracking-widest">{t('fertilizer.time')}</p>
            <p className="text-sm font-medium text-natural-dark">{fertilizer.applyTime}</p>
          </div>
        </div>
        <div className="flex flex-col gap-1 pt-3 border-t border-gray-50">
          <p className="text-[10px] font-bold text-red-500 uppercase tracking-widest">{t('fertilizer.precaution')}</p>
          <p className="text-xs font-semibold text-red-600/80 italic">{fertilizer.precautions}</p>
        </div>
      </div>
    </motion.div>
  );
}

function StatsPage({ history }: { history: HistoryItem[] }) {
  const { t } = useTranslation();
  const [filter, setFilter] = useState<'today' | '7days' | '30days' | 'all'>('all');
  const [filteredHistory, setFilteredHistory] = useState<HistoryItem[]>(history);

  const COLORS = ['#4f6f52', '#739072', '#86a789', '#d2e3c8', '#f8fafc'];

  useEffect(() => {
    const now = new Date();
    const filtered = history.filter(item => {
      const itemDate = new Date(item.timestamp);
      if (filter === 'today') return itemDate.toDateString() === now.toDateString();
      if (filter === '7days') {
        const sevenDaysAgo = new Date();
        sevenDaysAgo.setDate(now.getDate() - 7);
        return itemDate >= sevenDaysAgo;
      }
      if (filter === '30days') {
        const thirtyDaysAgo = new Date();
        thirtyDaysAgo.setDate(now.getDate() - 30);
        return itemDate >= thirtyDaysAgo;
      }
      return true;
    });
    setFilteredHistory(filtered);
  }, [filter, history]);

  const stats = {
    total: filteredHistory.length,
    diseased: filteredHistory.filter(i => i.status === 'Diseased').length,
    healthy: filteredHistory.filter(i => i.status === 'Healthy').length,
    avgConfidence: filteredHistory.length > 0 
      ? (filteredHistory.reduce((acc, curr) => acc + curr.confidence, 0) / filteredHistory.length).toFixed(1)
      : '0',
    mostCommonDisease: getMode(filteredHistory.filter(i => i.status === 'Diseased').map(i => i.disease)) || 'None',
    mostScannedPlant: getMode(filteredHistory.map(i => i.plant)) || 'None'
  };

  function getMode(arr: string[]) {
    if (arr.length === 0) return null;
    const counts: Record<string, number> = {};
    arr.forEach(val => counts[val] = (counts[val] || 0) + 1);
    return Object.keys(counts).reduce((a, b) => counts[a] > counts[b] ? a : b);
  }

  const diseaseDistribution = (() => {
    const counts: Record<string, number> = {};
    filteredHistory.forEach(i => {
      const label = i.status === 'Healthy' ? t('dashboard.healthy') : i.disease;
      counts[label] = (counts[label] || 0) + 1;
    });
    return Object.entries(counts).map(([name, value]) => ({ name, value }));
  })();

  const severityDistribution = (() => {
    const counts: Record<string, number> = {
      'Mild': 0,
      'Moderate': 0,
      'Severe': 0
    };
    filteredHistory.forEach(i => {
      if (i.status === 'Diseased' && i.severity) {
        counts[i.severity] = (counts[i.severity] || 0) + 1;
      }
    });
    return Object.entries(counts).map(([name, value]) => ({ 
      name: t(`dashboard.${name.toLowerCase()}`),
      originalName: name, 
      value 
    }));
  })();

  const affectedPlants = (() => {
    const counts: Record<string, number> = {};
    filteredHistory.forEach(i => {
      counts[i.plant] = (counts[i.plant] || 0) + 1;
    });
    return Object.entries(counts)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value)
      .slice(0, 5);
  })();

  const dailyActivity = (() => {
    const counts: Record<string, number> = {};
    filteredHistory.forEach(i => {
      const date = new Date(i.timestamp).toLocaleDateString();
      counts[date] = (counts[date] || 0) + 1;
    });
    return Object.entries(counts).map(([date, count]) => ({ date, count }));
  })();

  const downloadStatsPDF = async () => {
    const element = document.getElementById('stats-report');
    if (!element) return;
    
    try {
      const canvas = await html2canvas(element, { scale: 2 });
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const imgHeight = (canvas.height * pdfWidth) / canvas.width;
      
      pdf.setFontSize(22);
      pdf.setTextColor(79, 111, 82);
      pdf.text('LeafDoctor AI - Ecosystem Health Audit', 10, 20);
      
      pdf.setFontSize(10);
      pdf.setTextColor(100);
      pdf.text(`Generated on: ${new Date().toLocaleString()}`, 10, 30);
      pdf.text(`Filter: ${filter.toUpperCase()}`, 10, 35);
      
      pdf.addImage(imgData, 'PNG', 0, 45, pdfWidth, imgHeight);
      pdf.save(`LeafDoctor_Stats_${Date.now()}.pdf`);
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-7xl mx-auto"
    >
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
        <div>
          <h2 className="text-sm font-bold text-natural-accent uppercase tracking-[0.2em] mb-2">{t('stats.subtitle')}</h2>
          <h1 className="text-4xl font-black text-natural-dark uppercase tracking-tight">{t('stats.title')}</h1>
        </div>
        
        <div className="flex items-center gap-4 w-full md:w-auto">
          <select 
            value={filter}
            onChange={(e) => setFilter(e.target.value as any)}
            className="flex-1 md:w-48 h-12 px-4 bg-white border border-gray-100 rounded-xl text-sm font-bold text-natural-dark shadow-sm focus:border-natural-primary/30 outline-none"
          >
            <option value="today">{t('stats.today')}</option>
            <option value="7days">{t('stats.last7Days')}</option>
            <option value="30days">{t('stats.last30Days')}</option>
            <option value="all">{t('stats.allTime')}</option>
          </select>
          
          <button 
            onClick={downloadStatsPDF}
            className="p-3 bg-natural-primary text-white rounded-xl shadow-lg hover:shadow-natural-primary/20 transition-all flex items-center gap-2 text-xs font-bold whitespace-nowrap"
          >
            <Upload className="w-4 h-4" /> {t('stats.download')}
          </button>
        </div>
      </div>

      <div id="stats-report">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          <StatCard 
            icon={Camera} 
            label={t('stats.totalScans')} 
            value={stats.total} 
            color="bg-natural-primary" 
          />
          <StatCard 
            icon={AlertCircle} 
            label={t('stats.diseasesFound')} 
            value={stats.diseased} 
            color="bg-natural-danger" 
          />
          <StatCard 
            icon={ShieldCheck} 
            label={t('stats.healthyPlants')} 
            value={stats.healthy} 
            color="bg-green-500" 
          />
          <StatCard 
            icon={Award} 
            label={t('stats.avgConfidence')} 
            value={`${stats.avgConfidence}%`} 
            color="bg-natural-accent" 
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          <div className="dashboard-card bg-natural-primary/5 border-natural-primary/20">
             <h3 className="text-sm font-bold text-natural-light uppercase tracking-widest mb-4 flex items-center gap-2">
               <TrendingUp className="w-4 h-4 text-natural-primary" /> {t('stats.mostCommonDisease')}
             </h3>
             <div className="flex items-end justify-between">
               <span className="text-3xl font-black text-natural-primary uppercase tracking-tight">{stats.mostCommonDisease}</span>
               <div className="p-2 bg-natural-primary text-white rounded-lg">
                 <AlertCircle className="w-5 h-5" />
               </div>
             </div>
          </div>
          
          <div className="dashboard-card bg-natural-accent/5 border-natural-accent/20">
             <h3 className="text-sm font-bold text-natural-light uppercase tracking-widest mb-4 flex items-center gap-2">
               <Leaf className="w-4 h-4 text-natural-accent" /> {t('stats.mostScannedPlant')}
             </h3>
             <div className="flex items-end justify-between">
               <span className="text-3xl font-black text-natural-accent uppercase tracking-tight">{stats.mostScannedPlant}</span>
               <div className="p-2 bg-natural-accent text-white rounded-lg">
                 <Search className="w-5 h-5" />
               </div>
             </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-10">
          <div className="dashboard-card">
            <h3 className="text-sm font-bold text-natural-light uppercase tracking-widest mb-8">{t('stats.diseaseDistribution')}</h3>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={diseaseDistribution}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={5}
                    dataKey="value"
                    label={({ name, percent }) => `${name} (${(percent * 100).toFixed(0)}%)`}
                  >
                    {diseaseDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
                  />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="dashboard-card">
            <h3 className="text-sm font-bold text-natural-light uppercase tracking-widest mb-8">{t('stats.severityDistribution')}</h3>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={severityDistribution} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f1f5f9" />
                  <XAxis type="number" axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 700, fill: '#64748b' }} />
                  <YAxis 
                    dataKey="name" 
                    type="category"
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fontSize: 10, fontWeight: 700, fill: '#64748b' }}
                  />
                  <Tooltip 
                    cursor={{ fill: '#f8fafc' }}
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
                  />
                  <Bar dataKey="value" radius={[0, 6, 6, 0]} barSize={40}>
                    {severityDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.originalName === 'Mild' ? '#22c55e' : entry.originalName === 'Moderate' ? '#f97316' : '#ef4444'} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="dashboard-card">
            <h3 className="text-sm font-bold text-natural-light uppercase tracking-widest mb-8">{t('stats.affectedPlants')}</h3>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={affectedPlants}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis 
                    dataKey="name" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fontSize: 10, fontWeight: 700, fill: '#64748b' }}
                  />
                  <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 700, fill: '#64748b' }} />
                  <Tooltip 
                    cursor={{ fill: '#f8fafc' }}
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
                  />
                  <Bar dataKey="value" fill="#4f6f52" radius={[6, 6, 0, 0]} barSize={40} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="dashboard-card">
            <h3 className="text-sm font-bold text-natural-light uppercase tracking-widest mb-8">{t('stats.activity')}</h3>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={dailyActivity}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis 
                    dataKey="date" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fontSize: 10, fontWeight: 700, fill: '#64748b' }}
                  />
                  <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 700, fill: '#64748b' }} />
                  <Tooltip 
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="count" 
                    stroke="#739072" 
                    strokeWidth={4} 
                    dot={{ fill: '#4f6f52', strokeWidth: 2, r: 6 }}
                    activeDot={{ r: 8 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function StatCard({ icon: Icon, label, value, color }: { icon: any, label: string, value: string | number, color: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 relative overflow-hidden group hover:shadow-md transition-all"
    >
      <div className={`absolute top-0 right-0 w-32 h-32 ${color}/5 rounded-bl-[100px] -mr-8 -mt-8 group-hover:scale-110 transition-transform`} />
      <div className="relative z-10">
        <div className={`w-12 h-12 ${color} text-white rounded-xl flex items-center justify-center mb-4 shadow-lg shadow-black/10`}>
          <Icon className="w-6 h-6" />
        </div>
        <p className="text-[10px] font-bold text-natural-light uppercase tracking-[0.2em] mb-1">{label}</p>
        <h4 className="text-3xl font-black text-natural-dark tracking-tight">{value}</h4>
      </div>
    </motion.div>
  );
}
