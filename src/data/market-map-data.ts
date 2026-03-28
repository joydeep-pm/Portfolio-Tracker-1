import { CategorySection } from '@/types';

export const marketMapData: CategorySection[] = [
  {
    title: 'I. FINANCIAL BACKBONE',
    clusters: [
      {
        cluster: 'Public Sector Bank',
        count: 12,
        performance: { '1D': -3.4, '1W': -1.2, '1M': -15.3, '3M': -3.5, '6M': 2.3, '12M': 11.5, 'YTD': -7.1 }
      },
      {
        cluster: 'Exchanges & Platforms',
        count: 3,
        performance: { '1D': -3.0, '1W': -2.9, '1M': -1.5, '3M': -1.2, '6M': 19.5, '12M': 57.6, 'YTD': 1.3 }
      },
      {
        cluster: 'Private Sector Bank',
        count: 20,
        performance: { '1D': -1.9, '1W': -1.7, '1M': -12.1, '3M': -6.6, '6M': 6.2, '12M': 20.2, 'YTD': -8.3 }
      },
      {
        cluster: 'Life Insurance',
        count: 6,
        performance: { '1D': -1.3, '1W': -3.4, '1M': -14.1, '3M': -11.2, '6M': -4.2, '12M': 9.2, 'YTD': -11.9 }
      },
      {
        cluster: 'Asset Management',
        count: 7,
        performance: { '1D': -3.7, '1W': -2.6, '1M': -10.7, '3M': -8.4, '6M': -11.4, '12M': 6.1, 'YTD': -9.2 }
      },
      {
        cluster: 'Microfinance',
        count: 5,
        performance: { '1D': -4.3, '1W': -3.2, '1M': -15.6, '3M': -13.0, '6M': -15.4, '12M': 4.2, 'YTD': -11.7 }
      },
      {
        cluster: 'NBFC',
        count: 21,
        performance: { '1D': -3.8, '1W': -2.2, '1M': -12.9, '3M': -16.4, '6M': -12.0, '12M': 4.9, 'YTD': -17.9 }
      },
      {
        cluster: 'Housing Finance',
        count: 15,
        performance: { '1D': -1.5, '1W': 0.6, '1M': -7.1, '3M': -12.3, '6M': -14.5, '12M': -7.6, 'YTD': -12.8 }
      },
    ]
  },
  {
    title: 'II. INDUSTRIAL & DEFENSE ALPHA',
    clusters: [
      {
        cluster: 'Commercial Vehicles',
        count: 5,
        performance: { '1D': -3.9, '1W': -0.7, '1M': -14.2, '3M': -5.7, '6M': 3.0, '12M': 18.3, 'YTD': -9.3 }
      },
      {
        cluster: '2/3 Wheelers',
        count: 10,
        performance: { '1D': -0.7, '1W': 1.6, '1M': -4.7, '3M': -7.2, '6M': -9.7, '12M': 30.5, 'YTD': -11.9 }
      },
      {
        cluster: 'Tractors & Agri',
        count: 4,
        performance: { '1D': -4.2, '1W': -5.0, '1M': -18.2, '3M': -27.4, '6M': -27.9, '12M': -2.1, 'YTD': -31.0 }
      },
      {
        cluster: 'Passenger Cars',
        count: 6,
        performance: { '1D': -3.8, '1W': -2.5, '1M': -16.2, '3M': -13.7, '6M': -17.7, '12M': 25.4, 'YTD': -17.3 }
      },
      {
        cluster: 'Aerospace & Defense OEM',
        count: 21,
        performance: { '1D': -3.0, '1W': -3.9, '1M': -8.8, '3M': -8.2, '6M': -16.6, '12M': 24.9, 'YTD': -7.9 }
      },
      {
        cluster: 'Ship Building & Marine',
        count: 6,
        performance: { '1D': -4.6, '1W': -9.0, '1M': -9.1, '3M': 65.5, '6M': 284.1, '12M': 316.6, 'YTD': -12.4 }
      },
    ]
  },
  {
    title: 'AUTOMOTIVE COMPONENTS',
    clusters: [
      {
        cluster: 'Electronics & Systems',
        count: 5,
        performance: { '1D': -3.3, '1W': 0.6, '1M': -13.2, '3M': -18.6, '6M': -20.4, '12M': 8.5, 'YTD': -17.5 }
      },
      {
        cluster: 'Drivetrain & Axles',
        count: 3,
        performance: { '1D': -1.9, '1W': 0.9, '1M': -9.2, '3M': 4.7, '6M': 13.6, '12M': 10.0, 'YTD': 7.6 }
      },
      {
        cluster: 'Chassis & Metal Parts',
        count: 27,
        performance: { '1D': -1.2, '1W': -0.7, '1M': -5.9, '3M': -1.4, '6M': -4.4, '12M': 14.7, 'YTD': -3.4 }
      },
      {
        cluster: 'Tyres & Wheels',
        count: 15,
        performance: { '1D': -2.5, '1W': -2.2, '1M': -14.2, '3M': -17.5, '6M': -12.4, '12M': 9.5, 'YTD': -18.0 }
      },
    ]
  },
  {
    title: 'INFORMATION TECHNOLOGY',
    clusters: [
      {
        cluster: 'IT Services (Consulting)',
        count: 21,
        performance: { '1D': -2.2, '1W': -0.6, '1M': -7.3, '3M': -30.3, '6M': -28.2, '12M': -27.6, 'YTD': -27.8 }
      },
      {
        cluster: 'Enterprise Platforms',
        count: 29,
        performance: { '1D': -3.6, '1W': -5.5, '1M': -12.8, '3M': -23.9, '6M': -31.0, '12M': -15.1, 'YTD': -22.5 }
      },
      {
        cluster: 'Telecom Operators',
        count: 7,
        performance: { '1D': -3.6, '1W': -5.0, '1M': -14.9, '3M': -24.9, '6M': -23.0, '12M': -15.7, 'YTD': -24.8 }
      },
      {
        cluster: 'AI Infra & GPU Cloud',
        count: 2,
        performance: { '1D': -3.7, '1W': -4.4, '1M': -13.9, '3M': 0.5, '6M': -20.0, '12M': 53.8, 'YTD': 5.0 }
      },
    ]
  },
  {
    title: 'CHEMICALS & POLYMERS',
    clusters: [
      {
        cluster: 'Speciality Chemicals',
        count: 26,
        performance: { '1D': -2.9, '1W': -1.8, '1M': -7.1, '3M': -8.9, '6M': -15.0, '12M': -3.4, 'YTD': -8.4 }
      },
      {
        cluster: 'Alkali Chemicals',
        count: 20,
        performance: { '1D': -2.9, '1W': -1.6, '1M': -9.3, '3M': -18.7, '6M': -28.7, '12M': -22.2, 'YTD': -16.9 }
      },
      {
        cluster: 'Polymers',
        count: 9,
        performance: { '1D': -1.2, '1W': -2.6, '1M': -14.5, '3M': -23.8, '6M': -30.3, '12M': -19.2, 'YTD': -22.9 }
      },
      {
        cluster: 'Agro Chemicals',
        count: 20,
        performance: { '1D': -3.9, '1W': -3.8, '1M': -12.6, '3M': -27.8, '6M': -35.4, '12M': -22.0, 'YTD': -26.3 }
      },
    ]
  },
];
