import { randomBytes } from 'crypto'
import { Static } from '@sinclair/typebox'
import Enquiry from '../models/enquiry.model'
import { enquirySchema } from '../schemas/enquiry.schema'

const escapeHtml = (value: string) =>
  value.replace(/[&<>"']/g, (char) => {
    const entities: Record<string, string> = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;',
    }

    return entities[char]
  })

export const createEnquiry = async (req: any, rep: any) => {
  const {
    type,
    fullName,
    email,
    phone,
    country,
    state,
    organisationName,
    details,
  } = req.body as Static<typeof enquirySchema>

  const reference = `THR-${Date.now()}-${randomBytes(3)
    .toString('hex')
    .toUpperCase()}`

  // Save the enquiry to the database first.
  const enquiry = await Enquiry.create({
    reference,
    type,
    fullName,
    email,
    phone,
    country,
    state,
    organisationName,
    details,
    status: 'new',
  })

  // Prepare the admin notification.
  const safeDetails = escapeHtml(
    JSON.stringify(details, null, 2)
  )

  try {
    await rep.sendMail({
      to: 'pedaf.dev@gmail.com',
      subject: `New THRIVE ${type} Enquiry`,
      body: `
        <h3>New Enquiry Received</h3>
        <p><strong>Reference:</strong> ${escapeHtml(reference)}</p>
        <p><strong>Type:</strong> ${escapeHtml(type)}</p>
        <p><strong>Name:</strong> ${escapeHtml(fullName)}</p>
        <p><strong>Email:</strong> ${escapeHtml(email)}</p>
        <p><strong>Phone:</strong> ${escapeHtml(phone)}</p>
        <p><strong>Country:</strong> ${escapeHtml(country)}</p>
        <p><strong>State:</strong> ${escapeHtml(state || 'Not provided')}</p>
        <p><strong>Organisation:</strong> ${escapeHtml(organisationName)}</p>
        <p><strong>Additional Details:</strong></p>
        <pre>${safeDetails}</pre>
      `,
    })
  } catch (error) {
    req.log.error(error, 'Enquiry notification email failed')
  }

  return rep.code(201).send({
    message: 'Your enquiry has been submitted successfully.',
    reference: enquiry.get('reference'),
  })
}
