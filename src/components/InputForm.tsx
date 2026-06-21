import { useState } from "react";
import { motion } from "framer-motion";
import { Sparkles, User, Calendar, Briefcase, Heart, Gamepad2, ChevronLeft, ArrowRight } from "lucide-react";

interface InputFormProps {
  onSubmit: (data: any) => void;
  loading: boolean;
  onBack: () => void;
}

const professions = [
  "Software Engineer", "Doctor", "Designer", "Teacher", "Entrepreneur",
  "Student", "Artist", "Marketing", "Finance", "Data Scientist",
  "Writer", "Musician", "Architect", "Lawyer", "Scientist", "Other"
];



export default function InputForm({ onSubmit, loading, onBack }: InputFormProps) {
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    gender: "",
    profession: "",
    relationshipStatus: "Single",
    hobbies: "",
  });


  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({ ...formData, age: parseInt(formData.age) });
  };

  const inputClass = "w-full input-dark rounded-xl px-4 py-3.5 text-sm";



  return (

    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.4 }}
      className="w-full max-w-md mx-auto px-6 py-8"
    >
      {/* Back button */}
      <motion.button
        onClick={onBack}
        whileHover={{ x: -3 }}
        whileTap={{ scale: 0.95 }}
        className="flex items-center gap-2 text-text-secondary text-sm mb-8 hover:text-text transition-colors"
      >
        <ChevronLeft className="w-4 h-4" />
        Back to home
      </motion.button>

      {/* Header */}
      <div className="mb-8">
        <div className="w-12 h-12 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center mb-4">
          <Sparkles className="w-6 h-6 text-primary" />
        </div>
        <h1 className="text-2xl font-bold mb-1">Your Details</h1>
        <p className="text-sm text-text-secondary">Fill in your info for the cosmic reading</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Name */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <label className="block text-xs font-medium text-text-secondary uppercase tracking-wider mb-2 ml-1">
            Full Name
          </label>
          <div className="relative">
            <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
            <input
              type="text"
              placeholder="Enter your name"
              className={`${inputClass} pl-11`}
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
            />
          </div>
        </motion.div>

        {/* Age & Gender */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-text-secondary uppercase tracking-wider mb-2 ml-1">
              Age
            </label>
            <div className="relative">
              <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
              <input
                type="number"
                placeholder="25"
                min="13"
                max="100"
                className={`${inputClass} pl-11`}
                value={formData.age}
                onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                required
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-medium text-text-secondary uppercase tracking-wider mb-2 ml-1">
              Gender
            </label>
            <select
              className={`${inputClass} appearance-none cursor-pointer`}
              value={formData.gender}
              onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
              required
            >
              <option value="" >Select</option>
              <option value="Male" >Male</option>
              <option value="Female" >Female</option>
              <option value="Non-binary" >Non-binary</option>
              <option value="Prefer not to say" >Prefer not to say</option>

            </select>
          </div>
        </motion.div>

        {/* Profession */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <label className="block text-xs font-medium text-text-secondary uppercase tracking-wider mb-2 ml-1">
            Profession
          </label>
          <div className="relative">
            <Briefcase className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
            <select
              className={`${inputClass} pl-11 appearance-none cursor-pointer`}
              value={formData.profession}
              onChange={(e) => setFormData({ ...formData, profession: e.target.value })}
              required
            >
              <option value="" >Select profession</option>
              {professions.map((p) => (
                <option key={p} value={p}>{p}</option>
              ))}

            </select>
          </div>
        </motion.div>

        {/* Relationship Status */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}>
          <label className="block text-xs font-medium text-text-secondary uppercase tracking-wider mb-2 ml-1">
            Relationship Status
          </label>
          <div className="relative">
            <Heart className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
            <select
              className={`${inputClass} pl-11 appearance-none cursor-pointer`}
              value={formData.relationshipStatus}
              onChange={(e) => setFormData({ ...formData, relationshipStatus: e.target.value })}
            >
              <option value="Single">Single</option>
              <option value="Dating">Dating</option>
              <option value="Complicated">It's complicated</option>
              <option value="Married">Married</option>
              <option value="Focus mode">Focus on career</option>
            </select>

          </div>
        </motion.div>

        {/* Hobbies */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
          <label className="block text-xs font-medium text-text-secondary uppercase tracking-wider mb-2 ml-1">
            Hobbies & Interests
          </label>
          <div className="relative">
            <Gamepad2 className="absolute left-4 top-3.5 w-4 h-4 text-text-muted" />
            <input
              type="text"
              placeholder="Gaming, painting, hiking, reading..."
              className={`${inputClass} pl-11`}
              value={formData.hobbies}
              onChange={(e) => setFormData({ ...formData, hobbies: e.target.value })}
              required
            />
          </div>
        </motion.div>



        {/* Submit Button */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="pt-4">
          <motion.button
            type="submit"
            disabled={loading}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="w-full btn-gold py-4 rounded-xl text-sm font-semibold disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 shine-sweep"
          >
            {loading ? (
              <>
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                  className="w-5 h-5 border-2 border-bg/30 border-t-bg rounded-full"
                />
                <span>Reading the stars...</span>
              </>
            ) : (
              <>
                <span>Reveal My Future</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </motion.button>
        </motion.div>
      </form>
    </motion.div>
  );
};
