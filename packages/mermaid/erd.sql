1. EXTENSIONS CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

🏢 2. AUTH SCHEMA CREATE SCHEMA IF NOT EXISTS auth;

CREATE TABLE auth.users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid (),
    email TEXT UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT now()
);

CREATE TABLE auth.sessions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid (),
    user_id UUID REFERENCES auth.users (id),
    refresh_token TEXT,
    expires_at TIMESTAMP
);

🏢 3. ORGANIZATION SCHEMA CREATE SCHEMA IF NOT EXISTS org;

CREATE TABLE org.companies (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid (),
    name TEXT NOT NULL,
    registration_number TEXT UNIQUE,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT now()
);

CREATE TABLE org.departments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid (),
    company_id UUID REFERENCES org.companies (id),
    name TEXT NOT NULL,
    parent_id UUID REFERENCES org.departments (id)
);

CREATE TABLE org.positions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid (),
    department_id UUID REFERENCES org.departments (id),
    title TEXT NOT NULL,
    level INT DEFAULT 1,
    base_salary_min NUMERIC,
    base_salary_max NUMERIC
);

👤 4. HR SCHEMA CREATE SCHEMA IF NOT EXISTS hr;

CREATE TABLE hr.employees (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid (),
    user_id UUID REFERENCES auth.users (id),
    company_id UUID REFERENCES org.companies (id),
    employee_code TEXT UNIQUE,
    first_name TEXT,
    last_name TEXT,
    email TEXT,
    phone TEXT,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT now()
);

CREATE TABLE hr.employments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid (),
    employee_id UUID REFERENCES hr.employees (id),
    position_id UUID REFERENCES org.positions (id),
    department_id UUID REFERENCES org.departments (id),
    start_date DATE,
    end_date DATE,
    salary NUMERIC,
    status TEXT
);

⏱ 5. ATTENDANCE SCHEMA CREATE SCHEMA IF NOT EXISTS attendance;

CREATE TABLE attendance.records (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid (),
    employee_id UUID REFERENCES hr.employees (id),
    date DATE NOT NULL,
    check_in TIME,
    check_out TIME,
    overtime_minutes INT DEFAULT 0,
    status TEXT
);

🌴 6. LEAVE SCHEMA CREATE SCHEMA IF NOT EXISTS leave;

CREATE TABLE leave.requests (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid (),
    employee_id UUID REFERENCES hr.employees (id),
    type TEXT,
    start_date DATE,
    end_date DATE,
    reason TEXT,
    status TEXT DEFAULT 'PENDING'
);

💰 7. PAYROLL SCHEMA CREATE SCHEMA IF NOT EXISTS payroll;

CREATE TABLE payroll.slips (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid (),
    employee_id UUID REFERENCES hr.employees (id),
    period_start DATE,
    period_end DATE,
    base_salary NUMERIC,
    bonus NUMERIC DEFAULT 0,
    deductions NUMERIC DEFAULT 0,
    net_salary NUMERIC,
    status TEXT
);

📊 8. RECRUITMENT SCHEMA CREATE SCHEMA IF NOT EXISTS recruitment;

CREATE TABLE recruitment.job_openings (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid (),
    position_id UUID REFERENCES org.positions (id),
    open_count INT,
    status TEXT
);

CREATE TABLE recruitment.candidates (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid (),
    first_name TEXT,
    last_name TEXT,
    email TEXT,
    phone TEXT
);

CREATE TABLE recruitment.applications (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid (),
    candidate_id UUID REFERENCES recruitment.candidates (id),
    job_opening_id UUID REFERENCES recruitment.job_openings (id),
    status TEXT
);

🔄 9. WORKFLOW SCHEMA CREATE SCHEMA IF NOT EXISTS workflow;

CREATE TABLE workflow.instances (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid (),
    type TEXT,
    state TEXT,
    context JSONB,
    status TEXT DEFAULT 'ACTIVE'
);

CREATE TABLE workflow.tasks (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid (),
    instance_id UUID REFERENCES workflow.instances (id),
    name TEXT,
    status TEXT
);

CREATE TABLE workflow.transitions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid (),
    from_state TEXT,
    to_state TEXT,
    event TEXT
);

📈 10. REPORTING SCHEMA (OLAP) CREATE SCHEMA IF NOT EXISTS reporting;

CREATE TABLE reporting.employee_snapshot (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid (),
    employee_id UUID,
    snapshot JSONB,
    created_at TIMESTAMP DEFAULT now()
);

CREATE TABLE reporting.attendance_daily (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid (),
    employee_id UUID,
    date DATE,
    total_hours NUMERIC
);

CREATE TABLE reporting.payroll_monthly (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid (),
    employee_id UUID,
    total_salary NUMERIC,
    month DATE
);

CREATE TABLE reporting.kpi_aggregate (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid (),
    employee_id UUID,
    score INT
);

🧾 11. AUDIT SCHEMA CREATE SCHEMA IF NOT EXISTS audit;

CREATE TABLE audit.logs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid (),
    entity_name TEXT,
    entity_id UUID,
    action TEXT,
    performed_by UUID,
    created_at TIMESTAMP DEFAULT now()
);

CREATE TABLE audit.object_changes (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid (),
    audit_id UUID REFERENCES audit.logs (id),
    before_data JSONB,
    after_data JSONB
);

CREATE TABLE audit.login_history (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid (),
    user_id UUID REFERENCES auth.users (id),
    login_at TIMESTAMP DEFAULT now()
);

📦 12. OUTBOX (EVENT-DRIVEN CORE)
CREATE SCHEMA IF NOT EXISTS integration;

CREATE TABLE integration.outbox_events (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid (),
    event_type TEXT,
    payload JSONB,
    published BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT now()
);