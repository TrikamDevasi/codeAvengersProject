# Contributing to AI Mutual Fund Advisor

Thank you for your interest in contributing! Please follow these guidelines.

## Getting Started

1. Fork the repository and clone your fork.
2. Follow the setup guide in [setup.md](./setup.md).
3. Create a feature branch: `git checkout -b feature/your-feature-name`.

## Code Style

- **Frontend** (`advisor-frontend`): ESLint + Prettier. Run `npm run lint` before committing.
- **Backend** (`advisor-backend`): Standard Node.js conventions. Use `async/await`.
- **Analytics** (`advisor-analytics`): Follow PEP 8. Run `black .` before committing.

## Commit Messages

Use [Conventional Commits](https://www.conventionalcommits.org/):
- `feat: add voice input support`
- `fix: correct fund scoring formula`
- `docs: update API endpoint docs`

## Pull Request Process

1. Ensure all tests pass.
2. Update documentation if you've changed behaviour.
3. Request a review from at least one team member.
4. Squash commits before merging.

## Reporting Issues

Open a GitHub Issue with:
- A clear title and description
- Steps to reproduce (for bugs)
- Expected vs actual behaviour
