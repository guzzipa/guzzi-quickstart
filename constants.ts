
import { ProfileData } from './types';

export const PABLO_DATA: ProfileData = {
  name: "Pablo Guzzi",
  tagline: "Chief Data & AI Officer | Data & AI Advisor",
  bio: "+10 years leading data-driven transformation across LATAM. Statistics and Data Mining expert with an MBA perspective.",
  education: [
    {
      institution: "Universidad Torcuato Di Tella",
      degree: "MBA",
      period: "2017 - 2018"
    },
    {
      institution: "Universidad de Buenos Aires",
      degree: "Magister in Data Mining",
      period: "2012 - 2014"
    },
    {
      institution: "Universidad de Tres de Febrero",
      degree: "Graduate in Statistics",
      period: "2007 - 2012"
    }
  ],
  experience: [
    {
      id: "uala",
      company: "Ualá",
      role: "Chief Data & AI Officer",
      period: "May 2021 - Present",
      color: "bg-functional-blue",
      icon: "fa-rocket",
      achievements: [
        "10x growth in company-wide data consumption.",
        "Launched Ualá Score: +1000% growth in credit portfolio through ML.",
        "Introduced GenAI-powered assistant, resolving 70% of inquiries autonomously.",
        "Deployed 30+ AI/ML models across risk, fraud, and CX."
      ]
    },
    {
      id: "naranjax",
      company: "Naranja X",
      role: "Chief Data & Analytics Officer",
      period: "Feb 2020 - May 2021",
      color: "bg-soft-orange",
      icon: "fa-chart-line",
      achievements: [
        "Led a 70-person Data & Analytics team across engineering and science.",
        "Designed Hybrid Data Architecture on AWS, delivering 15% cost reduction.",
        "Deployed 20+ AI models for cross-selling and retention."
      ]
    },
    {
      id: "ypf",
      company: "YPF",
      role: "Customer Understanding Manager",
      period: "Feb 2019 - Feb 2020",
      color: "bg-balanced-green",
      icon: "fa-users",
      achievements: [
        "Delivered -20% churn and +15 NPS uplift via data strategy.",
        "Reimagined ServiClub loyalty via 50M-scenario AI simulation.",
        "Built automated NPS & sentiment pipelines."
      ]
    },
    {
      id: "garbarino",
      company: "Garbarino",
      role: "Data Science & Analytics Manager",
      period: "Oct 2018 - Feb 2019",
      color: "bg-steel-gray",
      icon: "fa-laptop-code",
      achievements: [
        "Launched the retailer's first Big Data program.",
        "Delivered +50% sales opportunities through econometric models.",
        "Built a unified Customer 360 across 9 business units."
      ]
    }
  ]
};
