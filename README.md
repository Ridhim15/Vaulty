# Smith Family Vault

A modern, secure family document and financial information management application built with Next.js and React.

## 🎯 Features

- **Secure Access**: Biometric and PIN authentication for vault access
- **Bank Accounts**: Organize and manage multiple bank accounts with encrypted credentials
- **Payment Cards**: Securely store credit and debit card information
- **Documents**: Upload and organize sensitive family documents (passports, deeds, health records, etc.)
- **End-to-End Encryption**: All data encrypted and transmitted securely
- **Family Management**: Control access for different family members with role-based permissions
- **Responsive Design**: Works seamlessly on desktop and mobile devices

## 📁 Project Structure

```
/app
├── page.tsx                    # Main unlock screen
├── layout.tsx                  # Root layout with metadata
├── globals.css                 # Theme colors and global styles
├── dashboard/
│   └── page.tsx                # Redirect to /vault/dashboard
└── vault/                       # Main app routes (protected)
    ├── layout.tsx              # Sidebar + Bottom nav layout
    ├── dashboard/
    │   └── page.tsx            # Dashboard overview
    ├── accounts/
    │   ├── page.tsx            # Bank accounts list
    │   └── [id]/page.tsx       # Account detail page
    ├── cards/
    │   └── page.tsx            # Payment cards vault
    ├── documents/
    │   └── page.tsx            # Documents management
    ├── add/
    │   └── page.tsx            # Add new vault item
    └── settings/
        └── page.tsx            # Settings & preferences

/components
├── sidebar.tsx                 # Left sidebar navigation (desktop)
├── bottom-nav.tsx              # Bottom navigation (mobile)
├── page-header.tsx             # Reusable page header component
├── vault-card.tsx              # Card component for items
└── unlock-screen.tsx           # Authentication unlock screen
```

## 🎨 Design System

The app uses a professional, trustworthy color scheme optimized for both light and dark modes:

- **Primary Color**: Deep blue (`oklch(0.45 0.2 262.8)`) - conveys trust and security
- **Secondary Color**: Lighter blue - for accents and hover states
- **Neutral Colors**: Clean whites and grays - for backgrounds and text
- **Destructive Color**: Red tones - for danger actions

## 🚀 Getting Started

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Features to Explore

1. **Unlock Screen** - Start at `/` to see the biometric unlock interface
2. **Dashboard** - Navigate to `/vault/dashboard` to see the vault overview
3. **Bank Accounts** - Manage accounts at `/vault/accounts`
4. **Cards Vault** - View payment methods at `/vault/cards`
5. **Documents** - Access document management at `/vault/documents`
6. **Settings** - Configure security preferences at `/vault/settings`

## 🔐 Security Features

- End-to-end encryption badge displayed throughout
- Biometric authentication with fallback PIN entry
- Role-based access control for family members
- Auto-lock timeout after inactivity
- Secure credential storage for accounts
- Data encryption in transit and at rest

## 📱 Responsive Design

- **Mobile**: Uses bottom navigation for easy thumb access
- **Desktop**: Traditional sidebar navigation for better use of screen space
- **Tablet**: Hybrid layout adapts to screen size
- All components are fully responsive and mobile-optimized

## 🛠️ Technology Stack

- **Framework**: Next.js 16 with App Router
- **Styling**: Tailwind CSS v4 with semantic design tokens
- **Icons**: Lucide React for consistent icon system
- **UI Components**: shadcn/ui component library
- **Type Safety**: TypeScript for development

## 🎯 Component Breakdown

### Layout Components
- **Sidebar**: Navigation for desktop view with user profile
- **BottomNav**: Mobile-friendly navigation drawer

### Page Components
- **Dashboard**: Overview of vault contents
- **Accounts**: List and detail views for bank accounts
- **Cards**: Payment card management with secure display
- **Documents**: File organization and management
- **Settings**: User preferences and security controls

### Utility Components
- **PageHeader**: Consistent page header with icon and encryption badge
- **VaultCard**: Reusable card component for vault items
- **UnlockScreen**: Full-page authentication interface

## 🎨 Customization

To customize the theme, edit `/app/globals.css`:

```css
:root {
  --primary: oklch(0.45 0.2 262.8);  /* Change primary color */
  --background: oklch(0.98 0.001 0);  /* Change background */
  /* ... other theme variables ... */
}
```

## 📝 Notes

- This is a prototype/demo application for UI/UX purposes
- Real authentication and encryption would require backend implementation
- Database integration needed for actual data persistence
- Consider implementing proper security measures before production use

## 📄 License

Created with v0.app
