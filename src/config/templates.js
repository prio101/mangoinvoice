export const INVOICE_TEMPLATES = {
  default: {
    name: 'Default Template',
    description: 'Clean and professional invoice template',
    path: './DefaultTemplate.jsx',
  },
  minimal: {
    name: 'Minimal Template',
    description: 'Simple and minimalist invoice design',
    path: './MinimalTemplate.jsx',
  },
  professional: {
    name: 'Professional Template',
    description: 'Premium professional invoice template',
    path: './ProfessionalTemplate.jsx',
  },
};

export const INVOICE_STATUSES = ['draft', 'sent', 'paid', 'overdue'];

export const DEFAULT_INVOICE = {
  invoiceNumber: '',
  customer: '',
  status: 'draft',
  amount: 0,
  date: new Date().toISOString().split('T')[0],
  template: 'default',
};
