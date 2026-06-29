# Finance AI Assistance

A comprehensive MERN stack application that provides AI-powered financial management features including payroll management, tax simulation, expense tracking, and intelligent chatbot assistance.

## Features

- **Authentication**: Secure user authentication with JWT tokens
- **Payroll Management**: Manage employee payroll and generate payslips
- **Tax Simulator**: Calculate and simulate tax scenarios
- **Document Upload & OCR**: Upload financial documents with OCR processing
- **Chat Assistant**: AI-powered chatbot for financial queries
- **Expense Checklist**: Track and manage financial expenses
- **Dashboard**: Comprehensive financial overview with salary cards

## Tech Stack

### Frontend
- React 19.2.7
- TypeScript
- Vite (build tool)
- Axios (HTTP client)
- React Context API (state management)

### Backend
- Node.js
- Express.js 5.2.1
- OpenAI API integration
- JWT authentication
- Multer (file uploads)
- CORS enabled

### Database
- JSON-based data storage (employees.json, payroll.json, payslips.json)

## Prerequisites

- Node.js (v24+)
- npm or yarn
- OpenAI API key

## Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd Finance-AI-Assistance
```

2. **Install Backend Dependencies**
```bash
cd backend
npm install
```

3. **Install Frontend Dependencies**
```bash
cd ../frontend/frontend
npm install
```

## Configuration

### Backend Setup

Create a `.env` file in the `backend` directory:

```env
PORT=5000
JWT_SECRET=your_jwt_secret_key
OPENAI_API_KEY=your_openai_api_key
```

## Running the Application

### Start Backend Server
```bash
cd backend
npm run dev
```
Backend runs on: `http://localhost:5000`

### Start Frontend Application
```bash
cd frontend/frontend
npm run dev
```
Frontend runs on: `http://localhost:5173` or `http://localhost:5174` (if port 5173 is in use)

## Project Structure

```
Finance-AI-Assistance/
├── backend/
│   ├── src/
│   │   ├── app.js                 # Express app configuration
│   │   ├── server.js              # Server entry point
│   │   ├── config/
│   │   │   └── multer.js          # File upload configuration
│   │   ├── controllers/           # Business logic
│   │   │   ├── authController.js
│   │   │   ├── chatController.js
│   │   │   ├── checkListController.js
│   │   │   ├── payrollController.js
│   │   │   ├── taxController.js
│   │   │   └── uploadController.js
│   │   ├── middleware/
│   │   │   └── authMiddleware.js  # JWT authentication
│   │   ├── routes/                # API endpoints
│   │   │   ├── authRoutes.js
│   │   │   ├── chatRoutes.js
│   │   │   ├── checklistRoutes.js
│   │   │   ├── payrollRoutes.js
│   │   │   ├── taxRoutes.js
│   │   │   └── uploadRoutes.js
│   │   ├── services/              # Business services
│   │   │   ├── aiService.js       # OpenAI integration
│   │   │   ├── ocrService.js      # OCR processing
│   │   │   ├── taxService.js
│   │   │   └── logger.js
│   │   ├── data/                  # JSON data files
│   │   ├── prompts/               # AI prompts
│   │   └── uploads/               # Uploaded files
│   ├── package.json
│   └── .env
│
├── frontend/
│   └── frontend/
│       ├── src/
│       │   ├── components/        # React components
│       │   │   ├── ChatBox.jsx
│       │   │   ├── Checklist.jsx
│       │   │   ├── Navbar.jsx
│       │   │   ├── SalaryCards.jsx
│       │   │   ├── TaxSimulator.jsx
│       │   │   └── UploadCard.jsx
│       │   ├── pages/             # Page components
│       │   │   ├── Dashboard.jsx
│       │   │   └── Login.jsx
│       │   ├── context/           # React Context
│       │   │   └── AuthContext.jsx
│       │   ├── api/
│       │   │   └── axios.js       # API client
│       │   ├── App.tsx
│       │   ├── main.tsx
│       │   └── index.css
│       ├── vite.config.ts
│       ├── tsconfig.json
│       ├── package.json
│       └── index.html
│
└── README.md
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login

### Payroll
- `GET /api/payroll/employees` - Get all employees
- `POST /api/payroll/generate` - Generate payslips

### Tax
- `POST /api/tax/calculate` - Calculate taxes
- `GET /api/tax/simulate` - Tax simulation

### Chat
- `POST /api/chat/message` - Send chat message

### Upload
- `POST /api/upload/document` - Upload financial document
- `POST /api/upload/ocr` - Process document with OCR

### Checklist
- `GET /api/checklist` - Get checklist items
- `POST /api/checklist/add` - Add checklist item

## Scripts

### Backend
- `npm run dev` - Start development server with nodemon
- `npm start` - Start production server

### Frontend
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Environment Variables

### Backend (.env)
```
PORT=5000
JWT_SECRET=your_secret_key
OPENAI_API_KEY=your_openai_api_key
```

## Features in Detail

### 1. Authentication
Secure JWT-based authentication system for user registration and login.

### 2. Payroll Management
- Manage employee information
- Generate and track payslips
- Calculate salaries with deductions

### 3. Tax Simulator
- Calculate tax obligations
- Simulate different tax scenarios
- Provide tax insights and recommendations

### 4. AI Chat Assistant
- Powered by OpenAI API
- Answer financial queries
- Provide personalized recommendations

### 5. Document Management
- Upload financial documents
- OCR processing for document extraction
- Store and retrieve uploaded files

### 6. Expense Tracking
- Maintain expense checklist
- Track financial commitments
- Monitor budget allocation

## Troubleshooting

### Port Already in Use
If port 5173 or 5000 is already in use, the application will automatically assign the next available port.

### Missing Dependencies
Run `npm install` in both `backend` and `frontend/frontend` directories.

### OpenAI API Key Issues
Ensure your OpenAI API key is correctly set in the `.env` file and has sufficient credits.

## Future Enhancements

- Database integration (MongoDB)
- Advanced reporting and analytics
- Real-time notifications
- Mobile application
- Enhanced security features

## License

This project is licensed under the ISC License.

## Support

For issues and questions, please reach out to the development team or create an issue in the repository.
