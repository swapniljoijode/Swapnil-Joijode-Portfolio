/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {
  Profile,
  WorkHistoryItem,
  SkillCategoryItem,
  ProjectItem,
  EducationItem,
  CertificationItem,
  QuickStat,
  FlowStage,
} from './types';

export const PROFILE: Profile = {
  name: 'Swapnil Sanjay Joijode',
  title: 'Data & Analytics Engineer',
  location: 'Mumbai, India',
  availability: 'Based in Mumbai · Open to roles in India, Dubai, Netherlands, USA, UK & Scotland',
  openTo: ['India', 'Dubai', 'Netherlands', 'USA', 'UK', 'Scotland'],
  email: 'swapniljoijode22@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/swapniljoijode22',
  linkedinLabel: 'linkedin.com/in/swapniljoijode22',
  githubUrl: 'https://github.com/swapniljoijode',
  githubLabel: 'github.com/swapniljoijode',
  resumeFile: '/Swapnil-Joijode-Resume.pdf',
  tagline: 'Turning unreliable pipelines into governed platforms teams can trust.',
  summary:
    'Data and Analytics Engineer with 4 years of experience building governed ELT pipelines, dimensional models and analytics-ready data products on Snowflake, Databricks and Microsoft Fabric across AWS and Azure. Builds dbt transformation layers, automated data quality controls and Git-based CI/CD releases, and delivers trusted semantic layers to Power BI and Tableau. Processes 2-3M+ records monthly, cut reconciliation defects from 70 to fewer than 15 per cycle and reduced source-to-curated latency from 24 hours to 20 minutes.',
};

export const QUICK_STATS: QuickStat[] = [
  { label: 'Years in Data Engineering', value: '4' },
  { label: 'Records processed monthly', value: '2-3M+' },
  { label: 'Governed KPIs delivered', value: '50+' },
];

// Real architecture: how the tools actually connect end to end.
export const PIPELINE_FLOW: FlowStage[] = [
  { id: 'flow-1', label: 'Ingestion', detail: 'SQL Server · AWS S3 · REST APIs · CDC', iconName: 'Cloud' },
  { id: 'flow-2', label: 'Orchestration', detail: 'Airflow DAGs · Azure Data Factory · AWS Lambda', iconName: 'Workflow' },
  { id: 'flow-3', label: 'Processing', detail: 'Spark · Python · MERGE upserts', iconName: 'Code' },
  { id: 'flow-4', label: 'Transform & Lakehouse', detail: 'dbt · Snowflake · Databricks · Microsoft Fabric', iconName: 'Database' },
  { id: 'flow-5', label: 'Semantic Layer', detail: 'Medallion · star schemas · governed metrics', iconName: 'Layers' },
  { id: 'flow-6', label: 'Consumption', detail: 'Power BI · Tableau', iconName: 'BarChart' },
];

export const WORK_HISTORY: WorkHistoryItem[] = [
  {
    id: 'exp-1',
    title: 'Data & Analytics Engineer',
    company: 'Kalven Group LLC',
    location: 'United States',
    period: 'Dec 2025 – Present',
    highlights: [
      'Designed and maintained scalable ELT pipelines on Snowflake, Databricks and AWS orchestrated with Airflow, processing 2-3M logistics records monthly and reducing reconciliation defects from 70 to fewer than 15 per cycle.',
      'Migrated 80+ SQL Server tables of 8-20M records each into a governed Microsoft Fabric lakehouse using medallion architecture, consolidating 3 platforms into one analytics environment.',
      'Reduced source-to-curated latency from 24 hours to 20 minutes across 11 high-volume tables by replacing truncate-and-reload processing with CDC using Delta Change Data Feed and MERGE-based upserts.',
      'Developed reusable dbt models and star-schema dimensional tables supporting 50+ KPI definitions across logistics and finance, giving analytics and downstream consumers one governed source of truth.',
      'Cut query runtime on the primary fact table from 14 minutes to 95 seconds by redesigning physical layout with liquid clustering on dominant filter predicates and partition pruning.',
      'Reduced reconciliation breaks between source and curated layers from 22 to 3 per cycle with sequence-number and watermark validation for out-of-order and missing change events.',
      'Automated data quality checks, schema tests and freshness monitoring with dbt, SQL and Python, reducing manual QA effort from 6-7 hours to 2-3 hours per cycle.',
      'Reduced time to certify a new dataset from 3 weeks to 4 days with a silver-to-gold promotion gate requiring lineage, a named owner, quality tests and a retention policy, reaching 100% metadata completeness across 140 curated tables enforced in CI.',
    ],
    tags: ['SNOWFLAKE', 'DATABRICKS', 'MICROSOFT FABRIC', 'AIRFLOW', 'DBT', 'AWS'],
    isPresent: true,
  },
  {
    id: 'exp-2',
    title: 'BI Engineer',
    company: 'Vision Group Retail Inc.',
    location: 'United States',
    period: 'Aug 2024 – Nov 2025',
    highlights: [
      'Redesigned Snowflake dimensional models and Power BI semantic models, reducing model size from 10 GB to 1 GB and refresh time from 10 to 2 minutes across 500K+ records.',
      'Built dbt transformation workflows, Python ETL pipelines in Azure Data Factory and curated data marts supporting merchandising and supply chain analytics.',
      'Automated validation across 500K+ records per cycle using SQL and Python in Microsoft Fabric Dataflows Gen2, reducing source discrepancies from thousands to single-digit mismatches.',
      'Standardised 50+ business metrics into governed reporting datasets and automated CI/CD workflows in Git, eliminating 12+ manual reporting processes per quarter.',
      'Rebuilt a fragmented reporting pipeline spanning 4 cross-functional teams in under 2 weeks from diagnosis to deployment, removing manual handoffs that consumed 60+ hours per week.',
    ],
    tags: ['SNOWFLAKE', 'DBT', 'POWER BI', 'AZURE DATA FACTORY', 'FABRIC'],
  },
  {
    id: 'exp-3',
    title: 'Data Analyst',
    company: 'TekSolve IT Solutions Inc.',
    location: 'United States',
    period: 'Aug 2023 – Dec 2023',
    highlights: [
      'Designed automated SQL and Python validation frameworks across 50K+ monthly HR and payroll records, reducing report error rates from 0.58% to 0.18%.',
      'Built star-schema data models and reporting solutions for HR and finance stakeholders, reducing dashboard rebuild requests by 40%.',
      'Developed SQL data quality checks that surfaced discrepancies 3-5 days earlier than manual reviews, improving monthly reporting delivery.',
    ],
    tags: ['SQL', 'PYTHON', 'STAR SCHEMA', 'DATA QUALITY'],
  },
  {
    id: 'exp-4',
    title: 'Senior Business Analyst',
    company: 'Quantum Phinance Consulting Pvt. Ltd.',
    location: 'India',
    period: 'Jan 2021 – Dec 2021',
    highlights: [
      'Developed automated reporting workflows and KPI-driven analytics across approximately 100 financial assets, improving decision-making efficiency by 30%.',
      'Performed quality assurance checks and resolved reporting discrepancies, reducing rebuild effort by 25% while maintaining reporting accuracy.',
    ],
    tags: ['REPORTING', 'KPI ANALYTICS', 'QA', 'FINANCE'],
  },
  {
    id: 'exp-5',
    title: 'Business Analyst',
    company: 'Quantum Phinance Consulting Pvt. Ltd.',
    location: 'India',
    period: 'Jan 2020 – Dec 2020',
    highlights: [
      'Streamlined reporting processes, documentation and data validation across 20+ BRDs, FRDs and SOPs, reducing clarification cycles from 4-5 requests to fewer than 2.',
    ],
    tags: ['REQUIREMENTS', 'DOCUMENTATION', 'DATA VALIDATION'],
  },
];

export const SKILL_CATEGORIES: SkillCategoryItem[] = [
  {
    id: 'skill-1',
    categoryName: 'CLOUD DATA PLATFORMS',
    iconName: 'Cloud',
    skills: ['Snowflake', 'Databricks', 'Microsoft Fabric Lakehouse', 'Fabric Dataflows Gen2', 'AWS (S3, Lambda)', 'Azure Data Factory'],
  },
  {
    id: 'skill-2',
    categoryName: 'DATA ENGINEERING',
    iconName: 'Workflow',
    skills: ['ELT / ETL Pipelines', 'dbt', 'Apache Airflow', 'Apache Spark', 'CDC (Delta Change Data Feed)', 'MERGE Upserts', 'Medallion Architecture', 'Data Lakehouse'],
  },
  {
    id: 'skill-3',
    categoryName: 'DATA MODELLING',
    iconName: 'Layers',
    skills: ['Dimensional Modelling', 'Star & Snowflake Schemas', 'Data Marts', 'Semantic Layers', 'Warehouse Tables', 'Query Performance Tuning'],
  },
  {
    id: 'skill-4',
    categoryName: 'LANGUAGES',
    iconName: 'Code',
    skills: ['SQL', 'Snowflake SQL', 'Databricks SQL', 'Python', 'Pandas', 'REST APIs'],
  },
  {
    id: 'skill-5',
    categoryName: 'BI & VISUALISATION',
    iconName: 'BarChart',
    skills: ['Power BI (DAX, Power Query)', 'Semantic Models', 'Incremental Refresh', 'Row-Level Security', 'Tableau', 'KPI Frameworks'],
  },
  {
    id: 'skill-6',
    categoryName: 'VERSION CONTROL & DEVOPS',
    iconName: 'GitBranch',
    skills: ['Git', 'GitHub', 'GitLab CI/CD', 'CI/CD Workflows', 'Code Review', 'Technical Documentation'],
  },
  {
    id: 'skill-7',
    categoryName: 'DATA QUALITY & GOVERNANCE',
    iconName: 'ShieldCheck',
    skills: ['Data Validation', 'Schema Testing', 'Freshness & SLA Monitoring', 'Lineage Documentation', 'Metadata Management', 'RBAC & Audit Controls'],
  },
  {
    id: 'skill-8',
    categoryName: 'AI & ML DATA ENABLEMENT',
    iconName: 'Database',
    skills: ['ML-ready Datasets', 'Feature Tables', 'Synthetic Data Generation', 'AI-assisted Dev (Claude Code, Cursor)'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'proj-1',
    name: 'Valorant Game Data Pipeline',
    context: 'Individual Case Study',
    description:
      'A three-layer Python pipeline that ingests REST API metadata into structured dimension tables, then generates 730+ synthetic matches a year as an ML-ready dataset for 6 predictive use cases. The simulation covers match timelines, rank progression, and per-round credit economy, loaded into a Dockerised PostgreSQL warehouse modelled with dbt.',
    architectureBadge: 'ELT / DBT / POSTGRES',
    stats: [
      { label: 'Synthetic matches / yr', value: '730+' },
      { label: 'ML use cases', value: '6' },
      { label: 'Passing tests', value: '87 · 0 failures' },
    ],
    tech: ['Python', 'PostgreSQL', 'dbt', 'Docker', 'SQLAlchemy', 'pytest'],
    githubUrl: 'https://github.com/swapniljoijode/Game-Data-generator-and-ETL-Pipeline',
    codeLabel: 'fct_player_performance.sql',
    pipelineCode: `-- dbt star-schema mart: governed, fully tested
{{ config(materialized='table') }}

SELECT
    p.player_key,
    a.agent_key,
    m.map_key,
    COUNT(DISTINCT r.match_id) AS matches_played,
    AVG(r.combat_score)        AS avg_combat_score,
    SUM(r.credits_spent)       AS total_credits_spent
FROM {{ ref('stg_rounds') }}      r
JOIN {{ ref('dim_player') }}      p ON r.player_id = p.player_id
JOIN {{ ref('dim_agent') }}       a ON r.agent_id  = a.agent_id
JOIN {{ ref('dim_map') }}         m ON r.map_id    = m.map_id
GROUP BY 1, 2, 3
-- 87 dbt tests assert referential integrity, uniqueness, accepted values`,
  },
  {
    id: 'proj-2',
    name: 'Fashion Retail Intelligence Platform',
    context: 'Individual Case Study',
    description:
      'A medallion pipeline on Snowflake and DuckDB with dbt, modelling silver and gold layers with tests, model contracts and lineage documentation across 6 conformed dimensions and 5 fact tables. 11 modelled tables across 5 business-ready data marts run as an idempotent Airflow DAG via astronomer-cosmos, released through GitLab CI/CD, and delivered as a static Next.js dashboard on Vercel.',
    architectureBadge: 'MEDALLION / DBT / SNOWFLAKE',
    stats: [
      { label: 'Conformed model', value: '6 dims · 5 facts' },
      { label: 'Data marts', value: '5' },
      { label: 'Tests passing', value: '190 · 100%' },
    ],
    tech: ['Python', 'DuckDB', 'Snowflake', 'dbt', 'Airflow', 'Cloudflare R2', 'Next.js', 'GitHub Actions', 'Docker'],
    githubUrl: 'https://github.com/swapniljoijode/Retail-Fashion-Intelligence',
    websiteUrl: 'https://retail-fashion-intelligence.vercel.app',
    codeLabel: 'fct_sales.sql',
    pipelineCode: `-- Grain: one row per order line.
-- SCD Type 2 date-range joins resolve surrogate keys active at time of sale.
{{ config(materialized='table') }}

WITH stg_sales AS (SELECT * FROM {{ ref('stg_bronze__fact_sales') }}),
dim_product   AS (SELECT product_key, product_id, effective_date, expiry_date
                  FROM {{ ref('int_product__scd2_surrogate') }}),
dim_customer  AS (SELECT customer_key, customer_id, effective_date, expiry_date
                  FROM {{ ref('int_customer__scd2_surrogate') }})

SELECT
    s.sale_key, s.order_id, s.order_line_id, s.sale_date,
    s.gross_revenue, s.discount_amount, s.net_revenue,
    s.cogs, s.gross_margin,
    COALESCE(p.product_key,  -1) AS product_key,
    COALESCE(c.customer_key, -1) AS customer_key
FROM stg_sales AS s
LEFT JOIN dim_product  AS p
    ON s.product_id = p.product_id
   AND s.sale_date BETWEEN p.effective_date AND COALESCE(p.expiry_date, CURRENT_DATE)
LEFT JOIN dim_customer AS c
    ON s.customer_id = c.customer_id
   AND s.sale_date BETWEEN c.effective_date AND COALESCE(c.expiry_date, CURRENT_DATE)
-- 190 dbt tests: uniqueness, not-null, referential integrity, accepted-values`,
  },
  {
    id: 'proj-3',
    name: 'Project Tracker',
    context: 'Individual Case Study',
    description:
      'A full-stack project-tracking application built as a companion to the Fashion Retail Intelligence Platform — and a portfolio-grade demonstration of engineering range in its own right. Separates data from deployment: task state flows through a REST API backed by Neon Postgres; the Next.js app rebuilds only when code changes, never when a status changes. Integrates with the retail repo through a versioned migration template and API contract rather than shared code.',
    architectureBadge: 'FULL-STACK / NEXT.JS / POSTGRES',
    stats: [
      { label: 'API layer', value: 'Next.js Routes' },
      { label: 'Datastore', value: 'Neon Postgres' },
      { label: 'Exports', value: 'Excel · CSV · PPTX' },
    ],
    tech: ['Next.js 15', 'TypeScript', 'Neon Postgres', 'Drizzle ORM', 'Recharts', 'Docker', 'GitHub Actions', 'TailwindCSS'],
    githubUrl: 'https://github.com/swapniljoijode/Project-Tracker',
    websiteUrl: 'https://project-tracker-lyart-seven.vercel.app',
    codeLabel: 'drizzle.config.ts',
    pipelineCode: `// Drizzle ORM schema — task audit trail separated from current state
// so every status change is captured once and consistently.
export const task = pgTable('task', {
  taskId:        serial('task_id').primaryKey(),
  phaseId:       integer('phase_id').references(() => phase.phaseId),
  title:         varchar('title', { length: 200 }).notNull(),
  currentStatus: statusEnum('current_status').notNull().default('ongoing'),
  createdAt:     timestamp('created_at').defaultNow(),
});

export const taskEvent = pgTable('task_event', {
  eventId:   serial('event_id').primaryKey(),
  taskId:    integer('task_id').references(() => task.taskId),
  status:    statusEnum('status').notNull(),
  note:      text('note'),
  commitRef: varchar('commit_ref', { length: 80 }),
  timestamp: timestamp('timestamp').defaultNow(),
});
// taskEvent = full audit trail; task.currentStatus = fast read surface`,
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'edu-1',
    degree: 'M.S., Data Analytics (Information Management)',
    school: 'Clark University',
    location: 'United States',
    period: 'Jan 2022 – Dec 2023',
    grade: 'GPA 3.4 / 4.0',
  },
  {
    id: 'edu-2',
    degree: 'B.E., Electronics & Telecommunication Engineering',
    school: 'Mumbai University',
    location: 'India',
    period: 'Aug 2015 – Jul 2019',
    grade: '6.7 / 10',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  { id: 'cert-1', name: 'Data Engineer Associate', issuer: 'DataCamp · Mar 2025 – Mar 2027' },
  { id: 'cert-2', name: 'ETL Testing', issuer: 'Udemy · Apr 2024' },
];

// Flat skill list for the resume modal "core tech" chips.
export const CORE_TECH: string[] = [
  'SQL', 'Python', 'Snowflake', 'Databricks', 'Microsoft Fabric', 'dbt', 'Apache Airflow',
  'Apache Spark', 'Delta CDC', 'AWS', 'Azure Data Factory', 'GitLab CI/CD', 'Git',
  'Power BI', 'Tableau', 'Pandas',
];
