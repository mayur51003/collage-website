# Apex College Web Portal

An interactive, responsive, and modern web application built for **Apex College of Arts, Science & Commerce**. Designed with **Angular 20**, **Angular Signals**, **TypeScript**, and a custom **SCSS design system**, this application provides a seamless browsing experience for students, faculty, and prospective applicants.

---

## Key Features & Functionality

### 1. Dynamic Home Page (`/`)
- **Hero Banner**: Engaging landing section with clear call-to-action buttons to explore departments and submit admission inquiries.
- **College Overview Stats**: Dynamic stats displaying total departments, faculty members, enrolled students, and placement rate.
- **Featured Departments**: Highlighted cards showcasing key academic programs across Arts, Science, and Commerce.
- **Interactive Campus Gallery**: Lightbox modal preview for exploring campus facilities, events, and student life.
- **Student & Alumni Testimonials**: Carousel displaying feedback and career achievements of college alumni.
- **Interactive FAQ Accordion**: Expandable Q&A section providing quick answers to common admission and campus questions.

### 2. Academic Departments (`/departments` & `/departments/:id`)
- **Category Filtering**: Filter departments by academic stream (**Arts**, **Science**, **Commerce**).
- **Live Search**: Instant real-time search across department names, codes, and descriptions.
- **Detailed Department View**: In-depth page for each department featuring:
  - Head of Department (HOD) profile and message
  - Degree offerings, intake capacity, and program duration
  - Fee structure breakdown per semester/year
  - Departmental facilities and lab equipment details
  - Directory of faculty members assigned to the department
  - Quick contact/inquiry modal launcher

### 3. Faculty Directory (`/faculty`)
- **Searchable Roster**: Instant filtering by faculty member name, qualification, or research domain.
- **Department Filter**: Scope faculty members by specific academic department.
- **Detailed Faculty Cards**: Shows designation, qualifications, contact email, teaching experience, biography, and research interests.

### 4. About Apex College (`/about`)
- **Vision & Mission**: Educational objectives and institutional values.
- **Leadership Team**: Profiles of Principal, Dean, and Management Board.
- **History & Milestones**: Timeline of college establishment and growth.
- **Accreditations & Approvals**: Information on NAAC accreditation ratings and university affiliations.

### 5. Contact & Admission Inquiry (`/contact`)
- **Interactive Admission Form**: Full validation for student inquiries with error handling.
- **Custom Form Controls**: Custom dropdowns (`app-select`), input fields (`app-input`), and submission state handlers.
- **Async Form Handler**: Simulated asynchronous submission state with loading spinner and success confirmation feedback.
- **Campus Information**: Physical address, direct telephone contacts, official email, visiting hours, and campus location details.

### 6. Custom Reusable UI Component Library
The application features a modular suite of accessible, standalone UI components:
- `app-button`: Custom button component supporting `primary`, `secondary`, `outline`, and `text` variants in multiple sizes.
- `app-card`: Flexible elevation card container with custom header, body, and footer content slots.
- `app-input`: Accessible text input field with error messaging, icons, and reactive state integration.
- `app-select`: Custom-styled, keyboard-accessible dropdown select component.
- `app-modal`: Backdrop modal dialog for gallery previews and quick actions.
- `app-accordion`: Expandable accordion container for FAQs and expandable content.
- `app-loader`: Animated spinner component for loading states and async requests.
- `app-section-title`: Reusable section heading component with badge, main title, and description text.

---

## Technology Stack

| Technology | Role |
|---|---|
| **Angular 20** | Modern web framework utilizing Standalone Components |
| **Angular Signals** | Fine-grained reactive state management (`signal`, `computed`, `asReadonly`) |
| **TypeScript 5.8** | Type-safe application logic & data models |
| **SCSS (Sass)** | Custom modular design system using CSS variables, grid, & flexbox |
| **Angular Router** | Client-side routing with page title integration & lazy loading |
| **Angular HttpClient** | Asynchronous dataset loading |

---

##  Project Structure

```
collage-website/
├── public/
│   └── data/                    # Mock JSON Datasets
│       ├── departments.json     # Department records & details
│       ├── faculty.json         # Faculty directory data
│       ├── faqs.json            # FAQ items
│       ├── gallery.json         # Campus gallery items
│       └── testimonials.json   # Student feedback
├── src/
│   ├── app/
│   │   ├── components/
│   │   │   ├── common/          # Reusable UI Components
│   │   │   │   ├── accordion/
│   │   │   │   ├── button/
│   │   │   │   ├── card/
│   │   │   │   ├── input/
│   │   │   │   ├── loader/
│   │   │   │   ├── modal/
│   │   │   │   ├── section-title/
│   │   │   │   └── select/
│   │   │   └── layout/          # Layout Components
│   │   │       ├── footer/
│   │   │       └── navbar/
│   │   ├── models/              # TypeScript Interfaces & Types
│   │   │   ├── admission.model.ts
│   │   │   ├── common.model.ts
│   │   │   ├── department.model.ts
│   │   │   └── faculty.model.ts
│   │   ├── pages/               # Application Page Views
│   │   │   ├── about/
│   │   │   ├── contact/
│   │   │   ├── department-detail/
│   │   │   ├── departments/
│   │   │   ├── faculty/
│   │   │   └── home/
│   │   ├── services/            # Angular Data Services
│   │   │   ├── admission.service.ts
│   │   │   └── college-data.service.ts
│   │   ├── app.config.ts        # App Configuration & Providers
│   │   ├── app.routes.ts        # Application Route Definitions
│   │   └── app.ts               # Root Component
│   ├── styles.scss              # Global SCSS variables & utility styles
│   ├── main.ts                  # Application Entry Point
│   └── index.html               # Main HTML Template
├── angular.json                 # Angular CLI Workspace Configuration
├── package.json                 # Project Dependencies & Scripts
└── tsconfig.json                # TypeScript Compiler Configuration
```

---

## Setup & Installation Instructions

### Prerequisites
Ensure you have the following installed on your system:
- **Node.js**: `v18.x` or `v20.x` (or higher)
- **npm**: `v9.x` or `v10.x`
- **Angular CLI**: `v20.x` (Optional, can run commands via `npx ng`)

### 1. Clone the Repository
```bash
git clone <repository-url>
cd collage-website
```

### 2. Navigate to Project Directory
If inside the root workspace folder, enter the project directory:
```bash
cd collage-website
```

### 3. Install Dependencies
Run npm install to install all required packages:
```bash
npm install
```

### 4. Start Development Server
Run the local dev server:
```bash
npm start
```
*(or `npx ng serve`)*

Open your browser and navigate to:
```
http://localhost:4200/
```
The application will auto-reload whenever source files are modified.

### 5. Build for Production
To generate a production build:
```bash
npm run build
```
The build artifacts will be stored in the `dist/collage-website/` directory.

---

## Available NPM Scripts

| Command | Action | Description |
|---|---|---|
| `npm start` | `ng serve` | Starts the dev server on `http://localhost:4200/` |
| `npm run build` | `ng build` | Compiles the production build into `dist/` |
| `npm run watch` | `ng build --watch --configuration development` | Builds in dev mode and watches for file changes |
| `npm test` | `ng test` | Runs unit tests using Karma and Jasmine |

---

## Data Architecture

- **Static JSON Files**: Located in `public/data/` (`departments.json`, `faculty.json`, `faqs.json`, `gallery.json`, `testimonials.json`).
- **`CollegeDataService`**: Fetches datasets via `HttpClient` upon initialization and stores them in Angular Signals. Exposes `computed` signals for live filtering and searching with reactive updates.
- **`AdmissionService`**: Manages admission inquiry form submissions with state signals (`isSubmitting`, `isSuccess`, `errorMessage`).

---

## License

This project is developed for educational and institutional demonstration purposes.
