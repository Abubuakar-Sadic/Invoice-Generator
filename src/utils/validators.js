/* ── Formatters ── */
export function formatDate(dateStr) {
  if (!dateStr) return ''
  return new Date(dateStr).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })
}

export function formatCurrency(amount) {
  return '£ ' + Number(amount).toLocaleString('en-GB', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
}

/* ── ID generator ── */
export function generateId() {
  const L = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
  return L[Math.floor(Math.random() * 26)] + L[Math.floor(Math.random() * 26)] + String(Math.floor(Math.random() * 9000 + 1000))
}

/* ── Date helper ── */
export function addDays(dateStr, days) {
  const d = new Date(dateStr)
  d.setDate(d.getDate() + days)
  return d.toISOString().split('T')[0]
}

/* ── Empty form state ── */
export function emptyForm() {
  return {
    senderStreet: '', senderCity: '', senderPostCode: '', senderCountry: '',
    clientName: '', clientEmail: '',
    clientStreet: '', clientCity: '', clientPostCode: '', clientCountry: '',
    invoiceDate: new Date().toISOString().split('T')[0],
    paymentTerms: '30',
    description: '',
    items: [],
  }
}

/* ── Invoice → form ── */
export function invoiceToForm(invoice) {
  return {
    senderStreet:   invoice.senderAddress.street,
    senderCity:     invoice.senderAddress.city,
    senderPostCode: invoice.senderAddress.postCode,
    senderCountry:  invoice.senderAddress.country,
    clientName:     invoice.clientName,
    clientEmail:    invoice.clientEmail,
    clientStreet:   invoice.clientAddress.street,
    clientCity:     invoice.clientAddress.city,
    clientPostCode: invoice.clientAddress.postCode,
    clientCountry:  invoice.clientAddress.country,
    invoiceDate:    invoice.createdAt,
    paymentTerms:   String(invoice.paymentTerms),
    description:    invoice.description,
    items:          invoice.items.map(item => ({ ...item, _id: Math.random() })),
  }
}

/* ── Form → Invoice ── */
export function buildInvoice(formData, existingId, status) {
  const terms = Number(formData.paymentTerms)
  const items = formData.items.map(item => ({
    name:     item.name,
    quantity: Number(item.quantity),
    price:    Number(item.price),
    total:    Number(item.quantity) * Number(item.price),
  }))
  return {
    id:           existingId ?? generateId(),
    createdAt:    formData.invoiceDate,
    paymentDue:   addDays(formData.invoiceDate, terms),
    description:  formData.description,
    paymentTerms: terms,
    clientName:   formData.clientName,
    clientEmail:  formData.clientEmail,
    status,
    senderAddress: { street: formData.senderStreet, city: formData.senderCity, postCode: formData.senderPostCode, country: formData.senderCountry },
    clientAddress: { street: formData.clientStreet, city: formData.clientCity, postCode: formData.clientPostCode, country: formData.clientCountry },
    items,
    total: items.reduce((sum, item) => sum + item.total, 0),
  }
}

/* ── Validation ── */
export function validateForm(form) {
  const errors = {}
  if (!form.senderStreet.trim())   errors.senderStreet   = "can't be empty"
  if (!form.senderCity.trim())     errors.senderCity     = "can't be empty"
  if (!form.senderPostCode.trim()) errors.senderPostCode = "can't be empty"
  if (!form.senderCountry.trim())  errors.senderCountry  = "can't be empty"
  if (!form.clientName.trim())     errors.clientName     = "can't be empty"
  if (!form.clientEmail.trim()) {
    errors.clientEmail = "can't be empty"
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.clientEmail)) {
    errors.clientEmail = "invalid email"
  }
  if (!form.clientStreet.trim())   errors.clientStreet   = "can't be empty"
  if (!form.clientCity.trim())     errors.clientCity     = "can't be empty"
  if (!form.clientPostCode.trim()) errors.clientPostCode = "can't be empty"
  if (!form.clientCountry.trim())  errors.clientCountry  = "can't be empty"
  if (!form.description.trim())    errors.description    = "can't be empty"
  if (form.items.length === 0) {
    errors.items = 'An item must be added'
  } else {
    form.items.forEach((item, i) => {
      if (!item.name.trim())                              errors[`item_name_${i}`]  = 'required'
      if (!item.quantity || Number(item.quantity) <= 0)  errors[`item_qty_${i}`]   = 'invalid'
      if (item.price === '' || Number(item.price) < 0)   errors[`item_price_${i}`] = 'invalid'
    })
  }
  return errors
}
