# CloudStore - Modern Cloud Storage Platform

A full-stack cloud storage web application built with Next.js 15, Firebase, and MongoDB for team collaboration and file sharing.

## Features

- 🔐 **Google Authentication** - Secure login with Firebase Auth
- 👥 **Group Management** - Create and join groups with invite codes
- 📁 **File Upload** - Drag & drop file uploads with progress tracking
- 🔗 **File Sharing** - Share files within groups with proper permissions
- 📱 **Responsive UI** - Mobile-friendly interface built with Tailwind CSS
- 🗄️ **Cloud Storage** - Files stored securely in Firebase Storage
- 📊 **Storage Analytics** - Track usage and file statistics
- ⚡ **Real-time Updates** - Live file and group management

## Tech Stack

### Frontend
- **Next.js 15** - App Router with TypeScript
- **Tailwind CSS** - Utility-first CSS framework
- **Radix UI** - Accessible UI components
- **Lucide React** - Beautiful icons
- **React Hot Toast** - Elegant notifications
- **React Dropzone** - File upload with drag & drop

### Backend
- **Next.js API Routes** - RESTful API endpoints
- **MongoDB + Mongoose** - Document database with ODM
- **Firebase Auth** - Google OAuth authentication
- **Firebase Storage** - Cloud file storage

### Services
- **Firebase** - Authentication and storage
- **MongoDB** - User, group, and file metadata
- **Vercel** - Deployment platform (recommended)

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- MongoDB database (local or MongoDB Atlas)
- Firebase project with Authentication and Storage enabled

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd cloud-storage-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   ```
   
   Update `.env.local` with your actual values:
   ```env
   # Firebase Configuration
   NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
   NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
   NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
   NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
   NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
   NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id

   # MongoDB Configuration
   MONGODB_URI=mongodb://localhost:27017/cloudstorage
   # or for MongoDB Atlas:
   # MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/cloudstorage

   # Next.js Configuration
   NEXTAUTH_URL=http://localhost:3000
   NEXTAUTH_SECRET=your_secret_key
   ```

4. **Start development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Firebase Setup

1. **Create a Firebase Project**
   - Go to [Firebase Console](https://console.firebase.google.com/)
   - Create a new project
   - Enable Google Analytics (optional)

2. **Enable Authentication**
   - Go to Authentication > Sign-in method
   - Enable Google provider
   - Add your domain to authorized domains

3. **Setup Cloud Storage**
   - Go to Storage and set up Cloud Storage
   - Configure security rules:
   ```javascript
   rules_version = '2';
   service firebase.storage {
     match /b/{bucket}/o {
       match /groups/{groupId}/{fileId} {
         allow read, write: if request.auth != null;
       }
     }
   }
   ```

4. **Get Configuration**
   - Go to Project Settings > General
   - Add a Web app and copy the config

## MongoDB Setup

### Local MongoDB
```bash
# Install MongoDB Community Edition
# Start MongoDB service
mongod

# The app will connect to mongodb://localhost:27017/cloudstorage
```

### MongoDB Atlas (Recommended)
1. Create account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a new cluster
3. Add database user
4. Configure network access
5. Get connection string

## API Routes

- `POST /api/users` - Create/get user
- `GET /api/users?uid=` - Get user by UID
- `POST /api/groups` - Create group
- `GET /api/groups?uid=` - Get user's groups
- `POST /api/groups/join` - Join group with code
- `GET /api/groups/[id]` - Get group details
- `PATCH /api/groups/[id]` - Update group (leave/remove member)
- `DELETE /api/groups/[id]` - Delete group (admin only)
- `POST /api/files` - Save file metadata
- `GET /api/files?groupId=` - Get group files
- `GET /api/files?uid=` - Get user's recent files
- `DELETE /api/files/[id]` - Delete file
- `GET /api/storage/usage?uid=` - Get storage usage stats

## File Upload Limits

- **Maximum file size**: 10MB
- **Supported formats**:
  - Images: PNG, JPG, JPEG, GIF, WebP
  - Documents: PDF, DOC, DOCX
  - Archives: ZIP, RAR

## Deployment

### Deploy to Vercel (Recommended)

1. **Connect repository**
   ```bash
   npm i -g vercel
   vercel
   ```

2. **Set environment variables**
   - Add all environment variables in Vercel dashboard
   - Update `NEXTAUTH_URL` to your production domain

3. **Configure domains**
   - Add production domain to Firebase authorized domains
   - Update MongoDB network access if using Atlas

### Deploy to Other Platforms

The app can be deployed to any platform that supports Next.js:
- Netlify
- Railway
- DigitalOcean App Platform
- AWS Amplify

## Project Structure

```
cloud-storage-app/
├── app/                    # Next.js App Router
│   ├── api/               # API routes
│   ├── dashboard/         # Dashboard page
│   ├── group/[id]/        # Group page
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Landing page
├── components/
│   └── ui/                # Reusable UI components
├── hooks/
│   └── useAuth.tsx        # Authentication hook
├── lib/
│   ├── firebase.ts        # Firebase configuration
│   ├── mongodb.ts         # MongoDB connection
│   └── utils.ts           # Utility functions
├── models/                # MongoDB models
│   ├── User.ts
│   ├── Group.ts
│   └── File.ts
├── types/
│   └── index.ts           # TypeScript types
└── public/                # Static assets
```

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Support

If you encounter any issues or have questions:

1. Check the [GitHub Issues](https://github.com/your-username/cloud-storage-app/issues)
2. Create a new issue if needed
3. Provide detailed information about the problem

## Roadmap

- [ ] File preview for images and PDFs
- [ ] Folder organization
- [ ] File versioning
- [ ] Advanced search and filtering
- [ ] Mobile app
- [ ] Admin dashboard
- [ ] Usage analytics
- [ ] File sharing links
- [ ] Dark mode
- [ ] Email notifications