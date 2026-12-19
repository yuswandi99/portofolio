// =====================================================================
//  All portfolio content lives here. Edit this file to update the site.
// =====================================================================

export const profile = {
  name: 'Andi Yuswandi',
  firstName: 'Andi',
  title: 'Data Analyst | Data Science',
  roles: ['Data Analyst', 'Data Scientist', 'Machine Learning Practitioner', 'Forecasting Enthusiast'],
  location: 'Tangerang, Banten',
  email: 'andiyuswandi46@gmail.com',
  phone: '+62 858-1361-7029',
  whatsapp: 'https://wa.me/6285813617029',
  github: 'https://github.com/yuswandi99',
  linkedin: 'https://www.linkedin.com/in/andi-yuswandi-a9334a366/',
  cv: '/cv/Andi-Yuswandi-CV.pdf',
  summary:
    'Management graduate (GPA 3.68) transitioning into data, with 3+ years of warehouse inventory operations and hands-on experience in Python, SQL, and machine learning. Completed a data analyst internship building RFM-based donor segmentation and a Looker Studio dashboard. Portfolio covers EDA, hypothesis testing, classification, clustering, and time-series forecasting. BNSP-certified Associate Data Scientist, ready to turn operational understanding into data-driven business decisions.',
};

export const stats = [
  { value: 3, suffix: '+', label: 'Years in inventory operations' },
  { value: 185, suffix: 'K+', label: 'Transactions analyzed' },
  { value: 61871, suffix: '', label: 'Customers segmented', format: true },
  { value: 3.68, decimals: 2, label: 'GPA, Bachelor of Management' },
];

export const highlights = [
  {
    icon: 'Warehouse',
    title: 'Operations mindset',
    text: '3+ years keeping inventory data accurate at PT Gajah Tunggal Tbk — I know where real-world data comes from and how it breaks.',
  },
  {
    icon: 'Brain',
    title: 'Machine learning',
    text: 'Classification, clustering, and imbalance handling with Scikit-learn and imbalanced-learn, evaluated with the right metrics.',
  },
  {
    icon: 'LineChart',
    title: 'Forecasting & analytics',
    text: 'Time-series forecasting with SARIMA and ETS, plus EDA and hypothesis testing that lead to clear business actions.',
  },
  {
    icon: 'LayoutDashboard',
    title: 'Dashboards that get used',
    text: 'Interactive Google Looker Studio dashboards that help stakeholders find top customers and programs at a glance.',
  },
];

export const experience = [
  {
    role: 'Data Analyst Intern',
    company: 'Mizan Amanah x Digital Skola',
    period: 'Feb 2026 – Apr 2026',
    type: 'Internship',
    points: [
      'Performed RFM (Recency, Frequency, Monetary) analysis on 2020–2024 donation data using Python, including data cleaning and feature engineering, to segment donors.',
      'Built an interactive Google Looker Studio dashboard to identify top donors and the programs receiving the most donations.',
      'Delivered end-to-end analysis in a team and earned an excellent grade for initiative and analytical quality.',
    ],
    tags: ['Python', 'RFM', 'Looker Studio', 'Feature Engineering'],
  },
  {
    role: 'Warehouse Worker',
    company: 'PT Gajah Tunggal Tbk',
    period: 'Oct 2022 – Jul 2026',
    type: 'Full-time',
    points: [
      'Scanned and recorded ~1,800 tires per shift (tubeless and tube-type) using a PDT (Portable Data Terminal), keeping inventory data accurate.',
      'Cross-checked system records against physical stock to ensure recorded data matched actual inventory.',
      'Prepared daily activity and stock reports for supervisors to support fast team coordination.',
      'Handled bundling and racking to keep warehouse flow smooth for 3+ years.',
    ],
    tags: ['Data Accuracy', 'Inventory', 'Reporting'],
  },
];

export const projects = [
  {
    id: 'churn',
    title: 'Telco Customer Churn Prediction',
    category: 'Classification',
    tech: ['Python', 'Scikit-learn', 'imbalanced-learn'],
    summary:
      'Predicting which telecom customers are about to leave, so retention budget goes to the right people.',
    metrics: [
      { label: 'Recall', value: '0.80' },
      { label: 'ROC-AUC', value: '0.845' },
      { label: 'Customers', value: '7,043' },
    ],
    points: [
      'Built a churn model on 7,043 customers, comparing 3 algorithms across 4 imbalance-handling techniques (12 combinations).',
      'Random Forest captured 80% of churners (recall 0.80, ROC-AUC 0.845); top drivers were contract type and tenure.',
      'Recommended retention actions: annual-contract incentives and onboarding for new customers.',
    ],
    chart: {
      type: 'bars',
      title: 'Random Forest performance',
      note: 'Scale 0 – 1, higher is better',
      max: 1,
      items: [
        { label: 'Recall', value: 0.8, display: '0.80' },
        { label: 'ROC-AUC', value: 0.845, display: '0.845' },
      ],
    },
    github: 'https://github.com/yuswandi99/telco-churn-prediction',
  },
  {
    id: 'airline',
    title: 'Airline Customer Segmentation (LRFMC)',
    category: 'Clustering',
    tech: ['Python', 'K-Means', 'PCA'],
    summary:
      'Grouping frequent-flyer members by value and behavior to tailor loyalty, activation, and win-back strategies.',
    metrics: [
      { label: 'Members', value: '61,871' },
      { label: 'Segments', value: '5' },
      { label: 'Passive / at risk', value: '48%' },
    ],
    points: [
      'Segmented 61,871 frequent-flyer members into 5 segments using the LRFMC model, validated with Elbow and Silhouette methods.',
      'Found that 48% of members were passive or at risk, and designed a strategy per segment (loyalty rewards, activation, win-back).',
    ],
    chart: {
      type: 'donut',
      title: 'Share of members',
      value: 48,
      label: 'Passive or at risk',
      rest: 'Other segments',
    },
    github: 'https://github.com/yuswandi99/airline-customer-segmentation',
  },
  {
    id: 'ecommerce',
    title: 'E-commerce Sales Analysis & Forecasting',
    category: 'Forecasting',
    tech: ['Python', 'Statsmodels', 'SARIMA', 'ETS'],
    summary:
      'Finding growth levers in 185K+ transactions and forecasting the next 30 days of demand.',
    metrics: [
      { label: 'Transactions', value: '185K+' },
      { label: 'GMV', value: '$34.5M' },
      { label: 'MAPE', value: '13.0%' },
    ],
    points: [
      'Cleaned and analyzed 185K+ transactions ($34.5M GMV), uncovering cross-sell, bundling, and rush-hour opportunities.',
      'Built a 30-day transaction forecast; SARIMA cut error nearly in half vs a naive baseline (MAPE 24.3% to 13.0%).',
    ],
    chart: {
      type: 'bars',
      title: 'Forecast error (MAPE)',
      note: 'Lower is better',
      max: 30,
      items: [
        { label: 'Naive baseline', value: 24.3, display: '24.3%', muted: true },
        { label: 'SARIMA', value: 13.0, display: '13.0%' },
      ],
    },
    github: 'https://github.com/yuswandi99/ecommerce-sales-forecasting',
  },
  {
    id: 'donor-rfm',
    title: 'Donor RFM Segmentation & Dashboard',
    category: 'Analytics',
    tech: ['Python', 'RFM', 'Looker Studio'],
    summary:
      'Internship project at Mizan Amanah: segmenting donors and surfacing top donors and programs in a dashboard.',
    metrics: [
      { label: 'Data span', value: '2020–24' },
      { label: 'Method', value: 'RFM' },
      { label: 'Grade', value: 'Excellent' },
    ],
    points: [
      'Performed RFM analysis on 2020–2024 donation data using Python, including data cleaning and feature engineering.',
      'Built an interactive Google Looker Studio dashboard to identify top donors and the programs receiving the most donations.',
      'Delivered end-to-end in a team and earned an excellent grade for initiative and analytical quality.',
    ],
    chart: null,
    github: null,
    badge: 'Internship',
  },
];

export const skills = [
  {
    icon: 'Code2',
    title: 'Programming & Tools',
    items: [
      'Python',
      'Pandas',
      'NumPy',
      'Scikit-learn',
      'Statsmodels',
      'Matplotlib',
      'Seaborn',
      'SQL',
      'Google Looker Studio',
      'DBeaver',
      'Google Colab',
      'VS Code',
      'Git / GitHub',
      'Microsoft Office',
    ],
  },
  {
    icon: 'Sigma',
    title: 'Methods',
    items: [
      'EDA',
      'Hypothesis Testing',
      'Regression',
      'Classification',
      'Clustering',
      'Time Series Forecasting',
      'RFM Segmentation',
    ],
  },
  {
    icon: 'Users',
    title: 'Soft Skills',
    items: ['Analytical Thinking', 'Attention to Detail', 'Problem Solving', 'Communication', 'Teamwork'],
  },
  {
    icon: 'Languages',
    title: 'Languages',
    items: ['Indonesian (Native)', 'English (Intermediate, TOEIC 580)'],
  },
];

export const education = [
  {
    degree: 'Data Science & Machine Learning Bootcamp',
    school: 'Dibimbing.id',
    period: 'Jun 2026 – Feb 2027',
    details: [
      { label: 'Coursework', text: 'Python Programming, SQL, Machine Learning, Deep Learning, MLOps, Generative AI' },
    ],
    current: true,
  },
  {
    degree: 'Bachelor of Management (Finance)',
    school: 'Universitas Muhammadiyah Tangerang',
    period: 'Sep 2022 – Aug 2025',
    gpa: '3.68',
    details: [
      {
        label: 'Coursework',
        text: 'Business Statistics, Business Mathematics, Managerial Economics, Research Methodology, Financial Research',
      },
      { label: 'Thesis', text: 'Determinants of Indebtedness Propensity among Gen Z P2P Lending Users in Tangerang' },
    ],
  },
];

// `link` opens the credential; leave it empty to hide the button
export const certifications = [
  {
    title: 'BNSP Associate Data Scientist',
    issuer: 'BNSP',
    year: '2026',
    link: 'https://drive.google.com/file/d/1f20pIQw64aK0fmMSdbpwxxK4-hSmsSZ-/view?usp=sharing',
  },
  {
    title: 'Certificate of Graduation — Data Scientist',
    issuer: 'Digital Skola',
    year: '2026',
    link: 'https://drive.google.com/file/d/1eCxAjhQq_t0_3G6u2rKnaDDNPlnjBbXs/view?usp=sharing',
  },
  {
    title: 'Certificate of Internship Program',
    issuer: 'Mizan Amanah x Digital Skola',
    year: '2026',
    link: 'https://drive.google.com/file/d/1yCcIoSrDc2aYP0pk4JBr_K3cfM-8nvWm/view?usp=sharing',
  },
  {
    title: 'TOEIC — Score 580',
    issuer: 'ETS',
    year: '2025',
    link: 'https://drive.google.com/file/d/1P8SetMj-Pg2eWWgqhHOGyaw1CkierPl9/view?usp=sharing',
  },
];
