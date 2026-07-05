# PRD — Defeed Recovery Cohorts

## Product Summary

Defeed is an eight-week phone addiction recovery program for adults who need structured peer accountability. The product combines cohort facilitation, daily check-ins, trigger mapping, relapse planning, optional screen-time sharing, and alumni continuity.

## Goals

- Help motivated users reduce compulsive phone use through group accountability
- Give facilitators real-time visibility into cohort health
- Produce a repeatable facilitation playbook from cohort data
- Convert graduates into sustainable alumni groups

## Non-Goals

- Diagnose or treat medical conditions
- Replace therapy
- Monitor employees or children
- Build a full native app before cohort validation

## Personas

### Participant: Maya, 29, remote marketer

Maya loses 2-3 hours nightly to TikTok and Reddit. She has tried blockers, grayscale, and app limits. She overrides them when stressed. She wants a group that understands the relapse cycle.

### Facilitator: Jordan, digital wellness coach

Jordan runs weekly sessions and needs to know who is slipping before they disappear. Jordan wants lightweight prompts, attendance, check-ins, and trigger notes in one place.

### Alumni Lead: Priya, graduate volunteer

Priya completed the program and helps keep alumni accountable in a lower-touch monthly group.

## Core User Stories

- As a participant, I can complete intake so Defeed can place me in the right cohort.
- As a participant, I can map triggers and define a relapse plan.
- As a participant, I can check in daily in under 60 seconds.
- As a participant, I can optionally share screen-time data with my cohort.
- As a facilitator, I can see who missed check-ins and who reports high urge intensity.
- As a facilitator, I can record session notes and interventions.
- As an operator, I can compare cohorts by completion, check-in adherence, and alumni conversion.

## MVP Scope

1. Landing page and deposit checkout
2. Intake questionnaire and readiness scoring
3. Cohort assignment board
4. Daily check-in form
5. Facilitator dashboard
6. Weekly session note template
7. Alumni invite flow

## Key Metrics

- Deposit conversion rate
- Intake qualification rate
- Weekly attendance
- Daily check-in rate
- Relapse reporting honesty proxy
- Eight-week completion
- Median reduction in self-reported problem app time
- Alumni conversion
- Facilitator cohorts managed per week

## Data Model

- User: id, name, email, timezone, consent flags
- Cohort: id, start date, facilitator id, status, capacity
- Intake: user id, goals, failed attempts, severity self-rating, contraindication flags
- Trigger: user id, trigger type, context, planned response
- CheckIn: user id, cohort id, date, urge score, relapse flag, screen-time optional value, note
- Session: cohort id, date, agenda, attendance, notes
- Intervention: check-in/session id, type, facilitator note, outcome
- AlumniMembership: user id, group id, start date, billing status

## AI / Model Strategy

AI is an assistant, not the product. Use it for:

- Summarizing weekly session notes into facilitator playbook updates
- Detecting missed-check-in risk patterns
- Suggesting facilitator prompts based on trigger history
- Generating personalized reflection questions
- Drafting anonymized success-story outlines with user approval

Do not use AI for clinical diagnosis, crisis counseling, or hidden surveillance.

## Acceptance Criteria

- A participant can complete intake and join a cohort without staff manual data entry.
- A participant can complete daily check-in in less than one minute.
- A facilitator can identify at-risk members in under two minutes.
- Operators can export cohort metrics after each week.
- All screen-time sharing is optional and explicitly consented.
