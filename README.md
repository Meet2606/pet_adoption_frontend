# Frontend — Pet Adoption

React 19 + Vite frontend with Redux and Axios.

---

## Requirements

- Node.js v18+
- npm v9+
- Backend server running at `http://localhost:8028`

---

## Setup

**1. Install packages**
```bash
npm install
```

**2. Check `.env` file**

Make sure `.env` exists in the Frontend folder with these values:

```env
VITE_APP_API_KEY = "PETADOPT"
VITE_APP_BASE_URL = "http://localhost:8028/api/v1/"
VITE_APP_SUCCESS = 200
VITE_APP_UNAUTHORIZED = 401
VITE_APP_ERROR = 400
VITE_APP_DUPLICATE_VALUE = 409
VITE_APP_NOT_FOUND = 404
```

**3. Start dev server**
```bash
npm run dev
```

App runs at `http://localhost:5173`

---

## Folder Structure

```
Frontend/src/
├── api/
│   ├── apiClient.jsx       # Axios setup with headers and interceptors
│   ├── apiHandler.jsx      # All API call functions
│   └── commonService.jsx   # Toast and SweetAlert helpers
├── components/
│   └── Navbar.jsx          # Top navigation bar
├── pages/
│   ├── auth/
│   │   ├── Login.jsx       # Login page
│   │   └── Register.jsx    # Register page
│   ├── common/
│   │   ├── Protected.jsx       # Checks login and role before showing page
│   │   ├── AccessDenied.jsx    # Shown when user visits wrong role page
│   │   ├── NotFound.jsx        # 404 page
│   │   └── RedirectPathMange.jsx  # Login/logout helpers
│   ├── pets/
│   │   ├── PetList.jsx     # Home page — browse pets with search and filter
│   │   └── PetDetail.jsx   # Single pet page with adopt button
│   ├── user/
│   │   └── UserDashboard.jsx   # User's adoption applications
│   └── admin/
│       ├── AdminDashboard.jsx  # Admin — manage pets and applications
│       └── PetFormModal.jsx    # Add or edit pet popup
├── store/
│   ├── index.js            # Redux store setup
│   └── slice/loginSlice.js # Stores login state
├── app.config.jsx          # Exports env variables
├── App.jsx                 # All routes defined here
├── main.jsx                # App entry point
└── index.css               # Global styles
```

---

## Pages

| Route | Who can visit | What it shows |
|-------|--------------|---------------|
| `/` | Anyone | All available pets with search, filter, pagination |
| `/pet/:id` | Anyone | Pet details and adopt form |
| `/login` | Anyone | Login form |
| `/register` | Anyone | Register form |
| `/user/dashboard` | Logged in user only | User's own adoption applications |
| `/admin/dashboard` | Admin only | Manage pets and all applications |
| `/access-denied` | Any | Shown when role does not match |
| `*` | Any | 404 not found page |

---

## User Roles

| Role | How to get it | What they can do |
|------|--------------|-----------------|
| Visitor | No login needed | Browse pets, view details |
| User | Register on the site | Apply for adoption, view own applications |
| Admin | Created via seed script | Add/edit/delete pets, approve/reject applications |

---

## How Auth Works

- After login, token and role are saved in `localStorage`
- Every API request automatically sends the token in the header
- `Protected.jsx` checks the role before showing a page
- If role does not match, user sees the `AccessDenied` page
- If token expires or is invalid, user is logged out automatically

---

## Scripts

```bash
npm run dev        # Start development server
npm run build      # Build for production
npm run preview    # Preview production build
```
