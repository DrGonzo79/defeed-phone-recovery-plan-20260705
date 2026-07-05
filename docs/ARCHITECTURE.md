# Architecture — Defeed

## Principles

- Service-first, software-light
- Privacy by default
- Human accountability over automation
- No clinical claims
- Build for cohort learning before scale

## MVP Stack

- Frontend: Next.js or simple React app
- Backend: Supabase or Postgres-backed API
- Auth: email magic links
- Payments: Stripe Checkout
- Messaging: Slack/Discord initially; in-app later
- Video: Zoom links initially
- Analytics: PostHog or Plausible plus product events
- AI: OpenAI/Anthropic-compatible summarization and facilitator-assist jobs

## High-Level Components

1. Public marketing site
2. Intake and payment flow
3. Participant portal
4. Daily check-in service
5. Facilitator dashboard
6. Cohort analytics service
7. AI summarization/risk-assist service
8. Admin playbook repository

## Data Flow

1. Visitor reads graduate-story page.
2. Visitor pays deposit or full program fee.
3. User completes intake and consent.
4. Operator assigns cohort.
5. Daily check-ins flow into cohort dashboard.
6. Facilitator reviews risk signals and logs interventions.
7. Weekly notes feed playbook improvement.
8. Graduate receives alumni offer.

## Privacy and Consent

- Screen-time sharing is opt-in.
- Participants choose whether data is visible to facilitator only or cohort peers.
- Raw screenshots should not be required; structured numbers are safer.
- Delete/export must be supported.
- B2B mode must report only aggregate metrics to employers.

## AI Design

### Inputs

- Check-in text
- Trigger maps
- Facilitator notes
- Attendance and check-in event history

### Outputs

- Weekly summary
- Suggested facilitator follow-up
- Risk flags such as "3 missed check-ins + high urge score last week"
- Playbook insight drafts

### Guardrails

- No diagnosis
- No emergency counseling
- Escalation copy points to human facilitator and crisis resources when appropriate
- Human approval before sharing any AI-generated message

## Observability

Events:

- signup_started
- deposit_paid
- intake_completed
- cohort_assigned
- checkin_submitted
- checkin_missed
- session_attended
- relapse_reported
- facilitator_intervention_logged
- program_completed
- alumni_joined

Dashboards:

- Cohort health
- Facilitator load
- Conversion funnel
- Retention and alumni revenue
- Content/channel attribution

## Security

- Encrypt sensitive notes at rest where possible
- Role-based access: participant, facilitator, operator, admin
- No employer access to individual records
- Audit log for facilitator/admin record views
