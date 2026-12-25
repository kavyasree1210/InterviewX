# InterviewX – AI-Powered Interview Preparation Platform

## About the Project

InterviewX is an AI-powered interview preparation platform designed to help students and job seekers improve their interview skills. It provides an interactive environment where users can practice interviews, answer questions, receive AI-based feedback, and track their performance.

The platform aims to make interview preparation easier, more accessible, and more effective through AI technology.

## Features

- **User Login:** Secure login interface for users.
- **Interactive Dashboard:** Access all platform features from one place.
- **Text-Based AI Interview:** Practice interviews by typing answers and receive AI-generated evaluations.
- **Voice-Based AI Interview:** Answer interview questions using voice input and receive feedback.
- **Question Practice:** Practice commonly asked interview questions.
- **Interview History:** View previously completed interviews.
- **Performance Reports:** Track interview scores and performance.
- **Profile Settings:** Manage user profile settings.

## Technologies Used

### Frontend
- React.js
- Vite
- HTML
- CSS
- JavaScript

### Backend
- Node.js
- Express.js

### AI Integration
- Google Gemini API

### Voice Features
- Web Speech API
- Speech Recognition
- Speech Synthesis

## Project Structure

```text
InterviewX/
│
├── backend/
│   ├── server.js
│   ├── package.json
│   └── .env
│
├── frontend/
│   ├── src/
│   │   ├── Components/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   ├── VoiceInterview.jsx
│   └── package.json
│
└── README.md
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/kavyasree1210/InterviewX.git
```

### 2. Navigate to the Project Folder

```bash
cd InterviewX
```

### 3. Start the Backend

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder and add your Gemini API key:

```env
GEMINI_API_KEY=your_api_key_here
```

Start the backend server:

```bash
node server.js
```

The backend runs at:

`http://localhost:5001`

### 4. Start the Frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

The frontend runs at:

`http://localhost:5173`

## How It Works

1. Users log in to the InterviewX platform.
2. They access the interactive dashboard.
3. Users choose text-based or voice-based interview practice.
4. Interview answers are submitted for AI evaluation.
5. Users receive feedback and can review their interview performance.

## Future Scope

- Improved interview feedback and performance analytics.
- Additional interview categories and question sets.
- Enhanced user progress tracking.

## Project Objective

The main objective of InterviewX is to provide an AI-powered platform that helps students and job seekers practice interviews, build confidence, and improve their communication and technical skills.

## Author

**Kavya Sree**

GitHub: [kavyasree1210](https://github.com/kavyasree1210)

---

*InterviewX – Practice Smart. Prepare Better. Interview Confidently.*
