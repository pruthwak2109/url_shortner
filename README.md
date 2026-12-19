# url_shortner
# 🔗 LinkShort – URL Shortener

A full-stack URL Shortener application that transforms long URLs into short, shareable links. It also allows users to manage their shortened URLs and track link clicks through a simple dashboard.

## 🌐 Live Demo

**Frontend:** [LinkShort Website](https://url-shortner-zq8g.netlify.app/)

**Backend:** [Render API](https://url-shortner-mday.onrender.com/)

## ✨ Features

- **Shorten URLs:** Convert long URLs into short, unique links.
- **Link Management:** View all previously created shortened URLs.
- **Click Tracking:** Track how many times each shortened link has been accessed.
- **URL Redirection:** Automatically redirect users to the original URL.
- **Update URLs:** Change the destination of an existing short link.
- **Delete URLs:** Remove shortened links when no longer needed.
- **Dashboard:** View total links, total clicks, recently created links and active links.
- **Copy and Share:** Easily access and share shortened URLs.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| HTML | Website structure |
| CSS | Styling and responsive layout |
| JavaScript | Frontend functionality |
| Node.js | Backend runtime |
| Express.js | REST API and server |
| MongoDB Atlas | Cloud database |
| Mongoose | Database modelling |
| Git & GitHub | Version control |
| Render | Backend deployment |
| Netlify | Frontend deployment |

## 📂 Project Structure

```text
url-shortener/
│
├── models/
│   └── URL.js
│
├── public/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── .gitignore
├── package.json
├── package-lock.json
├── server.js
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/pruthwak2109/url_shortner.git
```

### 2. Navigate to the project directory

```bash
cd url_shortner
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file in the project root:

```env
MONGO_URI=your_mongodb_connection_string
PORT=3000
```

Replace the MongoDB URI with your own MongoDB Atlas connection string.

### 5. Start the server

```bash
npm start
```

The application will run locally at:

`http://localhost:3000`

## 🔌 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/shorten` | Create a short URL |
| GET | `/urls` | Retrieve all shortened URLs |
| GET | `/shorten/:shortCode` | Retrieve a URL by its short code |
| PUT | `/shorten/:shortCode` | Update an existing URL |
| DELETE | `/shorten/:shortCode` | Delete a shortened URL |
| GET | `/shorten/:shortCode/stats` | Retrieve URL statistics |
| GET | `/:shortCode` | Redirect to the original URL |

### Example POST Request

**Endpoint:** `/shorten`

```json
{
  "url": "https://www.google.com"
}
```

## ☁️ Deployment

- Frontend hosted on Netlify.
- Backend hosted on Render.
- Database hosted on MongoDB Atlas.

## 🚀 Future Improvements

- User authentication and individual accounts.
- Custom short URL aliases.
- QR code generation.
- More detailed click analytics.
- Link expiration options.

## 👩‍💻 Author

**Pruthwa Kothekar**

Second Year Computer Science Engineering Student

[GitHub](https://github.com/pruthwak2109)

---

⭐ If you find this project useful, feel free to explore and share it!
