export type ComplianceRegion = 'US' | 'CA' | 'EU' | 'UK' | 'DEFAULT'

export function getComplianceFooter(
  region: ComplianceRegion | string,
  unsubscribeUrl: string
): string {
  const normalized = region.toUpperCase()

  switch (normalized) {
    case 'US':
      // CAN-SPAM Act compliance
      return [
        '---',
        'This email was sent by JobReach AI on behalf of the sender.',
        'If you no longer wish to receive these emails, you can unsubscribe here:',
        unsubscribeUrl,
        'Our mailing address: JobReach AI, PO Box 0000, Wilmington, DE 19801, USA.',
      ].join('\n')

    case 'CA':
      // CASL compliance
      return [
        '---',
        'You are receiving this email because of a potential professional connection.',
        'If you wish to opt out of future communications, please visit:',
        unsubscribeUrl,
        'You may also reply to this email with "UNSUBSCRIBE" to be removed.',
      ].join('\n')

    case 'EU':
    case 'UK':
      // GDPR compliance
      return [
        '---',
        'This message was sent under the legal basis of legitimate interest for professional networking.',
        'You have the right to opt out of future communications and request deletion of your data.',
        `To unsubscribe or request data deletion, visit: ${unsubscribeUrl}`,
        'Your data is processed in accordance with our Privacy Policy.',
      ].join('\n')

    default:
      // Generic unsubscribe for all other regions
      return [
        '---',
        'If you do not wish to receive further emails, you can unsubscribe here:',
        unsubscribeUrl,
      ].join('\n')
  }
}

/**
 * Detect the compliance region from a location string.
 */
export function detectComplianceRegion(location: string): ComplianceRegion {
  const loc = location.toLowerCase()

  // US detection
  const usStates = [
    'united states', 'usa', 'u.s.a', 'u.s.',
    'california', 'new york', 'texas', 'florida', 'illinois',
    'washington', 'massachusetts', 'colorado', 'georgia', 'virginia',
  ]
  if (usStates.some((s) => loc.includes(s))) return 'US'

  // Canada detection
  const caTerms = ['canada', 'toronto', 'vancouver', 'montreal', 'ottawa', 'calgary', 'alberta', 'ontario', 'quebec', 'british columbia']
  if (caTerms.some((s) => loc.includes(s))) return 'CA'

  // UK detection
  const ukTerms = ['united kingdom', 'uk', 'england', 'scotland', 'wales', 'london', 'manchester', 'birmingham', 'edinburgh']
  if (ukTerms.some((s) => loc.includes(s))) return 'UK'

  // EU detection
  const euCountries = [
    'germany', 'france', 'spain', 'italy', 'netherlands', 'belgium',
    'sweden', 'denmark', 'finland', 'norway', 'austria', 'ireland',
    'portugal', 'poland', 'czech', 'romania', 'hungary', 'greece',
    'berlin', 'paris', 'madrid', 'amsterdam', 'dublin', 'munich',
    'stockholm', 'copenhagen', 'helsinki', 'vienna', 'brussels', 'lisbon',
  ]
  if (euCountries.some((s) => loc.includes(s))) return 'EU'

  return 'DEFAULT'
}
