import { v } from "convex/values";
import { query, mutation } from "./_generated/server";

// Fun prediction algorithm based on inputs
function generatePrediction(data: {
  name: string;
  age: number;
  gender: string;
  profession: string;
  relationshipStatus: string;
  hobbies: string;
  favoriteColor: string;
}) {
  // Seeded random based on name length + age for consistency
  const seed = data.name.length + data.age + data.hobbies.length;
  const rand = (min: number, max: number) => {
    const x = Math.sin(seed * 9999 + max) * 10000;
    return Math.floor((x - Math.floor(x)) * (max - min + 1)) + min;
  };



  
  const partnerOrigins = [
    "Your college bestie who secretly crushed on you",
    "A colleague from your first job",
    "Someone you meet at a concert/festival",
    "Your gym buddy who became more",
    "A childhood friend you reconnect with at 25",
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

  const wealthLevels = ["Comfortable", "Wealthy", "Rich", "Ultra-Rich", "Modest but Happy", "Filthy Rich"];
  
  // Logic based on inputs
  const marriageAge = data.age < 22 ? rand(24, 28) : rand(26, 35);
  const marriageType = rand(1, 100) > 60 ? "Love Marriage 💘" : "Arrange Marriage (with plot twist) 💝";
  const partnerOrigin = partnerOrigins[rand(0, partnerOrigins.length - 1)];
  const childrenCount = rand(0, 3);
  const wealthLevel = wealthLevels[rand(0, wealthLevels.length - 1)];
  const careerPeakAge = rand(32, 50);
  const retirementVibe = retirementVibes[rand(0, retirementVibes.length - 1)];
  const compatibilityScore = rand(75, 99);

  return {
    marriageAge,
    marriageType,
    partnerOrigin,
    childrenCount,
    wealthLevel,
    careerPeakAge,
    retirementVibe,
    compatibilityScore,
  };
}

export const createPrediction = mutation({
  args: {
    name: v.string(),
    age: v.number(),
    gender: v.string(),
    profession: v.string(),
    relationshipStatus: v.string(),
    hobbies: v.string(),
    favoriteColor: v.string(),
  },
  handler: async (ctx, args) => {
    const report = generatePrediction(args);
    
    const predictionId = await ctx.db.insert("predictions", {
      ...args,
      report,
      createdAt: Date.now(),
    });

    return { predictionId, report };
  },
});

export const getPrediction = query({
  args: { name: v.string() },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("predictions")
      .withIndex("by_name", (q) => q.eq("name", args.name))
      .order("desc")
      .first();
  },
});

export const getAllPredictions = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db.query("predictions").order("desc").take(50);
  },
});