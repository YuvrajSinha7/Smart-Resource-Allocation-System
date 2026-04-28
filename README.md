# Smart Resource Allocation System (Production-Grade)

A centralized intelligent coordination platform for Volunteers, NGOs, Hospitals, and Government Agencies.

## 🚀 Key Features

- **Real-Time Ecosystem**: Connects multiple stakeholder roles in one unified platform.
- **Intelligent Matching**: Server-side weighted scoring (Skills, Location, Availability, Urgency).
- **Production-Grade Auth**: JWT-based authentication with bcrypt password hashing.
- **Real-Time Notifications**: Instant updates and SOS broadcasts via Pusher.
- **Macro Analytics**: Comprehensive system overview for Government bodies using Recharts.
- **Premium UI**: Framer Motion animations, Tailwind CSS glassmorphism, and responsive design.

## 🛠️ Technology Stack

- **Frontend**: Next.js (App Router), Tailwind CSS, Framer Motion, Recharts.
- **Backend**: Next.js API Routes (Serverless), Node.js.
- **Database**: MongoDB Atlas with Mongoose.
- **Real-Time**: Pusher.
- **Security**: JWT (JSON Web Tokens), Bcrypt.js.

## 🧱 Architecture

```mermaid
graph TD
    A[User] --> B[Next.js App Router]
    B --> C[API Routes / Serverless]
    C --> D[JWT Middleware]
    D --> E[MongoDB Atlas]
    C --> F[Pusher Real-time]
    C --> G[Weighted Matching Engine]
    B --> H[Framer Motion Animations]
    B --> I[Recharts Analytics]
```

## 🚀 AWS Deployment Guide

### Option 1: AWS Amplify (Easiest)
1. Push this repository to GitHub.
2. In the AWS Amplify Console, select **"New App"** -> **"Host web app"**.
3. Connect your GitHub repo.
4. Amplify will automatically use the `amplify.yml` configuration provided.
5. Add your Environment Variables (`MONGODB_URI`, `JWT_SECRET`, etc.) in the Amplify settings.

### Option 2: AWS App Runner (Docker)
1. Build the image: `docker build -t smart-system .`
2. Push to **Amazon ECR**.
3. Create a new service in **AWS App Runner** and point it to your ECR image.
4. Ensure Port 3000 is exposed and environment variables are configured.

## 🔑 Required Environment Variables
To make the system live, add these in your AWS Console:
- `MONGODB_URI`: Your MongoDB Atlas connection string.
- `JWT_SECRET`: A secure random string for auth.
- `PUSHER_APP_ID`, `NEXT_PUBLIC_PUSHER_KEY`, `PUSHER_SECRET`, `NEXT_PUBLIC_PUSHER_CLUSTER`: For real-time sync.
