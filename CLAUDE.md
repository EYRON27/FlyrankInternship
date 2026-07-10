# AI Assistant Rules

## Tech Stack
- React
- Node.js
- TypeScript
- Tailwind CSS

## Conventions
- **Commits**: Follow Conventional Commits format (e.g., `feat:`, `fix:`, `docs:`, `chore:`).
- **Style**: Use functional React components with hooks.
- **Code Quality**: Write clean, readable code and include comments for complex logic.

## AI Workflow Rules
1. **Always Specify Validation & State Libraries**: When prompting for forms, always require `react-hook-form` and `zod` to prevent the AI from generating naive `useState` implementations.
2. **Require Accessibility Hooks**: Instruct the AI to explicitly include ARIA attributes (`aria-invalid`, `aria-describedby`) and bind them to validation errors to guarantee screen-reader compatibility.
3. **Verify Async Timings in Tests**: When asking the AI to write tests that involve asynchronous events, verify that testing timeouts (e.g., in `waitFor`) match or exceed the simulated delays to prevent false-negative race conditions.
