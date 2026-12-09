# Contributing to DineSync

Thank you for contributing to DineSync!

## Development Workflow

1. Branch from `main` using a descriptive prefix (`feat/`, `fix/`, `docs/`, `chore/`).
2. Keep changes focused and atomic.
3. Run client checks before opening a pull request:
   ```bash
   npm --prefix client run lint
   npm --prefix client run build
   ```
4. Run server tests:
   ```bash
   npm --prefix server test
   ```
5. Open a pull request against `main` with a clear summary of your changes.
