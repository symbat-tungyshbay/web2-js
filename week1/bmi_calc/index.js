const express = require('express');
const app = express();
const PORT = 3000;

// Enable URL-encoded form body parsing so POST form data is available in req.body
app.use(express.urlencoded({ extended: true }));

function getBmiCategory(bmi) {
  if (bmi < 18.5) {
    return { label: 'Underweight', styleClass: 'underweight' };
  }
  if (bmi <= 24.9) {
    return { label: 'Normal weight', styleClass: 'normal' };
  }
  if (bmi >= 25 && bmi <= 29.9) {
    return { label: 'Overweight', styleClass: 'overweight' };
  }
  if (bmi >= 30) {
    return { label: 'Obese', styleClass: 'obese' };
  }
  return {
    label: 'Borderline (between Normal weight and Overweight)',
    styleClass: 'overweight'
  };
}

function getSharedStyles() {
  return `
    <style>
      * {
        box-sizing: border-box;
      }
      body {
        margin: 0;
        padding: 24px 16px;
        font-family: Arial, Helvetica, sans-serif;
        background-color: #f3f5f8;
        color: #1f2937;
        display: flex;
        justify-content: center;
        align-items: center;
        min-height: 100vh;
      }
      .card {
        width: 100%;
        max-width: 440px;
        background: #ffffff;
        padding: 28px;
        border-radius: 12px;
        box-shadow: 0 8px 24px rgba(0, 0, 0, 0.08);
      }
      h1 {
        margin: 0 0 20px;
        font-size: 1.5rem;
        text-align: center;
      }
      .form-group {
        margin-bottom: 16px;
      }
      label {
        display: block;
        margin-bottom: 6px;
        font-weight: 600;
        font-size: 0.95rem;
      }
      input[type="number"] {
        width: 100%;
        padding: 10px 12px;
        font-size: 1rem;
        border: 1px solid #cbd5e1;
        border-radius: 8px;
        outline: none;
      }
      input[type="number"]:focus {
        border-color: #2563eb;
      }
      button {
        width: 100%;
        padding: 12px;
        font-size: 1rem;
        font-weight: 600;
        color: #ffffff;
        background-color: #2563eb;
        border: none;
        border-radius: 8px;
        cursor: pointer;
      }
      button:hover {
        background-color: #1d4ed8;
      }
      .alert {
        display: none;
        margin-bottom: 16px;
        padding: 10px 12px;
        border-radius: 8px;
        background-color: #fee2e2;
        color: #991b1b;
        border: 1px solid #fca5a5;
        font-size: 0.9rem;
      }
      .result-box {
        margin-top: 12px;
        padding: 16px;
        border-radius: 8px;
        border-left: 6px solid #6b7280;
        background-color: #f9fafb;
      }
      .result-box p {
        margin: 8px 0;
      }
      .badge {
        display: inline-block;
        padding: 4px 10px;
        border-radius: 999px;
        font-weight: 700;
        font-size: 0.9rem;
      }
      /* Color-coded BMI categories */
      .result-box.underweight {
        border-left-color: #0284c7;
        background-color: #f0f9ff;
      }
      .badge.underweight {
        background-color: #e0f2fe;
        color: #0369a1;
      }
      .result-box.normal {
        border-left-color: #16a34a;
        background-color: #f0fdf4;
      }
      .badge.normal {
        background-color: #dcfce7;
        color: #15803d;
      }
      .result-box.overweight {
        border-left-color: #eab308;
        background-color: #fefce8;
      }
      .badge.overweight {
        background-color: #fef9c3;
        color: #a16207;
      }
      .result-box.obese {
        border-left-color: #dc2626;
        background-color: #fef2f2;
      }
      .badge.obese {
        background-color: #fee2e2;
        color: #b91c1c;
      }
      .back-link {
        display: inline-block;
        margin-top: 18px;
        text-decoration: none;
        color: #2563eb;
        font-weight: 600;
      }
      .back-link:hover {
        text-decoration: underline;
      }
    </style>
  `;
}

// GET /: Render a clean, responsive HTML form with client-side positive-number check
app.get('/', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <title>BMI Calculator</title>
      ${getSharedStyles()}
    </head>
    <body>
      <main class="card">
        <h1>BMI Calculator</h1>
        <div id="formAlert" class="alert" role="alert"></div>
        <form id="bmiForm" action="/calculate-bmi" method="POST" novalidate>
          <div class="form-group">
            <label for="weight">Weight (kg):</label>
            <input type="number" step="any" id="weight" name="weight" required />
          </div>
          <div class="form-group">
            <label for="height">Height (m):</label>
            <input type="number" step="any" id="height" name="height" required />
          </div>
          <button type="submit">Calculate BMI</button>
        </form>
      </main>

      <script>
        const form = document.getElementById('bmiForm');
        const alertBox = document.getElementById('formAlert');

        function showError(message) {
          alertBox.textContent = message;
          alertBox.style.display = 'block';
          alert(message);
        }

        form.addEventListener('submit', (event) => {
          const weightVal = Number(document.getElementById('weight').value);
          const heightVal = Number(document.getElementById('height').value);

          if (
            !Number.isFinite(weightVal) ||
            !Number.isFinite(heightVal) ||
            weightVal <= 0 ||
            heightVal <= 0
          ) {
            event.preventDefault();
            showError('Please enter valid positive numbers (greater than 0) for both weight and height.');
          } else {
            alertBox.style.display = 'none';
          }
        });
      </script>
    </body>
    </html>
  `);
});

// POST /calculate-bmi: Server-side validation, calculation, and color-coded result
app.post('/calculate-bmi', (req, res) => {
  const { weight: rawWeight, height: rawHeight } = req.body;

  if (
    rawWeight === undefined ||
    rawHeight === undefined ||
    String(rawWeight).trim() === '' ||
    String(rawHeight).trim() === ''
  ) {
    return res.status(400).send(`
      <!DOCTYPE html>
      <html lang="en">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>Validation Error</title>
        ${getSharedStyles()}
      </head>
      <body>
        <main class="card">
          <h1>Invalid Input</h1>
          <div class="alert" style="display: block;">Error: Both weight and height are required.</div>
          <a class="back-link" href="/">Go back</a>
        </main>
      </body>
      </html>
    `);
  }

  const weight = Number(rawWeight);
  const height = Number(rawHeight);

  if (!Number.isFinite(weight) || !Number.isFinite(height) || weight <= 0 || height <= 0) {
    return res.status(400).send(`
      <!DOCTYPE html>
      <html lang="en">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>Validation Error</title>
        ${getSharedStyles()}
      </head>
      <body>
        <main class="card">
          <h1>Invalid Input</h1>
          <div class="alert" style="display: block;">
            Error: Weight and height must be finite numbers strictly greater than 0.
          </div>
          <a class="back-link" href="/">Go back</a>
        </main>
      </body>
      </html>
    `);
  }

  const bmi = weight / (height * height);
  const roundedBmi = Number(bmi.toFixed(2));
  const { label, styleClass } = getBmiCategory(bmi);

  res.send(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <title>BMI Result</title>
      ${getSharedStyles()}
    </head>
    <body>
      <main class="card">
        <h1>BMI Result</h1>
        <div class="result-box ${styleClass}">
          <p><strong>Weight:</strong> ${weight} kg</p>
          <p><strong>Height:</strong> ${height} m</p>
          <p><strong>BMI:</strong> ${roundedBmi}</p>
          <p><strong>Category:</strong> <span class="badge ${styleClass}">${label}</span></p>
        </div>
        <a class="back-link" href="/">Calculate again</a>
      </main>
    </body>
    </html>
  `);
});

app.listen(PORT, () => {
  console.log(`Server is listening on http://localhost:${PORT}`);
});
