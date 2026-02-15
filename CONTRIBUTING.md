# Contributing to Dex Door

Thank you for your interest in contributing to Dex Door! This document provides guidelines and instructions for contributing.

## Getting Started

1. Fork the repository
2. Clone your fork: `git clone https://github.com/YOUR_USERNAME/dex-door.git`
3. Create a branch: `git checkout -b feature/your-feature-name`
4. Make your changes
5. Run tests: `npm test`
6. Commit your changes: `git commit -m 'Add some feature'`
7. Push to your fork: `git push origin feature/your-feature-name`
8. Create a Pull Request

## Development Workflow

### Prerequisites
- Node.js 18+
- npm or yarn
- Git

### Setup
```bash
npm install
cp .env.example .env.local
npm run dev
```

### Code Style
- We use ESLint and Prettier for code formatting
- Run `npm run lint` before committing
- Follow the existing code style

### Testing
- Write tests for new features
- Ensure all tests pass: `npm test`
- Aim for >70% code coverage

## Pull Request Guidelines

### Before Submitting
- [ ] Code follows the project's style guidelines
- [ ] Tests pass locally
- [ ] New features have tests
- [ ] Documentation is updated
- [ ] Commit messages are clear and descriptive

### PR Description Template
```markdown
## What does this PR do?
Brief description of the changes

## Why is this change needed?
Context and motivation

## How was this tested?
Testing approach and results

## Screenshots (if applicable)
Visual changes

## Checklist
- [ ] Tests pass
- [ ] Documentation updated
- [ ] No breaking changes
```

## Reporting Bugs

### Before Reporting
- Check existing issues
- Verify it's reproducible
- Gather relevant information

### Bug Report Template
```markdown
**Describe the bug**
Clear description of the issue

**To Reproduce**
Steps to reproduce:
1. Go to '...'
2. Click on '...'
3. See error

**Expected behavior**
What should happen

**Screenshots**
If applicable

**Environment:**
- Browser: [e.g., Chrome 120]
- OS: [e.g., macOS 14]
- Version: [e.g., 1.0.0]

**Additional context**
Any other information
```

## Feature Requests

We welcome feature suggestions! Please:
1. Check existing feature requests
2. Describe the feature clearly
3. Explain the use case
4. Consider implementation complexity

## Code of Conduct

- Be respectful and inclusive
- Welcome newcomers
- Accept constructive criticism
- Focus on what's best for the project

## Questions?

Feel free to open a GitHub issue with the `question` label.

Thank you for contributing! 🙏
