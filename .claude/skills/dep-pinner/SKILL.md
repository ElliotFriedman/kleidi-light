---
name: dep-pinner
description: Enforces exact version pinning for all package.json dependencies. Detects and fixes floating versions (^, ~, >, >=, <, <=) to ensure reproducible builds. Keywords include package.json, dependencies, version pinning, npm, yarn, reproducible builds, lockfile, semver, devDependencies.
license: MIT
metadata:
  author: Kleidi Wallet, Inc.
  version: "1.0.0"
---

# Dependency Pinner Skill

Ensures all package dependencies are pinned to exact versions (no `^`, `~`, `>`, `>=`, `<`, `<=` prefixes). This guarantees reproducible builds across environments and prevents unexpected breaking changes from transitive dependency updates.

## Why Pin Dependencies?

- **Reproducible builds**: Same code produces same result everywhere
- **No surprise breakages**: Updates happen intentionally, not accidentally
- **Audit trail**: Clear visibility into exactly what versions are installed
- **Security**: Explicit control over which versions enter the codebase

## When to Use

Invoke this skill:

- **Before committing** - after adding any new npm package
- **After `yarn add`** - automatically detects floating versions
- **During code review** - verify no unpinned deps slipped through
- **Periodically** - codebase hygiene check

## Project Package Files

The following package.json files are scanned (node_modules excluded):

```bash
find . -name "package.json" -not -path "*/node_modules/*" -not -path "*/.next/*"
```

Expected locations:

- `package.json` (root monorepo)
- `frontend/package.json`
- `backend/package.json`
- `shared/package.json`
- `docs-site/package.json` (if present)

## Workflow

### Step 1: Scan All Package Files

```bash
# Find all project package.json files
find . -name "package.json" -not -path "*/node_modules/*" -not -path "*/.next/*" -not -path "*/generated/*"
```

### Step 2: Detect Floating Versions

For each package.json, check for version specifiers with prefixes:

**Floating (BAD):**

- `"^1.2.3"` - caret range (allows minor/patch updates)
- `"~1.2.3"` - tilde range (allows patch updates)
- `">=1.2.3"` - greater than or equal
- `">1.2.3"` - greater than
- `"<=1.2.3"` - less than or equal
- `"<1.2.3"` - less than
- `"1.2.x"` - x-range
- `"*"` - any version

**Pinned (GOOD):**

- `"1.2.3"` - exact version
- `"*"` - ONLY acceptable for workspace packages (e.g., `"@kleidi/shared": "*"`)

### Step 3: Report Findings

```markdown
## Dependency Pin Audit Report

### Summary

- Files scanned: X
- Floating versions found: Y
- Action required: YES/NO

### Unpinned Dependencies Found

| File                 | Package      | Current | Should Be |
| -------------------- | ------------ | ------- | --------- |
| backend/package.json | @otplib/core | ^12.0.1 | 12.0.1    |
| backend/package.json | dotenv       | ^17.2.3 | 17.2.3    |

### Workspace References (Acceptable)

| File                 | Package        | Version | Status         |
| -------------------- | -------------- | ------- | -------------- |
| backend/package.json | @kleidi/shared | \*      | OK (workspace) |
```

### Step 4: Auto-Fix Unpinned Dependencies

For each floating version, strip the prefix:

```bash
# Example: Fix a single dependency in backend/package.json
# Before: "@otplib/core": "^12.0.1"
# After:  "@otplib/core": "12.0.1"
```

Use precise JSON editing to update only the version string, preserving formatting.

### Step 5: Update Lockfile (MANDATORY)

After fixing any floating versions, **always** run yarn install to update the lockfile:

```bash
yarn install
```

This ensures:

- The lockfile (`yarn.lock`) reflects the exact pinned versions
- Cloudflare and other CI/CD platforms get consistent builds
- No version drift between package.json and lockfile

## Detection Script

Run this to find all floating versions:

```bash
# Find all floating versions in package.json files
for file in $(find . -name "package.json" -not -path "*/node_modules/*" -not -path "*/.next/*" -not -path "*/generated/*"); do
  echo "=== $file ==="
  # Extract dependencies and devDependencies with floating versions
  node -e "
    const pkg = require('$file');
    const floatingPattern = /^[\^~><]/;
    const check = (deps, type) => {
      if (!deps) return;
      Object.entries(deps).forEach(([name, version]) => {
        if (floatingPattern.test(version)) {
          console.log(type + ': ' + name + ' = ' + version);
        }
      });
    };
    check(pkg.dependencies, 'dep');
    check(pkg.devDependencies, 'devDep');
  "
done
```

## Automated Fix Commands

### Quick Fix for Known Patterns

```bash
# Remove ^ prefix from all deps in a file
sed -i '' 's/"\^/"/g' package.json

# More precise: only in dependencies/devDependencies sections
# Use Edit tool for precision
```

### Recommended: Use Edit Tool

For each floating dependency, use the Edit tool to replace:

```
OLD: "@otplib/core": "^12.0.1"
NEW: "@otplib/core": "12.0.1"
```

## Exceptions

### Workspace References

Workspace packages (monorepo internal) use `*` to reference the local version:

```json
{
  "dependencies": {
    "@kleidi/shared": "*" // OK - workspace reference
  }
}
```

### Git/URL Dependencies

Some deps may use git URLs or file paths - these are acceptable:

```json
{
  "dependencies": {
    "some-fork": "github:user/repo#commit" // OK - specific commit
  }
}
```

## Integration with Development Workflow

### After `yarn add`

When adding a new package, yarn typically adds it with `^`:

```bash
yarn add some-package
# Results in: "some-package": "^1.2.3"
```

**Immediately run dep-pinner skill to fix:**

```markdown
1. Run detection script
2. Fix any floating versions found
3. Run `yarn install` to update lockfile (MANDATORY for Cloudflare)
4. Verify build still works
```

### Pre-Commit Hook

Consider adding to Phase 5 (Commit & Push):

```
[Before Commit]
    ↓
[Dep Pinner Check] ──── FLOATING FOUND ──→ Fix & Retry
    ↓ ALL PINNED
[Commit]
```

## Output Format

### Clean Report (No Issues)

```markdown
## Dependency Pin Audit

**Status:** PASS
**Files Scanned:** 5
**Floating Versions:** 0

All dependencies are properly pinned. Ready to commit.
```

### Issues Found Report

````markdown
## Dependency Pin Audit

**Status:** FAIL - ACTION REQUIRED
**Files Scanned:** 5
**Floating Versions:** 4

### Unpinned Dependencies

#### backend/package.json

| Type   | Package                | Current | Fixed  |
| ------ | ---------------------- | ------- | ------ |
| dep    | @otplib/core           | ^12.0.1 | 12.0.1 |
| dep    | @otplib/preset-default | ^12.0.1 | 12.0.1 |
| dep    | @simplewebauthn/server | ^13.2.2 | 13.2.2 |
| dep    | dotenv                 | ^17.2.3 | 17.2.3 |
| dep    | otplib                 | ^12.0.1 | 12.0.1 |
| dep    | qrcode                 | ^1.5.4  | 1.5.4  |
| devDep | @simplewebauthn/types  | ^12.0.0 | 12.0.0 |
| devDep | @types/qrcode          | ^1.5.6  | 1.5.6  |

### Fix Applied

All floating versions have been pinned. Please verify with:

```bash
yarn install
git diff package.json
```
````

### Next Steps

1. Review the version changes
2. Run `yarn install` to update lockfile
3. Run tests to verify compatibility
4. Commit the changes

````

## Verification After Fix

After pinning dependencies:

```bash
# 1. Reinstall to update lockfile
yarn install

# 2. Verify no floating versions remain
grep -E '"\^|"~|">=|">|"<=|"<' */package.json package.json

# 3. Run tests to ensure compatibility
yarn test
````

## Common Packages That Need Pinning

Packages frequently added with floating versions:

| Package    | Typical Float | Pin To |
| ---------- | ------------- | ------ |
| @types/\*  | ^X.Y.Z        | X.Y.Z  |
| dotenv     | ^X.Y.Z        | X.Y.Z  |
| jest       | ^X.Y.Z        | X.Y.Z  |
| typescript | ^X.Y.Z        | X.Y.Z  |
| eslint     | ^X.Y.Z        | X.Y.Z  |

## Decision Matrix

| Version Format    | Status     | Action               |
| ----------------- | ---------- | -------------------- |
| `"1.2.3"`         | Pinned     | None                 |
| `"^1.2.3"`        | Floating   | Strip ^              |
| `"~1.2.3"`        | Floating   | Strip ~              |
| `">=1.2.3"`       | Floating   | Research & pin exact |
| `"*"` (workspace) | Acceptable | None                 |
| `"*"` (external)  | Bad        | Research & pin exact |
| `"git+..."`       | Acceptable | Verify commit hash   |

## Maintenance

Run this skill:

1. **After any `yarn add`** - immediate check
2. **Before committing** - part of Phase 5
3. **Weekly** - codebase hygiene
4. **After merges** - verify no floating deps from other branches
