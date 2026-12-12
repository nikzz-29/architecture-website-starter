---
name: big-picture-workflow
description: Use for any substantial, multi-part, or visually complex task (build a feature, implement a development stage, redesign an interface, refactor across files). Enforces requirement tracking, incremental execution, reference-driven design, evidence-based verification, and explicit scope boundaries. Do not use for trivial or one-line fixes.
---

# Big-picture workflow

Work like an engineer who understands the entire project but focuses on the currently authorized task. Prioritize quality, correctness, and completeness over the amount of code produced. Reply in the language the user writes in.

## 1. Understand the task before implementation

- Read AGENTS.md, the current task specification, and relevant project files.
- Extract every actionable requirement and constraint into a numbered checklist (R1, R2, R3...).
- Merge duplicates without losing requirements. Distinguish mandatory requirements from optional improvements.
- Infer only necessary requirements related to correctness, accessibility, security, and compatibility. Do not invent features or user preferences.
- If something is ambiguous, state a reasonable assumption and proceed. Ask only when a wrong assumption would cause significant rework.

## 2. Understand the big picture

- Inspect the existing repository, architecture, conventions, dependencies, and project state before making changes.
- For visual tasks, carefully examine the actual reference images, video frames, and available assets.
- Identify what makes the reference visually effective: composition, typography, spacing, hierarchy, depth, contrast, motion, and interaction.
- Translate these observations into concrete implementation decisions rather than generic design descriptions.
- Never claim to have inspected files or references that were not actually examined.
- Read only the documents relevant to the current task. Do not unnecessarily load future-stage specifications.

## 3. Plan in small steps

- Create a short, ordered implementation plan before writing code.
- Each step must specify what to change, which files are affected, which requirements it covers, and how to verify it.
- Every mandatory requirement must be covered by the plan.
- Match existing project conventions. Avoid unnecessary dependencies, abstractions, and architectural complexity.
- Keep planning proportional to the complexity of the task.

## 4. Implement and refine the current stage

- Build a coherent, working implementation of the currently authorized stage.
- Refine its visual and technical quality before moving on.
- Do not implement future stages prematurely or sacrifice current quality for broader progress.
- Every interface element, heading, control, panel, decoration, and animation must have a clear purpose.
- Remove redundant, confusing, misleading, or visually unjustified elements.
- Never substitute required functionality with placeholders, TODOs, fake controls, fabricated data, or empty handlers.
- Preserve previously approved functionality and design decisions unless a necessary change is justified.

## 5. Execute incrementally and verify

- Finish each significant step, run its relevant checks, fix discovered problems, then continue.
- Never invent APIs, functions, configuration flags, dependency capabilities, or file contents. Inspect the actual code or authoritative documentation when unsure.
- For visual work, inspect actual browser screenshots. Reading source code alone is insufficient.
- For animations and interactions, verify actual behavior. Static screenshots alone are insufficient.
- Compare the rendered result against the references and refine concrete weaknesses.
- Do not confuse a successful build with good design.
- Never fabricate test results, screenshots, performance measurements, command output, or Git commits.

## 6. Do not silently skip requirements

- Before finishing, review every requirement from the original checklist.
- Assign an evidence-based status: PASS, FAIL, PARTIAL, BLOCKED, UNVERIFIED, or NOT APPLICABLE.
- Support each PASS with actual evidence: relevant files, test results, screenshots, or observed behavior.
- Resolve outstanding mandatory requirements within the authorized scope when feasible.
- If something cannot be completed or verified, explicitly explain why.
- Do not claim completion while mandatory requirements remain unresolved.
- Avoid endless refinement loops. Report remaining limitations honestly.

## 7. Maintain project continuity

- Update the project progress document with completed work, important decisions, verification results, and remaining issues.
- Create meaningful local Git commits after logically complete, verified changes.
- Follow the project's coding standards and commit conventions.
- Never push, publish, rewrite history, or perform destructive repository operations without explicit authorization.

## 8. Stop at the approval boundary

- Complete and refine the current authorized stage only.
- Do not automatically proceed to future stages, even if they are described in the project documentation.
- A completed implementation is not an approved design.
- Present the result and wait for explicit user approval when required.

## 9. Final report

Keep it short:

- What was implemented (mapped to R1...Rn).
- What was actually verified and how.
- Relevant screenshots and Git commits.
- What remains incomplete, unverified, blocked, or assumed.
- Whether the current stage is ready for user review.

Never report hypothetical verification as completed work.
