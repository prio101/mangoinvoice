# File Index & Reference Guide

## 📁 Complete Project File Structure

### Root Configuration Files
- **package.json** - Project dependencies and npm scripts
- **vite.config.js** - Vite build tool configuration
- **tailwind.config.js** - Tailwind CSS configuration
- **postcss.config.js** - PostCSS configuration for Tailwind
- **index.html** - Main HTML template for React app
- **.gitignore** - Git ignore rules

### Electron Main Process
- **public/main.js** - Electron main process
  - Window creation and management
  - Menu setup
  - Development server integration

### React Application Entry Point
- **src/main.jsx** - React DOM render entry point
- **src/App.jsx** - Main application component with routing

### Page Components
Located in `src/pages/`

| File | Purpose |
|------|---------|
| **HomePage.jsx** | Main dashboard page with invoice listing |
| **InvoiceEditor.jsx** | Invoice editing page |

### UI Components
Located in `src/components/`

| File | Purpose |
|------|---------|
| **Dashboard.jsx** | Header with new invoice button |
| **InvoiceListing.jsx** | Invoice table with filters and grouping |
| **InvoiceForm.jsx** | Invoice creation/editing form |
| **LogoUpload.jsx** | Company logo upload component |

### Invoice Templates
Located in `src/templates/`

| File | Purpose |
|------|---------|
| **DefaultTemplate.jsx** | Professional clean invoice template |
| **MinimalTemplate.jsx** | Simple minimal invoice template |
| **ProfessionalTemplate.jsx** | Premium professional invoice template |

### Services (Business Logic)
Located in `src/services/`

| File | Purpose |
|------|---------|
| **invoiceService.js** | Invoice CRUD operations |
| **storageService.js** | localStorage management |

### Configuration
Located in `src/config/`

| File | Purpose |
|------|---------|
| **templates.js** | Template registry and constants |

### Utilities & Styling
Located in `src/utils/` and `src/styles/`

| File | Purpose |
|------|---------|
| **helpers.js** | Formatting and grouping functions |
| **index.css** | Global styles with Tailwind CSS |

### Documentation Files
| File | Purpose |
|------|---------|
| **README.md** | Project overview and features |
| **QUICKSTART.md** | 3-step quick start guide |
| **DEVELOPMENT.md** | Detailed development guide |
| **ARCHITECTURE.md** | Architecture and data flow diagrams |
| **PROJECT_SUMMARY.md** | Project summary and next steps |
| **setup.sh** | Installation script |

---

## 📖 File Dependencies Map

```
package.json
├── Defines all npm packages
└── Scripts for dev, build, dist

index.html
└── Loads src/main.jsx

src/main.jsx
└── Renders <App /> in #root

src/App.jsx
├── Imports HomePage
├── Imports InvoiceEditor
└── Manages page routing

src/pages/HomePage.jsx
├── Imports Dashboard
├── Imports InvoiceListing
├── Imports LogoUpload
└── Imports InvoiceService

src/pages/InvoiceEditor.jsx
├── Imports InvoiceForm
└── Imports InvoiceService

src/components/Dashboard.jsx
└── No component dependencies

src/components/InvoiceListing.jsx
├── Imports helpers (formatCurrency, groupByCustomer)
└── No component dependencies

src/components/InvoiceForm.jsx
└── No component dependencies

src/components/LogoUpload.jsx
└── No component dependencies

src/templates/*.jsx
├── DefaultTemplate
├── MinimalTemplate
└── ProfessionalTemplate

src/services/invoiceService.js
└── Uses localStorage directly

src/services/storageService.js
└── Uses localStorage directly

src/config/templates.js
└── Exports constants

src/utils/helpers.js
└── Pure utility functions

src/styles/index.css
└── Tailwind CSS imports

public/main.js
└── Electron main process
```

---

## 🎯 File Quick Reference

### To Create a New Invoice
Edit: `src/pages/HomePage.jsx`
- Method: `handleNewInvoice()`
- Service: `InvoiceService.createInvoice()`

### To Add Invoice Filtering
Edit: `src/components/InvoiceListing.jsx`
- State: `filter`
- Method: `handleFilterChange()`

### To Add New Template
1. Create: `src/templates/NewTemplate.jsx`
2. Edit: `src/config/templates.js`
3. Add to registry: `INVOICE_TEMPLATES`

### To Add New Feature
1. Create service in `src/services/` if needed
2. Create component in `src/components/` or `src/pages/`
3. Import and use in appropriate parent component

### To Change Styling
- Global: Edit `src/styles/index.css`
- Component: Edit Tailwind classes in component JSX
- Theme: Edit `tailwind.config.js`

---

## 📊 Lines of Code Reference

| Category | Files | Est. Lines |
|----------|-------|-----------|
| React Components | 7 | 300 |
| Services | 2 | 150 |
| Configuration | 3 | 50 |
| Styles | 1 | 30 |
| Electron | 1 | 50 |
| **Total** | **14** | **~580** |

---

## 🔍 File Search Patterns

### Find all React components
```bash
find src -name "*.jsx"
```

### Find all services
```bash
find src/services -name "*.js"
```

### Find all templates
```bash
find src/templates -name "*.jsx"
```

### Count lines in project
```bash
find src -type f \( -name "*.jsx" -o -name "*.js" -o -name "*.css" \) | xargs wc -l
```

---

## ✅ File Checklist for Development

Essential files to modify when:

### Adding new component
- [ ] Create component file in `src/components/`
- [ ] Import in parent component
- [ ] Add props interface in JSDoc
- [ ] Export as default

### Adding new service method
- [ ] Add method to service class
- [ ] Add JSDoc comments
- [ ] Import service in component
- [ ] Call service method in handler

### Adding new template
- [ ] Create template in `src/templates/`
- [ ] Register in `src/config/templates.js`
- [ ] Test template selection in UI
- [ ] Document in DEVELOPMENT.md

### Modifying data structure
- [ ] Update type in `src/config/templates.js`
- [ ] Update service methods if needed
- [ ] Update components using data
- [ ] Update templates if UI changed

### Adding new feature
- [ ] Plan architecture
- [ ] Create service/logic
- [ ] Create UI component
- [ ] Add to appropriate page
- [ ] Test end-to-end

---

## 📚 Documentation File Purposes

| File | Read When |
|------|-----------|
| **README.md** | Want project overview |
| **QUICKSTART.md** | Starting first time |
| **DEVELOPMENT.md** | Building features |
| **ARCHITECTURE.md** | Understanding design |
| **PROJECT_SUMMARY.md** | Getting setup complete |

---

## 🚀 Getting Around the Codebase

### Start here
1. `src/App.jsx` - Main routing logic
2. `src/pages/HomePage.jsx` - Main page
3. `src/components/` - UI components

### Understand data flow
1. `src/services/invoiceService.js` - How data is managed
2. `src/config/templates.js` - Data structure

### Add new features
1. `src/components/` or `src/pages/` - Create UI
2. `src/services/` - Add business logic if needed
3. `public/main.js` - Add Electron features if needed

### Styling
1. `src/styles/index.css` - Global styles
2. Component files - Tailwind classes in JSX
3. `tailwind.config.js` - Theme configuration

---

## 💾 Important Storage Keys

These are stored in localStorage:

```javascript
// All invoices array
localStorage['invoices']

// Company logo (base64)
localStorage['companyLogo']
```

---

This file serves as your reference guide for navigating the entire codebase.
Keep it handy during development!
