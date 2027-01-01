export const EMAIL = 'hello@mindsers.it'

const CAL = 'https://cal.com/nathanael-cherrier'

export const BOOKING = {
  developer: `${CAL}/development`,
  trainer: `${CAL}/formation`,
  influencer: `${CAL}/influence-marketing`,
  mentor: `${CAL}/coaching`,
}

export type ServicePage = keyof typeof BOOKING

export const SERVICE_PAGES = ['developer', 'trainer', 'mentor', 'influencer'] as const
