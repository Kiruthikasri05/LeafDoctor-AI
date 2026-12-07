import { Fertilizer } from '../types';

export const fertilizerRecommendations: Record<string, Fertilizer[]> = {
  "Leaf Spot": [
    {
      name: "Neem Cake",
      type: "Organic",
      usage: "Mix with soil near roots",
      quantity: "200g per plant",
      applyTime: "Morning/Evening",
      precautions: "Avoid overuse"
    },
    {
      name: "NPK 19:19:19",
      type: "Chemical",
      usage: "Spray with water",
      quantity: "5g per liter",
      applyTime: "Weekly",
      precautions: "Do not spray in hot sunlight"
    },
    {
      name: "Trichoderma Viride",
      type: "Bio",
      usage: "Soil application",
      quantity: "10g per plant",
      applyTime: "Pre-planting",
      precautions: "Maintain soil moisture"
    }
  ],
  "Powdery Mildew": [
    {
      name: "Sulphur Fungicide",
      type: "Chemical",
      usage: "Dipping or spraying",
      quantity: "2g per liter",
      applyTime: "Early Morning",
      precautions: "Wear protective gear"
    },
    {
      name: "Potassium Bicarbonate",
      type: "Chemical",
      usage: "Spray on leaves",
      quantity: "1 tablespoon per gallon",
      applyTime: "Every 2 weeks",
      precautions: "Test on a small area first"
    },
    {
      name: "Milk Spray",
      type: "Organic",
      usage: "Spray 1:9 milk to water ratio",
      quantity: "As needed",
      applyTime: "Sunny days",
      precautions: "May attract insects if too concentrated"
    }
  ],
  "Bacterial Blight": [
    {
      name: "Copper Oxychloride",
      type: "Chemical",
      usage: "Foliar spray",
      quantity: "3g per liter",
      applyTime: "After rain",
      precautions: "Harmful if swallowed"
    },
    {
      name: "Streptocycline",
      type: "Chemical",
      usage: "Spray application",
      quantity: "1g per 10 liters",
      applyTime: "15 days interval",
      precautions: "Do not mix with alkaline chemicals"
    },
    {
      name: "Pseudomonas Fluorescens",
      type: "Bio",
      usage: "Seed treatment or spray",
      quantity: "10ml per liter",
      applyTime: "Monthly",
      precautions: "Store in cool place"
    }
  ],
  "Healthy": [
    {
      name: "Vermicompost",
      type: "Organic",
      usage: "Top dressing",
      quantity: "500g per plant",
      applyTime: "Every 3 months",
      precautions: "Keep covered with mulch"
    },
    {
      name: "Fish Emulsion",
      type: "Organic",
      usage: "Dilute in water",
      quantity: "30ml per gallon",
      applyTime: "Monthly",
      precautions: "Strong odor"
    },
    {
      name: "Seaweed Extract",
      type: "Organic",
      usage: "Foliar spray",
      quantity: "2ml per liter",
      applyTime: "Every 15 days",
      precautions: "Shake well before use"
    }
  ]
};
