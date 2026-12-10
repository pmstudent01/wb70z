/**
 * Get started with your virtual shopping cart.
 *   1. POST /cart/items   add items to buy
 *   2. GET  /cart         see what's in the cart
 *   3. POST /checkout     place the order
 * 
 * Click Start to build your cart and checkout.
 * 
 * Add more routes and annotate using @endpoint <method> /<path>.
 * You can also select existing requests and examples to mock.
 * 
 * Deploying this mock gives you a url which can be shared, used in CI and more.
 */
const http = require("http");
const PORT = process.env.PORT || 4500;
const JSON_HEADER = { "Content-Type": "application/json" };

const server = http.createServer(async (req, res) => {
  const { method, url, headers } = req;
  const cart = (await pm.state.get("cart")) || [];

  // @endpoint POST /cart/items
  if (method === "POST" && url === "/cart/items") {
    const b = await new Promise((resolve) => {
      let raw = "";
      req.on("data", (c) => (raw += c));
      req.on("end", () => { try { resolve(raw ? JSON.parse(raw) : {}); } catch { resolve({}); } });
    });
    cart.push({ name: b.name || "Iphone 18", price: b.price ?? 999, qty: b.qty ?? 1 });
    await pm.state.set("cart", cart);
    res.writeHead(201, JSON_HEADER);
    return res.end(JSON.stringify({ items: cart }));
  }

  // @endpoint GET /cart
  if (method === "GET" && url === "/cart") {
    res.writeHead(200, JSON_HEADER);
    return res.end(JSON.stringify({ items: cart }));
  }

  // @endpoint POST /checkout
  if (method === "POST" && url === "/checkout") {
    if (!cart.length) {
      res.writeHead(400, JSON_HEADER);
      return res.end(JSON.stringify({ error: "Cart is empty." }));
    }
    await pm.state.set("cart", []);
    res.writeHead(201, JSON_HEADER);
    return res.end(JSON.stringify({ orderId: `order-${Date.now()}`, items: cart, status: "confirmed" }));
  }

  // ─── DRIVER ────────────────────────────────────────────────────────────────

  // @endpoint GET /driver/:id
  if (method === 'GET' && /^\/driver\/[^/]+$/.test(url)) {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({
      "profileId": "1",
      "driver": {
        "firstName": "Alex",
        "lastName": "Johnson",
        "license": {
          "issueDate": "2022-05-14",
          "expiry": "2026-05-14",
          "issuingState": "CA",
          "restrictions": ["B"]
        },
        "email": "alex.johnson@example.com"
      },
      "safetyScore": 100,
      "hardStops": 0,
      "speeding": 0,
      "nightDrives": 0,
      "weather": 0,
      "ignoredWarnings": 0
    }));
    return;
  }

  // @endpoint PUT /driver/:id
  if (method === 'PUT' && /^\/driver\/[^/]+$/.test(url)) {
    let body = '';
    req.on('data', chunk => (body += chunk));
    req.on('end', () => {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({
        "profileId": "1",
        "driver": {
          "firstName": "Alex",
          "lastName": "Johnson",
          "license": {
            "issueDate": "2022-05-14",
            "expiry": "2026-05-14",
            "issuingState": "CA",
            "restrictions": ["B"]
          },
          "email": "alex.johnson@example.com"
        },
        "safetyScore": 95,
        "hardStops": 0,
        "speeding": 1,
        "nightDrives": 0,
        "weather": 2,
        "ignoredWarnings": 0
      }));
    });
    return;
  }

  // @endpoint DELETE /driver/:id
  if (method === 'DELETE' && /^\/driver\/[^/]+$/.test(url)) {
    res.writeHead(204);
    res.end();
    return;
  }

  // ─── VEHICLE SAFETY ────────────────────────────────────────────────────────

  // @endpoint POST /vehicle/:id
  if (method === 'POST' && /^\/vehicle\/[^/]+$/.test(url)) {
    let body = '';
    req.on('data', chunk => (body += chunk));
    req.on('end', () => {
      res.writeHead(201, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({
        "vehicleId": "2a8d3c55-0f3a-4c31-8a2a-3f2fd3a33d2d",
        "profileId": "aa7f3f4a-6d6d-4b39-a11a-3cf8c9fe0a5b",
        "createdAt": "2026-03-12T10:25:01.000Z",
        "updatedAt": "2026-03-12T10:25:01.000Z",
        "status": "ACTIVE",
        "riskScore": 12,
        "vin": "1HGCM82633A004352",
        "make": "Toyota",
        "model": "Camry",
        "year": 2021,
        "metrics": {
          "hardCorneringEvents": 0,
          "hardBrakingEvents": 0,
          "speedingEvents": 0
        }
      }));
    });
    return;
  }

  // @endpoint GET /vehicle/:id
  if (method === 'GET' && /^\/vehicle\/[^/]+$/.test(url)) {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({
      "vehicle": {
        "id": 123,
        "vin": "1HGCM82633A004352",
        "make": "Honda",
        "model": "Accord",
        "year": 2020,
        "mileage": 45000
      },
      "tpms": "OK",
      "tailLights": "OK",
      "oilPressure": "OK",
      "sensors": "OK",
      "defrost": "OK",
      "airbags": "OK",
      "battery": "OK",
      "newCode": true,
      "activeCodes": ["P0300", "P0420", "P0455", "P0171", "P0128"]
    }));
    return;
  }

  // @endpoint PATCH /vehicle/:id
  if (method === 'PATCH' && /^\/vehicle\/[^/]+$/.test(url)) {
    let body = '';
    req.on('data', chunk => (body += chunk));
    req.on('end', () => {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({
        "vin": "1HGCM82633A004352",
        "tpms": "OK",
        "tailLights": "OK",
        "oilPressure": "OK",
        "sensors": "OK",
        "defrost": "OK",
        "airbags": "OK",
        "battery": "OK",
        "newCode": false,
        "activeCodes": ["P0300", "P0420", "P0455", "P0171", "P0128"]
      }));
    });
    return;
  }

  // @endpoint DELETE /vehicle/:id
  if (method === 'DELETE' && /^\/vehicle\/[^/]+$/.test(url)) {
    res.writeHead(204);
    res.end();
    return;
  }

  // ─── SAFETY SCAN ───────────────────────────────────────────────────────────

  // @endpoint POST /run
  if (method === 'POST' && url === '/run' && headers['x-mock-response-code'] === '500') {
    let body = '';
    req.on('data', chunk => (body += chunk));
    req.on('end', () => {
      res.writeHead(500, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({
            "error": {
            "code": "UNEXPECTED_ERROR",
            "message": "An unexpected error occurred.",
            "details": {}
        }
    }));
    });
    return;
  }

  // @endpoint POST /run
  if (method === 'POST' && url === '/run') {
    let body = '';
    req.on('data', chunk => (body += chunk));
    req.on('end', () => {
      res.writeHead(201, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({
        "run": "1",
        "status": "QUEUED"
      }));
    });
    return;
  }

  // @endpoint GET /run/:id
  if (method === 'GET' && /^\/run\/[^/]+$/.test(url)) {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({
      "run": "1",
      "status": "COMPLETE"
    }));
    return;
  }

  // @endpoint DELETE /run/:id
  if (method === 'DELETE' && /^\/run\/[^/]+$/.test(url)) {
    res.writeHead(200);
    res.end();
    return;
  }

  // ─── REPORTING ─────────────────────────────────────────────────────────────

  // @endpoint POST /diagnostics/generate/:vehicleId
  if (method === 'POST' && /^\/diagnostics\/generate\/[^/]+$/.test(url)) {
    let body = '';
    req.on('data', chunk => (body += chunk));
    req.on('end', () => {
      res.writeHead(201, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({
        "status": "queued",
        "id": "1"
      }));
    });
    return;
  }

  // @endpoint GET /diagnostics/:id
  if (method === 'GET' && /^\/diagnostics\/[^/]+$/.test(url)) {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({
      "id": "1",
      "status": "success",
      "report": {
        "timestamp": "2026-03-13T10:15:00Z",
        "status": "FAILED",
        "job": {
          "jobId": "JOB-784512",
          "type": "VehicleSafetyScan",
          "completed": true,
          "durationMs": 4823,
          "apiVersion": "v2.4.1"
        },
        "vehicle": {
          "id": 1,
          "vin": "{VEHICLE_IDENTIFICATION_NUMBER}",
          "make": "Honda",
          "model": "Accord",
          "year": 2020,
          "mileage": 45000
        },
        "checks": {
          "tpms": { "status": "OK", "severity": "NONE" },
          "tailLights": { "status": "OK", "severity": "NONE" },
          "oilPressure": { "status": "OK", "severity": "NONE" },
          "sensors": { "status": "OK", "severity": "NONE" },
          "defrost": { "status": "OK", "severity": "NONE" },
          "airbags": { "status": "OK", "severity": "NONE" },
          "battery": { "status": "OK", "voltage": 12.6, "severity": "NONE" }
        },
        "diagnostics": {
          "newCodeDetected": true,
          "activeCodes": [
            { "code": "P0300", "description": "Random/Multiple Cylinder Misfire Detected", "severity": "CRITICAL", "recommendedAction": "Inspect ignition system, spark plugs, and fuel injectors immediately." },
            { "code": "P0420", "description": "Catalyst System Efficiency Below Threshold", "severity": "MAJOR", "recommendedAction": "Inspect catalytic converter and oxygen sensors." },
            { "code": "P0455", "description": "Evaporative Emission System Leak (Large Leak)", "severity": "MAJOR", "recommendedAction": "Check fuel cap, EVAP hoses, and purge valve." },
            { "code": "P0171", "description": "System Too Lean (Bank 1)", "severity": "MAJOR", "recommendedAction": "Inspect for vacuum leaks and check fuel delivery system." },
            { "code": "P0128", "description": "Coolant Thermostat Temperature Below Regulating Temperature", "severity": "MODERATE", "recommendedAction": "Inspect thermostat and coolant temperature sensor." }
          ],
          "failureReason": "Active diagnostic trouble codes detected during safety scan."
        },
        "summary": {
          "overallSafetyStatus": "NOT SAFE TO RELEASE",
          "criticalIssues": 1,
          "majorIssues": 3,
          "moderateIssues": 1,
          "notes": "Vehicle passed physical safety component checks but failed due to active engine diagnostic trouble codes."
        }
      }
    }));
    return;
  }

  // @endpoint POST /diagnostics/send/:id
  if (method === 'POST' && /^\/diagnostics\/send\/[^/]+$/.test(url)) {
    let body = '';
    req.on('data', chunk => (body += chunk));
    req.on('end', () => {
      res.writeHead(204);
      res.end();
    });
    return;
  }

  // ─── FALLBACK ──────────────────────────────────────────────────────────────
  res.writeHead(404, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ error: 'Mock route not defined', method, url }));
});

server.listen(PORT, () => console.log('SafeStar mock server running on port ' + PORT));
