# CRUD Web Application

This is a simple CRUD (Create, Read, Update, Delete) web application built using Node.js, PostgreSQL, and vanilla JavaScript. The application allows users to manage items in a database through a web interface.

## Project Structure

```
crud-web-app
├── src
│   ├── server.js            # Entry point of the application
│   ├── db
│   │   └── index.js         # Database connection setup
│   ├── routes
│   │   └── crud.js          # CRUD routes
│   ├── controllers
│   │   └── crudController.js # Controller for handling CRUD operations
│   ├── public
│   │   ├── index.html       # Main HTML file
│   │   ├── styles.css       # Styles for the application
│   │   └── app.js           # Client-side JavaScript
│   └── models
│       └── itemModel.js     # Model for item structure and database interaction
├── package.json             # NPM configuration file
└── README.md                # Project documentation
```

## Setup Instructions

1. **Clone the repository:**
   ```
   git clone <repository-url>
   cd crud-web-app
   ```

2. **Install dependencies:**
   ```
   npm install
   ```

3. **Set up PostgreSQL:**
   - Ensure you have PostgreSQL installed and running.
   - Create a database for the application.
   - Update the database connection details in `src/db/index.js`.

4. **Run the application:**
   ```
   npm start
   ```

5. **Access the application:**
   Open your web browser and navigate to `http://localhost:3000`.

## Database Table Setup

Create the following table in your PostgreSQL database before running the application:

```sql
CREATE TABLE items (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    completed BOOLEAN DEFAULT FALSE,
    created_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);  

CREATE TABLE IF NOT EXISTS items (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    description TEXT,
    completed INTEGER DEFAULT 0,
    created_date TEXT DEFAULT CURRENT_TIMESTAMP,
    updated_date TEXT DEFAULT CURRENT_TIMESTAMP,
    "order" INTEGER DEFAULT 0
);
```

## Usage

- Use the web interface to create, read, update, and delete items.
- The application communicates with the server using AJAX requests.

## Contributing

Feel free to submit issues or pull requests for improvements or bug fixes. 

## License

This project is licensed under the MIT License.