# Architecture & Data Flow

## Application Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                     ELECTRON DESKTOP APP                    │
├─────────────────────────────────────────────────────────────┤
│  public/main.js (Electron Main Process)                     │
│  - Window management                                         │
│  - Menu setup                                                │
│  - Loads Vite dev server or built files                     │
└────────────────────┬────────────────────────────────────────┘
                     │
                     ▼
┌─────────────────────────────────────────────────────────────┐
│                    REACT APPLICATION                         │
├─────────────────────────────────────────────────────────────┤
│  src/App.jsx - Main component (routing logic)               │
│  ├── HomePage                                                │
│  │   ├── Dashboard (header, new invoice button)             │
│  │   ├── InvoiceListing (table, filters, grouping)          │
│  │   └── LogoUpload (company logo)                          │
│  │                                                            │
│  └── InvoiceEditor                                           │
│      └── InvoiceForm (edit invoice details)                  │
└────────────────────┬────────────────────────────────────────┘
                     │
                     ▼
┌─────────────────────────────────────────────────────────────┐
│                    SERVICE LAYER                             │
├─────────────────────────────────────────────────────────────┤
│  src/services/invoiceService.js                             │
│  - getAllInvoices()                                          │
│  - createInvoice()                                           │
│  - updateInvoice()                                           │
│  - deleteInvoice()                                           │
│  - filterInvoices()                                          │
│  - searchInvoices()                                          │
│  - getStatistics()                                           │
│                                                              │
│  src/services/storageService.js                             │
│  - setItem()                                                 │
│  - getItem()                                                 │
│  - removeItem()                                              │
│  - clear()                                                   │
└────────────────────┬────────────────────────────────────────┘
                     │
                     ▼
┌─────────────────────────────────────────────────────────────┐
│                   DATA PERSISTENCE                           │
├─────────────────────────────────────────────────────────────┤
│  localStorage                                                │
│  ├── invoices (JSON array of invoice objects)               │
│  └── companyLogo (base64 encoded image)                     │
└─────────────────────────────────────────────────────────────┘
```

## Component Hierarchy

```
App (src/App.jsx)
├── HomePage (src/pages/HomePage.jsx)
│   ├── Dashboard (src/components/Dashboard.jsx)
│   │   └── Button: New Invoice
│   ├── LogoUpload (src/components/LogoUpload.jsx)
│   │   └── File input + Preview
│   └── InvoiceListing (src/components/InvoiceListing.jsx)
│       ├── Filters (Customer, Status)
│       ├── Group selector
│       └── Invoice Table
│           ├── Edit button
│           └── Delete button
│
└── InvoiceEditor (src/pages/InvoiceEditor.jsx)
    └── InvoiceForm (src/components/InvoiceForm.jsx)
        ├── Input: Invoice Number (readonly)
        ├── Input: Date
        ├── Input: Customer Name
        ├── Input: Amount
        ├── Select: Status
        ├── Select: Template
        └── Buttons: Save / Cancel
```

## Data Flow Diagram

### Creating a New Invoice

```
User clicks "New Invoice" button
        ↓
HomePage.handleNewInvoice() triggered
        ↓
InvoiceService.createInvoice() called
        ↓
New invoice object created with:
  - Unique ID
  - Auto-generated invoice number
  - Default status: "draft"
  - Current date
        ↓
Stored in localStorage['invoices']
        ↓
State updated, redirect to InvoiceEditor
        ↓
InvoiceForm displays for editing
```

### Filtering & Grouping Invoices

```
User sets filters or grouping
        ↓
InvoiceListing state updated
        ↓
invoices = InvoiceService.getAllInvoices()
        ↓
filtered = invoices.filter(criteria)
        ↓
grouped = groupByCustomer(filtered) or groupByStatus(filtered)
        ↓
Table re-renders with grouped data
```

### Uploading Logo

```
User selects image file
        ↓
LogoUpload.handleFileSelect() triggered
        ↓
FileReader converts image to base64
        ↓
StorageService.setItem('companyLogo', base64)
        ↓
localStorage updated
        ↓
onUpload callback triggers
        ↓
Logo displayed in preview
```

## Template System Architecture

```
src/config/templates.js
├── INVOICE_TEMPLATES registry
│   ├── default → DefaultTemplate
│   ├── minimal → MinimalTemplate
│   └── professional → ProfessionalTemplate
├── INVOICE_STATUSES array
└── DEFAULT_INVOICE object

InvoiceForm.jsx
├── Reads INVOICE_TEMPLATES
└── Renders template options

InvoiceEditor.jsx
├── Gets invoice data
├── Loads selected template component
└── Renders with props: { invoice, logo }

src/templates/
├── DefaultTemplate.jsx (clean design)
├── MinimalTemplate.jsx (simple layout)
└── ProfessionalTemplate.jsx (premium design)
```

## State Management

### HomePage State
```javascript
invoices: Invoice[]           // List of all invoices
companyLogo: string          // Base64 encoded logo
filter: {                     // Current filters
  customer: string
  status: string
}
```

### InvoiceListing State
```javascript
groupBy: 'customer' | 'status' // How to group invoices
```

### InvoiceForm State
```javascript
formData: {
  invoiceNumber: string
  customer: string
  amount: number
  status: string
  date: string
  template: string
}
```

### LogoUpload State
```javascript
preview: string | null        // Base64 preview of uploaded logo
```

## Invoice Data Flow

```
┌─────────────────┐
│  Create Invoice │
└────────┬────────┘
         ▼
    ┌─────────┐
    │ Default │ ──► invoiceNumber: INV-1234567890
    │ Values  │ ──► status: draft
    └─────────┘ ──► date: today
         │
         ▼
    ┌──────────────┐
    │  InvoiceForm │ ──► Edit customer, amount, template
    └──────┬───────┘
           ▼
    ┌────────────────┐
    │ Update Invoice │ ──► InvoiceService.updateInvoice()
    └────────┬───────┘
             ▼
    ┌─────────────────┐
    │ Save to Storage │ ──► localStorage['invoices']
    └────────┬────────┘
             ▼
    ┌──────────────────┐
    │ Return to Home   │
    └──────────────────┘
```

## File Organization

```
invoice_generator/
│
├── src/
│   ├── components/              (Reusable UI components)
│   │   ├── Dashboard.jsx        (Header + New Invoice button)
│   │   ├── InvoiceForm.jsx      (Invoice editing form)
│   │   ├── InvoiceListing.jsx   (Table with filters/grouping)
│   │   └── LogoUpload.jsx       (Logo upload)
│   │
│   ├── pages/                   (Page-level components)
│   │   ├── HomePage.jsx         (Main dashboard)
│   │   └── InvoiceEditor.jsx    (Invoice editor)
│   │
│   ├── templates/               (Invoice templates)
│   │   ├── DefaultTemplate.jsx  (Professional design)
│   │   ├── MinimalTemplate.jsx  (Simple design)
│   │   └── ProfessionalTemplate.jsx (Premium design)
│   │
│   ├── services/                (Business logic)
│   │   ├── invoiceService.js    (Invoice CRUD)
│   │   └── storageService.js    (Storage operations)
│   │
│   ├── config/                  (Configuration)
│   │   └── templates.js         (Template registry)
│   │
│   ├── utils/                   (Helper functions)
│   │   └── helpers.js           (Format, group, etc.)
│   │
│   ├── styles/                  (Global styles)
│   │   └── index.css            (Tailwind CSS)
│   │
│   ├── App.jsx                  (Main app component)
│   └── main.jsx                 (React entry point)
│
├── public/
│   └── main.js                  (Electron main process)
│
├── Configuration files
│   ├── index.html
│   ├── package.json
│   ├── tailwind.config.js
│   ├── vite.config.js
│   └── postcss.config.js
│
└── Documentation
    ├── README.md                (Project overview)
    ├── QUICKSTART.md            (Get started in 3 steps)
    ├── DEVELOPMENT.md           (Development guide)
    └── PROJECT_SUMMARY.md       (This summary)
```

## Technology Stack Breakdown

```
┌─────────────────────────────────────────────────────────┐
│ ELECTRON (Desktop Framework)                            │
│ ├── Window management                                   │
│ ├── Menu system                                         │
│ └── native OS integration                               │
└────────────┬────────────────────────────────────────────┘
             │
             ▼
┌─────────────────────────────────────────────────────────┐
│ VITE (Build Tool)                                       │
│ ├── Fast development server (HMR)                       │
│ ├── Optimized production build                          │
│ └── Plugin ecosystem                                    │
└────────────┬────────────────────────────────────────────┘
             │
             ▼
┌─────────────────────────────────────────────────────────┐
│ REACT (UI Framework)                                    │
│ ├── Component-based architecture                        │
│ ├── State management (useState, useEffect)              │
│ └── Hooks for side effects                              │
└────────────┬────────────────────────────────────────────┘
             │
             ▼
┌─────────────────────────────────────────────────────────┐
│ TAILWIND CSS (Styling Framework)                        │
│ ├── Utility-first CSS                                   │
│ ├── Responsive design                                   │
│ └── Dark mode support                                   │
└────────────┬────────────────────────────────────────────┘
             │
             ▼
┌─────────────────────────────────────────────────────────┐
│ JAVASCRIPT ES6+ (Language)                              │
│ ├── Modules (import/export)                             │
│ ├── Classes and OOP                                     │
│ └── Async/Await                                         │
└─────────────────────────────────────────────────────────┘
```

## Extension Points for Future Features

```
Invoice Generator (Current)
├── Templates (Easy to extend monthly)
│   └── Add new template → New release
├── Services (Add new business logic)
│   ├── invoiceService (CRUD)
│   └── Add: pdfService, emailService, etc.
├── Components (Add new UI features)
│   ├── Dashboard (Statistics)
│   ├── InvoicePreview (PDF viewer)
│   └── SettingsPage (Configuration)
└── Features (Coming Soon)
    ├── PDF Export
    ├── Email Integration
    ├── Cloud Sync
    ├── Multi-User
    └── Advanced Reports
```

---

This architecture provides:
- ✅ Clear separation of concerns
- ✅ Scalability for new templates monthly
- ✅ Maintainability with modular structure
- ✅ Offline-first functionality
- ✅ Easy testing and debugging
