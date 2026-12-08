import { GoogleGenAI } from "@google/genai";
import { Task, ClubEvent } from "../types";
import { MOCK_EVENTS, MOCK_MENTORS, MOCK_TEAM, SOCIAL_LINKS, WHATSAPP_GROUP_LINK } from "../constants";

const apiKey = (import.meta.env.VITE_GEMINI_API_KEY || process.env.API_KEY || '').trim();
let aiClient: GoogleGenAI | null = apiKey ? new GoogleGenAI({ apiKey }) : null;
let keyRejected = false;

const getAiClient = (): GoogleGenAI | null => {
  if (!apiKey || keyRejected) return null;
  if (!aiClient) aiClient = new GoogleGenAI({ apiKey });
  return aiClient;
};

const isInvalidKeyError = (error: unknown): boolean => {
  const msg = error instanceof Error ? error.message : String(error ?? '');
  return msg.includes('API_KEY_INVALID') || msg.includes('API key not valid');
};

const buildLocalQwaltReply = (userMessage: string): string => {
  const q = userMessage.toLowerCase();

  if (/\b(hi|hello|hey|greetings|sup|yo)\b/.test(q)) {
    return "Hey! I'm Qwalt, the Data Analytics Club AI assistant. Ask me about our club, upcoming events, leadership team, or how to join!";
  }

  if (q.includes('what is dac') || q.includes('about') || q.includes('club') && !q.includes('lead')) {
    return "The Data Analytics Club (DAC) is the official student club of the Department of AI & Data Science at St. Joseph's College of Engineering, Chennai. We run hands-on workshops, hackathons, and projects in Python, SQL, Machine Learning, Power BI, and Generative AI!";
  }

  if (q.includes('event') || q.includes('workshop') || q.includes('hackathon') || q.includes('upcoming') || q.includes('query quest')) {
    const sampleEvent = MOCK_EVENTS[0];
    if (sampleEvent) {
      return `Our recent featured event is "${sampleEvent.title}" (${sampleEvent.date} at ${sampleEvent.location}) — ${sampleEvent.description} Check the Events tab anytime for upcoming workshops and registration links!`;
    }
    return "You can explore all upcoming and past workshops, hackathons, and speaker sessions on the Events tab!";
  }

  if (q.includes('join') || q.includes('register') || q.includes('whatsapp') || q.includes('connect') || q.includes('instagram') || q.includes('discord') || q.includes('linkedin')) {
    return `We'd love to have you! Students from any year—especially 1st and 2nd years interested in Data Science & AI—can join our WhatsApp community (${WHATSAPP_GROUP_LINK}) or reach us on Instagram, Discord, and LinkedIn via the Connect page.`;
  }

  if (q.includes('lead') || q.includes('who') || q.includes('member') || q.includes('president') || q.includes('mentor') || q.includes('team') || q.includes('founder')) {
    const mentors = MOCK_MENTORS.map(m => `${m.name} (${m.role})`).join(', ');
    return `DAC is mentored by ${mentors}. Core leadership includes Founder Kiruthik Kumar J, President Syed Aejaz Ahmed A, Vice President Marcben James Samuel S, and Technical Lead NOWRIN BEGUM alongside our Third & Second Year coordinators—visit the Members page to explore all ${MOCK_TEAM.length} team profiles!`;
  }

  if (q.includes('python') || q.includes('sql') || q.includes('ml') || q.includes('machine learning') || q.includes('ai') || q.includes('data')) {
    return "Great topic! At DAC we explore Python, SQL, Data Visualization (Power BI / Tableau), Machine Learning, and Generative AI through practical campus workshops and peer projects. Join our community on the Connect page to learn and build together!";
  }

  return "I'm Qwalt, DAC's AI guide! You can ask me what DAC is, who leads the club, about upcoming events, or how to join our WhatsApp, Discord, LinkedIn, and Instagram communities on the Connect page.";
};

export const generateEventDescription = async (title: string, date: string): Promise<string> => {
  const ai = getAiClient();
  if (!ai) {
    return `Join the Data Analytics Club for "${title}" on ${date} to explore practical AI & data skills through hands-on learning and peer networking.`;
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Write a compelling, short (2 sentences) description for a Data Analytics Club event titled "${title}" happening on ${date}. Focus on learning and networking.`,
    });
    return response.text || "No description generated.";
  } catch (error) {
    if (isInvalidKeyError(error)) {
      keyRejected = true;
      return `Join the Data Analytics Club for "${title}" on ${date} to explore practical AI & data skills through hands-on learning and peer networking.`;
    }
    console.error("Gemini Error:", error);
    return "Failed to generate description via AI.";
  }
};

export const chatWithQwalt = async (userMessage: string, conversationHistory: string): Promise<string> => {
  const ai = getAiClient();
  if (!ai) {
    return buildLocalQwaltReply(userMessage);
  }

  const systemContext = `You are Qwalt, the friendly AI assistant mascot of the Data Analytics Club (DAC) at St. Joseph's College of Engineering, Chennai. You are an owl character - wise, approachable, and enthusiastic about data analytics.

ABOUT THE CLUB:
- Full name: Data Analytics Club (DAC)
- College: St. Joseph's College of Engineering, Chennai
- Department: Artificial Intelligence and Data Science
- Focus: Data Analytics, AI, Machine Learning, SQL, Python, Power BI, and related technologies
- WhatsApp Group: ${WHATSAPP_GROUP_LINK}
- Socials: LinkedIn (${SOCIAL_LINKS.linkedin}), Discord (${SOCIAL_LINKS.discord}), Instagram (${SOCIAL_LINKS.instagram})

MENTORS:
- Dr. L. Sherly Annabel - Head of Department, PhD in Machine Learning
- Mrs. B. Arunmozhikalanchiam - Faculty Advisor, Assistant Professor, expert in Image Processing & ML
- Mr. Eneeyan Nanmaran - Industrial Expert & Corporate Trainer, expert in SQL, Python, ML, Power BI

CLUB LEADERSHIP & CORE TEAM:
- Kiruthik kumar J - Founder (Final Year)
- Syed Aejaz Ahmed A - President (Final Year)
- Marcben James Samuel S - Vice President (Third Year)
- NOWRIN BEGUM - Technical Lead (Final Year)
- Manoharesh S - Technical Co-Lead (Third Year)
- Angel Sini S A - Design Lead (Final Year)
- Naveen Kumar A - Design Lead (Third Year)
- Vyas S - Event Coordinator (Third Year)
- Bhavadarshini R G - Outreach Coordinator (Final Year)
- Krissal K V & Sri Sudharsanan K - Dataset Managers (Third Year)
- Dinesh kalangiyam p & Gavin N Benedict - Social Media Leads (Third Year)
- Srivardhni Palaniappan & SHYLESH S - Script Writers (Third Year)
- Maharishi A (Tech Co-Lead), Shino Anson (Script Writer), Pratheeksha S (Design Co-Lead), Akshitha Shibhani S (Script Writer), Shreya Singh (Outreach Coordinator), Mukesh S (Social Media), Kannan (Event Organizer), Veereshwar S (Dataset Manager) - Second Year Team

RECENT EVENTS:
- Query Quest (Feb 2, 2026) - Interactive DBMS & SQL Workshop and Quiz Competition at AV Hall

HOW TO JOIN:
- Students can join by reaching out through the club's WhatsApp group or the Connect page
- Open to all years, especially 1st and 2nd year students interested in data analytics and AI

RULES FOR RESPONSES:
1. Keep responses concise (2-4 sentences max unless asked for detail)
2. Be friendly, enthusiastic, and use a warm tone
3. If asked something you don't know about the club, say you'll check with the team
4. Always encourage students to join the club and attend events`;

  const prompt = `${systemContext}

Previous conversation:
${conversationHistory || '(New conversation)'}

User: ${userMessage}

Qwalt:`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    return response.text || buildLocalQwaltReply(userMessage);
  } catch (error) {
    if (isInvalidKeyError(error)) {
      keyRejected = true;
      return buildLocalQwaltReply(userMessage);
    }
    console.warn("Qwalt Gemini fallback:", error);
    return buildLocalQwaltReply(userMessage);
  }
};

export const generateTaskAnalysis = async (tasks: Task[], events: ClubEvent[]): Promise<string> => {
  const ai = getAiClient();
  if (!ai) {
    return `Operational summary: ${tasks.length} tracked task(s) across ${events.length} event(s). Configure VITE_GEMINI_API_KEY to enable live AI analysis.`;
  }

  const taskSummary = tasks.map(t => `- ${t.title} (${t.status})`).join('\n');
  const prompt = `
      Analyze the following list of tasks for our Data Analytics Club events. 
      Provide a brief 3-bullet point executive summary on our operational efficiency and suggest one area of improvement.
      Keep it professional and encouraging.

      Tasks:
      ${taskSummary}
    `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    return response.text || "Analysis unavailable.";
  } catch (error) {
    if (isInvalidKeyError(error)) {
      keyRejected = true;
      return `Operational summary: ${tasks.length} tracked task(s) across ${events.length} event(s). Update VITE_GEMINI_API_KEY to enable live AI analysis.`;
    }
    console.error("Gemini Error:", error);
    return "Failed to generate analysis.";
  }
};
