# פריסה ל-Render — מדריך שלב-אחר-שלב

מקבלים **שני לינקים**:
- `https://focusup.onrender.com` — האפליקציה (לשליחה למורה)
- `https://focusup-api.onrender.com` — ה-API (ברקע)

---

## שלב 1 — העלאה ל-GitHub

1. צרו repo חדש ב-GitHub (למשל `focusup`)
2. מהתיקייה `focusup` הריצו:

```bash
git init
git add .
git commit -m "FocusUp mock demo"
git branch -M main
git remote add origin https://github.com/YOUR_USER/focusup.git
git push -u origin main
```

---

## שלב 2 — חשבון Render

1. היכנסו ל-[render.com](https://render.com)
2. הירשמו (חינמי) עם חשבון GitHub

---

## שלב 3 — פריסת ה-API (קודם!)

1. **New +** → **Web Service**
2. חברו את ה-repo מ-GitHub
3. הגדרות:

| שדה | ערך |
|-----|-----|
| Name | `focusup-api` |
| Root Directory | *(ריק — או `focusup` אם ה-repo הוא תיקיית האב)* |
| Runtime | **Node** |
| Build Command | `npm install` |
| Start Command | `npm start` |
| Plan | **Free** |

4. **Create Web Service**
5. חכו ~2–3 דקות עד ש-**Live** מופיע
6. **העתיקו את ה-URL** — למשל: `https://focusup-api.onrender.com`
7. בדקו בדפדפן: `https://focusup-api.onrender.com/api/health` → אמור להחזיר `{"ok":true}`

---

## שלב 4 — פריסת האפליקציה (Frontend)

1. **New +** → **Static Site**
2. אותו repo מ-GitHub
3. הגדרות:

| שדה | ערך |
|-----|-----|
| Name | `focusup` |
| Root Directory | *(כמו בשלב 3)* |
| Build Command | `npm install && npm run build` |
| Publish Directory | `dist` |
| Plan | **Free** |

4. **Environment Variables** — הוסיפו:

| Key | Value |
|-----|-------|
| `VITE_API_URL` | `https://focusup-api.onrender.com` |

*(החליפו ב-URL האמיתי מהשלב הקודם — **בלי** `/api` בסוף)*

5. **Create Static Site**
6. חכו ל-build → תקבלו לינק כמו: `https://focusup.onrender.com`

---

## שלב 5 — בדיקה

פתחו את לינק האפליקציה ובדקו:
- [ ] מסך פתיחה נטען
- [ ] Onboarding עובד (יחיא, י״א)
- [ ] משימות מופיעות
- [ ] סשן פוקוס + "סיים מוקדם" עובד

---

## אופציה מהירה — Blueprint (שני השירותים בבת אחת)

1. **New +** → **Blueprint**
2. בחרו את ה-repo
3. Render יקרא את `render.yaml`
4. **חשוב:** אחרי הפריסה, ודאו ש-`VITE_API_URL` ב-Static Site מצביע ל-URL הנכון של ה-API
5. אם שיניתם את שם ה-API — עשו **Manual Deploy** מחדש ל-Static Site

---

## הערות חשובות

### שינה / כיבוי (Free tier)
בחינמי, השרת "נרדם" אחרי ~15 דקות ללא שימוש. **הטעינה הראשונה** אחרי שינה לוקחת 30–60 שניות — זה נורמלי.

### נתונים
בחינמי, `db.json` עלול להתאפס אחרי restart. לדמו זה בסדר — יש **"איפוס דמו"** במסך הישגים.

### Root Directory
אם ה-repo הוא `untitled folder 2` ולא רק `focusup`, הגדירו Root Directory ל-`focusup` בשני השירותים.

---

## הלינק לשליחה

שלחו למורה רק את לינק ה-**Static Site**:

```
https://focusup.onrender.com
```
