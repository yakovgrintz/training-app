# ExecPlans for Codex

Use an ExecPlan for multi-step features, architecture changes, or tasks touching more than one app/package.

Every ExecPlan must be self-contained. Assume the implementer knows only the current working tree and the ExecPlan.

## Required sections

Each ExecPlan must include:

1. Goal
2. User story
3. Current state
4. Target behavior
5. Files to inspect
6. Files to create/modify
7. Data model impact
8. Security impact
9. UI/UX impact
10. Test plan
11. Step-by-step milestones
12. Acceptance criteria
13. Decision log
14. Progress log

## Implementation rules

- Implement one milestone at a time.
- Update the Progress log after each milestone.
- Record important decisions in the Decision log.
- Do not ask the user for next steps unless blocked by missing credentials or a truly ambiguous product decision.
- Keep changes small enough to review.
