// Single source for the business hours (owner, 2026-12-30). Texts in pages must match.
const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

export const OPENING_HOURS = ['Mo-Sa 08:00-18:00'];

export const OPENING_HOURS_SPEC = [
  { '@type': 'OpeningHoursSpecification', dayOfWeek: DAYS, opens: '08:00', closes: '18:00' },
];
