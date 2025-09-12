export interface Accreditation {
  id: string;
  name: string;
  logo: string;
  description: string;
  certificationNumber?: string;
}

export const accreditations: Accreditation[] = [
  {
    id: 'nla',
    name: 'National Limousine Association',
    logo: 'https://images.pexels.com/photos/6801648/pexels-photo-6801648.jpeg?auto=compress&cs=tinysrgb&w=200&h=100&fit=crop',
    description: 'Certified member of the National Limousine Association',
    certificationNumber: 'NLA-2024-ATL-001'
  },
  {
    id: 'dot',
    name: 'Department of Transportation',
    logo: '/headquarts-of-u-s-department-of-transportation-washington-dc-photo.jpeg',
    description: 'DOT Certified Commercial Transportation',
    certificationNumber: 'DOT-US-2024-5567'
  },
  {
    id: 'puc',
    name: 'Public Utilities Commission',
    logo: 'https://images.pexels.com/photos/5668473/pexels-photo-5668473.jpeg?auto=compress&cs=tinysrgb&w=200&h=100&fit=crop',
    description: 'Licensed Transportation Provider'
  },
  {
    id: 'insurance',
    name: 'Commercial Insurance Certified',
    logo: 'https://images.pexels.com/photos/4386321/pexels-photo-4386321.jpeg?auto=compress&cs=tinysrgb&w=200&h=100&fit=crop',
    description: '$2M Liability Insurance Coverage'
  }
];

export const industryPartners = [
  {
    name: 'Marriott Hotels',
    logo: 'https://images.pexels.com/photos/258154/pexels-photo-258154.jpeg?auto=compress&cs=tinysrgb&w=150&h=75&fit=crop'
  },
  {
    name: 'Hilton Worldwide',
    logo: 'https://images.pexels.com/photos/271639/pexels-photo-271639.jpeg?auto=compress&cs=tinysrgb&w=150&h=75&fit=crop'
  },
  {
    name: 'American Airlines',
    logo: 'https://images.pexels.com/photos/2026324/pexels-photo-2026324.jpeg?auto=compress&cs=tinysrgb&w=150&h=75&fit=crop'
  },
  {
    name: 'Delta Air Lines',
    logo: 'https://images.pexels.com/photos/2026324/pexels-photo-2026324.jpeg?auto=compress&cs=tinysrgb&w=150&h=75&fit=crop'
  }
];