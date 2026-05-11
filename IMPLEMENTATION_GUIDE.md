# Military Recruitment Full-Stack Application - Implementation Guide

## Project Overview
Converting frontend-only Next.js project into enterprise-grade full-stack military recruitment application.

## Tech Stack
- **Frontend**: Next.js 14 (App Router), TypeScript, Tailwind CSS, React Hook Form, Zod
- **Backend**: Next.js API Routes, Prisma ORM, MySQL
- **UI Components**: Existing FluentUI + Custom Components
- **State Management**: Zustand
- **Validation**: Zod schemas
- **File Upload**: Next.js API with local/cloud storage

---

## Architecture Rules
✅ **All code inside `src/` directory**
✅ **Backend APIs in `src/app/api/`**
✅ **No separate frontend/backend folders**
✅ **Server components by default**
✅ **Client components only when needed**
✅ **Reusable services in `src/services/`**
✅ **Shared utilities in `src/lib/`**

---

## Project Structure

```
src/
├── app/
│   ├── api/                          # Backend API Routes
│   │   ├── courses/
│   │   │   ├── route.ts             # GET /api/courses (list all)
│   │   │   └── [slug]/
│   │   │       ├── route.ts         # GET /api/courses/:slug
│   │   │       └── eligibility/
│   │   │           └── route.ts     # GET /api/courses/:slug/eligibility
│   │   ├── applications/
│   │   │   ├── route.ts             # POST /api/applications (submit)
│   │   │   ├── [id]/
│   │   │   │   └── route.ts         # GET /api/applications/:id
│   │   │   └── track/
│   │   │       └── route.ts         # POST /api/applications/track
│   │   ├── test-centers/
│   │   │   └── route.ts             # GET /api/test-centers
│   │   └── uploads/
│   │       └── route.ts             # POST /api/uploads (file upload)
│   │
│   ├── (public)/                     # Public routes (no auth)
│   │   ├── page.tsx                 # Landing page (existing)
│   │   ├── courses/
│   │   │   └── [slug]/
│   │   │       └── eligibility/
│   │   │           └── page.tsx     # Eligibility details page
│   │   ├── application/
│   │   │   └── [courseSlug]/
│   │   │       └── page.tsx         # Multi-step application form
│   │   └── tracking/
│   │       └── page.tsx             # Track application status
│   │
│   ├── layout.tsx                    # Root layout
│   └── globals.css                   # Global styles
│
├── components/
│   ├── forms/                        # Form components
│   │   ├── ApplicationForm/
│   │   │   ├── PersonalInfoStep.tsx
│   │   │   ├── AddressStep.tsx
│   │   │   ├── EducationStep.tsx
│   │   │   ├── DocumentsStep.tsx
│   │   │   ├── TestCenterStep.tsx
│   │   │   ├── DeclarationStep.tsx
│   │   │   └── ReviewStep.tsx
│   │   └── FormStepper.tsx
│   │
│   ├── modals/
│   │   └── CourseSelectionModal.tsx  # Course selection popup
│   │
│   ├── cards/
│   │   ├── CourseCard.tsx            # Individual course card
│   │   └── ApplicationStatusCard.tsx
│   │
│   ├── ui/                           # Reusable UI components
│   │   ├── Button.tsx
│   │   ├── Input.tsx
│   │   ├── Select.tsx
│   │   ├── FileUpload.tsx
│   │   ├── Toast.tsx
│   │   ├── LoadingSkeleton.tsx
│   │   └── Modal.tsx
│   │
│   ├── layout/                       # Layout components (existing)
│   │   ├── Header.tsx
│   │   └── Footer.tsx
│   │
│   └── shared/
│       ├── EligibilityDisplay.tsx
│       └── ApplicationSlip.tsx
│
├── lib/
│   ├── prisma.ts                     # Prisma client singleton
│   ├── validations/
│   │   ├── course.schema.ts
│   │   ├── application.schema.ts
│   │   └── tracking.schema.ts
│   ├── helpers/
│   │   ├── application-number.ts     # Generate unique app numbers
│   │   ├── file-upload.ts
│   │   └── date-utils.ts
│   └── utils/
│       ├── api-response.ts           # Standardized API responses
│       └── error-handler.ts
│
├── services/
│   ├── course.service.ts             # Course business logic
│   ├── application.service.ts        # Application business logic
│   └── upload.service.ts             # File upload logic
│
├── hooks/
│   ├── useApplicationForm.ts
│   ├── useCourses.ts
│   └── useFileUpload.ts
│
├── types/
│   ├── course.types.ts
│   ├── application.types.ts
│   └── api.types.ts
│
├── constants/
│   ├── routes.ts
│   ├── application-status.ts
│   └── form-steps.ts
│
└── store/
    └── application.store.ts          # Zustand store for form state
```

---

## Database Schema (Prisma)

### Core Tables

#### 1. Course
```prisma
model Course {
  id              String        @id @default(cuid())
  slug            String        @unique
  title           String
  description     String        @db.Text
  shortDescription String?
  imageUrl        String?
  qualification   String
  ageMin          Int
  ageMax          Int
  gender          String        // MALE, FEMALE, BOTH
  lastDate        DateTime
  isActive        Boolean       @default(true)
  
  // Eligibility criteria (JSON)
  heightMin       Float?
  heightMax       Float?
  weightMin       Float?
  weightMax       Float?
  maritalStatus   String[]      // SINGLE, MARRIED
  nationality     String[]      // PAKISTANI
  
  // Additional info
  physicalStandards Json?
  requiredDocuments Json?
  selectionProcess  Json?
  instructions      Json?
  
  applications    Application[]
  
  createdAt       DateTime      @default(now())
  updatedAt       DateTime      @updatedAt
}
```

#### 2. Application
```prisma
model Application {
  id                String        @id @default(cuid())
  applicationNumber String        @unique
  courseId          String
  course            Course        @relation(fields: [courseId], references: [id])
  
  // Personal Info
  fullName          String
  fatherName        String
  cnic              String
  bFormNumber       String?
  dateOfBirth       DateTime
  gender            String
  maritalStatus     String
  nationality       String
  religion          String
  email             String?
  phone             String
  whatsapp          String?
  
  // Physical Info
  height            Float
  weight            Float
  bloodGroup        String?
  
  // Address
  address           Address?
  
  // Education
  education         Education[]
  
  // Documents
  documents         Document[]
  
  // Test Center
  testCenterId      String?
  testCenter        TestCenter?   @relation(fields: [testCenterId], references: [id])
  preferredDate     DateTime?
  
  // Status
  status            String        @default("SUBMITTED") // SUBMITTED, UNDER_REVIEW, APPROVED, REJECTED
  submittedAt       DateTime      @default(now())
  reviewedAt        DateTime?
  reviewedBy        String?
  remarks           String?       @db.Text
  
  createdAt         DateTime      @default(now())
  updatedAt         DateTime      @updatedAt
  
  @@index([applicationNumber])
  @@index([cnic])
  @@index([courseId])
}
```

#### 3. Address
```prisma
model Address {
  id              String        @id @default(cuid())
  applicationId   String        @unique
  application     Application   @relation(fields: [applicationId], references: [id], onDelete: Cascade)
  
  // Permanent Address
  permanentStreet String
  permanentCity   String
  permanentDistrict String
  permanentProvince String
  permanentPostalCode String?
  
  // Current Address (same as permanent if checkbox)
  currentStreet   String?
  currentCity     String?
  currentDistrict String?
  currentProvince String?
  currentPostalCode String?
  isSameAsPermanent Boolean     @default(false)
  
  createdAt       DateTime      @default(now())
  updatedAt       DateTime      @updatedAt
}
```

#### 4. Education
```prisma
model Education {
  id              String        @id @default(cuid())
  applicationId   String
  application     Application   @relation(fields: [applicationId], references: [id], onDelete: Cascade)
  
  degree          String        // MATRIC, INTERMEDIATE, BACHELOR, MASTER
  board           String
  institution     String
  passingYear     Int
  totalMarks      Int
  obtainedMarks   Int
  percentage      Float
  grade           String?
  
  createdAt       DateTime      @default(now())
  updatedAt       DateTime      @updatedAt
  
  @@index([applicationId])
}
```

#### 5. Document
```prisma
model Document {
  id              String        @id @default(cuid())
  applicationId   String
  application     Application   @relation(fields: [applicationId], references: [id], onDelete: Cascade)
  
  type            String        // CNIC, PHOTO, DOMICILE, EDUCATION_CERT, etc.
  fileName        String
  fileUrl         String
  fileSize        Int
  mimeType        String
  
  uploadedAt      DateTime      @default(now())
  
  @@index([applicationId])
}
```

#### 6. TestCenter
```prisma
model TestCenter {
  id              String        @id @default(cuid())
  name            String
  city            String
  address         String
  capacity        Int
  isActive        Boolean       @default(true)
  
  applications    Application[]
  
  createdAt       DateTime      @default(now())
  updatedAt       DateTime      @updatedAt
}
```

---

## User Flow

### 1. Landing Page → Course Selection
- User clicks "Apply Online" button on landing page
- Modal opens showing all active courses
- Courses fetched from `/api/courses`
- Each card shows: title, image, description, qualification, age range, last date
- "View Eligibility" button on each card

### 2. Course Selection → Eligibility Page
- Route: `/courses/[slug]/eligibility`
- Display comprehensive eligibility criteria
- Static content for now (later from API)
- Show: age, gender, height/weight, qualification, marital status, nationality, physical standards, required documents, selection process
- Buttons: "Proceed to Apply", "Back", "Download Advertisement"

### 3. Eligibility → Application Form
- Route: `/application/[courseSlug]`
- Multi-step form with 7 steps
- Progress indicator/stepper
- Form state managed by Zustand
- Client-side validation with Zod + React Hook Form

#### Step 1: Personal Information
- Full Name, Father Name
- CNIC / B-Form Number
- Date of Birth
- Gender, Marital Status
- Nationality, Religion
- Email, Phone, WhatsApp
- Height, Weight, Blood Group

#### Step 2: Address
- Permanent Address (Street, City, District, Province, Postal Code)
- Current Address (with "Same as Permanent" checkbox)

#### Step 3: Education
- Dynamic form (add multiple qualifications)
- Degree, Board/University, Institution
- Passing Year, Total Marks, Obtained Marks
- Auto-calculate percentage

#### Step 4: Document Upload
- Photo (passport size)
- CNIC / B-Form
- Domicile Certificate
- Educational Certificates
- Other documents
- File validation (size, type)
- Upload to `/api/uploads`

#### Step 5: Test Center Selection
- Fetch test centers from `/api/test-centers`
- Select preferred center
- Select preferred date

#### Step 6: Declaration
- Terms and conditions
- Checkbox: "I declare that all information is correct"
- Digital signature (typed name)

#### Step 7: Review & Submit
- Display all entered information
- Edit buttons for each section
- Submit button
- POST to `/api/applications`

### 4. Submission → Success
- Generate unique application number
- Store in database
- Display success message
- Show printable application slip
- Application number + QR code
- Download PDF option

### 5. Application Tracking
- Route: `/tracking`
- Search form: CNIC/B-Form + Application Number
- POST to `/api/applications/track`
- Display application status and details
- Status: SUBMITTED, UNDER_REVIEW, APPROVED, REJECTED

---

## API Endpoints

### Courses
```
GET  /api/courses              - List all active courses
GET  /api/courses/[slug]       - Get course details
GET  /api/courses/[slug]/eligibility - Get eligibility criteria
```

### Applications
```
POST /api/applications         - Submit new application
GET  /api/applications/[id]    - Get application by ID
POST /api/applications/track   - Track application (CNIC + App Number)
```

### Test Centers
```
GET  /api/test-centers         - List all active test centers
```

### File Upload
```
POST /api/uploads              - Upload file (multipart/form-data)
```

---

## Validation Schemas (Zod)

### Personal Info Schema
```typescript
const personalInfoSchema = z.object({
  fullName: z.string().min(3).max(100),
  fatherName: z.string().min(3).max(100),
  cnic: z.string().regex(/^\d{5}-\d{7}-\d{1}$/),
  bFormNumber: z.string().optional(),
  dateOfBirth: z.date(),
  gender: z.enum(['MALE', 'FEMALE']),
  maritalStatus: z.enum(['SINGLE', 'MARRIED']),
  nationality: z.string(),
  religion: z.string(),
  email: z.string().email().optional(),
  phone: z.string().regex(/^03\d{9}$/),
  whatsapp: z.string().optional(),
  height: z.number().min(150).max(220),
  weight: z.number().min(40).max(150),
  bloodGroup: z.string().optional(),
});
```

---

## UI/UX Requirements

### Design System
- **Colors**: Military green (#1F3D2B), Olive, Black, White
- **Typography**: Clean, professional fonts
- **Spacing**: Consistent padding/margins
- **Animations**: Smooth transitions (300ms)
- **Responsive**: Mobile-first approach

### Components Style
- **Buttons**: Solid military green, hover effects
- **Inputs**: Clean borders, focus states
- **Cards**: Subtle shadows, hover lift effect
- **Modal**: Backdrop blur, smooth slide-in
- **Stepper**: Progress indicator with checkmarks
- **Toast**: Success/Error notifications (top-right)
- **Loading**: Skeleton screens, spinners

### Accessibility
- ARIA labels
- Keyboard navigation
- Focus indicators
- Screen reader support

---

## Implementation Phases

### Phase 1: Backend Infrastructure ✅
- Install dependencies (Prisma, Zod, React Hook Form)
- Setup Prisma with MySQL
- Create database schema
- Setup Prisma client
- Create API response utilities
- Create error handlers

### Phase 2: Course Selection Modal ✅
- Create CourseCard component
- Create CourseSelectionModal component
- Create GET /api/courses endpoint
- Integrate modal with "Apply Online" button
- Add course data seeding

### Phase 3: Eligibility Page ✅
- Create eligibility page route
- Design eligibility UI
- Add static content
- Add navigation buttons
- Add download advertisement feature

### Phase 4: Application Form (Steps 1-3) ✅
- Setup Zustand store for form state
- Create FormStepper component
- Create PersonalInfoStep
- Create AddressStep
- Create EducationStep
- Add Zod validation
- Add React Hook Form integration

### Phase 5: Application Form (Steps 4-7) ✅
- Create DocumentsStep with file upload
- Create POST /api/uploads endpoint
- Create TestCenterStep
- Create GET /api/test-centers endpoint
- Create DeclarationStep
- Create ReviewStep

### Phase 6: Submission & Tracking ✅
- Create POST /api/applications endpoint
- Generate application number logic
- Create application slip component
- Create tracking page
- Create POST /api/applications/track endpoint
- Add PDF generation

### Phase 7: Testing & Refinement ✅
- Test all forms
- Test API endpoints
- Test file uploads
- Test validation
- Fix bugs
- Optimize performance
- Add loading states
- Add error handling

---

## Commands to Run

### Install Dependencies
```bash
npm install prisma @prisma/client zod react-hook-form @hookform/resolvers
npm install -D prisma
```

### Initialize Prisma
```bash
npx prisma init
```

### Create Migration
```bash
npx prisma migrate dev --name init
```

### Generate Prisma Client
```bash
npx prisma generate
```

### Seed Database
```bash
npx prisma db seed
```

### Run Development Server
```bash
npm run dev
```

---

## Environment Variables

Create `.env` file:
```env
DATABASE_URL="mysql://user:password@localhost:3306/military_recruitment"
NEXT_PUBLIC_API_URL="http://localhost:3000/api"
UPLOAD_DIR="./public/uploads"
MAX_FILE_SIZE=5242880
```

---

## Notes
- Admin panel implementation deferred to later phase
- Focus on public-facing application flow first
- All code must be production-ready
- Follow TypeScript strict mode
- Use server components where possible
- Client components only for interactivity
- Proper error handling at all levels
- Comprehensive validation on both client and server

---

## Success Criteria
✅ User can browse courses in modal
✅ User can view eligibility criteria
✅ User can fill multi-step application form
✅ User can upload documents
✅ User can select test center
✅ User can submit application
✅ User receives application number
✅ User can track application status
✅ All data stored in MySQL via Prisma
✅ Proper validation and error handling
✅ Responsive and accessible UI
✅ Professional military-themed design

---

**End of Implementation Guide**
