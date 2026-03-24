import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";

// Global prisma instance to avoid reconnects in dev
const globalForPrisma = global as unknown as { prisma: PrismaClient };
const prisma = globalForPrisma.prisma || new PrismaClient();
if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const farmerId = searchParams.get("farmerId") || "demo-user";

  try {
    const farmer = await prisma.farmer.findUnique({
      where: { id: farmerId },
      include: {
        climatePractices: true,
        lessonCompletions: {
          include: { module: true },
        },
      },
    });

    // Simulated robust data for MVP Demo
    if (!farmer) {
      return NextResponse.json({
        farmerId,
        score: 72,
        breakdown: {
          education: 18,     // out of 20
          sustainability: 25,// out of 30
          activity: 15,      // out of 20
          financial: 10,     // out of 20
          community: 4       // out of 10
        },
        category: "Credit-ready",
        recommendation: "Increase score by maintaining activity consistency and joining a cooperative.",
      });
    }

    // AgriVoice Advanced Credit Logic
    // Education -> 20%
    // Sustainability -> 30%
    // Activity consistency -> 20%
    // Financial behavior -> 20%
    // Community trust -> 10%
    
    // 1. Education Score
    let educationScore = farmer.lessonCompletions.reduce((acc, current) => acc + current.module.points, 0);
    // Risk penalty
    if (farmer.lessonCompletions.length === 0) educationScore -= 10;
    educationScore = Math.max(0, Math.min(educationScore, 20));

    // 2. Sustainability Score
    let sustainabilityScore = 0;
    farmer.climatePractices.forEach(p => {
      if (p.practiceType === "tree_planting") sustainabilityScore += 5;
      else if (p.practiceType === "organic_fert") sustainabilityScore += 10;
      else if (p.practiceType === "water_cons") sustainabilityScore += 8;
    });
    sustainabilityScore = Math.max(0, Math.min(sustainabilityScore, 30));

    // 3. Activity Consistency
    let activityScore = 15; // Mock steady consistency
    // Risk penalty for missed activities (mock check)
    if (farmer.climatePractices.length === 0) activityScore -= 5;
    activityScore = Math.max(0, Math.min(activityScore, 20));

    // 4. Financial Behavior & 5. Community Trust (Mock fields for MVP)
    const financialScore = 10; // e.g. prompt loan repayments
    const communityScore = 5;  // e.g. verified by extension officer

    // Final Aggregate Score
    const totalScore = educationScore + sustainabilityScore + activityScore + financialScore + communityScore;
    
    let category = "Beginner";
    if (totalScore >= 81) category = "Premium farmer";
    else if (totalScore >= 61) category = "Credit-ready";
    else if (totalScore >= 31) category = "Growing";

    return NextResponse.json({
      farmerId,
      score: totalScore,
      breakdown: {
        education: educationScore,
        sustainability: sustainabilityScore,
        activity: activityScore,
        financial: financialScore,
        community: communityScore,
      },
      category,
      recommendation: "Keep logging smart farming practices and completing lessons to reach Premium Farmer status.",
    });
  } catch (error) {
    console.warn("Database not configured. Falling back to demo MVP data.");
    return NextResponse.json({
      farmerId,
      score: 72,
      breakdown: {
        education: 18,     // out of 20
        sustainability: 25,// out of 30
        activity: 15,      // out of 20
        financial: 10,     // out of 20
        community: 4       // out of 10
      },
      category: "Credit-ready",
      recommendation: "Increase score by maintaining activity consistency and joining a cooperative.",
    });
  }
}
