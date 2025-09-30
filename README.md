# Job Board(Workify) Frontend

A modern job portal frontend application built with Next.js, React, TypeScript, and Tailwind CSS.

## 🚀 Features

- **Modern UI/UX**: Clean, responsive design with Tailwind CSS
- **Authentication**: NextAuth.js integration with JWT
- **State Management**: Redux Toolkit with RTK Query
- **TypeScript**: Full type safety across the application
- **Real-time Updates**: Live job listings and notifications
- **Responsive Design**: Mobile-first approach
- **SEO Optimized**: Server-side rendering with Next.js

## 🛠️ Tech Stack

- **Framework**: Next.js 14
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State Management**: Redux Toolkit + RTK Query
- **Authentication**: NextAuth.js
- **HTTP Client**: Axios
- **Form Handling**: React Hook Form + Zod
- **Icons**: Lucide React
- **UI Components**: Radix UI primitives

## 📦 Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd workify-frontend
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Set up environment variables**

   ```bash
   cp .env.local.example .env.local
   ```

   Update the environment variables:

   ```env
   NEXT_PUBLIC_API_URL=http://localhost:5000/api/v1
   NEXTAUTH_URL=http://localhost:3000
   NEXTAUTH_SECRET=your-nextauth-secret-here
   ```

4. **Run the development server**

   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🏗️ Project Structure

```
src/
├── app/                    # Next.js 13+ app directory
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Home page
│   └── providers.tsx      # App providers
├── components/            # React components
│   ├── auth/             # Authentication components
│   ├── dashboard/        # Dashboard components
│   ├── home/             # Homepage components
│   ├── layout/           # Layout components
│   └── ui/               # Reusable UI components
├── lib/                  # Utility libraries
│   ├── api.ts           # API client configuration
│   └── utils.ts         # Utility functions
├── store/               # Redux store
│   ├── api.ts          # RTK Query API slice
│   ├── index.ts        # Store configuration
│   └── slices/         # Redux slices
├── types/              # TypeScript type definitions
│   └── index.ts       # Main types file
└── hooks/             # Custom React hooks
```

## 🎯 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run type-check` - Run TypeScript checks
- `npm run format` - Format code with Prettier

## 🌟 Key Features

### For Job Seekers

- Browse and search job listings
- Create and manage profiles
- Upload and manage resumes
- Apply for jobs with cover letters
- Track application status
- Save favorite jobs

### For Employers

- Post and manage job listings
- View and manage applications
- Search and filter candidates
- Company profile management
- Analytics and insights

### General Features

- Advanced search and filtering
- Real-time notifications
- Responsive mobile design
- SEO optimized pages
- Dark/light theme support

## 🔧 Configuration

### API Integration

The frontend connects to the Workify backend API. Make sure the backend is running and accessible.

### Authentication

NextAuth.js is configured for authentication with support for:

- Email/Password authentication
- Google OAuth (optional)
- JWT tokens

### State Management

Redux Toolkit is used for state management with RTK Query for efficient data fetching and caching.

## 📱 Responsive Design

The application is fully responsive and optimized for:

- Mobile devices (320px+)
- Tablets (768px+)
- Desktop (1024px+)
- Large screens (1440px+)

## 🎨 Styling

- **Tailwind CSS**: Utility-first CSS framework
- **Custom CSS Variables**: For consistent theming
- **Dark Mode**: Built-in support for dark/light themes
- **Component Variants**: Using class-variance-authority

## 🧪 Testing

```bash
# Run tests (when implemented)
npm run test

# Run tests in watch mode
npm run test:watch

# Generate coverage report
npm run test:coverage
```

## 🚀 Deployment

### Vercel (Recommended)

1. Connect your GitHub repository to Vercel
2. Set environment variables in Vercel dashboard
3. Deploy automatically on push to main branch

### Other Platforms

The app can be deployed to any platform that supports Next.js:

- Netlify
- AWS Amplify
- Railway
- DigitalOcean App Platform

## 📄 Environment Variables

| Variable               | Description               | Required |
| ---------------------- | ------------------------- | -------- |
| `NEXT_PUBLIC_API_URL`  | Backend API URL           | Yes      |
| `NEXTAUTH_URL`         | Frontend URL for NextAuth | Yes      |
| `NEXTAUTH_SECRET`      | Secret for NextAuth JWT   | Yes      |
| `GOOGLE_CLIENT_ID`     | Google OAuth Client ID    | No       |
| `GOOGLE_CLIENT_SECRET` | Google OAuth Secret       | No       |

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📞 Support

For support and questions:

- Email: support@workify.com
- GitHub Issues: [Create an issue](link-to-issues)

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- Next.js team for the amazing framework
- Tailwind CSS for the utility-first approach
- Radix UI for accessible component primitives
- The open-source community for inspiration and tools

---

Built with ❤️ by the Workify Team
