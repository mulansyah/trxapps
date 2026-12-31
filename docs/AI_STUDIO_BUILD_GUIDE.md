# TRXApps — Google AI Studio Build Mode Guide

**Version:** 4.0.0

## Purpose

Use this repository as the source of project context for Google AI Studio Build Mode. The master instruction is `/prompt.md`; supporting requirements are in `/docs`.

Build Mode can create and iteratively modify an application from natural-language instructions. Its available framework/runtime behavior can evolve. This project explicitly requires React + TypeScript + Vite + CSS Modules; preserve those choices rather than accepting an automatic framework substitution.

## Recommended workflow

1. Open Google AI Studio and enter Build Mode.
2. Import the `mulansyah/trxapps` GitHub repository using the repository/file import flow.
3. Confirm the repository files are available to the build agent.
4. Submit the initial instruction below.
5. Review the repository audit and proposed phase plan.
6. Allow incremental implementation; review changes and preview after each meaningful phase.
7. Require actual build, lint, typecheck, and test results before accepting completion.
8. Review GitHub synchronization changes before treating them as final.

## Initial Build Mode instruction

```text
You are the lead software architect, senior React/TypeScript engineer, UI/UX engineer, and QA engineer for TRXApps.

The imported GitHub repository is the project workspace. Before changing any code, inspect its complete structure and read /prompt.md and every specification referenced by it. Treat /prompt.md as the master instruction and the referenced docs as the detailed requirements.

Preserve the required React + TypeScript + Vite stack and CSS Modules. Do not migrate frameworks, replace the build system, or overwrite existing work without inspection.

First return a concise repository audit: current architecture, existing functionality, missing requirements, risks, and a phased implementation plan. Then begin implementation in small verifiable phases; do not stop after planning unless a blocking ambiguity or destructive decision requires approval.

Use the live catalog endpoint and the ProductRepository boundary defined in docs/API_CONTRACT.md. Do not fabricate product data or silently fall back to mock catalog data. Keep address, shipping, payment selection, and orders as clearly labelled local demo functionality. Checkout must not claim real payment, inventory reservation, or authoritative order creation.

After each phase, report changed files, checks actually executed, real results, and remaining issues. Never claim a build, test, API integration, accessibility review, or deployment succeeded unless it was actually verified. Finish with the Definition of Done and an evidence-based delivery report in /prompt.md and docs/ACCEPTANCE_CRITERIA.md.
```

## Prompting discipline

- Give one coherent objective per iteration (for example, “complete catalog repository and DTO tests”), rather than requesting unrelated features in one turn.
- Ask the agent to inspect relevant files before editing.
- Ask for actual test/build output, not a verbal assurance.
- Keep changes incremental and review diffs before syncing to GitHub.
- If the agent proposes a framework/dependency migration, reject it unless explicitly approved.
- Do not treat a visually complete preview as proof that data, persistence, or checkout behavior works.

## Verification checklist

Before accepting an iteration:
- Does the preview render and navigate correctly?
- Are loading, error, empty, and success states covered?
- Are data and business rules in the correct architecture layer?
- Are all relevant tests actually executed?
- Are changes limited to the intended scope?
- Does the agent identify unverified external behavior honestly?

## Build Mode vs. Model Playground

Build Mode is the application-building workflow. The System Instructions field in Model Playground is a separate prompt/configuration surface and is not a substitute for importing the repository and using the Build Mode workflow described here.
