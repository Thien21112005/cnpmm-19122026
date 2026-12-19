# Contributing Guidelines

Thank you for your interest in contributing to this project. Please follow the conventions below to keep the codebase clean and consistent.

## Development Setup

1. Fork and clone the repository.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the test suite:
   ```bash
   npm test
   ```

## Branching & Commit Convention

This repository follows [Conventional Commits](https://www.conventionalcommits.org/):

- `feat(scope): add new capability`
- `fix(scope): resolve a defect`
- `docs: update documentation`
- `refactor(scope): restructure code without changing behavior`
- `test(scope): add or update tests`
- `build(scope): update build or container configuration`
- `chore: routine maintenance`

## Pull Request Checklist

- All existing and new tests pass via `npm test`.
- New endpoints include automated tests covering success and error paths.
- Input validation is enforced at the route/controller boundary.
- Documentation (`README.md`, Postman collection) stays aligned with API changes.
