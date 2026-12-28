export const association = {
  name: 'Les enfants de la différence de Soignies',
  shortName: 'Les EDS',
  foundingYear: '2005',
  email: 'contact.edsoignies@gmail.com',
  /** Named on the privacy page only. */
  privacyContact: {
    name: 'Benoit Vander Stappen',
    email: 'benoit@frites.dev',
  },
  facebook: 'https://www.facebook.com/EdSoignies/',
  /** `public/images/qr-don.png` encodes this IBAN: regenerate it if the account changes. */
  iban: 'BE24 0689 5135 7738',
  address: {
    street: 'Chemin du Perlonjour 91',
    postalCode: '7060',
    city: 'Soignies',
  },
} as const
