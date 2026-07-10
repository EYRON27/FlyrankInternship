# AI-Assisted Workflow Drill Review

## Overview
This document compares two approaches to building a React Settings Form using AI assistance: a "Round One" naive approach with a vague prompt, and a "Round Two" precise approach utilizing an explore-plan-code loop with strict requirements.

## Correctness & Edge Cases
In `round-one`, the vague prompt generated a basic React component using standard `useState` hooks. While functional for a happy path, it lacked any form of validation or edge case handling. If a user entered a single-character username or an invalid email string, the form would indiscriminately log it and trigger `alert('Settings saved!')`.

In `round-two`, the strict prompt explicitly required `zod` and `react-hook-form`. As seen in the diff, the round-two branch introduced a robust validation schema:
```typescript
const schema = z.object({
  username: z.string().min(3, { message: 'Username must be at least 3 characters' }).max(20),
  email: z.string().email({ message: 'Invalid email address' }),
  notifications: z.boolean(),
});
```
This precise instruction guaranteed correctness. Furthermore, round-two handled the edge case of asynchronous submission gracefully by introducing a loading state (`isSubmitting`) that disabled the submit button, preventing duplicate submissions—something completely absent in the naive branch.

## Accessibility
The accessibility contrast between the branches is stark. The naive AI response simply wrapped inputs in `<label>` tags. 
In round-two, driven by specific constraints in the prompt, the generated code included proper ARIA attributes:
```tsx
<input
  id="username"
  type="text"
  aria-invalid={errors.username ? 'true' : 'false'}
  aria-describedby="username-error"
  {...register('username')}
/>
```
This specific diff highlights the difference between "just getting it to render" and engineering a production-ready component. The round-two code binds validation errors directly to the inputs via `aria-describedby`, ensuring screen readers announce the exact failure reason.

## AI Mistake Caught & Review Effort
During the generation of round-two, an AI mistake was caught regarding test timeouts. The AI successfully wrote the component and the tests, but in `SettingsForm.test.tsx`, the AI set up a mock API delay of `1000ms` in the component, yet failed to adjust the `waitFor` timeout in the vitest assertions (which defaults to `1000ms`), causing a race condition and a test failure: `AssertionError: expected "vi.fn()" to be called with arguments`. 
This required manual intervention to increase the timeout to `2000ms`. 

**Review Effort:** The review effort for round-one was high because the code had to be completely rewritten to be useful in production. The review effort for round-two was significantly lower—mostly spent verifying that the prompt's constraints were met and fixing the minor test timeout. Directing the AI with specific constraints, libraries, and verification steps (writing tests) shifted the effort from "coding" to "reviewing architecture and logic," which is the true skill of AI-assisted development.
