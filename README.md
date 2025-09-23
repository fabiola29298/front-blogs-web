# Blog Frontend - Next.js

Modern blog frontend built with Next.js, TypeScript, and Tailwind CSS. Connects to the Blog API backend with JWT authentication and Discord OAuth integration.

## 🚀 Features

- Server-side rendering with Next.js
- TypeScript for type safety
- Tailwind CSS for styling
- JWT Authentication with refresh tokens
- Discord OAuth integration

## 🛠 Tech Stack

- **Framework**: Next.js 15
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Authentication**: JWT + Discord OAuth
- **State Management**: Zustand (optional)
- **Icons**: Lucide React
- **Forms**: React Hook Form
- **Validation**: ZOD

## 📋 Prerequisites

- Node.js >= 18.0.0
- npm or yarn
- Running Blog API backend

## 🚀 Quick Start

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd front-blogs-web
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Setup environment variables**
   ```bash
   # Copy the example file
   cp .env.example .env.local
   ```
   
   **Configure your `.env.local` file:**
   
   ```env
   # API Configuration
   NEXT_PUBLIC_API_BASE_URL=http://localhost:3000
   NEXT_PUBLIC_APP_URL=http://localhost:3000
   
   # Discord OAuth
   NEXT_PUBLIC_DISCORD_CLIENT_ID=1417139690133389372
   
   # Development (Optional)
   NODE_ENV=development
   ```

4. **Start development server**
   ```bash
   npm run dev
   ```

5. **Access the application**
   - Frontend: http://localhost:3000
   - Make sure your Blog API is running on: http://localhost:3000

## ⚙️ Environment Variables

### API Configuration
| Variable | Description | Example | Required |
|----------|-------------|---------|----------|
| `NEXT_PUBLIC_API_BASE_URL` | Backend server base URL | `http://localhost:3000` | ✅ |
| `NEXT_PUBLIC_APP_URL` | Frontend application URL | `http://localhost:3001` | ✅ |

### Discord OAuth
| Variable | Description | Example | Required |
|----------|-------------|---------|----------|
| `NEXT_PUBLIC_DISCORD_CLIENT_ID` | Discord app client ID | `1417139690133389372` | ✅ |

**Important Notes:**
- All `NEXT_PUBLIC_` variables are exposed to the browser
- Never put sensitive data in `NEXT_PUBLIC_` variables
- For production, update URLs to your production domains
- Keep Discord Client ID public-safe (it's designed to be exposed)

## 🎮 Discord OAuth Setup

1. **Backend Configuration**
   - Make sure your Blog API has Discord OAuth configured
   - Verify the redirect URL matches: `http://localhost:3000/auth/discord/callback`

2. **Frontend Environment**
   ```env
   NEXT_PUBLIC_DISCORD_CLIENT_ID=your-discord-client-id
   NEXT_PUBLIC_ENABLE_DISCORD_AUTH=true
   ```

3. **Discord Application Settings**
   - OAuth2 Redirect URLs should include:
     - `http://localhost:3000/auth/discord/callback` (for API)
   - Make sure "identify" and "email" scopes are enabled


## 🔧 Available Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
npm run type-check   # Run TypeScript checks
```
## 🎨 Styling & UI

- **Tailwind CSS** for utility-first styling
- **Responsive design** with mobile-first approach
- **Custom components** in `/components/ui`
- **Consistent spacing** and typography
- **Accessible** components with ARIA labels

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License.

---

**Happy coding! 🚀**