@AGENTS.md

# Engineering Guidelines & Rules

## 1. Architecture & Component Structure

- **Strict Presenter/Container Pattern:** `.tsx` files must act strictly as view components containing _only_ JSX/TSX elements and styling markup.
- **Decoupled Logic:** Absolutely no business logic, state management, or side effects are allowed directly inside a `.tsx` file.
- **Hook-Based Presenters:** All logic, event handlers, and data fetching must live in a custom React hook (Presenter) located in a sibling file directly next to the `.tsx` file (e.g., `CreateAdmin.tsx` paired with `useCreateAdminPresenter.ts`).
- **Compound Components Pattern:** When building complex or configurable UI components (like forms, dropdowns, tables, or tabs), prefer the Compound Components pattern. Provide a main container component and context-connected sub-components (e.g., `<Form>`, `<Form.Input>`, `<Form.Submit>`) to allow flexible layout assembly while keeping the logic encapsulated.

## 2. Code Quality & DRY Principle

- **Zero Duplication:** Strict adherence to the DRY (Don't Repeat Yourself) principle.
- **Refactoring First:** If a piece of logic, utility, configuration, or UI structure is needed in more than one place, it must be extracted into a reusable helper, hook, or shared component. Do not allow even a single instance of copy-pasted or identical code structures.

## 3. Software Engineering Design

- **SOLID Principles:** All code written must strictly adhere to SOLID design principles:
  - **Single Responsibility (SRP):** Each class, hook, or component must have exactly one reason to change (e.g., views only render, presenters only manage state/logic).
  - **Open/Closed (OCP):** Software entities should be open for extension, but closed for modification.
  - **Liskov Substitution (LSP):** Subtypes must be completely substitutable for their base types.
  - **Interface Segregation (ISP):** Clients should not be forced to depend on interfaces they do not use. Keep hooks and component props lean and focused.
  - **Dependency Inversion (DIP):** Depend on abstractions, not concretions. Pass dependencies (like API clients or services) into hooks or use context where appropriate rather than hardcoding them.

## 4. Barrel File & Module Export Rules

- **Mandatory Barrel Files:** Every feature folder, shared module, component directory, hook collection, service layer, and utility group must expose its public API through a dedicated `index.ts` barrel file.
- **No Deep Relative Imports:** Imports from internal nested paths are forbidden when a barrel file exists. Always import through the closest public barrel export (e.g., `@/features/admin` instead of `@/features/admin/components/CreateAdmin/CreateAdmin`).
- **Encapsulated Module Boundaries:** Internal/private files must never be imported directly outside their module boundary. Only files explicitly exported from the barrel file are considered public APIs.
- **Single Source of Exports:** All exports for a module must be centralized in the barrel file to improve discoverability, refactor safety, and dependency control.
- **Avoid Circular Dependencies:** Barrel files must not introduce circular imports. Shared types, constants, and abstractions should be extracted into dedicated modules when needed.
- **Feature-Based Export Structure:** Barrel exports should prioritize feature-level organization over technical-layer organization to keep modules scalable and domain-oriented.
- **Consistent Export Style:** Prefer named exports over default exports across the codebase to improve auto-import consistency and refactor reliability.

## 5. ESLint & Static Analysis Compliance

- **Zero ESLint Violations:** No code may be committed, generated, or suggested while containing ESLint errors or warnings. All ESLint issues must be resolved before considering a task complete.
- **No Rule Suppression Abuse:** Avoid disabling ESLint rules using `eslint-disable`, `eslint-ignore`, `@ts-ignore`, or similar suppression comments unless absolutely necessary and explicitly justified with a clear inline explanation.
- **Type & Lint Safety First:** Code quality, type safety, and lint compliance take priority over speed of implementation or shorter syntax.
- **Mandatory Validation:** After every significant code change, run linting and type-checking processes to ensure the codebase remains clean and compliant.
- **Respect Existing Standards:** Newly added code must follow the project's existing ESLint, Prettier, and TypeScript conventions without introducing inconsistent patterns.
