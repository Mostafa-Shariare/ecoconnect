# EcoConnect 🌿

A sustainable living community platform where users can share eco-tips, participate in group challenges, and track their collective environmental impact.

## Features

- **User Authentication**: Register and login with email/password
- **Eco-Tips Sharing**: Share and like environmental tips from the community
- **Group Challenges**: Join challenges and log environmental actions
- **Impact Tracking**: Visualize collective CO2 savings and environmental impact
- **Real-time Updates**: Live updates for tips, challenges, and impact metrics

## Tech Stack

### Frontend (Client)
- **React 19** with Vite
- **Tailwind CSS** for styling
- **React Router** for navigation
- **Axios** for API calls
- **Framer Motion** for animations
- **Recharts** for data visualization

### Backend (Server)
- **Node.js** with Express
- **MongoDB** with Mongoose
- **JWT** for authentication
- **bcryptjs** for password hashing
- **CORS** enabled for cross-origin requests

## Project Structure

```
ecoconnect/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/     # React components
│   │   ├── context/       # React context (UserContext)
│   │   ├── App.jsx        # Main app component
│   │   └── main.jsx       # Entry point
│   └── package.json
├── server/                # Node.js backend
│   ├── models/            # MongoDB models
│   ├── routes/            # API routes
│   ├── middleware/        # Auth middleware
│   ├── server.js          # Main server file
│   └── package.json
└── README.md
```

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or cloud instance)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd ecoconnect
   ```

2. **Install server dependencies**
   ```bash
   cd server
   npm install
   ```

3. **Install client dependencies**
   ```bash
   cd ../client
   npm install
   ```

4. **Set up environment variables**
   
   Create a `.env` file in the `server` directory:
   ```env
   MONGO_URI=mongodb://localhost:27017/ecoconnect
   JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
   PORT=5000
   ```

5. **Start MongoDB**
   ```bash
   # If using local MongoDB
   mongod
   ```

6. **Start the development servers**

   **Terminal 1 - Backend:**
   ```bash
   cd server
   npm start
   ```

   **Terminal 2 - Frontend:**
   ```bash
   cd client
   npm run dev
   ```

7. **Access the application**
   - Frontend: http://localhost:5173 (or 5174 if 5173 is in use)
   - Backend API: http://localhost:5000

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Tips
- `GET /api/tips` - Get all tips (sorted by likes)
- `POST /api/tips` - Create new tip (requires auth)
- `PUT /api/tips/:id/like` - Like a tip (requires auth)

### Challenges
- `GET /api/challenges` - Get all challenges
- `POST /api/challenges` - Create new challenge (requires auth)
- `PUT /api/challenges/:id/join` - Join challenge (requires auth)
- `PUT /api/challenges/:id/action` - Log environmental action (requires auth)

## Usage

1. **Register/Login**: Create an account or login with existing credentials
2. **Share Tips**: Post environmental tips and tricks for the community
3. **Like Tips**: Show appreciation for helpful eco-tips
4. **Join Challenges**: Participate in group environmental challenges
5. **Log Actions**: Record your environmental actions to track impact
6. **View Impact**: See collective environmental impact through charts

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `MONGO_URI` | MongoDB connection string | `mongodb://localhost:27017/ecoconnect` |
| `JWT_SECRET` | Secret key for JWT tokens | Required |
| `PORT` | Server port | `5000` |

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Acknowledgments

- Built with ❤️ for environmental sustainability
- Inspired by community-driven environmental action
- Uses modern web technologies for optimal performance
