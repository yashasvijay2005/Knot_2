# Knot - Architecture Document

## Overview
Knot is built as a single Node.js/Express backend servicing three separate frontend applications, mirroring commercial SaaS platforms.

## Frontend Architecture
The frontend consists of three separate React 19 applications built with Vite and Tailwind CSS v4, connected via TanStack Query and React Router.
1. **Marketing Website**: Public landing page, pricing, documentation, college onboarding.
2. **Knot Platform**: Authenticated web application for students, organizers, judges, volunteers, college admins, and super admins.
3. **Knot Admin Console**: Internal platform management for the Super Admin.

## Backend Architecture
- **Runtime**: Node.js
- **Framework**: Express.js
- **Language**: TypeScript
- **ORM**: Prisma
- **Database**: PostgreSQL
- **Authentication**: JWT, refresh tokens, bcrypt
- **Validation**: Zod
- **Real-time**: Socket.IO
- **File Storage**: Cloudinary SDK, Multer
- **Email**: Nodemailer
- **Push Notifications**: Firebase Admin SDK

## Cloud Services
- Images, posters, certificates: Cloudinary
- Notifications: Firebase Cloud Messaging
- Frontend deployment: Vercel
- Backend deployment: Render
- Managed PostgreSQL: Neon or Supabase

## Security
- JWT Authentication
- Refresh Tokens
- bcrypt password hashing
- Role-Based Access Control (RBAC)
- Request validation with Zod
- Rate limiting
- Helmet
- CORS
- Audit logs
