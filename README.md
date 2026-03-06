# DevForge Network - Enterprise Developer Freelance Platform

DevForge Network is an enterprise-grade freelance marketplace for high-performance developers, featuring microservices architecture, real-time collaboration, AI-powered code reviews, and blockchain-secured payments.

## 🚀 Architecture: Microservices Split
The platform is now architected into several specialized microservices, orchestrated with Docker Compose:

1.  **`auth-ms`** (Port 5001): JWT/OAuth2 Authentication & Profile Management.
2.  **`gigs-ms`** (Port 5002): Gig CRUD & Gemini Vector Search Matching.
3.  **`collab-ms`** (Port 5003): Socket.io Real-time Collaboration Engine.
4.  **`payments-ms`** (Port 5004): Stripe & Ethereum Smart Contract Escrow.
5.  **`ai-ms`** (Port 5005): Google Gemini AI Code Reviewer.
6.  **`analytics-ms`** (Port 5006): Real-time Metrics & Redis Session Caching.

## 🛠️ Tech Stack
- **Frontend**: React 18, Vite, Tailwind CSS, Framer Motion, Monaco Editor, Lucide Icons, PWA (Offline Support).
- **Backend**: Node.js/Express Microservices, Socket.io, Mongoose, Redis, RabbitMQ (Ready), Ethers.js, Stripe.
- **AI**: Google Gemini Pro API.
- **Database**: MongoDB Atlas (Primary) & Redis (Cache).
- **Infrastructure**: Docker & Docker Compose.

## 📦 Deployment & Execution

### Pre-requisites
- Docker & Docker Compose installed.
- Gemini API Key (Optional for local review).

### Running with Docker Compose
```bash
docker-compose up --build
```
This will launch all 6 microservices, MongoDB, and Redis in local containers.

### Local Development (Manual)
Each service can be run locally by navigating to its directory and running:
```bash
npm install
npm start
```

## 📈 Roadmap Features Implemented
✅ **Phase 1-2**: Microservices spit and Docker Compose orchestration.
✅ **Phase 3**: AI Code Review with Gemini API + Blockchain Escrow Logic.
✅ **Phase 4**: PWA (Offline) + Analytics Service.

---
Built with pride by Antigravity AI for DevForge.
