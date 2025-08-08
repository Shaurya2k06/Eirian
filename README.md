# Eirian

**Digital Legacy Management Platform**

A sophisticated, production-grade application for managing your digital legacy and ensuring your loved ones have access to important information when needed.

![Eirian Preview](frontend/public/eirian.png)

## 🌟 Features

### Core Functionality
- **Digital Will Creation & Management**: Create, edit, and securely store digital wills with rich text editing capabilities
- **Emergency Contacts System**: Manage and organize emergency contacts with detailed information
- **Secure Document Vault**: Upload, encrypt, and store important documents with access controls
- **Consent Management**: Advanced consent system for data sharing and access permissions
- **User Settings & Preferences**: Comprehensive user profile and security settings
- **Admin Dashboard**: Administrative interface for system management

### Design & User Experience
- **Minimal Black & White Aesthetic**: Production-grade, sophisticated design
- **MagicUI Animations**: Extensive use of MagicUI components for smooth interactions
  - Shimmer effects, magnetic buttons, sparkle animations
  - Wave effects, orbiting elements, typewriter animations
  - Animated cards with glass-morphism design
- **Borderless Design**: Clean, modern interface without unnecessary borders
- **Space Grotesk Typography**: Professional font system with animated elements
- **Responsive Layout**: Optimized for desktop and mobile devices

### Security & Authentication
- **Supabase Authentication**: Secure email/password authentication
- **Row Level Security**: Database-level security policies
- **Encrypted Storage**: Document encryption for sensitive files
- **Session Management**: Secure session handling and persistence

## 🛠️ Tech Stack

### Frontend
- **React 18** with TypeScript
- **Vite** for build tooling and development
- **Tailwind CSS 4** for styling
- **Framer Motion** for animations
- **React Hook Form** with Zod validation
- **React Quill** for rich text editing
- **Custom MagicUI Components** for animations

### Backend & Database
- **Supabase** for backend services
- **PostgreSQL** database with RLS policies
- **Supabase Storage** for file management
- **Real-time subscriptions** for live updates

### UI/UX Libraries
- **Radix UI** primitives for accessible components
- **React Icons** for iconography
- **Date-fns** for date manipulation
- **Crypto-js** for client-side encryption

##  Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn
- Supabase account and project

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/Shaurya2k06/Eirian.git
   cd Eirian
   ```

2. **Install dependencies**
   ```bash
   cd frontend
   npm install
   ```

3. **Environment Setup**
   ```bash
   # Create environment file
   cp .env.example .env.local
   
   # Add your Supabase credentials
   VITE_SUPABASE_URL=your_supabase_project_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

4. **Database Setup**
   ```bash
   # Run the SQL setup script in your Supabase project
   # Execute the contents of frontend/database-setup.sql
   ```

5. **Start Development Server**
   ```bash
   npm run dev
   ```

### Build for Production
```bash
npm run build
npm run preview
```

##  Project Structure

```
Eirian/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── admin/           # Administrative interfaces
│   │   │   ├── auth/            # Authentication forms
│   │   │   ├── consent/         # Consent management
│   │   │   ├── contacts/        # Emergency contacts
│   │   │   ├── dashboard/       # Main dashboard
│   │   │   ├── landing/         # Landing page
│   │   │   ├── magicui/         # Custom animation components
│   │   │   ├── settings/        # User settings
│   │   │   ├── ui/              # Base UI components
│   │   │   ├── vault/           # Document storage
│   │   │   └── will/            # Will management
│   │   ├── contexts/            # React contexts
│   │   ├── lib/                 # Utilities and configurations
│   │   └── assets/              # Static assets
│   ├── public/                  # Public assets
│   └── database-setup.sql       # Database schema
├── backend/                     # Backend services (if applicable)
└── README.md
```



##  Security Features

### Authentication
- Email/password authentication via Supabase
- Session persistence and automatic renewal
- Secure logout functionality

### Data Protection
- Row Level Security (RLS) policies
- User-scoped data access
- Encrypted document storage
- HTTPS-only communication

### Privacy Controls
- Granular consent management
- Data sharing preferences
- Access control for emergency contacts
- Audit logging for sensitive actions

##  Deployment

### Vercel (Recommended)
1. Connect your GitHub repository to Vercel
2. Add environment variables in Vercel dashboard
3. Deploy automatically on push to main branch

### Environment Variables for Production
```
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your_anon_key_here
```

### Supabase Configuration
- Configure authentication redirect URLs
- Set up Row Level Security policies
- Enable real-time subscriptions
- Configure storage buckets for documents

##  Contributing

We welcome contributions to Eirian! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

### Development Guidelines
- Follow TypeScript best practices
- Use the established component patterns
- Maintain the design system consistency
- Write meaningful commit messages
- Add tests for new features

##  License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.



##  Support

If you encounter any issues or have questions:

1. Check the [Issues](https://github.com/Shaurya2k06/Eirian/issues) page
2. Create a new issue with detailed information
3. Reach out to the maintainers

---

**Eirian** - Securing your digital legacy for the ones who matter most.