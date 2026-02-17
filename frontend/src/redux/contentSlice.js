// src/redux/contentSlice.js
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  process: [
    {
      title: "Understand",
      description: "Walk away with clarity on scope, timeline, and what success actually looks like for your business."
    },
    {
      title: "Strategize",
      description: "Get a concrete plan you can evaluate, challenge, and feel confident committing to."
    },
    {
      title: "Execute",
      description: "See real progress every week with working software, not just status updates."
    },
    {
      title: "Evolve",
      description: "Keep momentum as priorities shift, with a team that already knows your systems."
    }
  ],
  whyUs: [
    {
      title: "Deliver Results",
      description: "We measure success by outcomes, not activity. Every engagement, every decision, every line of code ties back to results."
    },
    {
      title: "Tell the Truth",
      description: "Honest updates and transparent communication. We share what you need to know, even if it's uncomfortable."
    },
    {
      title: "Earn Trust",
      description: "Consistent action over time. We protect your interests and prove our reliability in every interaction."
    },
    {
      title: "Take Ownership",
      description: "Your project is our project. We solve challenges, catch issues, and act like owners to deliver the best results."
    },
    {
      title: "Build to Last",
      description: "Clean architecture, thoughtful design, and maintainable code. We build solutions that hold up long-term."
    },
    {
      title: "Keep Learning",
      description: "We stay ahead of evolving technology, ensuring your solutions leverage the best tools for your specific challenges."
    }
  ]
};

const contentSlice = createSlice({
  name: "content",
  initialState,
  reducers: {}
});

export const contentReducer = contentSlice.reducer;
