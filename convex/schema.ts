import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  predictions: defineTable({
    name: v.string(),
    age: v.number(),
    gender: v.string(),
    profession: v.string(),
    relationshipStatus: v.string(),
    hobbies: v.string(),
    favoriteColor: v.string(),
    report: v.object({
      marriageAge: v.number(),
      marriageType: v.string(),
      partnerOrigin: v.string(),
      childrenCount: v.number(),
      wealthLevel: v.string(),
      careerPeakAge: v.number(),
      retirementVibe: v.string(),
      compatibilityScore: v.number(),
    }),
    createdAt: v.number(),
  }).index("by_name", ["name"]),
});