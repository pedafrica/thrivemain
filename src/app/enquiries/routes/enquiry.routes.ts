import { FastifyInstance } from 'fastify'
import { getSchema } from '../../../utils/schema.utils'
import { createEnquiry } from '../controllers/enquiry.controller'
import { enquirySchema } from '../schemas/enquiry.schema'

export default async function (fastify: FastifyInstance) {
  fastify.post(
    '/',
    {
      schema: getSchema('2xx', 'one', {
        body: enquirySchema,
      }),
    },
    createEnquiry
  )
}
