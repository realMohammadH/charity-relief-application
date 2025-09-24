# Hand of Giving - Charity Relief Program Application

A comprehensive React-based charity relief program application with Supabase backend integration, featuring IP-based submission tracking, form validation, admin controls, and modern green/white design.

## 🌟 Features

### Core Functionality
- **Secure Application Form**: Multi-field form with comprehensive validation
- **IP-Based Submission Tracking**: Prevents duplicate submissions from the same device/IP
- **Document Upload**: Support for PDF, PNG, JPG files up to 5MB each
- **Admin Dashboard**: Complete management interface for applications and settings
- **Capacity Management**: Configurable submission limits with respectful messaging
- **Real-time Validation**: Client-side and server-side form validation

### Technical Features
- **Modern React Architecture**: Built with React 19 and modern hooks
- **Supabase Integration**: Real-time database with Row Level Security
- **Responsive Design**: Mobile-first design with Tailwind CSS
- **Accessibility**: WCAG compliant with proper ARIA labels
- **Performance Optimized**: Lazy loading and code splitting
- **Production Ready**: Built and optimized for deployment

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ and pnpm
- Supabase account and project
- Modern web browser

### Installation

1. **Clone and Install**
   ```bash
   git clone <repository-url>
   cd charity-relief-form
   pnpm install
   ```

2. **Environment Setup**
   ```bash
   cp .env.example .env
   # Edit .env with your Supabase credentials
   ```

3. **Database Setup**
   - Create a new Supabase project
   - Run the SQL schema from `database-schema.sql` in your Supabase SQL editor
   - Update `.env` with your project URL and anon key

4. **Development**
   ```bash
   pnpm run dev
   ```

5. **Production Build**
   ```bash
   pnpm run build
   ```

## 📋 Form Fields

### Required Information
1. **Name**: First, Middle (optional), Last name
2. **ID Number**: Government-issued identification
3. **Displaced Place**: Location displaced from
4. **Current Situation**: Detailed description of circumstances
5. **Supporting Documents**: Required verification documents

### Validation Rules
- **Names**: 2-50 characters, letters and spaces only
- **ID Number**: 8-20 alphanumeric characters
- **Displaced Place**: 2-200 characters
- **Situation**: 10-1000 characters
- **Documents**: Max 5 files, 5MB each, PDF/PNG/JPG only

## 🛡️ Security Features

### IP Tracking & Duplicate Prevention
- **Browser Fingerprinting**: Advanced device identification
- **IP Address Tracking**: Prevents multiple submissions per IP
- **Admin Override**: Configurable multiple submission permissions
- **Rate Limiting**: Protection against spam submissions

### Data Protection
- **Row Level Security**: Supabase RLS policies
- **Input Sanitization**: XSS protection
- **File Validation**: Secure file upload handling
- **HTTPS Only**: Secure data transmission

## 👨‍💼 Admin Dashboard

### Features
- **Application Management**: View, export, and manage all submissions
- **Submission Limits**: Configure maximum applications
- **IP Tracking**: Monitor submission attempts by device
- **Statistics**: Real-time analytics and reporting
- **Settings Control**: Toggle multiple submissions and limits

### Access
Navigate to the admin dashboard using the "Admin Dashboard" button in the header.

## 🎨 Design System

### Color Palette
- **Primary Green**: `#228B22` (rgb(34, 139, 34))
- **Light Green**: `#E6FFE6` (rgb(230, 255, 230))
- **White**: `#FFFFFF` for backgrounds and cards
- **Gray Tones**: Various shades for text and borders

### Typography
- **Font Family**: Inter, system fonts fallback
- **Headings**: Bold, green color scheme
- **Body Text**: Clean, readable gray tones

### Components
- **Cards**: Subtle shadows with hover effects
- **Buttons**: Green primary with hover animations
- **Forms**: Clean inputs with focus states
- **Alerts**: Color-coded status messages

## 🗄️ Database Schema

### Tables

#### `relief_applications`
- Application data with personal information
- Document references and metadata
- Submission timestamps and IP tracking

#### `ip_submissions`
- IP address tracking for duplicate prevention
- Submission counts and timestamps
- Browser fingerprinting data

#### `admin_settings`
- Configurable application limits
- Multiple submission permissions
- System configuration options

## 🔧 Configuration

### Environment Variables
```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
```

### Admin Settings
- **Submission Limit**: Maximum number of applications
- **Multiple Submissions**: Allow/disallow multiple submissions per IP
- **Rate Limiting**: Configure submission frequency limits

## 📱 Responsive Design

### Breakpoints
- **Mobile**: < 768px - Single column layout
- **Tablet**: 768px - 1024px - Optimized forms
- **Desktop**: > 1024px - Full multi-column layout

### Mobile Features
- Touch-friendly interface
- Optimized form layouts
- Compressed navigation
- Swipe gestures support

## 🚀 Deployment

### Production Checklist
- [ ] Environment variables configured
- [ ] Database schema deployed
- [ ] SSL certificate installed
- [ ] Domain configured
- [ ] Admin access tested
- [ ] Form submission tested
- [ ] Mobile responsiveness verified

### Hosting Options
- **Vercel**: Recommended for React apps
- **Netlify**: Alternative with form handling
- **Custom Server**: Node.js/Express setup

## 🔍 Monitoring & Analytics

### Built-in Tracking
- Submission success/failure rates
- IP-based usage analytics
- Form completion metrics
- Error logging and reporting

### Recommended Tools
- **Supabase Analytics**: Database insights
- **Google Analytics**: User behavior
- **Sentry**: Error monitoring
- **Uptime Robot**: Service monitoring

## 🤝 Contributing

### Development Workflow
1. Fork the repository
2. Create feature branch
3. Make changes with tests
4. Submit pull request
5. Code review and merge

### Code Standards
- ESLint configuration
- Prettier formatting
- Component documentation
- Accessibility compliance

## 📞 Support

### Documentation
- **Setup Guide**: Complete installation instructions
- **API Reference**: Supabase integration details
- **Component Library**: UI component documentation
- **Troubleshooting**: Common issues and solutions

### Contact
For technical support or questions about the charity relief program:
- **Email**: info@handofgiving.org
- **Phone**: +1 (555) 123-4567
- **Website**: https://handofgiving.org

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- **Supabase**: Backend infrastructure
- **Tailwind CSS**: UI framework
- **React**: Frontend framework
- **Lucide Icons**: Icon library
- **shadcn/ui**: Component library

---

**Hand of Giving** - Making a difference together through technology and compassion.
