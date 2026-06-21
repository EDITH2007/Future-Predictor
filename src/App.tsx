
import { useState } from "react";
import { ConvexProvider, ConvexReactClient } from "convex/react";
import { useMutation } from "convex/react";
import { api } from "../convex/_generated/api";
import InputForm from "./components/InputForm";
import ReportCard from "./components/ReportCard";
import { motion, AnimatePresence } from "framer-motion";

// Get Convex URL from env
const convexUrl = (import.meta as any).env?.VITE_CONVEX_URL || "";
const convex = new ConvexReactClient(convexUrl);

// Background effects
function BackgroundEffects() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-primary/4 rounded-full blur-[180px] float-1" />
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-violet/4 rounded-full blur-[150px] float-2" />
      <div className="absolute top-1/3 left-1/4 w-[400px] h-[400px] bg-secondary/3 rounded-full blur-[120px]" />
      <div 
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: '80px 80px'
        }}
      />
    </div>
  );
}

function AppContent() {
  const [view, setView] = useState<"landing" | "form" | "report">("landing");
  const [report, setReport] = useState<any>(null);
  const [userData, setUserData] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const createPrediction = useMutation(api.predictions.createPrediction);


  const handleBack = () => setView("landing");

  const handleSubmit = async (data: any) => {
    setLoading(true);
    try {
      const result = await createPrediction(data);
      setReport(result.report);
      setUserData(data);
      setView("report");
    } catch (error) {
      console.error("Backend error, using demo mode:", error);
      const seed = data.name.length + data.age + data.hobbies.length;
      const rand = (min: number, max: number) => {
        const x = Math.sin(seed * 9999 + max) * 10000;
        return Math.floor((x - Math.floor(x)) * (max - min + 1)) + min;
      };
      
      const partnerOrigins = [
        "Your college bestie who secretly crushed on you",
        "A colleague from your first job",
        "Someone you meet at a concert",
        "Your gym buddy who became more",
        "A childhood friend you reconnect with",
        "A mysterious stranger at a coffee shop",
        "Your friend's friend at a house party",
        "Someone from your online gaming squad"
      ];
      const retirementVibes = [
        "Living in a beach house with 3 dogs",
        "Running a small café in the mountains",
        "Traveling the world in a van",
        "Teaching kids your craft part-time",
        "Digital nomad with a rooftop garden",
        "Quiet countryside with a library",
        "City penthouse hosting dinner parties",
        "Eco-village with sustainable farming"
      ];
      
      setReport({
        marriageAge: data.age < 22 ? rand(24, 28) : rand(26, 35),
        marriageType: rand(1, 100) > 60 ? "Love Marriage" : "Arrange Marriage (with plot twist)",
        partnerOrigin: partnerOrigins[rand(0, partnerOrigins.length - 1)],
        childrenCount: rand(0, 3),
        wealthLevel: ["Comfortable", "Wealthy", "Rich", "Ultra-Rich", "Modest but Happy", "Filthy Rich"][rand(0, 5)],
        careerPeakAge: rand(32, 50),
        retirementVibe: retirementVibes[rand(0, retirementVibes.length - 1)],
        compatibilityScore: rand(75, 99),
      });
      setUserData(data);
      setView("report");
    }
    setLoading(false);
  };

  const handleReset = () => {
    setReport(null);
    setUserData(null);
    setView("landing");
  };

  return (
    <div className="min-h-screen bg-bg relative">
      <BackgroundEffects />
      
      <div className="relative z-10">
        <AnimatePresence mode="wait">
          {view === "landing" && (
            <motion.div
              key="landing"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="min-h-screen flex items-center justify-center"
            >
              <div className="w-full max-w-2xl px-6 text-center">
                <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full glass-strong mb-6">
                  <div className="w-3 h-3 rounded-full bg-accent" />
                  <span className="text-sm font-medium text-text-secondary">
                    Future Predictor
                  </span>
                </div>

                <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-4 text-text-primary">
                  Get a cosmic reading in
                  <span className="block text-gradient">30 seconds</span>
                </h1>

                <p className="text-text-secondary mb-8 text-sm md:text-base">
                  Fill in your details to generate your marriage timeline and compatibility vibe.
                </p>

                <button
                  type="button"
                  onClick={() => setView("form")}
                  className="w-full btn-primary rounded-xl px-6 py-4 text-sm font-semibold text-white shadow-lg shadow-accent/20"
                >
                  Start the reading
                </button>

                <p className="text-text-muted text-xs mt-4">
                  No account required • Works in demo mode if backend is unavailable
                </p>
              </div>
            </motion.div>
          )}
          
          {view === "form" && (
            <motion.div
              key="form"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="min-h-screen flex items-center justify-center"
            >
              <InputForm onSubmit={handleSubmit} loading={loading} onBack={handleBack} />
            </motion.div>
          )}
          
          {view === "report" && (
            <motion.div
              key="report"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="min-h-screen flex items-center justify-center"
            >
              <ReportCard report={report} userData={userData} onReset={handleReset} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

function App() {
  return (
    <ConvexProvider client={convex}>
      <AppContent />
    </ConvexProvider>
  );
}

export default App;

