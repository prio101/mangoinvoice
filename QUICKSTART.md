# Quick Start Guide

## 🚀 Get Started in 3 Steps

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Start Development Server
```bash
npm run dev
```

This will:
- Start the Vite development server (http://localhost:5173)
- Launch the Electron application
- Enable hot reload for code changes

### Step 3: Start Creating Invoices!
- Click "New Invoice" to create an invoice
- Upload your company logo
- Fill in customer details
- Select a template
- Save the invoice

## 📁 Project Structure Overview

```
invoice_generator/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── Dashboard.jsx    # Header with New Invoice button
│   │   ├── InvoiceListing.jsx  # Table with filtering/grouping
│   │   ├── InvoiceForm.jsx  # Invoice edit form
│   │   └── LogoUpload.jsx   # Logo upload component
│   ├── pages/               # Page-level components
│   │   ├── HomePage.jsx     # Main dashboard
│   │   └── InvoiceEditor.jsx # Invoice editing page
│   ├── templates/           # Invoice templates (expandable monthly)
│   │   ├── DefaultTemplate.jsx
│   │   ├── MinimalTemplate.jsx
│   │   └── ProfessionalTemplate.jsx
│   ├── services/            # Business logic
│   │   ├── invoiceService.js # Invoice CRUD operations
│   │   └── storageService.js # localStorage management
│   ├── config/              # Configuration
│   │   └── templates.js     # Template registry
│   ├── utils/               # Helper functions
│   │   └── helpers.js       # Formatting, grouping functions
│   ├── styles/
│   │   └── index.css        # Tailwind CSS + global styles
│   ├── App.jsx              # Main app component
│   └── main.jsx             # React entry point
├── public/
│   └── main.js              # Electron main process
├── index.html               # HTML template
├── package.json             # Dependencies and scripts
├── vite.config.js           # Vite configuration
├── tailwind.config.js       # Tailwind CSS configuration
├── postcss.config.js        # PostCSS configuration
├── README.md                # Project overview
└── DEVELOPMENT.md           # Development guide
```

## 📦 Available Scripts

| Command | Purpose |
|---------|---------|
| `npm run dev` | Start development with Vite + Electron |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run electron-dev` | Run Electron only |
| `npm run dist` | Build and package for distribution |

## 🎨 Features

✅ **Create Invoices** - Create new invoices with auto-generated invoice numbers
✅ **Edit Invoices** - Modify existing invoices
✅ **Delete Invoices** - Remove invoices from the system
✅ **Filter & Search** - Filter by customer name and status
✅ **Group Invoices** - Group by Customer or Status
✅ **Logo Upload** - Upload and store company logo
✅ **Multiple Templates** - Choose from different invoice templates
✅ **Status Tracking** - Track invoice status (Draft, Sent, Paid, Overdue)
✅ **Offline First** - All data stored locally with localStorage
✅ **Responsive Design** - Works on desktop and tablet screens

## 📋 Data Structure

Each invoice contains:
```javascript
{
  id: "1234567890",
  invoiceNumber: "INV-1234567890",
  customer: "Customer Name",
  amount: 1500.50,
  status: "draft" | "sent" | "paid" | "overdue",
  date: "2024-01-18",
  template: "default" | "minimal" | "professional"
}
```

## 🔧 Tech Stack

- **Frontend**: React 18
- **Desktop**: Electron 27
- **Build Tool**: Vite 5
- **Styling**: Tailwind CSS 3
- **Language**: JavaScript (ES6+)

## 📚 Key Concepts

### Modular Design
Each invoice template is a separate component, making it easy to add new templates monthly without affecting existing code.

### Service Layer
All business logic is in services (`invoiceService.js`), separating concerns from UI components.

### Component Isolation
Each component has a single responsibility, making the codebase maintainable and testable.

### Offline First
Uses localStorage for persistent data storage, allowing the app to work completely offline.

## 🎯 Next Steps

1. **Customize Company Info**: Add your company details to templates
2. **Add More Templates**: Create new invoice templates in `src/templates/`
3. **Enhance Filtering**: Add date range filters, amount filters
4. **Export Features**: Add PDF/CSV export functionality
5. **Email Integration**: Add email functionality for sending invoices

## 🐛 Troubleshooting

**App won't start?**
- Ensure Node.js version 14+ is installed
- Run `npm install` again
- Check if port 5173 is available

**Styles not showing?**
- Clear build cache: `rm -rf dist`
- Rebuild: `npm run build`

**Data not saving?**
- Check browser localStorage is enabled
- Check browser console for errors

## 📖 More Documentation

- See [DEVELOPMENT.md](./DEVELOPMENT.md) for detailed development guide
- See [README.md](./README.md) for project overview

## 💡 Tips

- Use browser DevTools (Ctrl+Shift+I in Electron) for debugging
- Check browser console for error messages
- Use React DevTools Profiler to identify performance issues
- Test templates by selecting different options when editing invoices

## 🚀 Ready to Build?

Start the development server:
```bash
npm run dev
```

Then navigate to the application and start creating invoices!

---

**Happy Invoice Generating! 🎉**
