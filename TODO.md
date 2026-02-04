# MongoDB Setup Tasks

- [x] Update server.js to remove deprecated mongoose connection options
- [ ] Set MONGO_URI in backend/.env file
  - For local MongoDB: `MONGO_URI=mongodb://localhost:27017/portfolio_generator`
  - For MongoDB Atlas: Get URI from Atlas dashboard and set `MONGO_URI=<your_atlas_uri>`
- [ ] Install and start MongoDB locally (if not using Atlas)
  - Download MongoDB Community Server from https://www.mongodb.com/try/download/community
  - Install and start MongoDB service
- [ ] Test the connection by running the backend server: `cd backend && npm run dev`
