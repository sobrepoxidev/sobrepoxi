// Single source for the business hours (owner, 2026-12-30): chat answers around the
// clock, workshop visits by appointment. Texts in pages must match.
const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

export const OPENING_HOURS = ['Mo-Su 00:00-23:59'];

export const OPENING_HOURS_SPEC = [
  { '@type': 'OpeningHoursSpecification', dayOfWeek: DAYS, opens: '00:00', closes: '23:59' },
];
