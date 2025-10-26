const express = require("express");
const cors = require("cors");
const app = express();

app.use(cors());
app.use(express.json());

// 📚 Enhanced Book Data
const books = [
  {
    id: 1,
    title: "Atomic Habits",
    author: "James Clear",
    genre: "Self-Improvement",
    description: "An easy & proven way to build good habits and break bad ones. Focuses on small, consistent changes that lead to big results.",
    year: 2018,
    rating: 4.8
  },
  {
    id: 2,
    title: "Deep Work",
    author: "Cal Newport",
    genre: "Self-Improvement",
    description: "Teaches how to focus without distraction on cognitively demanding tasks — perfect for students and professionals alike.",
    year: 2016,
    rating: 4.6
  },
  {
    id: 3,
    title: "The Subtle Art of Not Giving a F*ck",
    author: "Mark Manson",
    genre: "Self-Improvement",
    description: "A refreshing approach to living a good life — embracing struggles instead of avoiding them.",
    year: 2016,
    rating: 4.5
  },
  {
    id: 4,
    title: "The Midnight Library",
    author: "Matt Haig",
    genre: "Fiction",
    description: "A beautiful novel about life, regrets, and the infinite possibilities we face with every decision.",
    year: 2020,
    rating: 4.7
  },
  {
    id: 5,
    title: "The Alchemist",
    author: "Paulo Coelho",
    genre: "Fiction",
    description: "A philosophical story of a young shepherd who embarks on a journey to discover his personal legend.",
    year: 1988,
    rating: 4.9
  },
];

// Helper function to send pretty JSON responses
const sendPrettyJson = (res, data) => {
  const accept = res.req.headers.accept || '';
  
  // If request comes from browser, send formatted HTML
  if (accept.includes('text/html')) {
    res.send(`
      <!DOCTYPE html>
      <html lang="en">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>BookVerse API Response</title>
        <style>
          * { margin: 0; padding: 0; box-sizing: border-box; }
          body {
            font-family: 'Monaco', 'Courier New', monospace;
            background: linear-gradient(135deg, #3e2723 0%, #5d4037 100%);
            min-height: 100vh;
            padding: 40px 20px;
          }
          .container {
            max-width: 1000px;
            margin: 0 auto;
            background: #2c2416;
            border-radius: 16px;
            box-shadow: 0 20px 60px rgba(0,0,0,0.4);
            overflow: hidden;
            border: 2px solid rgba(141, 110, 99, 0.3);
          }
          .header {
            background: #3e2723;
            padding: 20px 30px;
            border-bottom: 2px solid #8d6e63;
          }
          .header h2 {
            color: #d4a574;
            font-size: 1.2em;
            font-weight: 600;
          }
          .header a {
            color: #c89666;
            text-decoration: none;
            font-size: 0.9em;
            margin-left: 20px;
          }
          .header a:hover { color: #d4a574; }
          .json-content {
            padding: 30px;
            overflow-x: auto;
          }
          pre {
            color: #d7ccc8;
            font-size: 14px;
            line-height: 1.6;
          }
          .json-key { color: #d4a574; }
          .json-string { color: #c89666; }
          .json-number { color: #a1887f; }
          .json-boolean { color: #8d6e63; }
          .json-null { color: #8d6e63; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h2>📖 BookVerse API Response</h2>
            <a href="/">← Back to Home</a>
          </div>
          <div class="json-content">
            <pre>${syntaxHighlight(JSON.stringify(data, null, 2))}</pre>
          </div>
        </div>
      </body>
      </html>
    `);
  } else {
    // For API clients (Android Studio, Postman, etc), send regular JSON
    res.json(data);
  }
};

// Syntax highlighting for JSON
const syntaxHighlight = (json) => {
  json = json.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  return json.replace(/("(\\u[a-zA-Z0-9]{4}|\\[^u]|[^\\"])*"(\s*:)?|\b(true|false|null)\b|-?\d+(?:\.\d*)?(?:[eE][+\-]?\d+)?)/g, (match) => {
    let cls = 'json-number';
    if (/^"/.test(match)) {
      if (/:$/.test(match)) {
        cls = 'json-key';
      } else {
        cls = 'json-string';
      }
    } else if (/true|false/.test(match)) {
      cls = 'json-boolean';
    } else if (/null/.test(match)) {
      cls = 'json-null';
    }
    return '<span class="' + cls + '">' + match + '</span>';
  });
};

// 🌈 Home route — Modern landing page
app.get("/", (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>BookVerse API</title>
      <style>
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }
        
        body {
          font-family: 'Georgia', 'Times New Roman', serif;
          background: linear-gradient(135deg, #3e2723 0%, #5d4037 50%, #6d4c41 100%);
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
        }
        
        .container {
          max-width: 900px;
          width: 100%;
        }
        
        .hero {
          text-align: center;
          margin-bottom: 50px;
          animation: fadeIn 0.8s ease-in;
        }
        
        .hero h1 {
          font-size: 3.5em;
          font-weight: 800;
          color: #fdf6e3;
          margin-bottom: 15px;
          text-shadow: 0 4px 20px rgba(0,0,0,0.4);
          font-family: 'Georgia', serif;
        }
        
        .hero .highlight {
          background: linear-gradient(120deg, #d4a574, #c89666);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        
        .hero p {
          font-size: 1.3em;
          color: #d7ccc8;
          margin-bottom: 10px;
        }
        
        .badge {
          display: inline-block;
          background: rgba(93, 64, 55, 0.6);
          backdrop-filter: blur(10px);
          padding: 8px 16px;
          border-radius: 20px;
          color: #d4a574;
          font-size: 0.9em;
          margin-top: 10px;
          border: 1px solid rgba(212, 165, 116, 0.3);
        }
        
        .endpoints {
          background: #efebe9;
          backdrop-filter: blur(20px);
          border-radius: 24px;
          padding: 40px;
          box-shadow: 0 20px 60px rgba(0,0,0,0.4);
          animation: slideUp 0.8s ease-out 0.2s both;
          border: 2px solid rgba(141, 110, 99, 0.2);
        }
        
        .endpoints h2 {
          color: #3e2723;
          font-size: 1.8em;
          margin-bottom: 30px;
          text-align: center;
          font-family: 'Georgia', serif;
        }
        
        .endpoint-card {
          background: linear-gradient(135deg, #6d4c41 0%, #5d4037 100%);
          border-radius: 16px;
          padding: 24px;
          margin-bottom: 20px;
          transition: all 0.3s ease;
          cursor: pointer;
          border: 1px solid rgba(212, 165, 116, 0.3);
        }
        
        .endpoint-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 10px 30px rgba(93, 64, 55, 0.5);
          background: linear-gradient(135deg, #795548 0%, #6d4c41 100%);
        }
        
        .endpoint-card:last-child {
          margin-bottom: 0;
        }
        
        .endpoint-method {
          display: inline-block;
          background: rgba(212, 165, 116, 0.3);
          color: #fdf6e3;
          padding: 4px 12px;
          border-radius: 6px;
          font-size: 0.75em;
          font-weight: 700;
          letter-spacing: 1px;
          margin-bottom: 10px;
          border: 1px solid rgba(212, 165, 116, 0.5);
        }
        
        .endpoint-path {
          color: #fdf6e3;
          font-size: 1.3em;
          font-weight: 600;
          font-family: 'Courier New', monospace;
          margin-bottom: 8px;
        }
        
        .endpoint-desc {
          color: #d7ccc8;
          font-size: 0.95em;
          line-height: 1.5;
        }
        
        .stats {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
          gap: 20px;
          margin-top: 30px;
        }
        
        .stat-card {
          background: linear-gradient(135deg, #8d6e63 0%, #795548 100%);
          border-radius: 16px;
          padding: 20px;
          text-align: center;
          color: #fdf6e3;
          border: 1px solid rgba(212, 165, 116, 0.3);
        }
        
        .stat-number {
          font-size: 2.5em;
          font-weight: 800;
          margin-bottom: 5px;
          color: #d4a574;
        }
        
        .stat-label {
          font-size: 0.9em;
          opacity: 0.9;
          color: #d7ccc8;
        }
        
        .footer {
          text-align: center;
          margin-top: 40px;
          color: #d7ccc8;
          font-size: 0.95em;
        }
        
        .footer a {
          color: #d4a574;
          text-decoration: none;
          font-weight: 600;
        }
        
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @media (max-width: 768px) {
          .hero h1 {
            font-size: 2.2em;
          }
          
          .hero p {
            font-size: 1.1em;
          }
          
          .endpoints {
            padding: 30px 20px;
          }
          
          .endpoint-card {
            padding: 20px;
          }
        }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="hero">
          <h1>📖 <span class="highlight">BookVerse</span> API</h1>
          <p>Your cozy digital library where fiction meets self-growth</p>
          <span class="badge">🚀 v1.0 • Ready to use</span>
        </div>
        
        <div class="endpoints">
          <h2>🎯 Available Endpoints</h2>
          
          <div class="endpoint-card" onclick="window.location.href='/books'">
            <div class="endpoint-method">GET</div>
            <div class="endpoint-path">/books</div>
            <div class="endpoint-desc">Retrieve all books in the collection with complete details</div>
          </div>
          
          <div class="endpoint-card" onclick="window.location.href='/books/self-improvement'">
            <div class="endpoint-method">GET</div>
            <div class="endpoint-path">/books/self-improvement</div>
            <div class="endpoint-desc">Filter books by Self-Improvement genre</div>
          </div>
          
          <div class="endpoint-card" onclick="window.location.href='/books/fiction'">
            <div class="endpoint-method">GET</div>
            <div class="endpoint-path">/books/fiction</div>
            <div class="endpoint-desc">Filter books by Fiction genre</div>
          </div>
          
          <div class="endpoint-card">
            <div class="endpoint-method">GET</div>
            <div class="endpoint-path">/books/:id</div>
            <div class="endpoint-desc">Get a specific book by its ID (e.g., /books/1)</div>
          </div>
          
          <div class="stats">
            <div class="stat-card">
              <div class="stat-number">${books.length}</div>
              <div class="stat-label">Total Books</div>
            </div>
            <div class="stat-card">
              <div class="stat-number">${books.filter(b => b.genre === "Fiction").length}</div>
              <div class="stat-label">Fiction</div>
            </div>
            <div class="stat-card">
              <div class="stat-number">${books.filter(b => b.genre === "Self-Improvement").length}</div>
              <div class="stat-label">Self-Help</div>
            </div>
          </div>
        </div>
        
        <div class="footer">
          Made with ❤️ by <a href="#">Mayla</a> • Powered by Node.js + Express
        </div>
      </div>
    </body>
    </html>
  `);
});

// 📚 All Books
app.get("/books", (req, res) => {
  const response = {
    success: true,
    count: books.length,
    data: books
  };
  sendPrettyJson(res, response);
});

// 💪 Self-Improvement Books
app.get("/books/self-improvement", (req, res) => {
  const selfBooks = books.filter((b) => b.genre === "Self-Improvement");
  const response = {
    success: true,
    genre: "Self-Improvement",
    count: selfBooks.length,
    data: selfBooks
  };
  sendPrettyJson(res, response);
});

// 🌸 Fiction Books
app.get("/books/fiction", (req, res) => {
  const fictionBooks = books.filter((b) => b.genre === "Fiction");
  const response = {
    success: true,
    genre: "Fiction",
    count: fictionBooks.length,
    data: fictionBooks
  };
  sendPrettyJson(res, response);
});

// 📖 Single Book by ID
app.get("/books/:id", (req, res) => {
  const book = books.find((b) => b.id === parseInt(req.params.id));
  if (!book) {
    const response = { 
      success: false,
      message: "Book not found 📚❌" 
    };
    return res.status(404).json(response);
  }
  const response = {
    success: true,
    data: book
  };
  sendPrettyJson(res, response);
});

// 404 Handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Endpoint not found. Visit / for available endpoints."
  });
});

// 🚀 Start Server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`
╔═══════════════════════════════════════╗
║   📖 BookVerse API is now live! 🚀   ║
╠═══════════════════════════════════════╣
║   �� http://localhost:${PORT}           ║
║   📚 ${books.length} books available              ║
╚═══════════════════════════════════════╝
  `);
});
