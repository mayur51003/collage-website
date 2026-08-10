# Apex College Web Portal

A website for **Apex College of Arts, Science & Commerce**. Built using **Angular 20**, **Angular Signals**, **TypeScript**, and **SCSS**, this application allows users to explore college departments, view faculty profiles, learn about campus history and facilities, and submit online admission inquiries.

---

## Key Features

### 1. Home Page (`/`)
- **Hero Section**: Welcome banner with NAAC accreditation badge and direct links to apply (`/contact`) or browse programs (`/departments`).
- **College Statistics**: Displays total active students, faculty count, and placement rate dynamically loaded from data services.
- **About Preview**: Highlights college legacy and key features with a link to the About Us page.
- **Featured Departments**: Cards showcasing top academic departments with degree duration and faculty count.
- **Key Highlights & Excellence**: Interactive highlight cards detailing AI research labs, top corporate placements, global exposure, scholarships, eco-friendly smart campus, and student clubs, along with an admissions callout banner.
- **Campus Life Gallery**: Image gallery displaying campus facilities, laboratories, and grounds.
- **Alumni Testimonials**: Reviews and star ratings from former students.

### 2. Academic Departments (`/departments` & `/departments/:id`)
- **Departments List (`/departments`)**:
  - Filter departments by category (**All**, **Science**, **Commerce**, **Arts**).
  - Live search by department name, code, or description.
  - Department cards displaying degree duration, faculty count, and direct link to details.
- **Department Detail Page (`/departments/:id`)**:
  - Department overview, Head of Department (HOD) name, established year, and student count.
  - List of degree courses offered with duration and course descriptions.
  - Department facilities list.
  - Assigned faculty members list with link to full faculty directory.
  - Inquiry card with a direct button to submit an admission form.

### 3. Faculty Directory (`/faculty`)
- **Search & Filter**: Search faculty members by name, qualification, or specialization.
- **Department Filter**: Dropdown menu to filter faculty by specific department.
- **Faculty Cards**: Displays photo, designation, qualification, teaching experience, specialization, direct email link, and social links (LinkedIn, ResearchGate, Twitter).
- **Reset Filters**: Action button to clear search and filters when no results are found.

### 4. About Us (`/about`)
- **College Overview**: Information about college history, NAAC 'A+' accreditation rating, and campus facilities.
- **Vision & Mission**: Statements outlining educational goals and core institutional values.
- **Principal's Message**: Welcome note from Principal Dr. S. K. Deshpande.
- **History & Milestones**: Vertical timeline tracking college growth from 1989 to 2023.
- **Campus Facilities**: Information cards for computing labs, central digital library, science labs, and sports facilities.

### 5. Contact & Admission Inquiry (`/contact`)
- **Admission Form**: Reactive form to submit inquiries (Full Name, Email, Mobile Number, Course Interested, Category, Address, Message).
- **Form Validation**: Real-time validation for required fields, email format, and 10-digit mobile number pattern.
- **Submission Modal**: Dialog box with loading spinner and success confirmation containing a reference number.
- **FAQ Accordion**: Expandable frequently asked questions section for common admission questions.
- **Contact Details**: Physical address, phone numbers, email address, office hours, and location information.

---

## Reusable Components

### 1. Layout Components (`src/app/components/layout/`)
- `app-navbar`: Top header navigation with college branding, active page route links (`Home`, `About`, `Departments`, `Faculty`, `Contact`), mobile menu drawer, and "Apply Now" button.
- `app-footer`: Site-wide footer containing college description, social media links, quick navigation links, academic departments list, direct contact details, and copyright bar.

### 2. Common UI Components (`src/app/components/common/`)
- `app-button`: Customizable button supporting `primary`, `secondary`, `outline`, and `text` styles, different sizes, and full-width mode.
- `app-card`: Container card with header, body, and footer content slots with optional hover effects.
- `app-input`: Text input component with label, placeholder, error styling, and reactive form support.
- `app-select`: Dropdown select component supporting option groups and reactive form control integration.
- `app-modal`: Modal overlay dialog with backdrop and close handler.
- `app-accordion`: Expandable accordion container for Q&A items.
- `app-loader`: Loading spinner indicator for pending states.
- `app-section-title`: Section heading component with badge, main title, and description text.

---

## Tech Stack

| Technology | Role |
|---|---|
| **Angular 20** | Web framework using Standalone Components |
| **Angular Signals** | Reactive state management (`signal`, `computed`, `asReadonly`) |
| **TypeScript 5.8** | Type safety and data modeling |
| **SCSS** | Modular styling using CSS variables, flexbox, and grid |
| **Bootstrap Icons** | Icon library (`bi-*`) |
| **HttpClient** | Asynchronous loading of local JSON datasets |

---

## Project Structure

```
collage-website/
├── README.md                    # Project documentation
└── collage-website/             # Angular application root
    ├── public/
    │   └── data/                # Mock JSON Datasets
    │       ├── departments.json # Department records
    │       ├── faculty.json     # Faculty directory data
    │       ├── faqs.json        # FAQ Q&A items
    │       ├── gallery.json     # Campus gallery images
    │       ├── highlights.json  # Key campus highlights data
    │       └── testimonials.json # Alumni reviews
    ├── src/
    │   ├── app/
    │   │   ├── components/
    │   │   │   ├── common/      # Reusable UI components
    │   │   │   └── layout/      # Navbar & Footer layout components
    │   │   ├── models/          # TypeScript models & interfaces
    │   │   ├── pages/           # Application views (Home, About, Departments, Detail, Faculty, Contact)
    │   │   ├── services/        # Angular data services (CollegeDataService, AdmissionService)
    │   │   ├── app.config.ts    # Application configuration
    │   │   ├── app.routes.ts    # Application routes
    │   │   └── app.ts           # Root component
    │   ├── styles.scss          # Global SCSS variables & utilities
    │   ├── main.ts              # Entry point
    │   └── index.html           # Main HTML file
    ├── angular.json             # Angular CLI workspace config
    ├── package.json             # Project dependencies & scripts
    └── tsconfig.json            # TypeScript compiler configuration
```

---

## Setup & Installation

### Prerequisites
- **Node.js**: `v18.x` or higher
- **npm**: `v9.x` or higher

### Steps

1. **Navigate to the application folder**:
   ```bash
   cd collage-website/collage-website
   ```

2. **Install project dependencies**:
   ```bash
   npm install
   ```

3. **Start the local development server**:
   ```bash
   npm start
   ```

4. Open `http://localhost:4200/` in your browser.

---

## Available NPM Scripts

| Command | Description |
|---|---|
| `npm start` | Starts the dev server on `http://localhost:4200/` |
| `npm run build` | Builds the production bundle in `dist/collage-website/` |
| `npm run watch` | Builds in development mode and watches for file changes |
| `npm test` | Runs unit tests using Karma and Jasmine |

---

## Data Architecture

- **Static JSON Files**: Stored in `public/data/` (`departments.json`, `faculty.json`, `faqs.json`, `gallery.json`, `highlights.json`, `testimonials.json`).
- **`CollegeDataService`**: Fetches datasets with `HttpClient` on initialization and stores them in Angular Signals. Exposes `computed` signals for live department and faculty filtering.
- **`AdmissionService`**: Manages form submission state (`isSubmitting`, `isSuccess`, `errorMessage`) with simulated delay.

---

## License

This project is created for educational and demonstration purposes.
