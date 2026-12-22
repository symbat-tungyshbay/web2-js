Name: Tungyshbay Symbat
Group: SE-2510

## Steps
1. **Project setup:** initialized with `npm init -y` and installed Express.
![](screenshots/image1.png)
2. **Server:** `app.js` listens on port 3000 and parses JSON with `express.json()`.
![](screenshots/image2.png)
3. **MVC:** `models/` manage the data, `controllers/` build responses, `routes/` map endpoints. There are no views because no frontend is required. Shared factory functions avoid repeating CRUD code.
![](screenshots/image3.png)
4. **Modular routing:** `profileRoutes.js` and `skillRoutes.js` use `express.Router()`.
![](screenshots/image4.png)
5. **CRUD:** implemented for profiles and skills.
![Get all profiles](screenshots/1.png)
![Get profile by ID](screenshots/2.png)
![Create profile](screenshots/3.png)
![Update profile](screenshots/4.png)
![Delete profile](screenshots/5.png)
6. **Middleware and errors:** request logging, ID and field validation, a 404 handler and a central error handler.
![Missing fields](screenshots/6.png)
![Invalid email](screenshots/7.png)
![Invalid ID](screenshots/8.png)
![Malformed JSON](screenshots/9.png)
![Profile not found](screenshots/10.png)
![Unknown route](screenshots/11.png)
7. **Testing:** import `postman/portfolio.postman_collection.json` into Postman.

## Testing screenshots
### 1. Get all profiles
`GET /api/profiles`, expected status **200**

![Get all profiles](screenshots/1.png)

### 2. Get profile by ID
`GET /api/profiles/1`, expected status **200**

![Get profile by ID](screenshots/2.png)

### 3. Create profile
`POST /api/profiles`, expected status **201**

![Create profile](screenshots/3.png)

### 4. Update profile
`PUT /api/profiles/2`, expected status **200**

![Update profile](screenshots/4.png)

### 5. Delete profile
`DELETE /api/profiles/2`, expected status **200**

![Delete profile](screenshots/5.png)

### 6. Missing fields
`POST /api/profiles`, expected status **400**

![Missing fields](screenshots/6.png)

### 7. Invalid email
`POST /api/profiles`, expected status **400**

![Invalid email](screenshots/7.png)

### 8. Invalid ID
`GET /api/profiles/abc`, expected status **400**

![Invalid ID](screenshots/8.png)

### 9. Malformed JSON
`POST /api/profiles`, expected status **400**

![Malformed JSON](screenshots/9.png)

### 10. Profile not found
`GET /api/profiles/999`, expected status **404**

![Profile not found](screenshots/10.png)

### 11. Unknown route
`GET /api/unknown`, expected status **404**

![Unknown route](screenshots/11.png)

### 12. Get all skills
`GET /api/skills`, expected status **200**

![Get all skills](screenshots/12.png)

### 13. Get skill by ID
`GET /api/skills/1`, expected status **200**

![Get skill by ID](screenshots/13.png)

### 14. Create skill
`POST /api/skills`, expected status **201**

![Create skill](screenshots/14.png)

### 15. Update skill
`PUT /api/skills/2`, expected status **200**

![Update skill](screenshots/15.png)

### 16. Delete skill
`DELETE /api/skills/2`, expected status **200**

![Delete skill](screenshots/16.png)

## Summary
The application is split into routes, controllers and models, so each part has one responsibility. Validation runs as middleware before the controllers, and unexpected errors are handled in one place. A next step would be saving data to JSON files or a database.
