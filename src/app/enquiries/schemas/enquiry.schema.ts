import { Type } from '@sinclair/typebox'

export const enquirySchema = Type.Object({
  type: Type.Union([
    Type.Literal('partnership'),
    Type.Literal('formalisation'),
    Type.Literal('legal_support'),
  ]),

  fullName: Type.String({ minLength: 2, maxLength: 150 }),
  email: Type.String({ format: 'email', maxLength: 255 }),
  phone: Type.String({ minLength: 5, maxLength: 40 }),

  country: Type.String({ minLength: 2, maxLength: 100 }),
  state: Type.Optional(Type.String({ maxLength: 100 })),

  organisationName: Type.String({ minLength: 2, maxLength: 200 }),

  details: Type.Record(Type.String(), Type.Any()),
})
