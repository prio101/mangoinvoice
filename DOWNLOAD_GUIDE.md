# 📥 Download Button Guide

## Visual Overview

### Invoice Listing Page
```
┌─────────────────────────────────────────────────────────────────┐
│ Invoices                                                        │
├─────────────────────────────────────────────────────────────────┤
│ Invoice #  │ Customer      │ Date      │ Amount    │ Status    │
├─────────────────────────────────────────────────────────────────┤
│ INV-001    │ Acme Corp     │ 2024-01-18│ $1000.00  │ draft     │
│            │               │           │           │           │
│            │   [Edit] [⬇️] [Delete]      ← Actions Column       │
│            │                │                                   │
│            │    ┌──────────┴────────────┐                       │
│            │    │ Download as JSON     │ ← Dropdown Menu       │
│            │    │ Download as CSV      │                       │
│            │    │ Download as HTML     │                       │
│            │    │ Print Invoice        │                       │
│            │    └─────────────────────┘                       │
│            │                                                   │
└─────────────────────────────────────────────────────────────────┘
```

### Invoice Editor Page
```
┌─────────────────────────────────────────────────────────────────┐
│ [← Back to Home] [⬇️ Download Invoice]  ← Action Buttons       │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  Invoice Edit Form                                              │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │ Invoice Number: INV-001                                 │   │
│  │ Date: 2024-01-18                                        │   │
│  │ Customer: Acme Corp                                     │   │
│  │ Amount: $1000.00                                        │   │
│  │ Status: Draft                                           │   │
│  │ Template: Professional                                  │   │
│  │                                                         │   │
│  │ [Save Invoice] [Cancel]                                 │   │
│  └─────────────────────────────────────────────────────────┘   │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

---

## 🎯 How It Works

### Step 1: Click Download Button
**Listing Page:**
- Click ⬇️ button in the Actions column

**Editor Page:**
- Click "⬇️ Download Invoice" button at top

### Step 2: Select Format
A dropdown menu appears:
```
┌──────────────────────────┐
│ Download as JSON         │ ← Data backup format
│ Download as CSV          │ ← Spreadsheet format
│ Download as HTML         │ ← Printable document
│ Print Invoice            │ ← Direct to printer
└──────────────────────────┘
```

### Step 3: File Downloads or Print
- **JSON/CSV/HTML:** File downloads to your Downloads folder
- **Print:** Browser print dialog opens

---

## 📊 What Each Format Does

### 1️⃣ Download as JSON
```json
{
  "id": "1234567890",
  "invoiceNumber": "INV-001",
  "customer": "Acme Corp",
  "amount": 1000.00,
  "status": "draft",
  "date": "2024-01-18",
  "template": "professional"
}
```
**Best for:** Data backup, system integration

### 2️⃣ Download as CSV
```
Invoice Number,INV-001
Customer,Acme Corp
Amount,1000.00
Status,draft
Date,2024-01-18
```
**Best for:** Excel, Google Sheets, spreadsheets

### 3️⃣ Download as HTML
```html
<html>
  <body>
    <h1>INVOICE</h1>
    <p>#INV-001</p>
    <p>Bill To: Acme Corp</p>
    <p>Amount: $1000.00</p>
  </body>
</html>
```
**Best for:** Printing, email, professional documents

### 4️⃣ Print Invoice
- Opens native browser print dialog
- No file saved
- Can print to printer or PDF

---

## 🎨 Button Locations

### In Listing Table
```
Row Actions:
┌─────────────┬──────────────┬──────────┐
│ Edit Button │ Download ⬇️  │ Delete   │
│ (blue)      │ (green)      │ (red)    │
└─────────────┴──────────────┴──────────┘
```

### In Editor Page
```
Top Bar:
┌──────────────────┬─────────────────────┐
│ ← Back to Home   │ ⬇️ Download Invoice │
│ (gray button)    │ (green button)      │
└──────────────────┴─────────────────────┘
```

---

## 💾 Download File Names

Files are saved with meaningful names:

- JSON: `Invoice-INV-001.json`
- CSV: `Invoice-INV-001.csv`
- HTML: `Invoice-INV-001.html`

Example: If you have invoice #INV-001, the files will be:
- `Invoice-INV-001.json`
- `Invoice-INV-001.csv`
- `Invoice-INV-001.html`

---

## 🔄 Features

✅ **Multiple Formats** - JSON, CSV, HTML, Print
✅ **Listing Page** - Download from table with ⬇️ button
✅ **Editor Page** - Download while editing
✅ **Logo Included** - Company logo appears in HTML
✅ **Professional** - Formatted for business use
✅ **Easy to Use** - Simple dropdown menu
✅ **No Setup** - Works immediately

---

## 🎯 Use Cases

| Format | Use Case | Example |
|--------|----------|---------|
| JSON | Data backup, system integration | Store invoice data securely |
| CSV | Spreadsheet analysis | Open in Excel to analyze |
| HTML | Printing, emailing | Send professional doc to client |
| Print | Direct printing | Print to paper or PDF |

---

## ✨ Pro Tips

1. **Export All at Once**: Download each invoice you need in different formats
2. **Email HTML**: Download as HTML and email directly to clients
3. **Backup Data**: Download as JSON for complete backup
4. **Analysis**: Download as CSV for Excel analysis
5. **Printing**: Use Print option for quick hardcopy

---

## 🔧 Technical Details

**Service Used:** `src/services/downloadService.js`

**Methods Available:**
- `DownloadService.downloadJSON(invoice)`
- `DownloadService.downloadCSV(invoice)`
- `DownloadService.downloadHTML(invoice, logo)`
- `DownloadService.printInvoice(invoice, logo)`

**Components Updated:**
- `src/components/InvoiceListing.jsx`
- `src/pages/InvoiceEditor.jsx`

---

## ✅ Ready to Use

All download functionality is integrated and ready!

**Try it now:**
1. Create or open an invoice
2. Click the download button (⬇️)
3. Select your preferred format
4. File downloads or print dialog opens

Enjoy! 🎉

---

Generated: January 18, 2026
