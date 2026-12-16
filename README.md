# 🛡️ CloudSentinel AI

<div align="center">

![CloudSentinel Banner](https://via.placeholder.com/1200x400.png?text=CloudSentinel+AI+Dashboard) 
<!-- Replace with actual screenshot later -->

**Autonomous Cloud Infrastructure Healing & Security Platform**

[![CI](https://github.com/jitesh1995/CloudSentinel-AI/actions/workflows/ci.yml/badge.svg)](https://github.com/jitesh1995/CloudSentinel-AI/actions/workflows/ci.yml)
[![License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![Status](https://img.shields.io/badge/status-active-success.svg)]()
[![AI Powered](https://img.shields.io/badge/AI-Powered-purple.svg)]()
[![Next.js](https://img.shields.io/badge/Next.js-16-black)](https://nextjs.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-38bdf8)](https://tailwindcss.com/)

</div>

---

## 🚀 Mission
**CloudSentinel AI** is a next-generation observability platform that doesn't just *watch* your cloud—it **protects** and **heals** it. Using advanced AI agents, CloudSentinel detects anomalies, predicts failures, and autonomously executes remediation strategies before your users even notice a glitch.

> "SREs sleep while CloudSentinel fixes production."

## ✨ Key Features
- **🧠 Autonomous AI Agent**: Analyzes logs and metrics to interpret "why" a crash happened.
- **⚡ Real-Time Self-Healing**: Detects critical failures and executes fixes (e.g., Rollback, Restart) in seconds.
- **🌐 Live Observability**: animated, real-time visualization of CPU, Memory, and Network topology.
- **🛡️ Threat Detection**: Proactively blocks malicious IPs and DDOS attempts.

## 🛠️ Tech Stack
- **Framework**: [Next.js](https://nextjs.org/) (React, TypeScript)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) + [Framer Motion](https://www.framer.com/motion/) (Animations)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Charts**: [Recharts](https://recharts.org/)

## ⚡ Getting Started

### Prerequisites
- Node.js 20.9+ (required by Next.js 16)
- npm or pnpm

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/jitesh1995/CloudSentinel-AI.git
   cd CloudSentinel-AI
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) to view the Mission Control Dashboard.

### Checks

The same checks run in CI ([`.github/workflows/ci.yml`](.github/workflows/ci.yml)) on every push and pull request:

```bash
npm run lint        # ESLint (next/core-web-vitals + TypeScript rules)
npx tsc --noEmit    # type-check
npm test            # unit tests (Vitest + Testing Library, needs Node 20.19+)
npm run build       # production build
npm audit --audit-level=high
```

## 🤝 Contributing
We welcome contributions! Please see [CONTRIBUTING.md](CONTRIBUTING.md) for details.

## 📄 License
This project is licensed under the [MIT License](LICENSE).

---

<div align="center">
  <sub>Built with ❤️ by <a href="https://github.com/jitesh1995">jitesh1995</a></sub>
</div>
