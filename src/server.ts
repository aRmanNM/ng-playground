import {
  AngularNodeAppEngine,
  createNodeRequestHandler,
  isMainModule,
  writeResponseToNodeResponse,
} from '@angular/ssr/node';
import { join } from 'node:path';

const jwt = require("jsonwebtoken");
const express = require('express');
const bodyParser = require('body-parser')

const browserDistFolder = join(import.meta.dirname, '../browser');

const app = express();
const angularApp = new AngularNodeAppEngine();

app.use(bodyParser.urlencoded({ extended: false }))
app.use(bodyParser.json())

/**
 * Example Express Rest API endpoints can be defined here.
 * Uncomment and define endpoints as necessary.
 *
 * Example:
 * ```ts
 * app.get('/api/{*splat}', (req, res) => {
 *   // Handle API request
 * });
 * ```
 */

//
// sse api endpoint
//
app.get('/api/report', async (req: any, res: any) => {
  res.setHeader('Content-Type', 'text/event-stream');
  res.setHeader('Cache-Control', 'no-cache');
  res.setHeader('Connection', 'keep-alive');

  try {
    for await (const report of generateReports()) {
      res.write(`data: ${JSON.stringify(report)}\n\n`);
    }
    res.end();
  } catch (err) {
    console.error("Error streaming reports:", err);
    res.end();
  }
});

// sample user:
const user = {
  id: 1,
  username: "guest",
  password: "guest"
};

//
// token api
//
app.post('/api/token', async (req: any, res: any) => {
  const { username, password } = req.body;

  if (username !== user.username || password !== user.password) {
    res.status(401).json({
      success: false,
      message: 'invalid username or password'
    });

    return;
  }

  // generate token
  const secretKey = process.env["SECRET_KEY"] ?? "sample-secret-key";
  const options = {
    expiresIn: '1m'
  };

  const token = jwt.sign({ sub: user.id, name: user.username }, secretKey, options);

  res.json({
    success: true,
    message: "auth success",
    token: token,
  });
});

/**
 * Serve static files from /browser
 */
app.use(
  express.static(browserDistFolder, {
    maxAge: '1y',
    index: false,
    redirect: false,
  }),
);

/**
 * Handle all other requests by rendering the Angular application.
 */
app.use((req: any, res: any, next: any) => {
  angularApp
    .handle(req)
    .then((response) =>
      response ? writeResponseToNodeResponse(response, res) : next(),
    )
    .catch(next);
});

/**
 * Start the server if this module is the main entry point.
 * The server listens on the port defined by the `PORT` environment variable, or defaults to 4000.
 */
if (isMainModule(import.meta.url)) {
  const port = process.env['PORT'] || 4000;
  app.listen(port, (error: any) => {
    if (error) {
      throw error;
    }

    console.log(`Node Express server listening on http://localhost:${port}`);
  });
}

/**
 * Request handler used by the Angular CLI (for dev-server and during build) or Firebase Cloud Functions.
 */
export const reqHandler = createNodeRequestHandler(app);

async function* generateReports() {
  for (let i = 1; i <= 10; i++) {
    // Simulate an async calculation
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Yield a new report object
    yield {
      id: i,
      from: (new Date(new Date().getDate() - (10 - i + 1))).toISOString(),
      to: (new Date(new Date().getDate() - (10 - i))).toISOString(),
      averageScore: Math.random() * 20,
      successPercentage: Math.random() * 100,
    };
  }
}
