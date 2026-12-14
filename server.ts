import express from 'express';
import type {Request, Response} from 'express';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PORT = Number(process.env.PORT) || 3000;
const isProduction = process.env.NODE_ENV === 'production';

interface EstimatePayload {
  name: string;
  email: string;
  phone: string;
  projectType: string;
  projectDetails: string;
  town?: string;
}

interface StoredEstimate extends EstimatePayload {
  referenceId: string;
  submittedAt: string;
}

const submittedEstimates: StoredEstimate[] = [];

const ALLOWED_PROJECT_TYPES = new Set([
  'Pole Barn Construction',
  'Home Addition',
  'Concrete Work',
  'Multiple / Other',
]);

async function createApp() {
  const app = express();
  app.use(express.json({limit: '1mb'}));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({status: 'ok'});
  });

  app.post('/api/estimates', (req: Request, res: Response) => {
    const body = (req.body || {}) as Partial<EstimatePayload>;
    const name = typeof body.name === 'string' ? body.name.trim() : '';
    const email = typeof body.email === 'string' ? body.email.trim() : '';
    const phone = typeof body.phone === 'string' ? body.phone.trim() : '';
    const projectType = typeof body.projectType === 'string' ? body.projectType.trim() : '';
    const projectDetails = typeof body.projectDetails === 'string' ? body.projectDetails.trim() : '';
    const town = typeof body.town === 'string' ? body.town.trim() : '';

    const errors: Record<string, string> = {};
    if (name.length < 2) {
      errors.name = 'Please enter your name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errors.email = 'Please enter a valid email address.';
    }
    const phoneDigits = phone.replace(/\D/g, '');
    if (phoneDigits.length < 7) {
      errors.phone = 'Please enter a valid phone number.';
    }
    if (!ALLOWED_PROJECT_TYPES.has(projectType)) {
      errors.projectType = 'Please select a project type.';
    }
    if (projectDetails.length < 10) {
      errors.projectDetails = 'Please share a brief description of your project (at least 10 characters).';
    }

    if (Object.keys(errors).length > 0) {
      return res.status(400).json({
        ok: false,
        message: 'Please review the highlighted fields and try again.',
        errors,
      });
    }

    const referenceId = `WNY-${Date.now().toString(36).toUpperCase().slice(-6)}`;
    const record: StoredEstimate = {
      referenceId,
      name,
      email,
      phone,
      projectType,
      projectDetails,
      town,
      submittedAt: new Date().toISOString(),
    };

    submittedEstimates.push(record);
    if (submittedEstimates.length > 200) {
      submittedEstimates.shift();
    }

    return res.status(201).json({
      ok: true,
      referenceId,
      submittedAt: record.submittedAt,
      message: 'Estimate request received. Lucas will follow up to discuss your project.',
    });
  });

  if (!isProduction) {
    const {createServer: createViteServer} = await import('vite');
    const vite = await createViteServer({
      server: {middlewareMode: true},
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      const indexHtml = path.join(distDir, 'index.html');
      if (fs.existsSync(indexHtml)) {
        return res.sendFile(indexHtml);
      }
      return res.status(404).send('Build output not found.');
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

createApp().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
