export interface Policy {
  id: number;
  name: string;
  type: string;
  premium: string;
  coverage: string;
  description: string;
}

export const POLICIES: Policy[] = [
  {
    id: 1,
    name: 'Health Shield',
    type: 'Health',
    premium: '$120/month',
    coverage: '$100,000',
    description: 'Comprehensive medical coverage for hospitalization and checkups.'
  },
  {
    id: 2,
    name: 'Auto Protect',
    type: 'Vehicle',
    premium: '$80/month',
    coverage: '$50,000',
    description: 'Covers accident damages, theft, and third-party liability.'
  },
  {
    id: 3,
    name: 'Term Life Plus',
    type: 'Life',
    premium: '$45/month',
    coverage: '$500,000',
    description: 'Long-term financial security for your family.'
  }
];