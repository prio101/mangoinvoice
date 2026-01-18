# Invoice Generator - Development Guide

## Project Overview

This is a modular Electron + React application for generating professional invoices. The architecture is designed to support monthly template releases and easy extensibility.

## Architecture & Modular Design

### Folder Structure Philosophy

```
src/
├── components/        # Reusable UI components
├── pages/            # Page-level components
├── templates/        # Invoice templates (easily expandable monthly)
├── services/         # Business logic and data management
├── config/           # Configuration files
├── utils/            # Helper functions
└── styles/           # Global styles
```

### Key Design Principles

1. **Component Isolation**: Each component has a single responsibility
2. **Service Layer**: Business logic separated from UI
3. **Template System**: Invoice templates are pluggable modules
4. **Data Persistence**: localStorage for offline-first experience

## Core Components

### Dashboard (`src/components/Dashboard.jsx`)
- Application header
- Quick action buttons (New Invoice)
- Future: Statistics and metrics

### InvoiceListing (`src/components/InvoiceListing.jsx`)
- Displays all invoices in a table
- Filter by customer and status
- Group by customer or status
- Edit/Delete actions

### InvoiceForm (`src/components/InvoiceForm.jsx`)
- Create and edit invoice details
- Template selection
- Form validation (can be extended)

### LogoUpload (`src/components/LogoUpload.jsx`)
- Upload company logo
- Base64 encoding for storage
- Preview functionality

## Services

### InvoiceService (`src/services/invoiceService.js`)
Handles all invoice-related operations:
- CRUD operations
- Filtering and searching
- Statistics calculation

**Usage Example:**
```javascript
import { InvoiceService } from '../services/invoiceService';

// Get all invoices
const invoices = InvoiceService.getAllInvoices();

// Create new invoice
const newInvoice = InvoiceService.createInvoice({
  customer: 'Acme Corp',
  amount: 1000,
  status: 'draft',
  date: '2024-01-18',
  template: 'default'
});

// Update invoice
InvoiceService.updateInvoice(invoiceId, { status: 'sent' });

// Filter invoices
const paidInvoices = InvoiceService.filterInvoices({ status: 'paid' });

// Get statistics
const stats = InvoiceService.getStatistics();
```

### StorageService (`src/services/storageService.js`)
Low-level storage operations with error handling.

## Invoice Templates

Templates are located in `src/templates/` and are React components that receive:
- `invoice` - Invoice data object
- `logo` - Company logo (base64 or URL)

### Available Templates

1. **DefaultTemplate** - Clean, professional design
2. **MinimalTemplate** - Simple, minimal layout
3. **ProfessionalTemplate** - Premium design with blue accent

### Adding a New Template

1. Create a new file in `src/templates/YourTemplate.jsx`:

```javascript
import React from 'react';

export default function YourTemplate({ invoice, logo }) {
  return (
    <div className="p-8 max-w-2xl mx-auto bg-white">
      {/* Your template design here */}
      <h1>{invoice.customer}</h1>
      <p>Amount: ${invoice.amount}</p>
    </div>
  );
}
```

2. Add to template registry in `src/config/templates.js`:

```javascript
export const INVOICE_TEMPLATES = {
  // ... existing templates
  yourtemplate: {
    name: 'Your Template',
    description: 'Your template description',
    path: './YourTemplate.jsx',
  },
};
```

3. Update InvoiceForm to show new option (it auto-generates from INVOICE_TEMPLATES)

## Data Structure

### Invoice Object
```javascript
{
  id: "1234567890",                    // Unique identifier
  invoiceNumber: "INV-1234567890",     // Human-readable number
  customer: "Acme Corporation",        // Customer name
  amount: 1500.50,                     // Invoice amount
  status: "draft",                     // draft|sent|paid|overdue
  date: "2024-01-18",                  // Invoice date (YYYY-MM-DD)
  template: "professional",            // Template key
  createdAt: "2024-01-18T10:30:00Z",  // Creation timestamp
  updatedAt: "2024-01-18T10:30:00Z"   // Last update timestamp
}
```

## Configuration

### Template Configuration (`src/config/templates.js`)
```javascript
export const INVOICE_TEMPLATES = { /* ... */ }
export const INVOICE_STATUSES = ['draft', 'sent', 'paid', 'overdue']
export const DEFAULT_INVOICE = { /* ... */ }
```

## Styling

Tailwind CSS is configured for all components. Key classes:
- Spacing: `p-`, `m-`, `gap-`
- Colors: `text-gray-900`, `bg-blue-600`
- Responsive: `md:`, `lg:`, `grid-cols-1 md:grid-cols-2 lg:grid-cols-3`
- Utilities: `rounded-lg`, `shadow-md`, `hover:`

## Development Workflow

### Setup
```bash
npm install
```

### Development Mode
```bash
npm run dev
```
Starts both Vite dev server (port 5173) and Electron app with hot reload.

### Building
```bash
npm run build
```
Creates optimized production build.

### Distribution
```bash
npm run dist
```
Builds and packages application for distribution.

## Future Enhancement Ideas

1. **Invoice Preview**: PDF preview before sending
2. **Email Integration**: Send invoices via email
3. **Payment Tracking**: Track payment status
4. **Custom Branding**: Customize invoice appearance
5. **Multi-language**: Support multiple languages
6. **Cloud Sync**: Synchronize with cloud storage
7. **Advanced Filtering**: Date range, amount range filters
8. **Bulk Operations**: Bulk edit/delete invoices
9. **Export**: CSV, PDF export options
10. **Reports**: Financial reports and analytics

## Best Practices

### Adding New Features

1. **Create Service First**: Define business logic in services
2. **Create Components**: Build UI components
3. **Test Locally**: Use `npm run dev` to test
4. **Add Documentation**: Update README if needed

### Naming Conventions

- Components: PascalCase (e.g., `InvoiceForm.jsx`)
- Services: camelCase with Service suffix (e.g., `invoiceService.js`)
- Constants: UPPER_SNAKE_CASE
- CSS classes: kebab-case (Tailwind convention)

### Component Structure

```javascript
import React, { useState, useEffect } from 'react';

export default function ComponentName({ prop1, prop2, onAction }) {
  const [state, setState] = useState(null);

  useEffect(() => {
    // Side effects
  }, [dependencies]);

  const handleAction = () => {
    // Action logic
  };

  return (
    <div className="component-class">
      {/* JSX */}
    </div>
  );
}
```

## Troubleshooting

### Electron not starting?
- Check if port 5173 is available
- Run `npm install` again
- Clear `node_modules` and reinstall

### Styles not loading?
- Ensure Tailwind is properly configured
- Check `tailwind.config.js` content paths
- Rebuild with `npm run build`

### Data not persisting?
- Check browser console for storage errors
- Clear localStorage: `localStorage.clear()`
- Check storage quota

## Performance Tips

1. Use React DevTools profiler to identify slow renders
2. Memoize expensive calculations
3. Lazy load templates if adding many
4. Optimize images before uploading
5. Keep component tree shallow

## Deployment

For production deployment:

1. Update version in `package.json`
2. Build: `npm run dist`
3. Distribute `.exe` (Windows) or `.dmg` (macOS) or `.AppImage` (Linux)
4. Use electron-updater for auto-updates (future enhancement)

## License

MIT
