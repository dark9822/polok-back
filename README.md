# TAO AI - Data Management System (Server Only)

This folder contains the complete TAO AI Data Management System with the built React frontend included.

## Features

- Express.js backend API
- MongoDB database integration
- Pre-built React frontend (in `/build` folder)
- Ready to deploy as a single Node.js application

## Quick Start

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or MongoDB Atlas)

### Installation

1. **Install Dependencies**
```bash
npm install
```

2. **Create Environment File**

Create a `.env` file in the server folder:

```env
MONGODB_URI=mongodb://localhost:27017/tao-management
PORT=5000
NODE_ENV=production
```

For MongoDB Atlas, use your connection string:
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/tao-management
```

3. **Start the Server**

```bash
npm start
```

The application will be available at: `http://localhost:5000`

## Development Mode

For development with auto-restart:

```bash
npm run dev
```

## Project Structure

```
server/
├── build/                 # Pre-built React frontend
│   ├── static/
│   ├── index.html
│   └── asset-manifest.json
├── models/
│   └── DataEntry.js      # MongoDB schema
├── routes/
│   └── dataRoutes.js     # API routes
├── server.js             # Main server file
├── package.json
└── README.md
```

## API Endpoints

- `GET /api/health` - Health check
- `GET /api/data` - Get all entries
- `GET /api/data/:id` - Get single entry
- `POST /api/data` - Create new entry
- `PUT /api/data/:id` - Update entry
- `DELETE /api/data/:id` - Delete entry

In production mode (`NODE_ENV=production`), all other routes serve the React app.

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `MONGODB_URI` | MongoDB connection string | `mongodb://localhost:27017/tao-management` |
| `PORT` | Server port | `5000` |
| `NODE_ENV` | Environment mode | `development` |

**Important:** Set `NODE_ENV=production` to serve the built React frontend.

## Deployment

### Railway.app

1. Create a MongoDB Atlas database or use Railway's MongoDB plugin
2. Push this folder to a Git repository
3. Deploy to Railway from GitHub
4. Set environment variables in Railway dashboard
5. Railway will automatically detect and deploy

### Heroku

1. Create a Heroku app
2. Add MongoDB Atlas connection string
3. Deploy via Git:
```bash
git init
git add .
git commit -m "Deploy to Heroku"
heroku git:remote -a your-app-name
git push heroku main
```

### Traditional VPS

1. Install Node.js and MongoDB
2. Clone this folder to your server
3. Install dependencies: `npm install`
4. Create `.env` file with your settings
5. Use PM2 to run in production:
```bash
npm install -g pm2
pm2 start server.js --name tao-management
pm2 save
```

## Usage

1. Navigate to `http://localhost:5000` (or your deployed URL)
2. Sign in with password: "I am crazy"
3. Manage your data entries through the interface

## Authentication

Default password: **I am crazy**

The password is hardcoded in the React frontend. To change it, you'll need to rebuild the React app from the `client` folder.

## Updating the Frontend

If you make changes to the React app in the `/client` folder:

1. Go to the project root (parent directory)
2. Rebuild the React app:
```bash
cd client
npm run build
```
3. Copy the build folder to server:
```bash
Copy-Item -Path "client\build" -Destination "server\build" -Recurse -Force
```

## Troubleshooting

### Server won't start
- Check if MongoDB is running
- Verify `MONGODB_URI` in `.env` file
- Check if port 5000 is already in use

### Can't connect to database
- Verify MongoDB connection string
- For MongoDB Atlas: ensure IP whitelist includes your IP
- Check MongoDB service status

### Frontend not loading
- Ensure `NODE_ENV=production` is set
- Verify `build` folder exists in server directory
- Check server logs for errors

## Support

For detailed deployment instructions, see the main project `DEPLOYMENT.md` file.

## License

ISC

