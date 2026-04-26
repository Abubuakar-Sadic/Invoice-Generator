const STORAGE_KEY = 'invoice_app_invoices_v1'

const SAMPLE_INVOICES = [
  {
    id: 'RT3080', createdAt: '2021-08-18', paymentDue: '2021-09-19',
    description: 'Re-branding', paymentTerms: 1,
    clientName: 'Jensen Huang', clientEmail: 'jensenh@mail.com', status: 'paid',
    senderAddress: { street: '19 Union Terrace', city: 'London', postCode: 'E1 3EZ', country: 'United Kingdom' },
    clientAddress: { street: '106 Kendell Street', city: 'Sharrington', postCode: 'NR24 5WQ', country: 'United Kingdom' },
    items: [{ name: 'Brand Guidelines', quantity: 1, price: 1800.90, total: 1800.90 }],
    total: 1800.90,
  },
  {
    id: 'XM9141', createdAt: '2021-08-21', paymentDue: '2021-09-20',
    description: 'Graphic Design', paymentTerms: 30,
    clientName: 'Alex Grim', clientEmail: 'alexgrim@mail.com', status: 'pending',
    senderAddress: { street: '19 Union Terrace', city: 'London', postCode: 'E1 3EZ', country: 'United Kingdom' },
    clientAddress: { street: '84 Church Way', city: 'Bradford', postCode: 'BD1 9PB', country: 'United Kingdom' },
    items: [
      { name: 'Banner Design', quantity: 1, price: 156.00, total: 156.00 },
      { name: 'Email Design',  quantity: 2, price: 200.00, total: 400.00 },
    ],
    total: 556.00,
  },
  {
    id: 'RG0314', createdAt: '2021-09-01', paymentDue: '2021-10-01',
    description: 'Website Redesign', paymentTerms: 7,
    clientName: 'John Morrison', clientEmail: 'jm@myco.com', status: 'paid',
    senderAddress: { street: '19 Union Terrace', city: 'London', postCode: 'E1 3EZ', country: 'United Kingdom' },
    clientAddress: { street: '79 Dover Road', city: 'Westhall', postCode: 'IP19 3PF', country: 'United Kingdom' },
    items: [{ name: 'Website Redesign', quantity: 1, price: 14002.33, total: 14002.33 }],
    total: 14002.33,
  },
  {
    id: 'RT2080', createdAt: '2021-09-10', paymentDue: '2021-10-12',
    description: 'Logo Concept', paymentTerms: 1,
    clientName: 'Alysa Werner', clientEmail: 'alysa@mail.com', status: 'pending',
    senderAddress: { street: '19 Union Terrace', city: 'London', postCode: 'E1 3EZ', country: 'United Kingdom' },
    clientAddress: { street: '63 Warwick Road', city: 'Carlisle', postCode: 'CA20 2TG', country: 'United Kingdom' },
    items: [{ name: 'Logo Concept', quantity: 1, price: 102.04, total: 102.04 }],
    total: 102.04,
  },
  {
    id: 'AA1449', createdAt: '2021-09-14', paymentDue: '2021-10-14',
    description: 'Re-branding', paymentTerms: 7,
    clientName: 'Mellisa Clarke', clientEmail: 'mellisa@mail.com', status: 'pending',
    senderAddress: { street: '19 Union Terrace', city: 'London', postCode: 'E1 3EZ', country: 'United Kingdom' },
    clientAddress: { street: '46 Abbey Row', city: 'Cambridge', postCode: 'CB5 6EG', country: 'United Kingdom' },
    items: [{ name: 'Brand Guidelines', quantity: 1, price: 4032.33, total: 4032.33 }],
    total: 4032.33,
  },
  {
    id: 'TY9141', createdAt: '2021-10-01', paymentDue: '2021-10-31',
    description: 'Logo Re-design', paymentTerms: 30,
    clientName: 'Thomas Wayne', clientEmail: 'thomas@mail.com', status: 'pending',
    senderAddress: { street: '19 Union Terrace', city: 'London', postCode: 'E1 3EZ', country: 'United Kingdom' },
    clientAddress: { street: '3 Merthyr Road', city: 'Pontypridd', postCode: 'CF37 3BY', country: 'United Kingdom' },
    items: [{ name: 'Logo Slideshow', quantity: 1, price: 6155.91, total: 6155.91 }],
    total: 6155.91,
  },
  {
    id: 'FV2353', createdAt: '2021-11-12', paymentDue: '2021-11-12',
    description: 'Logo Re-design', paymentTerms: 0,
    clientName: 'Anita Wainwright', clientEmail: 'anita@mail.com', status: 'draft',
    senderAddress: { street: '19 Union Terrace', city: 'London', postCode: 'E1 3EZ', country: 'United Kingdom' },
    clientAddress: { street: '', city: '', postCode: '', country: '' },
    items: [{ name: 'Logo Re-design', quantity: 1, price: 3102.04, total: 3102.04 }],
    total: 3102.04,
  },
]

export function loadInvoices() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : SAMPLE_INVOICES
  } catch {
    return SAMPLE_INVOICES
  }
}

export function saveInvoices(invoices) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(invoices))
  } catch (err) {
    console.error('Failed to save invoices:', err)
  }
}
