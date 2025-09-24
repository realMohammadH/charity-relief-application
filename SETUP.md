# Setup Instructions for Hand of Giving Relief Application

## Database Setup (Supabase)

### Step 1: Create Supabase Project
Create a new project at [supabase.com](https://supabase.com) and note your project URL and anon key.

### Step 2: Run Database Schema
Copy the contents of `database-schema.sql` and execute it in your Supabase SQL editor. This will create the required tables with proper security policies.

### Step 3: Configure Environment
Create a `.env` file in the project root with your Supabase credentials:

```env
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
```

## Application Configuration

### Default Settings
The application comes pre-configured with sensible defaults that can be modified through the admin dashboard:

**Submission Limit**: 1000 applications maximum
**Multiple Submissions**: Disabled (one per IP/device)
**File Upload**: Maximum 5 files, 5MB each
**Supported Formats**: PDF, PNG, JPG

### Admin Access
Access the admin dashboard by clicking the "Admin Dashboard" button in the application header. No authentication is required in the current version, but you can add authentication by modifying the admin components.

## Production Deployment

### Build Process
The application builds to static files that can be hosted on any web server or CDN. Run `pnpm run build` to create the production build in the `dist` directory.

### Hosting Recommendations
**Vercel** provides excellent React hosting with automatic deployments from Git repositories. **Netlify** offers similar functionality with additional form handling features. For custom hosting, serve the built files from any web server with proper HTTPS configuration.

### Security Considerations
Ensure your Supabase project has Row Level Security enabled and properly configured. The provided schema includes basic RLS policies, but you may want to enhance them based on your specific security requirements.

## Customization Guide

### Branding
Replace the logo file in `src/assets/logo.png` with your organization's logo. Update the organization name and contact information in the footer component (`src/components/Footer.jsx`).

### Form Fields
Modify the form fields by editing `src/components/ReliefApplicationForm.jsx` and updating the validation rules in `src/lib/validation.js`. Remember to update the database schema if you add or remove fields.

### Styling
The application uses Tailwind CSS for styling with a green and white color scheme. Customize colors by modifying the CSS variables in `src/App.css` or updating the Tailwind configuration.

### Email Notifications
To add email notifications for new applications, integrate with services like SendGrid or AWS SES by adding the email logic to the `applicationService.submitApplication` function in `src/lib/supabase.js`.

## Monitoring and Maintenance

### Application Health
Monitor your application's health through the admin dashboard, which provides real-time statistics on submissions, capacity usage, and IP tracking data.

### Database Maintenance
Regularly review the applications table for completed cases and consider archiving old records to maintain performance. The IP tracking table can be cleaned periodically to remove old entries.

### Updates and Backups
Keep your dependencies updated and maintain regular backups of your Supabase database. Consider implementing automated testing for critical functionality before deploying updates.

## Troubleshooting

### Common Issues
**Build Failures**: Usually caused by missing environment variables or dependency conflicts. Ensure all required packages are installed and environment variables are properly set.

**Form Submission Errors**: Check your Supabase connection and ensure the database schema is properly deployed with correct RLS policies.

**IP Tracking Issues**: The IP detection service may occasionally fail. The application includes fallback mechanisms using browser fingerprinting.

### Support Resources
Consult the main README.md file for detailed technical documentation. For Supabase-specific issues, refer to their comprehensive documentation at [supabase.com/docs](https://supabase.com/docs).
