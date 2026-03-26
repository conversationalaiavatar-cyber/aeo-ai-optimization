# AEO AI Optimization Platform

> **AI Engine Optimization** - Help your company get discovered by ChatGPT, Claude, Perplexity, and other generative AI systems.

## 🎯 What is AEO?

AEO (AI Engine Optimization) is the new frontier of digital marketing. As AI systems become the primary way people discover information, businesses need to optimize their content and presence to be found, understood, and accurately cited by generative engines.

## 🚀 Key Features

### 📊 AI Discoverability Analysis
- Content scoring for AI-readability
- Citation tracking across AI platforms
- Brand authority measurement in AI responses

### 🔧 Content Optimization
- AI-friendly content templates
- Fact verification and entity mapping
- Knowledge base structuring tools

### 🔍 Technical AI SEO
- Schema markup optimization for AI
- API optimization for AI crawlers
- Structured data enhancement

### 📈 AI Monitoring & Analytics
- Track mentions across AI platforms
- Monitor brand representation in AI responses
- Competitive AI presence analysis

### 🎯 Training Dataset Optimization
- Format content for better AI understanding
- Optimize for AI training data inclusion
- Improve citation accuracy in AI responses

## 🏗️ Architecture

### Frontend (`apps/web`)
- **Next.js 14** with App Router
- **TypeScript** for type safety
- **Tailwind CSS** for styling
- **React Query** for data fetching
- Dashboard with real-time analytics

### Backend (`apps/api`)
- **Express.js** with TypeScript
- **JWT Authentication** 
- **Multi-tenant architecture**
- **PostgreSQL** database
- **Prisma ORM**

### Shared (`packages/shared`)
- **Common TypeScript types**
- **Mock data for development**
- **Shared utilities**

## 🛠️ Quick Start

### Prerequisites
- Node.js 18+
- PostgreSQL
- pnpm (recommended)

### Installation

```bash
# Clone the repository
git clone https://github.com/conversationalaiavatar-cyber/aeo-ai-optimization.git
cd aeo-ai-optimization

# Install dependencies
pnpm install

# Set up environment variables
cp .env.example .env
# Edit .env with your database credentials

# Set up the database
cd prisma
npx prisma migrate dev
npx prisma seed

# Start development servers
pnpm dev
```

### Docker Setup (Alternative)

```bash
# Start all services with Docker Compose
docker-compose up -d

# The app will be available at:
# Frontend: http://localhost:3000
# API: http://localhost:3001
```

## 📁 Project Structure

```
aeo-ai-optimization/
├── apps/
│   ├── web/           # Next.js frontend
│   └── api/           # Express.js backend
├── packages/
│   └── shared/        # Shared TypeScript types
├── prisma/           # Database schema & migrations
├── docs/             # Documentation
└── samples/          # Sample data & configs
```

## 🎨 Dashboard Features

### Content Optimization Dashboard
- AI-readability scoring
- Content gap analysis
- Optimization recommendations

### Monitoring Dashboard
- Real-time AI mention tracking
- Citation accuracy reports
- Competitive analysis

### Analytics Dashboard
- AI discovery metrics
- Brand authority trends
- Performance insights

## 🔧 Configuration

### Environment Variables

```env
# Database
DATABASE_URL="postgresql://user:password@localhost:5432/aeo_db"

# Authentication
JWT_SECRET="your-jwt-secret"

# AI Platform APIs (optional)
OPENAI_API_KEY="your-openai-key"
ANTHROPIC_API_KEY="your-anthropic-key"
```

## 🚀 Deployment

### Production Deployment

1. **Database Setup**
   ```bash
   npx prisma migrate deploy
   ```

2. **Build Applications**
   ```bash
   pnpm build
   ```

3. **Start Production Server**
   ```bash
   pnpm start
   ```

### Docker Production

```bash
docker-compose -f docker-compose.prod.yml up -d
```

## 📈 Roadmap

- [ ] **AI Platform Integrations** - Direct API access to monitor AI responses
- [ ] **Advanced NLP Analysis** - Deeper content understanding and optimization
- [ ] **Automated Optimization** - AI-powered content enhancement suggestions
- [ ] **Enterprise Features** - Advanced multi-tenant management
- [ ] **White-label Solution** - Customizable branding for agencies

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

- **Issues**: [GitHub Issues](https://github.com/conversationalaiavatar-cyber/aeo-ai-optimization/issues)
- **Discussions**: [GitHub Discussions](https://github.com/conversationalaiavatar-cyber/aeo-ai-optimization/discussions)

---

**Built for the AI-first future** 🤖✨

*Help your business thrive in the age of generative AI discovery.*