# Frontend Local Development Guide

## Project Overview

A micro-frontend architecture content management system frontend based on Vue 3 + Vite + Ant Design Vue 4.x

## Tech Stack

- **Framework**: Vue 3 (Composition API)
- **Build Tool**: Vite
- **UI Library**: Ant Design Vue 4.2.4
- **State Management**: Pinia
- **Router**: Vue Router
- **Internationalization**: vue-i18n
- **Styling**: Less, Tailwind CSS
- **HTTP Client**: Axios

## Environment Requirements

- Node.js >= 16.0.0
- pnpm >= 8.0.0 (recommended)

## Install Dependencies

```bash
# Install dependencies using pnpm
pnpm install
```

## Environment Configuration

### 1. Development Environment Configuration

Create a `.env.development` file:

```env
# Development environment configuration
NODE_ENV=development
VITE_API_BASE_URL=http://localhost:3000
VITE_APP_PORT=8080
```

## Run Commands

### Development Mode

```bash
# Start development server
pnpm start

# Or use development mode
pnpm dev
```
### open 

open url http://localhost:5173 with web browser

the default account and password:
- username: admin 
- password: icar-admin@9527

### Build Project

```bash
# Development environment build
pnpm build:dev

# Test environment build
pnpm build:test

# UAT environment build
pnpm build:uat

# Production environment build
pnpm build
```

### Other Commands

```bash
# Preview build result

# Automatically generate internationalization files
pnpm i18n:generate
```

## Project Structure

```
cms_client/
├── src/                    # Source code
│   ├── api/               # API interfaces
│   ├── assets/            # Static assets
│   ├── components/        # Common components
│   ├── layouts/           # Layout components
│   ├── locales/           # Internationalization files
│   ├── pages/             # Page components
│   ├── router/            # Router configuration
│   ├── store/             # State management
│   ├── utils/             # Utility functions
│   └── main.ts           # Entry file
├── public/                # Public assets
├── packages/              # Local dependency packages
│   └── @wanxiang/        # @wanxiang private packages
├── scripts/              # Script files
├── libs/                 # Custom libraries
├── .env.*                # Environment configuration files
└── package.json          # Project configuration
```

## Development Notes

### 1. Micro-frontend Development

- Ensure child applications and main application ports don't conflict
- Use qiankun for micro-frontend application registration and loading
- Child applications need to export `bootstrap`, `mount`, `unmount` lifecycle hooks

### 2. Internationalization Development

- New content needs corresponding language files added in the `src/locales` directory
- Use `pnpm i18n:generate` to automatically generate internationalization code

### 3. Local Dependency Updates

If you need to update local dependency packages:

```bash
# After modifying code in packages/@wanxiang/xxx
# Reinstall dependencies to apply changes
pnpm install
```

### 4. Styling Development

- Use Less for styling development
- Support Tailwind CSS utility classes
- Theme color configuration in `src/styles/theme.less`

## Common Issues

### 1. Port Conflicts

If you encounter port conflicts, you can modify the startup script in `package.json`:

```json
{
  "scripts": {
    "start": "vite --host 0.0.0.0 --port 8081"
  }
}
```

### 2. Dependency Installation Failure

Clear cache and reinstall:

```bash
# Clear pnpm cache
pnpm store prune

# Delete node_modules and lock files
rm -rf node_modules pnpm-lock.yaml

# Reinstall
pnpm install
```

## Backend Integration Notes

- Backend service defaults to running at `http://localhost:3000`
- Ensure backend service is running normally before starting the frontend
- Cross-origin issues are resolved through Vite proxy configuration, no manual handling needed

## Deployment Notes

- Development environment: execute `pnpm build:dev`

Build output is located in the `dist/` directory and can be directly deployed to static servers.