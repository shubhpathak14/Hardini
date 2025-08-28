# 🌾 Hardini - Farmer's Digital Companion (Web Application)

A modern, responsive web application built with React and Node.js that brings the Hardini mobile app experience to the web. This application provides Indian farmers with digital solutions for crop advisory, government schemes, marketplace access, and community support.

## 🚀 Features

### ✨ Core Functionality
- **User Authentication** - Secure login/registration with phone verification
- **Multi-language Support** - 12+ Indian languages with real-time switching
- **Responsive Design** - Works seamlessly on desktop, tablet, and mobile
- **Real-time Updates** - Live weather data, market prices, and notifications
- **Dark/Light Theme** - User preference-based theme switching

### 🎯 Key Modules
- **Dashboard** - Personalized home screen with weather, alerts, and quick actions
- **Crop Advisory** - AI-powered farming recommendations and weather forecasts
- **Government Schemes** - Search, filter, and apply for agricultural subsidies
- **Marketplace** - Buy/sell agricultural products with real-time pricing
- **Social Features** - Share farming experiences and connect with other farmers
- **Expert Support** - Live consultation booking and FAQ system

## 🛠️ Tech Stack

### Frontend
- **React 18** - Modern React with hooks and functional components
- **Tailwind CSS** - Utility-first CSS framework for rapid UI development
- **Framer Motion** - Smooth animations and transitions
- **React Router** - Client-side routing and navigation
- **React Hook Form** - Performant forms with validation
- **React Query** - Server state management and caching

### Backend
- **Node.js** - JavaScript runtime environment
- **Express.js** - Fast, unopinionated web framework
- **MongoDB** - NoSQL database for flexible data storage
- **JWT** - Secure authentication and authorization
- **Multer** - File upload handling
- **Nodemailer** - Email functionality

### Development Tools
- **ESLint** - Code quality and consistency
- **Prettier** - Code formatting
- **Nodemon** - Auto-restart server during development
- **Concurrently** - Run multiple commands simultaneously

## 📁 Project Structure

```
web-app/
├── client/                 # React frontend
│   ├── public/            # Static files
│   ├── src/               # Source code
│   │   ├── components/    # Reusable UI components
│   │   ├── contexts/      # React contexts (Auth, Theme, Language)
│   │   ├── pages/         # Page components
│   │   ├── hooks/         # Custom React hooks
│   │   ├── utils/         # Utility functions
│   │   └── App.js         # Main app component
│   ├── package.json       # Frontend dependencies
│   └── tailwind.config.js # Tailwind CSS configuration
├── server/                 # Node.js backend
│   ├── routes/            # API route handlers
│   ├── models/            # Database models
│   ├── middleware/        # Custom middleware
│   ├── utils/             # Backend utilities
│   └── index.js           # Server entry point
├── package.json            # Backend dependencies
└── README.md              # This file
```

## 🚀 Getting Started

### Prerequisites
- **Node.js** (v16 or higher)
- **npm** or **yarn** package manager
- **MongoDB** (local installation or cloud service)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd hardini-web-app
   ```

2. **Install dependencies**
   ```bash
   # Install backend dependencies
   npm install
   
   # Install frontend dependencies
   npm run install-client
   ```

3. **Environment Setup**
   Create a `.env` file in the root directory:
   ```env
   NODE_ENV=development
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/hardini
   JWT_SECRET=your-secret-key-here
   SMTP_HOST=smtp.gmail.com
   SMTP_PORT=587
   SMTP_USER=your-email@gmail.com
   SMTP_PASS=your-app-password
   ```

4. **Start the application**
   ```bash
   # Development mode (runs both frontend and backend)
   npm run dev
   
   # Or run separately:
   npm run server    # Backend only
   npm run client    # Frontend only
   ```

5. **Access the application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000
   - API Health Check: http://localhost:5000/api/health

## 🔧 Available Scripts

### Root Directory
- `npm install-all` - Install both frontend and backend dependencies
- `npm run dev` - Start both frontend and backend in development mode
- `npm start` - Start production server
- `npm run build` - Build frontend for production

### Backend (Server)
- `npm run server` - Start backend with nodemon (development)
- `npm start` - Start production server

### Frontend (Client)
- `npm run client` - Start React development server
- `npm run build` - Build for production
- `npm test` - Run tests
- `npm run eject` - Eject from Create React App

## 🌐 API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration
- `POST /api/auth/verify-aadhaar` - Aadhaar verification
- `POST /api/auth/forgot-password` - Password reset request
- `POST /api/auth/reset-password` - Password reset

### Users
- `GET /api/users/profile` - Get user profile
- `PUT /api/users/profile` - Update user profile
- `PUT /api/users/change-password` - Change password

### Advisory
- `GET /api/advisory/weather` - Get weather information
- `GET /api/advisory/crops` - Get crop recommendations
- `POST /api/advisory/questions` - Submit farming questions

### Schemes
- `GET /api/schemes` - Get available schemes
- `POST /api/schemes/apply` - Apply for a scheme
- `GET /api/schemes/status` - Check application status

### Marketplace
- `GET /api/marketplace/products` - Get products
- `POST /api/marketplace/products` - Add product
- `GET /api/marketplace/prices` - Get market prices

## 🎨 Customization

### Styling
- **Tailwind CSS** - Modify `client/tailwind.config.js` for custom colors, fonts, and spacing
- **CSS Variables** - Update `client/src/index.css` for global styles
- **Component Styles** - Each component has its own styling using Tailwind classes

### Themes
- **Color Schemes** - Customize primary, secondary, and accent colors
- **Dark Mode** - Toggle between light and dark themes
- **Responsive Design** - Mobile-first approach with breakpoint-specific layouts

### Internationalization
- **Language Support** - Add new languages in the language context
- **Translations** - Update translation files for different languages
- **RTL Support** - Built-in support for right-to-left languages

## 🧪 Testing

### Frontend Testing
```bash
cd client
npm test                    # Run all tests
npm test -- --watch        # Run tests in watch mode
npm test -- --coverage     # Generate coverage report
```

### Backend Testing
```bash
npm test                   # Run backend tests
npm run test:watch        # Run tests in watch mode
```

## 📦 Building for Production

### Frontend Build
```bash
cd client
npm run build
```
The build output will be in `client/build/` directory.

### Backend Production
```bash
NODE_ENV=production npm start
```

### Docker Deployment
```bash
# Build Docker image
docker build -t hardini-web-app .

# Run container
docker run -p 5000:5000 hardini-web-app
```

## 🔒 Security Features

- **JWT Authentication** - Secure token-based authentication
- **Password Hashing** - bcrypt for password security
- **Input Validation** - Server-side validation for all inputs
- **CORS Protection** - Configured CORS for security
- **Helmet.js** - Security headers and protection
- **Rate Limiting** - API rate limiting to prevent abuse

## 📱 Responsive Design

The application is built with a mobile-first approach and includes:
- **Breakpoints** - Tailwind CSS responsive breakpoints
- **Touch Support** - Optimized for touch devices
- **Progressive Web App** - PWA features for mobile experience
- **Cross-browser** - Compatible with all modern browsers

## 🌍 Browser Support

- **Chrome** (latest)
- **Firefox** (latest)
- **Safari** (latest)
- **Edge** (latest)
- **Mobile browsers** (iOS Safari, Chrome Mobile)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Development Guidelines
- Follow ESLint and Prettier configurations
- Write meaningful commit messages
- Add tests for new features
- Update documentation as needed
- Follow React best practices

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Indian farmers for inspiration
- React and Node.js communities
- Tailwind CSS team
- Open source contributors

## 📞 Support

For support and questions:
- **Documentation** - Check this README and code comments
- **Issues** - Create an issue on GitHub
- **Email** - support@hardini.com

## 🚀 Deployment

### Vercel (Frontend)
```bash
npm install -g vercel
cd client
vercel
```

### Heroku (Backend)
```bash
heroku create hardini-backend
git push heroku main
```

### AWS/Google Cloud
- Use the provided Docker configuration
- Set environment variables in your cloud platform
- Configure MongoDB connection string

---

**Built with ❤️ for Indian Farmers**

*Empowering farmers with digital technology to improve agricultural productivity and livelihoods.*
