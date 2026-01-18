# Invoice Generator

A modular, professional invoice generation application built with Electron and React.

## Features

- 🎨 Modern, clean UI with Tailwind CSS
- 📝 Create, edit, and manage invoices
- 📊 Group invoices by customer or status
- 🔍 Filter invoices by customer name and status
- 🖼️ Company logo upload
- 📦 Modular template system for easy monthly releases
- 💾 Local storage for invoice persistence

## Project Structure

```
invoice_generator/
├── public/
│   └── main.js                    # Electron main process
├── src/
│   ├── components/
│   │   ├── Dashboard.jsx          # Main dashboard header
│   │   ├── InvoiceForm.jsx        # Invoice editing form
│   │   ├── InvoiceListing.jsx     # Invoice list with grouping
│   │   └── LogoUpload.jsx         # Logo upload component
│   ├── pages/
│   │   ├── HomePage.jsx           # Home page
│   │   └── InvoiceEditor.jsx      # Invoice editor page
│   ├── templates/                 # Invoice templates (expandable)
│   │   ├── DefaultTemplate.jsx
│   │   ├── MinimalTemplate.jsx
│   │   └── ProfessionalTemplate.jsx
│   ├── utils/
│   │   └── helpers.js             # Utility functions
│   ├── styles/
│   │   └── index.css              # Global styles with Tailwind
│   ├── App.jsx                    # Main app component
│   └── main.jsx                   # React entry point
├── tailwind.config.js             # Tailwind configuration
├── vite.config.js                 # Vite configuration
├── postcss.config.js              # PostCSS configuration
└── package.json                   # Dependencies and scripts
```

## Tech Stack

- **React 18** - UI framework
- **Electron 27** - Desktop application
- **Tailwind CSS 3** - Styling
- **Vite 5** - Build tool
- **JavaScript ES6+** - Programming language

## Getting Started

### Installation

```bash
npm install
```

### Development

Run the application in development mode with hot reload:

```bash
npm run dev
```

This will start both the Vite dev server and Electron application.

### Building

Build the application for distribution:

```bash
npm run dist
```

## Modular Template System

The application supports modular invoice templates that can be easily added and released monthly:

- Templates are located in `src/templates/`
- Each template is a separate React component
- New templates can be added without modifying core code
- Users can select templates when creating/editing invoices

### Adding a New Template

1. Create a new component in `src/templates/YourTemplate.jsx`
2. Add the template option to the template selector in `InvoiceForm.jsx`
3. Implement template-specific rendering in the invoice preview

## Features Breakdown

### Dashboard
- Header with new invoice button
- Quick statistics (optional future enhancement)

### Invoice Listing
- Table view of all invoices
- Filter by customer name
- Filter by status (Draft, Sent, Paid, Overdue)
- Group by Customer or Status
- Edit and Delete actions

### Invoice Form
- Create and edit invoice details
- Customer name input
- Amount and date management
- Status selection
- Template selection

### Logo Upload
- Upload company logo
- Preview uploaded logo
- Persistent storage

## Data Persistence

All invoice data and company logo are stored in the browser's localStorage, making the application work seamlessly without a backend.

## Future Enhancements

- PDF export functionality
- Email integration
- Multi-language support
- Cloud synchronization
- Advanced reporting and analytics
- Invoice templates with custom branding
- Payment tracking
- Client database

## License

MIT
