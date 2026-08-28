My App – Next.js AI Project

This project is a Next.js (App Router) application built with TypeScript, React.js, Supabase Authentication, and OpenAI AI integration. It demonstrates authentication, protected routes, API routes, and AI-powered features in a modern web application.

This project is suitable for college submission, GitHub portfolio, and learning full-stack development.

🚀 Tech Stack

Frontend & Backend: Next.js 14 (App Router)

Language: TypeScript

Authentication & Database: Supabase

AI Integration: OpenAI API (Vercel AI SDK)

Styling: Tailwind CSS

Package Manager: npm

⚙️ Prerequisites

Make sure you have the following installed:

Node.js (v18 or v20 recommended) https://nodejs.org

Git https://git-scm.com

Supabase account

OpenAI account

🧪 How to Run the Project Locally 1️⃣ Clone the repository git clone https://github.com/YOUR_USERNAME/my-app.git cd my-app

2️⃣ Install dependencies npm install

Minor warnings are normal and can be ignored.

🔐 Environment Variables Setup

Create a file named .env.local in the root folder of the project.

Add the following content:

Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key

OpenAI Configuration
OPENAI_API_KEY=your_openai_api_key

🔑 Where to get these keys? Supabase

Go to https://supabase.com

Open your project

Go to Settings → API

Copy:

Project URL

Anon public key

OpenAI

Go to https://platform.openai.com

Open API Keys

Create a new secret key

▶️ Run the Project npm run dev

Open your browser and visit:

http://localhost:3000

🔐 Authentication Flow

User authentication is handled using Supabase Auth

Protected routes are managed using middleware.ts

Unauthorized users are redirected to the login page

🤖 AI Features

AI chat functionality using OpenAI API

Backend API route:

app/api/chat/route.ts

Uses Vercel AI SDK for handling AI responses

🛠️ Common Commands npm run dev # Start development server npm run build # Build for production npm start # Start production server

🚫 Important Notes

❌ Do NOT upload .env.local to GitHub

❌ Do NOT upload node_modules

.gitignore already handles these files

📌 Future Enhancements

Dashboard

Admin Panel

Reports

Database Schema Improvements

👨‍🎓 Author

Siddhi Tiwari, Viraj Ingale & Manas bhole 
India 🇮🇳

⭐ Acknowledgement

This project is built for learning and academic purposes using modern web technologies
