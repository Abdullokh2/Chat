# 💬 Local-First Messaging App

A complete Telegram-style messaging application built with React, Node.js, and Socket.io. Features real-time messaging, user authentication, file sharing, and both light/dark themes.

## ✨ Features

### 🔐 User System
- User registration with email, password, and full name
- Secure login/logout with session handling
- Hashed password storage
- Editable user profiles with avatar, bio, and status

### 💬 Chat Features
- **Private Chats**: One-on-one conversations
- **Group Chats**: Multi-user conversations with admin permissions
- **Channels**: Broadcast-only channels (admin posts only)
- Real-time messaging with Socket.io
- Message types: text, emojis, images, and file attachments
- Message timestamps and read indicators
- Typing indicators
- Online/offline status

### 🎨 UI/UX
- Modern, clean Telegram-inspired design
- Responsive layout with sidebar and main chat area
- Light and dark theme toggle
- Smooth animations and transitions
- Message bubbles with gradients
- Hover effects and micro-interactions

### 📁 Local Storage
- All data stored locally in JSON files
- File uploads saved to local directory
- No cloud dependencies required

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ installed
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd local-messaging-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the application**
   ```bash
   npm run dev
   ```

   This will start both the frontend (http://localhost:5173) and backend (http://localhost:3001) concurrently.

4. **Open your browser**
   Navigate to `http://localhost:5173` to use the application.

## 🛠️ Development

### Available Scripts

- `npm run dev` - Start both frontend and backend in development mode
- `npm run client:dev` - Start only the frontend development server
- `npm run server:dev` - Start only the backend development server
- `npm run build` - Build the frontend for production
- `npm start` - Start the production server
- `npm run lint` - Run ESLint

### Project Structure

```
├── src/                    # Frontend source code
│   ├── components/         # React components
│   │   ├── Auth/          # Authentication components
│   │   ├── Chat/          # Chat-related components
│   │   ├── Layout/        # Layout components
│   │   └── Profile/       # Profile components
│   ├── contexts/          # React contexts
│   ├── config/            # Configuration files
│   └── index.css          # Global styles
├── server/                # Backend source code
│   ├── server.js          # Express server
│   ├── data/              # JSON data storage
│   └── uploads/           # File uploads
└── public/                # Static assets
```

### Environment Configuration

The app automatically detects the environment:

- **Development**: Uses `http://localhost:3001` for API calls
- **Production**: Uses environment variables for API URLs

Create a `.env` file for production deployment:

```env
NODE_ENV=production
CLIENT_URL=https://your-frontend-url.vercel.app
VITE_API_URL=https://your-backend-url.render.com
VITE_SOCKET_URL=https://your-backend-url.render.com
```

## 🚀 Deployment

### Frontend (Vercel)

1. **Build the project**
   ```bash
   npm run build
   ```

2. **Deploy to Vercel**
   - Connect your repository to Vercel
   - Set environment variables:
     - `VITE_API_URL`: Your backend URL
     - `VITE_SOCKET_URL`: Your backend URL
   - Deploy

### Backend (Render)

1. **Create a new Web Service on Render**
   - Connect your repository
   - Set the build command: `npm install`
   - Set the start command: `npm start`
   - Set environment variables:
     - `NODE_ENV`: `production`
     - `CLIENT_URL`: Your frontend URL

2. **Configure CORS**
   The backend automatically configures CORS based on the `CLIENT_URL` environment variable.

## 🔧 Configuration

### API Configuration

The app uses a centralized API configuration in `src/config/api.js`:

```javascript
export const API_CONFIG = {
  BASE_URL: isDevelopment 
    ? 'http://localhost:3001' 
    : import.meta.env.VITE_API_URL,
  SOCKET_URL: isDevelopment 
    ? 'http://localhost:3001' 
    : import.meta.env.VITE_SOCKET_URL,
};
```

### Theme Configuration

The app supports light and dark themes with smooth transitions. Theme preference is saved to localStorage.

## 📱 Usage

### Getting Started

1. **Register a new account** with email, password, and full name
2. **Login** to access the messaging interface
3. **Edit your profile** by clicking on your avatar in the sidebar
4. **Start chatting** by creating new conversations

### Creating Chats

- **Private Chat**: Click "New Chat" → "Private" → Select a user
- **Group Chat**: Click "New Chat" → "Group" → Set name and add members
- **Channel**: Click "New Chat" → "Channel" → Set name and privacy settings

### Messaging Features

- **Text Messages**: Type and press Enter or click Send
- **Emojis**: Click the emoji button to open the picker
- **Files**: Click the paperclip to attach files or images
- **Typing Indicators**: See when others are typing
- **Read Receipts**: See when messages are read (✓✓)

## 🔒 Security

- Passwords are hashed using bcryptjs
- Session tokens for authentication
- Input validation and sanitization
- CORS protection
- File upload restrictions

## 🐛 Troubleshooting

### Common Issues

1. **Port already in use**
   ```bash
   # Kill processes on ports 3001 and 5173
   npx kill-port 3001 5173
   ```

2. **Dependencies issues**
   ```bash
   # Clear cache and reinstall
   rm -rf node_modules package-lock.json
   npm install
   ```

3. **Data not persisting**
   - Check if `server/data/` directory exists
   - Ensure write permissions for the server directory

### Development Tips

- Use browser dev tools to inspect WebSocket connections
- Check `server/data/` for stored JSON files
- Monitor console for error messages
- Use the health check endpoint: `http://localhost:3001/health`

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- Inspired by Telegram Web and Discord
- Built with React, Express, and Socket.io
- Icons by Lucide React
- Styling with Tailwind CSS