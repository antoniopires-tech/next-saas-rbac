import { z } from 'zod'

import { organizationSchnema } from '../models/organization'

export const organizationSubject = z.tuple([
  z.union([
    z.literal('manage'),
    z.literal('update'),
    z.literal('delete'),
    z.literal('transfer_ownership'),
  ]),
  z.union([z.literal('Organization'), organizationSchnema]),
])

export type OrganizationrganizationSubject = z.infer<typeof organizationSubject>
