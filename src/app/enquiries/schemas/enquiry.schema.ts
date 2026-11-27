import { Type } from '@sinclair/typebox';

const contactFields = {
  fullName: Type.String({ minLength: 2, maxLength: 150 }),
  email: Type.String({ format: 'email' }),
  phone: Type.String({ minLength: 7, maxLength: 40 }),
  country: Type.String({ minLength: 2, maxLength: 100 }),
  state: Type.Optional(Type.String({ maxLength: 100 })),
  organisationName: Type.String({ minLength: 2, maxLength: 200 }),
};

const privacyConsent = Type.Boolean({ const: true });

export const enquirySchema = {
  partner: Type.Object({
    ...contactFields,
    state: Type.String({ minLength: 2, maxLength: 100 }),
    website: Type.Optional(Type.String({ maxLength: 255 }),
    industry: Type.String(),
    organisationDescription: Type.String(),
    engagementType: Type.String(),
    partnershipDescription: Type.String(),
    objectives: Type.String(),
    contribution: Type.String(),
    targetAudience: Type.String(),
    timeline: Type.String(),
    additionalInformation: Type.Optional(Type.String()),
    privacyConsent,
  }),

  formalisation: Type.Object({
    ...contactFields,
    state: Type.String({ minLength: 2, maxLength: 100 }),
    businessIndustry: Type.String(),
    businessDescription: Type.String(),
    businessStructure: Type.String(),
    registrationStatus: Type.String(),
    assistanceRequired: Type.String(),
    numberOfOwners: Type.Integer({ minimum: 1 }),
    documentsAvailable: Type.String(),
    additionalInformation: Type.String(),
    privacyConsent,
  }),

  legal: Type.Object({
    ...contactFields,
    state: Type.String({ minLength: 2, maxLength: 100 }),
    businessIndustry: Type.String(),
    businessStructure: Type.String(),
    assistanceRequired: Type.String(),
    issueDescription: Type.String(),
    currentStatus: Type.String(),
    desiredOutcome: Type.String(),
    urgency: Type.String(),
    additionalInformation: Type.String(),
    privacyConsent,
  }),
};
