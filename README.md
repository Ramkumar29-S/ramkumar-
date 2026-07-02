# Login Middleware (example)

This small example demonstrates a JWT-based login middleware for an Express app.

Quick start:

1. Install dependencies:

```bash
npm install
```

2. Start the server:

```bash
npm start
```

3. Example usage:

- Request a token:

- POST /login
	Body JSON: { "username": "demo", "password": "password" }

- POST /evaluation-service/auth
	Example Body JSON:

	{
		"email": "2317028@nec.edu.in",
		"name": "Ramkumar",
		"clientID": "19975f61-ce30-4fc0-8013-29fee1cb2a94",
		"clientSecret": "MEdfChzbkWeTYUKy",
		"rollNo": "2317028",
		"accessCode": "ERzUyx"
	}

	Response (201):

	{
		"token_type": "Bearer",
		"access_token": "<jwt>",
		"expires_in": 3600
	}

- Use token to call protected route:

GET /protected
Header: Authorization: Bearer <token>

Notes:
- This is a minimal example for local development. Replace the secret and user store for production.
- Set `JWT_SECRET` env var to override default secret.
