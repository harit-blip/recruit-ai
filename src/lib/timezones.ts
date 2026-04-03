/**
 * Maps common location strings to IANA timezone identifiers.
 * Used for scheduling emails at appropriate local times.
 */

const LOCATION_TIMEZONE_MAP: Record<string, string> = {
  // US
  'new york': 'America/New_York',
  'boston': 'America/New_York',
  'philadelphia': 'America/New_York',
  'washington': 'America/New_York',
  'miami': 'America/New_York',
  'atlanta': 'America/New_York',
  'charlotte': 'America/New_York',
  'chicago': 'America/Chicago',
  'houston': 'America/Chicago',
  'dallas': 'America/Chicago',
  'austin': 'America/Chicago',
  'minneapolis': 'America/Chicago',
  'denver': 'America/Denver',
  'salt lake city': 'America/Denver',
  'phoenix': 'America/Phoenix',
  'los angeles': 'America/Los_Angeles',
  'san francisco': 'America/Los_Angeles',
  'san jose': 'America/Los_Angeles',
  'seattle': 'America/Los_Angeles',
  'portland': 'America/Los_Angeles',
  'san diego': 'America/Los_Angeles',
  'anchorage': 'America/Anchorage',
  'honolulu': 'Pacific/Honolulu',

  // Canada
  'toronto': 'America/Toronto',
  'montreal': 'America/Montreal',
  'ottawa': 'America/Toronto',
  'vancouver': 'America/Vancouver',
  'calgary': 'America/Edmonton',
  'edmonton': 'America/Edmonton',
  'winnipeg': 'America/Winnipeg',
  'halifax': 'America/Halifax',

  // UK
  'london': 'Europe/London',
  'manchester': 'Europe/London',
  'birmingham': 'Europe/London',
  'edinburgh': 'Europe/London',
  'glasgow': 'Europe/London',

  // Europe
  'paris': 'Europe/Paris',
  'berlin': 'Europe/Berlin',
  'munich': 'Europe/Berlin',
  'frankfurt': 'Europe/Berlin',
  'hamburg': 'Europe/Berlin',
  'amsterdam': 'Europe/Amsterdam',
  'brussels': 'Europe/Brussels',
  'madrid': 'Europe/Madrid',
  'barcelona': 'Europe/Madrid',
  'rome': 'Europe/Rome',
  'milan': 'Europe/Rome',
  'vienna': 'Europe/Vienna',
  'zurich': 'Europe/Zurich',
  'geneva': 'Europe/Zurich',
  'stockholm': 'Europe/Stockholm',
  'copenhagen': 'Europe/Copenhagen',
  'oslo': 'Europe/Oslo',
  'helsinki': 'Europe/Helsinki',
  'dublin': 'Europe/Dublin',
  'lisbon': 'Europe/Lisbon',
  'warsaw': 'Europe/Warsaw',
  'prague': 'Europe/Prague',
  'budapest': 'Europe/Budapest',
  'bucharest': 'Europe/Bucharest',
  'athens': 'Europe/Athens',

  // Asia-Pacific
  'tokyo': 'Asia/Tokyo',
  'osaka': 'Asia/Tokyo',
  'seoul': 'Asia/Seoul',
  'shanghai': 'Asia/Shanghai',
  'beijing': 'Asia/Shanghai',
  'shenzhen': 'Asia/Shanghai',
  'hong kong': 'Asia/Hong_Kong',
  'singapore': 'Asia/Singapore',
  'mumbai': 'Asia/Kolkata',
  'bangalore': 'Asia/Kolkata',
  'delhi': 'Asia/Kolkata',
  'hyderabad': 'Asia/Kolkata',
  'dubai': 'Asia/Dubai',
  'abu dhabi': 'Asia/Dubai',
  'tel aviv': 'Asia/Jerusalem',
  'sydney': 'Australia/Sydney',
  'melbourne': 'Australia/Melbourne',
  'brisbane': 'Australia/Brisbane',
  'perth': 'Australia/Perth',
  'auckland': 'Pacific/Auckland',

  // Latin America
  'mexico city': 'America/Mexico_City',
  'sao paulo': 'America/Sao_Paulo',
  'buenos aires': 'America/Argentina/Buenos_Aires',
  'bogota': 'America/Bogota',
  'lima': 'America/Lima',
  'santiago': 'America/Santiago',
}

/**
 * Resolve an IANA timezone from a free-form location string.
 * Returns the matched timezone or the provided fallback (defaults to UTC).
 */
export function getTimezone(
  location: string,
  fallback: string = 'UTC'
): string {
  const normalized = location.toLowerCase().trim()

  // Direct match
  if (LOCATION_TIMEZONE_MAP[normalized]) {
    return LOCATION_TIMEZONE_MAP[normalized]
  }

  // Partial match - check if any key is contained in the location string
  for (const [key, tz] of Object.entries(LOCATION_TIMEZONE_MAP)) {
    if (normalized.includes(key)) {
      return tz
    }
  }

  return fallback
}

/**
 * Get the current local time in a given timezone.
 */
export function getLocalTime(timezone: string): Date {
  const now = new Date()
  const localeString = now.toLocaleString('en-US', { timeZone: timezone })
  return new Date(localeString)
}

/**
 * Check whether the current time in a timezone falls within business hours (9 AM - 5 PM, Mon-Fri).
 */
export function isBusinessHours(timezone: string): boolean {
  const local = getLocalTime(timezone)
  const day = local.getDay()
  const hour = local.getHours()

  // Monday (1) through Friday (5), 9:00 - 17:00
  return day >= 1 && day <= 5 && hour >= 9 && hour < 17
}
