import { motion } from "framer-motion";
import { Heart, Baby, Coins, TrendingUp, Umbrella, Users, Star, Sparkles, ArrowLeft, Share2 } from "lucide-react";
import { useState } from "react";

interface ReportProps {
  report: {
    marriageAge: number;
    marriageType: string;
    partnerOrigin: string;
    childrenCount: number;
    wealthLevel: string;
    careerPeakAge: number;
    retirementVibe: string;
    compatibilityScore: number;
  };
  userData: {
    name: string;
    // favoriteColor removed
  };

  onReset: () => void;
}

export default function ReportCard({ report, userData, onReset }: ReportProps) {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  const cards = [
    {
      icon: Heart,
      title: "Marriage",
      value: `Age ${report.marriageAge}`,
      sub: report.marriageType,
      accent: "rose",
      delay: 0.1,
    },
    {
      icon: Users,
      title: "Your Person",
      value: report.partnerOrigin,
      sub: `${report.compatibilityScore}% Match`,
      accent: "accent",
      delay: 0.2,
    },
    {
      icon: Baby,
      title: "Children",
      value: report.childrenCount === 0 ? "None" : `${report.childrenCount}`,
      sub: report.childrenCount === 0 ? "Freedom era" : "Chaos but cute",
      accent: "amber",
      delay: 0.3,
    },
    {
      icon: Coins,
      title: "Wealth",
      value: report.wealthLevel,
      sub: "Financial forecast",
      accent: "emerald",
      delay: 0.4,
    },
    {
      icon: TrendingUp,
      title: "Career Peak",
      value: `Age ${report.careerPeakAge}`,
      sub: "Prime time",
      accent: "cyan",
      delay: 0.5,
    },
    {
      icon: Umbrella,
      title: "Retirement",
      value: report.retirementVibe,
      sub: "Golden years",
      accent: "accent",
      delay: 0.6,
    },
  ];

  const accentColors: Record<string, string> = {
    rose: "from-rose/20 to-rose/5 border-rose/20",
    accent: "from-accent/20 to-accent/5 border-accent/20",
    amber: "from-amber/20 to-amber/5 border-amber/20",
    emerald: "from-emerald/20 to-emerald/5 border-emerald/20",
    cyan: "from-cyan/20 to-cyan/5 border-cyan/20",
  };

  const iconColors: Record<string, string> = {
    rose: "text-rose",
    accent: "text-accent",
    amber: "text-amber",
    emerald: "text-emerald",
    cyan: "text-cyan",
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="w-full max-w-2xl mx-auto px-4 py-8"
    >
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-8"
      >
        <div className="relative inline-block mb-4">
          <div className="absolute inset-0 bg-accent/20 rounded-2xl blur-2xl pulse-glow" />
          <div className="relative glass-strong rounded-2xl p-3">
            <Sparkles className="w-6 h-6 text-accent" />
          </div>
        </div>
        <h2 className="text-2xl font-bold text-text-primary mb-1">
          {userData.name}'s Future
        </h2>
        <p className="text-text-secondary text-sm">
          Cosmic reading complete
        </p>
      </motion.div>

      {/* Compatibility Score */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.05 }}
        className="mb-6"
      >
        <div className="glass rounded-2xl p-6 text-center">
          <div className="text-xs font-medium text-text-secondary uppercase tracking-wider mb-3">
            Cosmic Compatibility
          </div>
          <div className="relative inline-block">
            <svg className="w-24 h-24 -rotate-90" viewBox="0 0 100 100">
              <circle
                cx="50"
                cy="50"
                r="42"
                fill="none"
                stroke="rgba(124, 92, 255, 0.1)"
                strokeWidth="8"
              />
              <motion.circle
                cx="50"
                cy="50"
                r="42"
                fill="none"
                stroke="url(#gradient)"
                strokeWidth="8"
                strokeLinecap="round"
                initial={{ strokeDasharray: "0 264" }}
                animate={{ strokeDasharray: `${(report.compatibilityScore / 100) * 264} 264` }}
                transition={{ duration: 1.5, delay: 0.5, ease: "easeOut" }}
              />
              <defs>
                <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#7c5cff" />
                  <stop offset="100%" stopColor="#ff6b9d" />
                </linearGradient>
              </defs>
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-2xl font-bold text-gradient">{report.compatibilityScore}</span>
            </div>
          </div>
          <div className="text-xs text-text-muted mt-2">out of 100</div>
        </div>
      </motion.div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {cards.map((card, index) => (
          <motion.div
            key={card.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: card.delay, duration: 0.5 }}
            onMouseEnter={() => setHoveredCard(index)}
            onMouseLeave={() => setHoveredCard(null)}
            className={`glass rounded-2xl p-5 card-hover cursor-default ${
              hoveredCard === index ? "border-border-light" : ""
            }`}
          >
            <div className={`absolute inset-0 bg-gradient-to-br ${accentColors[card.accent]} rounded-2xl opacity-0 hover:opacity-100 transition-opacity duration-500`} />
            
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-3">
                <div className={`p-2 rounded-lg bg-surface-hover ${iconColors[card.accent]}`}>
                  <card.icon className="w-4 h-4" />
                </div>
                <span className="text-xs font-medium text-text-secondary uppercase tracking-wider">
                  {card.title}
                </span>
              </div>
              
              <motion.h3
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: card.delay + 0.2 }}
                className="text-lg font-semibold text-text-primary mb-1 leading-snug"
              >
                {card.value}
              </motion.h3>
              
              <p className="text-text-muted text-xs">{card.sub}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Quote */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="mt-6 glass rounded-2xl p-6 text-center"
      >
        <Star className="w-4 h-4 text-amber mx-auto mb-3 fill-amber/20" />
        <p className="text-text-secondary text-sm italic leading-relaxed">
          "The universe whispers that your path is uniquely yours. Trust the journey, embrace the unknown, and remember — the stars align for those who dare to dream."
        </p>
      </motion.div>

      {/* Actions */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="mt-6 flex gap-3"
      >
        <motion.button
          onClick={onReset}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="flex-1 glass py-3.5 rounded-xl text-sm font-medium text-text-secondary hover:text-text-primary hover:border-border-light transition-all flex items-center justify-center gap-2"
        >
          <ArrowLeft className="w-4 h-4" />
          New Reading
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="glass py-3.5 px-4 rounded-xl text-text-secondary hover:text-text-primary hover:border-border-light transition-all"
        >
          <Share2 className="w-4 h-4" />
        </motion.button>
      </motion.div>
    </motion.div>
  );
}

