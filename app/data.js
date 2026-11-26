// Hearth Ledger — the site's own data: spending categories, the sample
// household the screenshots show, and the Singapore reference figures.
// Reference figures are from the Singapore Department of Statistics,
// Report on the Household Expenditure Survey 2023 (November 2024), which
// surveyed resident households from December 2022 to December 2023.

export const CATEGORIES = [
  { id: 'housing', name: 'Housing', color: '#2e6b4f', kind: 'need' },
  { id: 'food', name: 'Food', color: '#d98e2b', kind: 'need' },
  { id: 'transport', name: 'Transport', color: '#3a6ea5', kind: 'need' },
  { id: 'utilities', name: 'Utilities', color: '#7a5ea8', kind: 'need' },
  { id: 'leisure', name: 'Leisure', color: '#c65d7b', kind: 'want' },
  { id: 'savings', name: 'Savings', color: '#4a9a7d', kind: 'save' },
];

export const categoryById = (id) => CATEGORIES.find((c) => c.id === id);

// The sample household shown on first load: the Tans, two working adults
// and one school-age child, in a four-room HDB flat.
export const SAMPLE = {
  household: 'The Tan household',
  members: '2 adults + 1 child · 4-room HDB flat',
  income: [
    { id: 'i1', label: 'Salaries (both adults)', amount: 8200 },
    { id: 'i2', label: 'Freelance design work', amount: 500 },
    { id: 'i3', label: 'Interest and other income', amount: 200 },
  ],
  expenses: [
    { id: 'e1', category: 'housing', label: 'Mortgage instalment', amount: 1850 },
    { id: 'e2', category: 'housing', label: 'Home insurance', amount: 120 },
    { id: 'e3', category: 'food', label: 'Groceries (NTUC FairPrice)', amount: 650 },
    { id: 'e4', category: 'food', label: 'Hawker centres and eating out', amount: 520 },
    { id: 'e5', category: 'food', label: 'Coffee and snacks', amount: 90 },
    { id: 'e6', category: 'transport', label: 'MRT and bus fares', amount: 220 },
    { id: 'e7', category: 'transport', label: 'Petrol', amount: 180 },
    { id: 'e8', category: 'transport', label: 'Car insurance and road tax', amount: 160 },
    { id: 'e9', category: 'utilities', label: 'Electricity and water', amount: 180 },
    { id: 'e10', category: 'utilities', label: 'Mobile and home internet', amount: 130 },
    { id: 'e11', category: 'leisure', label: 'Streaming subscriptions', amount: 45 },
    { id: 'e12', category: 'leisure', label: 'Gym membership', amount: 95 },
    { id: 'e13', category: 'leisure', label: 'Weekend outings', amount: 180 },
    { id: 'e14', category: 'savings', label: 'Emergency fund', amount: 800 },
    { id: 'e15', category: 'savings', label: 'Holiday fund', amount: 300 },
    { id: 'e16', category: 'savings', label: 'Investments (SRS and ETFs)', amount: 400 },
  ],
  goals: [
    { id: 'g1', name: 'Emergency fund', target: 18000, saved: 7200, monthly: 800, note: 'Six months of essential spending, kept in a high-yield savings account.' },
    { id: 'g2', name: 'Family trip to Japan', target: 4500, saved: 1800, monthly: 300, note: 'Flights, hotels and food for three, travelling in the June school holidays.' },
    { id: 'g3', name: 'New living-room sofa', target: 2400, saved: 600, monthly: 200, note: 'The old one has survived two children and one very determined cat.' },
  ],
};

// Singapore averages, monthly, from the Household Expenditure Survey 2023.
// Dollar figures are the survey's averages per resident household; the
// shares are shares of total expenditure including imputed rental of
// owner-occupied accommodation ($7,119 a month).
export const SINGAPORE_AVERAGES = {
  source: 'Singapore Department of Statistics, Report on the Household Expenditure Survey 2023',
  published: 'November 2024',
  surveyPeriod: 'December 2022 – December 2023',
  totalPerMonth: 5931,
  totalWithImputedRent: 7119,
  incomePerMonth: 15473,
  categories: [
    { name: 'Housing and housing-related', amount: 2122, share: 29.8, note: 'Mortgage, rent, maintenance and related costs.' },
    { name: 'Food', amount: 1422, share: 20.0, note: 'Eating out $966 and food at home $456.' },
    { name: 'Transport', amount: 951, share: 13.4, note: 'Private road transport $678 of the $951.' },
    { name: 'Health', amount: 474, share: null, note: 'Medical products, outpatient care and health insurance.' },
    { name: 'Education', amount: 404, share: null, note: 'Private tuition averaged $104.80 a month.' },
    { name: 'Recreation, sport and culture', amount: 335, share: null, note: 'Holidays, sports, hobbies and entertainment.' },
    { name: 'Information and communication', amount: 270, share: null, note: 'Mobile, internet and related services.' },
  ],
  // Average monthly expenditure by income quintile, 2023.
  quintiles: [
    { label: 'Lowest 20% of households', amount: 3233 },
    { label: '21st – 40th percentile', amount: 4401 },
    { label: '41st – 60th percentile', amount: 5916 },
    { label: '61st – 80th percentile', amount: 6981 },
    { label: 'Highest 20% of households', amount: 9125 },
  ],
  growthNote: 'Average monthly household spending rose from $5,163 in 2017/18 to $5,931 in 2023 (2.8% a year), while average monthly income rose from $12,661 to $15,473 (4.1% a year).',
};
