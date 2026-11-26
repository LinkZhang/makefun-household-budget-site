// NestEgg's built-in numbers: the sample family, and Singapore's own
// household spending figures with where they came from and when.
// Nothing here is fetched: every figure below is part of the site itself.
//
// Singapore figures come from the Singapore Department of Statistics,
// "Report on the Household Expenditure Survey 2023", published November
// 2024. The survey covered resident households from December 2022 to
// December 2023.

export const FAMILY = {
  name: 'The Tan household',
  detail: '2 adults + 1 child · 4-room HDB flat',
};

// Money coming in each month, in Singapore dollars.
export const PAYCHECKS = [
  { key: 'p1', what: 'Salaries (both adults)', dollars: 8200 },
  { key: 'p2', what: 'Freelance design work', dollars: 500 },
  { key: 'p3', what: 'Interest and other income', dollars: 200 },
];

// Money going out each month. `group` is one of the six buckets below.
export const OUTGOINGS = [
  { key: 'o1', group: 'home', what: 'Mortgage instalment', dollars: 1850 },
  { key: 'o2', group: 'home', what: 'Home insurance', dollars: 120 },
  { key: 'o3', group: 'food', what: 'Groceries (NTUC FairPrice)', dollars: 650 },
  { key: 'o4', group: 'food', what: 'Hawker centres and eating out', dollars: 520 },
  { key: 'o5', group: 'food', what: 'Coffee and snacks', dollars: 90 },
  { key: 'o6', group: 'travel', what: 'MRT and bus fares', dollars: 220 },
  { key: 'o7', group: 'travel', what: 'Petrol', dollars: 180 },
  { key: 'o8', group: 'travel', what: 'Car insurance and road tax', dollars: 160 },
  { key: 'o9', group: 'bills', what: 'Electricity and water', dollars: 180 },
  { key: 'o10', group: 'bills', what: 'Mobile and home internet', dollars: 130 },
  { key: 'o11', group: 'fun', what: 'Streaming subscriptions', dollars: 45 },
  { key: 'o12', group: 'fun', what: 'Gym membership', dollars: 95 },
  { key: 'o13', group: 'fun', what: 'Weekend outings', dollars: 180 },
  { key: 'o14', group: 'saving', what: 'Emergency fund', dollars: 800 },
  { key: 'o15', group: 'saving', what: 'Holiday fund', dollars: 300 },
  { key: 'o16', group: 'saving', what: 'Investments (SRS and ETFs)', dollars: 400 },
];

// The six buckets every outgoing belongs to, with a display colour and
// which side of the 50/30/20 rule it falls on.
export const BUCKETS = [
  { id: 'home', label: 'Housing', tint: '#16324f', rule: 'needs' },
  { id: 'food', label: 'Food', tint: '#e4572e', rule: 'needs' },
  { id: 'travel', label: 'Transport', tint: '#4a90a4', rule: 'needs' },
  { id: 'bills', label: 'Utilities', tint: '#7b5ea7', rule: 'needs' },
  { id: 'fun', label: 'Leisure', tint: '#f2a541', rule: 'wants' },
  { id: 'saving', label: 'Savings', tint: '#2a9d8f', rule: 'saving' },
];

// What the Tans are saving towards.
export const TARGETS = [
  {
    key: 't1', title: 'Emergency fund', aim: 18000, banked: 7200, perMonth: 800,
    why: 'Six months of essential spending, kept in a high-yield savings account.',
  },
  {
    key: 't2', title: 'Family trip to Japan', aim: 4500, banked: 1800, perMonth: 300,
    why: 'Flights, hotels and food for three, travelling in the June school holidays.',
  },
  {
    key: 't3', title: 'New living-room sofa', aim: 2400, banked: 600, perMonth: 200,
    why: 'The old one has survived two children and one very determined cat.',
  },
];

// Singapore averages, monthly, from the Household Expenditure Survey 2023.
// Dollar figures are averages per resident household; the shares are shares
// of total spending including imputed rent on owner-occupied homes.
export const SINGAPORE = {
  source: 'Singapore Department of Statistics, Report on the Household Expenditure Survey 2023',
  released: 'November 2024',
  surveyed: 'December 2022 – December 2023',
  spendPerMonth: 5931,
  spendWithRent: 7119,
  incomePerMonth: 15473,
  groups: [
    { name: 'Housing and housing-related', dollars: 2122, slice: 29.8, detail: 'Mortgage, rent, maintenance and related costs.' },
    { name: 'Food', dollars: 1422, slice: 20.0, detail: 'Eating out $966 and food at home $456.' },
    { name: 'Transport', dollars: 951, slice: 13.4, detail: 'Private road transport $678 of the $951.' },
    { name: 'Health', dollars: 474, slice: null, detail: 'Medical products, outpatient care and health insurance.' },
    { name: 'Education', dollars: 404, slice: null, detail: 'Private tuition averaged $104.80 a month.' },
    { name: 'Recreation, sport and culture', dollars: 335, slice: null, detail: 'Holidays, sports, hobbies and entertainment.' },
    { name: 'Information and communication', dollars: 270, slice: null, detail: 'Mobile, internet and related services.' },
  ],
  // Average monthly spending by income group, 2023.
  byIncome: [
    { band: 'Lowest 20% of households', dollars: 3233 },
    { band: '21st – 40th percentile', dollars: 4401 },
    { band: '41st – 60th percentile', dollars: 5916 },
    { band: '61st – 80th percentile', dollars: 6981 },
    { band: 'Highest 20% of households', dollars: 9125 },
  ],
  trend: 'Average monthly household spending rose from $5,163 in 2017/18 to $5,931 in 2023 (2.8% a year), while average monthly income rose from $12,661 to $15,473 (4.1% a year).',
};
