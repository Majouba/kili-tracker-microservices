const express = require('express');
const app = express();
const port = 3000;

app.get('/', async (req, res) => {
  try {
    // Le Service 1 continue d'appeler le Service 2 exactement comme avant
    const response = await fetch('http://service-2-svc'); 
    const dbStatus = await response.text();
    
    // On génère une belle interface pour l'utilisateur
    const html = `
    <!DOCTYPE html>
    <html lang="fr">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Kili-Tracker | Dashboard</title>
        <style>
            body { 
                font-family: 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; 
                background-color: #0f172a; 
                color: #f8fafc; 
                display: flex; 
                justify-content: center; 
                align-items: center; 
                min-height: 100vh; 
                margin: 0; 
            }
            .container {
                max-width: 900px;
                width: 90%;
                padding: 2rem;
            }
            .header {
                text-align: center;
                margin-bottom: 3rem;
            }
            h1 { color: #f8fafc; font-size: 2.2rem; margin-bottom: 0.5rem; }
            .subtitle { color: #94a3b8; font-size: 1.1rem; }
            
            .metrics-grid {
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
                gap: 1.5rem;
                margin-bottom: 3rem;
            }
            .card {
                background: #1e293b;
                padding: 1.5rem;
                border-radius: 16px;
                border: 1px solid #334155;
                box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
                text-align: center;
                transition: transform 0.2s;
            }
            .card:hover { transform: translateY(-5px); }
            .card-title { color: #94a3b8; font-size: 0.95rem; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 1rem; }
            .card-value { font-size: 2.5rem; font-weight: bold; color: #38bdf8; }
            .card-unit { font-size: 1rem; color: #64748b; font-weight: normal; }

            .system-status {
                background: rgba(16, 185, 129, 0.1);
                border: 1px solid #059669;
                padding: 1rem 1.5rem;
                border-radius: 12px;
                text-align: center;
                color: #34d399;
                display: flex;
                align-items: center;
                justify-content: center;
                gap: 10px;
            }
            .pulse {
                width: 10px; height: 10px;
                background-color: #10b981;
                border-radius: 50%;
                box-shadow: 0 0 0 0 rgba(16, 185, 129, 0.7);
                animation: pulsing 1.5s infinite cubic-bezier(0.66, 0, 0, 1);
            }
            @keyframes pulsing {
                to { box-shadow: 0 0 0 15px rgba(16, 185, 129, 0); }
            }
        </style>
    </head>
    <body>
        <div class="container">
            <div class="header">
                <h1>🏔️ Objectif Kilimandjaro 2026</h1>
                <div class="subtitle">Plateforme de suivi des entraînements & KPIs</div>
            </div>

            <div class="metrics-grid">
                <div class="card">
                    <div class="card-title">Dénivelé Cumulé</div>
                    <div class="card-value">12 450 <span class="card-unit">m</span></div>
                </div>
                <div class="card">
                    <div class="card-title">Séances Escalade & Alpinisme</div>
                    <div class="card-value">34 <span class="card-unit">sessions</span></div>
                </div>
                <div class="card">
                    <div class="card-title">Jours Restants (Septembre)</div>
                    <div class="card-value">95 <span class="card-unit">jours</span></div>
                </div>
            </div>

            <div class="system-status">
                <div class="pulse"></div>
                <strong>État du Cluster :</strong> ${dbStatus}
            </div>
        </div>
    </body>
    </html>
    `;
    
    res.send(html);
  } catch (error) {
    res.status(500).send(`Erreur critique de communication backend : ${error.message}`);
  }
});

app.listen(port, () => {
  console.log(`Le frontend Kili-Tracker écoute sur le port ${port}`);
});