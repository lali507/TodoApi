# TodoApi – אפליקציית משימות

| תיקייה | תיאור |
|---|---|
| `server/` | שרת Minimal API ב-.NET 10 + Entity Framework Core + MySQL |
| `ToDoListReact/` | לקוח React (Create React App) עם axios |

## הרצה מקומית

**שרת**
1. לעדכן את מחרוזת החיבור `ToDoDB` ב-`server/appsettings.json` (או במשתנה סביבה `ToDoDB`).
2. `cd server && dotnet run` – השרת עולה על `http://localhost:5235`, Swagger ב-`/swagger`.

**לקוח**
1. ליצור קובץ `ToDoListReact/.env` עם השורה `REACT_APP_API_URL=http://localhost:5235`.
2. `cd ToDoListReact && npm install && npm start`.

## נקודות קצה

| Method | Route | פעולה |
|---|---|---|
| GET | `/items` | שליפת כל המשימות |
| POST | `/items` | הוספת משימה |
| PUT | `/items/{id}` | עדכון משימה |
| DELETE | `/items/{id}` | מחיקת משימה |

## פריסה ב-Render

- **שרת** – Web Service, Language: Docker, Root Directory: `server`, משתנה סביבה `ToDoDB`.
- **לקוח** – Static Site, Root Directory: `ToDoListReact`, Build Command: `npm install && npm run build`, Publish Directory: `build`, משתנה סביבה `REACT_APP_API_URL` עם כתובת השרת.
