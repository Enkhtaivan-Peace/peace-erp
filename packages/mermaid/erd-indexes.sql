1. AUTH SCHEMA INDEXES
CREATE INDEX idx_users_email ON auth.users (email);

CREATE INDEX idx_sessions_user ON auth.sessions (user_id);

CREATE INDEX idx_sessions_expires ON auth.sessions (expires_at);

🏢 2. ORGANIZATION SCHEMA INDEXES
CREATE INDEX idx_companies_active
ON org.companies(is_active);

CREATE INDEX idx_departments_company ON org.departments (company_id);

CREATE INDEX idx_departments_parent ON org.departments (parent_id);

CREATE INDEX idx_positions_department ON org.positions (department_id);

👤 3. HR SCHEMA INDEXES
CREATE INDEX idx_employees_company
ON hr.employees(company_id);

CREATE INDEX idx_employees_user ON hr.employees (user_id);

CREATE INDEX idx_employees_email ON hr.employees (email);

CREATE INDEX idx_employees_active ON hr.employees (company_id)
WHERE
    is_active = true;

CREATE INDEX idx_employments_employee ON hr.employments (employee_id);

CREATE INDEX idx_employments_position ON hr.employments (position_id);

CREATE INDEX idx_employments_department ON hr.employments (department_id);

CREATE INDEX idx_employments_dates ON hr.employments (start_date, end_date);

⏱ 4. ATTENDANCE (HIGH LOAD CORE)
CREATE INDEX idx_att_emp_date
ON attendance.records(employee_id, date DESC);

CREATE INDEX idx_att_date ON attendance.records (date);

CREATE INDEX idx_att_emp ON attendance.records (employee_id);

🔥 OPTIONAL (if millions of rows)
CREATE INDEX idx_att_emp_active_day
ON attendance.records(employee_id, date)
WHERE check_in IS NOT NULL;

🌴 5. LEAVE INDEXES
CREATE INDEX idx_leave_employee
ON leave.requests(employee_id);

CREATE INDEX idx_leave_status ON leave.requests (status);

CREATE INDEX idx_leave_dates ON leave.requests (start_date, end_date);

💰 6. PAYROLL INDEXES (CRITICAL)
CREATE INDEX idx_payroll_employee
ON payroll.slips(employee_id);

CREATE INDEX idx_payroll_period ON payroll.slips (period_start, period_end);

CREATE INDEX idx_payroll_status ON payroll.slips (status);

CREATE INDEX idx_payroll_pending ON payroll.slips (status)
WHERE
    status = 'PENDING';

🔥 COVERING INDEX (HIGH PERFORMANCE)
CREATE INDEX idx_payroll_cover
ON payroll.slips(employee_id)
INCLUDE (net_salary, base_salary, bonus, deductions, status);

📊 7. RECRUITMENT INDEXES
CREATE INDEX idx_candidates_email
ON recruitment.candidates(email);

CREATE INDEX idx_applications_candidate ON recruitment.applications (candidate_id);

CREATE INDEX idx_applications_job ON recruitment.applications (job_opening_id);

CREATE INDEX idx_applications_status ON recruitment.applications (status);

🔄 8. WORKFLOW INDEXES
CREATE INDEX idx_workflow_instance_type
ON workflow.instances(type);

CREATE INDEX idx_workflow_state ON workflow.instances (state);

CREATE INDEX idx_workflow_status ON workflow.instances (status);

CREATE INDEX idx_workflow_tasks_instance ON workflow.tasks (instance_id);

CREATE INDEX idx_workflow_tasks_status ON workflow.tasks (status);

📈 9. REPORTING INDEXES (OLAP optimized)
CREATE INDEX idx_snapshot_employee
ON reporting.employee_snapshot(employee_id);

CREATE INDEX idx_att_daily_emp_date ON reporting.attendance_daily (employee_id, date);

CREATE INDEX idx_payroll_month_emp ON reporting.payroll_monthly (employee_id, month);

CREATE INDEX idx_kpi_emp ON reporting.kpi_aggregate (employee_id);

🧾 10. AUDIT INDEXES (WRITE-HEAVY OPTIMIZED)
CREATE INDEX idx_audit_entity
ON audit.logs(entity_name, entity_id);

CREATE INDEX idx_audit_actor ON audit.logs (performed_by);

CREATE INDEX idx_audit_time ON audit.logs (created_at DESC);

CREATE INDEX idx_audit_changes ON audit.object_changes (audit_id);

CREATE INDEX idx_login_user ON audit.login_history (user_id);

📦 11. OUTBOX INDEXES (EVENT SYSTEM)
CREATE INDEX idx_outbox_unpublished
ON integration.outbox_events(published)
WHERE published = false;

CREATE INDEX idx_outbox_type ON integration.outbox_events (event_type);

CREATE INDEX idx_outbox_created ON integration.outbox_events (created_at);