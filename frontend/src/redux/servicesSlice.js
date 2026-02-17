// src/redux/servicesSlice.js
import { createSlice } from "@reduxjs/toolkit";

const initialState = [
  {
    id: 1,
    title: "Custom Software That Delivers Results",
    description: "From MVPs to enterprise applications, we deliver solutions that solve real problems and scale with your business.",
    details: [
      {
        subtitle: "What We Build",
        items: [
          "Web Applications – Responsive, fast web apps powering operations and serving customers.",
          "Mobile Applications – Native and cross-platform apps for iOS & Android.",
          "Cloud Solutions – Scalable cloud-native architecture and migrations.",
          "AI-Powered Solutions – Automation, workflow optimization, and ML integrations.",
          "System Integrations – APIs, data pipelines, and third-party integrations.",
          "Enterprise Platforms – Large-scale systems with multi-tenant and advanced security."
        ]
      }
    ]
  },
  {
    id: 2,
    title: "Technical Leadership Services",
    description: "Strategic technical leadership for companies navigating critical technology decisions.",
    details: [
      {
        subtitle: "Leadership Areas",
        items: [
          "Technical Roadmapping – Clear plan for current & future tech initiatives.",
          "AI & Automation Strategy – Practical AI applications with measurable business impact.",
          "Architecture Review & Planning – Evaluation and recommendations for scaling and modernization.",
          "Vendor & Platform Evaluation – Objective build vs buy and platform guidance.",
          "Development & Mentorship – Build lasting technical capabilities in your team."
        ]
      }
    ]
  },
  {
    id: 3,
    title: "Software Project Rescue",
    description: "When software projects stall or fail, we step in. No blame, just a clear path forward.",
    details: [
      {
        subtitle: "Rescue Process",
        items: [
          "Assessment – Full review of codebase, architecture, and documentation.",
          "Diagnosis – Identify root causes behind issues.",
          "Options – Present realistic paths forward.",
          "Stabilization – Stop bleeding, fix critical issues.",
          "Recovery – Execute plan with regular check-ins and working software."
        ]
      }
    ]
  },
  {
    id: 4,
    title: "Our Values",
    description: "Principles guiding how we work, who we work with, and why.",
    details: [
      {
        subtitle: "Core Values",
        items: [
          "Deliver Results – Measured by outcomes, not activity.",
          "Tell the Truth – Honest assessments and updates.",
          "Earn Trust – Built consistently over time.",
          "Take Ownership – Your project is our project.",
          "Build to Last – Clean, maintainable solutions.",
          "Keep Learning – Stay updated on tools and best practices."
        ]
      }
    ]
  }
];

const servicesSlice = createSlice({
  name: "services",
  initialState,
  reducers: {
    addService: (state, action) => {
      state.push(action.payload);
    },
    removeService: (state, action) => {
      return state.filter(service => service.id !== action.payload);
    },
    updateService: (state, action) => {
      const index = state.findIndex(s => s.id === action.payload.id);
      if (index !== -1) state[index] = action.payload;
    }
  }
});

export const { addService, removeService, updateService } = servicesSlice.actions;
export default servicesSlice.reducer;
