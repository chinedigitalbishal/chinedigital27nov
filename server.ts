import dotenv from 'dotenv';
import express from 'express';
import path from 'node:path';
import { createPayPalRouter } from './server/paypalRouter.ts';
import { createMailRouter } from './server/mailRouter.ts';

dotenv.config({ override: false });

const app = express();
const port = Number(process.env.PORT || 3000);
const distDir = path.resolve(import.meta.dirname, 'dist');

app.set('trust proxy', 1);

// Mount secure server-side PayPal Checkout and Mail API endpoints
app.use('/api/paypal', createPayPalRouter());
app.use('/api/mail', createMailRouter());

// Serve built production frontend assets cleanly
app.use(
  express.static(distDir, {
    index: false,
    maxAge: '7d',
  })
);

// SPA fallback for client routes (/make-payment, /payment-success, /payment-failed, /php-website-development, ...)
app.get('*', (req, res, next) => {
  if (req.path.startsWith('/api/')) {
    next();
    return;
  }
  res.sendFile(path.join(distDir, 'index.html'));
});

app.listen(port, '0.0.0.0', () => {
  console.log(`Chine Digital server running on http://0.0.0.0:${port}`);
});
