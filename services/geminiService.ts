import { GoogleGenAI } from "@google/genai";
import { Trip } from "../types";

const initGenAI = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    console.warn("Gemini API Key is missing. AI features will not work.");
    return null;
  }
  return new GoogleGenAI({ apiKey });
};

export const analyzeTripRisks = async (trip: Trip): Promise<string> => {
  const ai = initGenAI();
  if (!ai) return "AI Service Unavailable: Missing API Key.";

  const prompt = `
    You are an AI assistant for a Cold Chain Logistics ERP named CRYO-LOGIS.
    Analyze the following trip data for anomalies, compliance risks, or potential fraud.
    
    Trip ID: ${trip.id}
    Goods: ${trip.goodsType}
    Target Temp: ${trip.targetTemp}°C
    Current Temp: ${trip.currentTemp}°C
    Origin: ${trip.origin}
    Destination: ${trip.destination}
    Recent Logs (Last 10 points): ${JSON.stringify(trip.logs.slice(-10))}
    
    Task:
    1. Check if the temperature has deviated significantly from the target (Compliance Check).
    2. Analyze the stability of the temperature logs.
    3. Provide a brief, professional recommendation for the Fleet Manager.
    
    Format the output as a Markdown block with sections: **Status Assessment**, **Detected Anomalies**, and **Action Plan**.
    Keep it concise.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    return "Error analyzing trip data. Please try again later.";
  }
};

export const generateEfficiencyReport = async (trucks: any[]): Promise<string> => {
  const ai = initGenAI();
  if (!ai) return "AI Service Unavailable.";

  const truckSummary = trucks.map(t => ({
      id: t.id,
      model: t.model,
      mileage: t.totalMileage,
      fuel: t.currentFuelLevel,
      status: t.status
  }));

  const prompt = `
    Generate a concise Fleet Efficiency Report based on this data:
    ${JSON.stringify(truckSummary)}

    Identify vehicles that might need maintenance based on high mileage or are currently in maintenance. 
    Suggest optimization for the active fleet.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    return response.text;
  } catch (error) {
    return "Failed to generate report.";
  }
}