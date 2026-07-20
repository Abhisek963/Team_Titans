# Coding Standards & Code Quality Guidelines

## Frontend (React + Vite)
- Use functional components with hooks.
- Lint code using `npm run lint` before committing.
- Ensure all interactive elements have unique, descriptive IDs or standard accessibility tags.
- Follow Prettier formatting rules configured in `frontend/.prettierrc`.

## Backend (Python FastAPI)
- Use PEP 8 guidelines.
- Format python files using `black` and `isort`:
  ```bash
  black app/
  isort app/
  ```
- Use type hints on all function signatures.
- Write tests inside `app/tests/` using `pytest`.
