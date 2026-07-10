const fs = require('fs');
const path = require('path');

const lines = fs.readFileSync('src/server.ts.bak', 'utf-8').split('\n');

const getLines = (start, end) => lines.slice(start - 1, end - 1).join('\n') + '\n};';

const configEnv = `import dotenv from 'dotenv';\ndotenv.config();\n`;
fs.writeFileSync('src/config/env.ts', configEnv);

const configGemini = `import { GoogleGenAI } from '@google/genai';\n` + lines.slice(15, 40).join('\n') + `\nexport { getGemini };\n`;
fs.writeFileSync('src/config/gemini.ts', configGemini);

const aiController = `import { Request, Response } from 'express';\nimport { getGemini } from '../config/gemini';\nimport { Type } from '@google/genai';\n` + 
lines.slice(505, 1157).join('\n') + `\n` + 
getLines(42, 50).replace('app.get("/api/ai/status", (req, res) => {', 'export const getStatus = (req: Request, res: Response) => {') + `\n` +
getLines(98, 256).replace('app.post("/api/ai/analyze-resume", async (req, res) => {', 'export const analyzeResume = async (req: Request, res: Response) => {') + `\n` +
getLines(258, 388).replace('app.post("/api/ai/chat-mentor", async (req, res) => {', 'export const chatMentor = async (req: Request, res: Response) => {') + `\n` +
getLines(390, 504).replace('app.post("/api/ai/generate-roadmap", async (req, res) => {', 'export const generateRoadmap = async (req: Request, res: Response) => {') + `\n` +
getLines(1158, 1255).replace('app.post("/api/ai/generate-next-question", async (req, res) => {', 'export const generateNextQuestion = async (req: Request, res: Response) => {') + `\n` +
getLines(1256, 1381).replace('app.post("/api/ai/interview-feedback", async (req, res) => {', 'export const interviewFeedback = async (req: Request, res: Response) => {') + `\n`;
fs.writeFileSync('src/controllers/aiController.ts', aiController);

const emailController = `import { Request, Response } from 'express';\n` +
getLines(52, 96).replace('app.post("/api/send-email", async (req, res) => {', 'export const sendEmail = async (req: Request, res: Response) => {') + `\n`;
fs.writeFileSync('src/controllers/emailController.ts', emailController);

const aiRoutes = `import { Router } from 'express';\nimport { getStatus, analyzeResume, chatMentor, generateRoadmap, generateNextQuestion, interviewFeedback } from '../controllers/aiController';\n\nconst router = Router();\n\nrouter.get('/status', getStatus as any);\nrouter.post('/analyze-resume', analyzeResume as any);\nrouter.post('/chat-mentor', chatMentor as any);\nrouter.post('/generate-roadmap', generateRoadmap as any);\nrouter.post('/generate-next-question', generateNextQuestion as any);\nrouter.post('/interview-feedback', interviewFeedback as any);\n\nexport default router;\n`;
fs.writeFileSync('src/routes/aiRoutes.ts', aiRoutes);

const emailRoutes = `import { Router } from 'express';\nimport { sendEmail } from '../controllers/emailController';\n\nconst router = Router();\n\nrouter.post('/', sendEmail as any);\n\nexport default router;\n`;
fs.writeFileSync('src/routes/emailRoutes.ts', emailRoutes);

const indexRoutes = `import { Router } from 'express';\nimport aiRoutes from './aiRoutes';\nimport emailRoutes from './emailRoutes';\n\nconst router = Router();\n\nrouter.use('/ai', aiRoutes);\nrouter.use('/send-email', emailRoutes);\n\nexport default router;\n`;
fs.writeFileSync('src/routes/index.ts', indexRoutes);

const serverTs = `import express from 'express';\nimport cors from 'cors';\nimport './config/env';\nimport apiRoutes from './routes';\n\nconst app = express();\n\napp.use(cors());\napp.use(express.json({ limit: '10mb' }));\napp.use(express.urlencoded({ limit: '10mb', extended: true }));\n\napp.use('/api', apiRoutes);\n\nconst PORT = process.env.PORT || 3000;\napp.listen(PORT, '0.0.0.0', () => {\n  console.log(\`[CareerSphere AI Backend] running on http://localhost:\${PORT}\`);\n});\n`;
fs.writeFileSync('src/server.ts', serverTs);

console.log('Split successful.');
