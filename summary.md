# Student Team Members Management Application - Summary

## Overview
A full-stack web application for managing student team members, enabling CRUD operations with image upload functionality. Built with React frontend, Node.js/Express backend, and MongoDB database.

## Key Features
- **Team Display**: Prominent team name on homepage
- **Member Management**: Add, view, and detail view of team members
- **Image Upload**: Profile image support with local storage
- **Responsive UI**: Clean, user-friendly interface

## Tech Stack
- **Frontend**: React.js, React Router, CSS
- **Backend**: Node.js, Express.js
- **Database**: In-memory storage (temporary - MongoDB integration pending)
- **Tools**: Axios for API calls, Multer for file uploads
- **File Storage**: Local uploads directory

## Core Pages
1. **Home Page**: Landing with navigation and team banner
2. **Add Member**: Form with validation for new member creation
3. **View Members**: Card/table display of all members
4. **Member Details**: Individual member information with dynamic routing

## API Endpoints
- `POST /api/members` - Add new member
- `GET /api/members` - Fetch all members
- `GET /api/members/:id` - Fetch single member details

## Database Schema
MongoDB collection: `members`
- name (string)
- role (string)
- email (string)
- contact (string)
- image (string - file path)
- additional_info (string)
- created_at (timestamp)

## User Flow
1. Home → Add Member (form submission) → Data stored
2. Home → View Members → List display → View Details → Individual info

## Non-Functional Requirements
- Performance: <1s API responses, efficient image loading
- Usability: Simple navigation, responsive design, clear validation
- Security: Input validation, secure file uploads
- Scalability: Modular backend, RESTful API

## Project Structure
```
/project-root
├── frontend/
│   ├── src/
│   ├── components/
│   ├── pages/
│   ├── App.js
│   └── routes/
├── backend/
│   ├── models/
│   ├── routes/
│   ├── controllers/
│   ├── uploads/
│   └── server.js
├── README.md
└── .gitignore
```

## Evaluation Criteria (Total: 50 points)
- Landing Page: 10
- Add Member Page: 10
- View Members Page: 5
- Member Details Page: 5
- API Calls: 10
- GitHub Submission: 10

## Deployment Requirements
- Public GitHub repository
- Include README with description, installation, API docs, run instructions
- Submit GitHub link before deadline

## Work Chunks for Project Integration

### Phase 1: Project Setup and Structure
- Create project root directory structure (frontend/, backend/)
- Initialize Git repository
- Create .gitignore file
- Set up package.json for frontend (React) and backend (Node.js/Express)
- Install dependencies: React, React Router, Express, Mongoose, Axios, etc.
- Configure MongoDB connection

### Phase 2: Backend Development
- Create server.js with Express setup
- Define MongoDB schema/model for members collection
- Implement API routes:
  - POST /api/members (add member with file upload)
  - GET /api/members (fetch all members)
  - GET /api/members/:id (fetch single member)
- Set up Multer for file uploads to uploads/ directory
- Add input validation and error handling
- Test API endpoints with Postman or similar

### Phase 3: Frontend Development - Core Structure
- Create React app structure (src/, components/, pages/)
- Set up React Router for navigation
- Create basic App.js with routing
- Implement Home Page component with team banner and navigation
- Style with CSS for responsive design

### Phase 4: Frontend Development - Member Management
- Create AddMember page with form (name, role, email, contact, additional_info, image upload)
- Add form validation (required fields, email format, file type)
- Implement Axios POST to backend API
- Create ViewMembers page with card/table display
- Fetch members data via Axios GET
- Add "View Details" buttons/links

### Phase 5: Frontend Development - Details and Integration
- Create MemberDetails page with dynamic routing (:id)
- Fetch individual member data via Axios GET
- Display full member information including image
- Ensure responsive design across all pages
- Handle loading states and error messages

### Phase 6: Testing and Integration
- Test full user flow: Add member → View members → View details
- Verify image upload and display functionality
- Check API responses and data persistence in MongoDB
- Test form validations and error handling
- Ensure responsive design on different screen sizes

### Phase 7: Deployment Preparation
- Create comprehensive README.md with:
  - Project description
  - Installation instructions (frontend/backend dependencies)
  - Environment setup (MongoDB)
  - Run instructions (npm start for both)
  - API documentation
- Push to public GitHub repository
- Verify all evaluation criteria are met
- Final testing and bug fixes