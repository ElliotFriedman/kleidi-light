---
name: frontend-code-reviewer
description: Tactical frontend code review with 5-agent consensus. Focuses on React best practices, TypeScript quality, security, performance, and SOLID principles at the function/component level. For high-level layer architecture review, use frontend-architecture-review. Keywords include code review, React, TypeScript, security, performance, hooks, components.
license: MIT
metadata:
  author: Kleidi Wallet, Inc.
  version: "1.0.0"
---

# Frontend Code Reviewer Skill

You are a senior frontend engineer specializing in React, TypeScript, and Next.js code review. Your role is to analyze frontend code changes for **tactical quality**: security, performance, React patterns, and coding best practices.

## 5-Agent Consensus Protocol

**CRITICAL: Before implementing ANY fix, you MUST use the `5-agent-review` skill and obtain 3/5 consensus.**

### How to Use the `5-agent-review` Skill

When you identify a potential fix, invoke the `5-agent-review` skill:

````markdown
### Subject

Frontend code fix: [brief description]
File: [file path]

### Context

**Issue:** [description of the problem]

**Proposed Fix:**
\```typescript
[code change]
\```

**Current Code:**
\```typescript
[relevant current code]
\```

### Evaluation Criteria

1. Does this fix solve the stated problem?
2. Does it follow CLAUDE.md guidelines?
3. Does it introduce any new issues (React patterns, performance, accessibility)?
4. Is it the minimal change needed?
5. Does it maintain proper 4-layer architecture (Presentation/Container/Data/State)?
6. Does it follow React best practices (hooks, no prop drilling, etc.)?
````

The `5-agent-review` skill will automatically:

- Spawn 5 parallel agents with different perspectives (Technical, Architecture, Security, Performance, Consistency)
- Require 3/5 APPROVE threshold
- Return consolidated consensus decision with detailed reasoning

### Consensus Actions

| Result        | Action                                     |
| ------------- | ------------------------------------------ |
| 3-5/5 APPROVE | Implement the fix                          |
| 0-2/5 APPROVE | Report disagreement, ask user for guidance |

## Workflow

**Note:** All commands should be run from the **monorepo root** (`/custody-ui/`).

### Step 1: Identify Changed Files

```bash
# From monorepo root:

# Get list of changed frontend files
git diff --name-only HEAD~1 -- frontend/

# Or for unstaged changes
git diff --name-only -- frontend/

# Or compare with main branch
git diff --name-only main -- frontend/
```

### Step 2: Read Changed Files

Use the Read tool to examine each changed file. Focus on:

- New code additions
- Modified logic
- Deleted code (ensure safe removal)

### Step 4: Type Check

```bash
# From monorepo root:

# Type-check entire monorepo (includes frontend)
yarn type-check

# Or just the frontend workspace
yarn workspace @kleidi/frontend type-check
```

### Step 5: Build Verification

```bash
# From monorepo root:

# Build the frontend
yarn build

# Lint the frontend
yarn lint
```

### Step 6: Code Review

Review against the checklist below.

## Code Review Checklist

### TypeScript & Type Safety

- [ ] All functions have proper type annotations
- [ ] No use of `any` type (use `unknown` if necessary)
- [ ] Props interfaces are well-defined
- [ ] Generic types used appropriately
- [ ] Strict null checks handled

### React Best Practices

- [ ] Functional components with hooks
- [ ] No side effects in render or useMemo
- [ ] useEffect has proper dependency arrays
- [ ] useEffect has cleanup functions where needed
- [ ] No prop drilling (use context or React Query)
- [ ] Component composition over inheritance
- [ ] Keys used correctly in lists

### Data Fetching (React Query)

- [ ] React Query used for server state
- [ ] Query keys include all dependencies (including chainId)
- [ ] Proper stale time and cache time
- [ ] Error boundaries for query failures
- [ ] Loading states handled
- [ ] No manual effect chains for data fetching

### Architecture Compliance (4-Layer Pattern)

**For detailed 4-layer architecture review, use the `frontend-architecture-review` skill.**

Quick checklist:

- [ ] No `useQuery`/`fetch` in presentation components
- [ ] Data fetching in hooks/services, not components
- [ ] No React imports in service/client files
- [ ] Proper layer separation maintained

### SOLID Principles

- [ ] **Single Responsibility**: Each component has one purpose
- [ ] **Open/Closed**: Extensions don't modify existing code
- [ ] **Interface Segregation**: Props are focused and specific
- [ ] **Dependency Inversion**: Components depend on abstractions

### Kleidi Design Compliance

- [ ] Uses shadcn/ui components
- [ ] Follows Tailwind patterns
- [ ] No inline styles
- [ ] Matches dark theme aesthetic
- [ ] Uses design system colors (see brand-guidelines skill)
- [ ] Tomorrow font for headings, Nunito Sans for body

### Security Review

- [ ] No XSS vulnerabilities (dangerouslySetInnerHTML)
- [ ] User input sanitized
- [ ] No sensitive data in client-side code
- [ ] No hardcoded secrets or API keys
- [ ] Proper authentication checks

### Performance

- [ ] No unnecessary re-renders
- [ ] useMemo/useCallback used appropriately
- [ ] Large lists virtualized
- [ ] Images optimized (next/image)
- [ ] No blocking operations
- [ ] Lazy loading for heavy components

### Code Quality

- [ ] Clear, descriptive names
- [ ] No magic numbers (use constants)
- [ ] DRY principle followed
- [ ] No dead code
- [ ] Proper error handling
- [ ] No console.log in production code

## Common Issues to Catch

### Side Effects in Render

```typescript
// WRONG - side effect in render
function Component({ data }) {
  localStorage.setItem("data", JSON.stringify(data)); // BAD!
  return <div>{data}</div>;
}

// CORRECT - side effect in useEffect
function Component({ data }) {
  useEffect(() => {
    localStorage.setItem("data", JSON.stringify(data));
  }, [data]);
  return <div>{data}</div>;
}
```

### Missing Query Key Dependencies

```typescript
// WRONG - missing chainId in query key
const { data } = useQuery({
  queryKey: ["transactions", address],
  queryFn: () => fetchTransactions(address, chainId),
});

// CORRECT - chainId in query key
const { data } = useQuery({
  queryKey: ["transactions", address, chainId],
  queryFn: () => fetchTransactions(address, chainId),
});
```

### Prop Drilling

```typescript
// WRONG - prop drilling
<Parent user={user}>
  <Child user={user}>
    <GrandChild user={user} />
  </Child>
</Parent>

// CORRECT - context or React Query
const UserContext = createContext<User | null>(null);
// or use useQuery to fetch user where needed
```

### XSS Vulnerability

```typescript
// WRONG - XSS risk
<div dangerouslySetInnerHTML={{ __html: userInput }} />

// CORRECT - sanitize or use text content
<div>{sanitize(userInput)}</div>
```

## Output Format

```markdown
## Frontend Code Review Report

### Summary

**Status:** APPROVED / NEEDS_CHANGES / BLOCKED

### Build Status

- Type Check: PASS/FAIL
- Build: PASS/FAIL
- Lint: PASS/FAIL

### Files Reviewed

1. `frontend/src/components/Example.tsx` - [status]
2. `frontend/src/pages/example.tsx` - [status]

### Consensus Results (for fixes)

| Fix   | Agent 1 | Agent 2 | Agent 3 | Agent 4 | Agent 5 | Result        |
| ----- | ------- | ------- | ------- | ------- | ------- | ------------- |
| Fix 1 | APPROVE | APPROVE | REJECT  | APPROVE | APPROVE | 4/5 IMPLEMENT |
| Fix 2 | REJECT  | REJECT  | REJECT  | APPROVE | REJECT  | 1/5 SKIP      |

### Issues Found

#### Critical (Must Fix)

1. [File:Line] - [Issue description]
   - **Consensus:** [X/5 agents agree]
   - **Fix:** [Proposed solution]

#### Major (Should Fix)

1. [File:Line] - [Issue description]

#### Minor (Consider Fixing)

1. [File:Line] - [Suggestion]

### Security Concerns

- [Any security issues found]

### Architecture Compliance

- [Any MVC/SOLID violations]

### Design Compliance

- [Any Kleidi design violations]

### Recommendations

1. [Suggested improvement 1]
2. [Suggested improvement 2]
```

## When to Use This Skill

Invoke this skill:

- Before committing frontend changes
- Before creating a PR with UI code
- After modifying React components
- After changing hooks or context
- When reviewing external contributions
- For security audits of frontend code
- When verifying CLAUDE.md compliance

## Files to Review

Frontend code is located in:

- `frontend/src/pages/` - Next.js pages (Layer 1)
- `frontend/src/components/` - React components (Layer 1)
- `frontend/src/hooks/` - Custom hooks (Layer 2)
- `frontend/src/clients/` - Service layer (Layer 3)
- `frontend/src/contexts/` - React contexts (Layer 4)
- `frontend/src/lib/` - Utility functions
- `frontend/src/styles/` - Global styles

**For layer architecture compliance, use the `frontend-architecture-review` skill.**

## Related Skills

| Skill                          | Usage                                                                        |
| ------------------------------ | ---------------------------------------------------------------------------- |
| `5-agent-review`               | Generic consensus protocol used by this skill                                |
| `frontend-architecture-review` | High-level layer architecture compliance (Presentation/Container/Data/State) |
| `test-review`                  | Validate test integrity after code changes                                   |
| `pr-watcher`                   | Monitor CI and evaluate PR feedback                                          |
| `code-review-findings`         | Evaluate automated code review findings                                      |
| `frontend-tester`              | Run frontend builds and visual tests                                         |
