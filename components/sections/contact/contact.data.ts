import {
  Mail,
  Phone,
  MapPin,
} from "lucide-react";

import {
  FaGithub,
  FaLinkedin,
  FaInstagram,
} from "react-icons/fa6";

export const contactInfo = [
  {
    id: 1,
    title: "Email",
    value: "ambreen@aayitech.com",
    href: "mailto:ambreen@aayitech.com",
    icon: Mail,
    external: false,
  },
  {
    id: 2,
    title: "WhatsApp",
    value: "+92 318 5799151",
    href: "https://wa.me/923185799151",
    icon: Phone,
    external: true,
  },
  {
    id: 3,
    title: "Location",
    value: "Pakistan · Working remotely",
    href: null,
    icon: MapPin,
    external: false,
  },
];

export const socialLinks = [
  {
    id: 1,
    name: "LinkedIn",
    href: "https://linkedin.com/in/ambreen-f-50070a62",
    icon: FaLinkedin,
  },
  {
    id: 2,
    name: "GitHub",
    href: "https://github.com/Ambreen110",
    icon: FaGithub,
  },
  {
    id: 3,
    name: "Instagram",
    href: "https://www.instagram.com/ambreenfatiima/",
    icon: FaInstagram,
  },
  {
    id: 4,
    name: "WhatsApp",
    href: "https://wa.me/923185799151",
    icon: Phone,
  },
];

export const serviceOptions = [
  "HubSpot CRM Automation",
  "GoHighLevel Automation",
  "n8n Workflow Automation",
  "CRM Audit & Optimization",
  "CRM API Integration",
  "Next.js Website or Portal",
  "Workflow Strategy",
  "Other",
];

export const contactTopics = serviceOptions;

export const nextSteps = [
  "I review the context, tools, and outcome you share.",
  "I clarify the workflow with you and identify the most useful place to begin.",
  "I outline the right next step: an audit, implementation, integration, or build.",
];
