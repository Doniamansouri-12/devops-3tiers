# DevOps 3-Tiers Application with Monitoring

Application web 3-tiers conteneurisée avec Docker Compose et supervisée en temps réel via Prometheus, MongoDB Exporter et Grafana.

## Architecture 3-Tiers
- Frontend (React + Nginx) : http://localhost:3005
- Backend API (Node.js / Express) : http://localhost:5000
- Database (MongoDB 7) : localhost:27017 (volume persistant mongo_data)

## Monitoring & Observabilité
- MongoDB Exporter : http://localhost:9216
- Prometheus : http://localhost:9090
- Grafana : http://localhost:3001 (admin / admin)

## Démarrage Rapide
Lancer la stack complète : docker compose up -d --build

## Workflow Git Collaboratif
- Branche principale : main
- Branche de contribution : feat/partie-binome (intégration via Pull Request)
