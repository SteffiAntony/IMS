# Inventory Management API

A RESTful API for managing book inventory built with Node.js, Express.js, and MongoDB. Features input validation, internationalization (i18n) support for multiple languages, and CRUD operations for books.

## Features

- **CRUD Operations**: Create, Read, Update, and Delete books in the inventory
- **Input Validation**: Comprehensive validation using express-validator
- **Internationalization**: Support for multiple languages (English, Swedish, German)
- **MongoDB Integration**: Uses Mongoose for database operations
- **Environment Configuration**: Secure configuration with dotenv

## Tech Stack

- **Backend**: Node.js, Express.js
- **Database**: MongoDB with Mongoose ODM
- **Validation**: express-validator
- **Internationalization**: i18next with i18next-fs-backend and i18next-http-middleware
- **Development**: Nodemon for auto-restart

## Installation

1. Clone the repository:

   ```bash
   git clone <repository-url>
   cd inventory-management
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Create a `.env` file in the root directory and add your MongoDB connection string:

   ```
   CONNECTION_STRING=mongodb://localhost:27017/inventory
   ```

4. Start the server:
   ```bash
   npm start
   ```

The server will run on `http://localhost:3000`.

## API Endpoints

### Books

- **GET /books** - Retrieve all books
- **GET /books/:id** - Retrieve a specific book by ID
- **POST /books** - Create a new book
- **PUT /books/:id** - Update an existing book
- **DELETE /books/:id** - Delete a book

### Request/Response Examples

#### Create Book (POST /books)

```json
{
  "bookName": "Sample Book",
  "countInStock": 10,
  "price": 25.99,
  "image": "https://example.com/image.jpg"
}
```

#### Response

```json
{
  "message": "Book created successfully",
  "_id": "60d5ecb74b24c72b8c8b4567",
  "bookName": "Sample Book",
  "countInStock": 10,
  "price": 25.99,
  "image": "https://example.com/image.jpg",
  "dateCreated": "2023-06-25T10:30:00.000Z",
  "id": "60d5ecb74b24c72b8c8b4567"
}
```

## Internationalization

The API supports multiple languages. Set the `Accept-Language` header to switch languages:

- `en` - English
- `sv` - Swedish
- `de` - German

Example:

```
Accept-Language: sv
```

## Validation

All endpoints include comprehensive validation:

- **bookName**: Required, 5-100 characters
- **countInStock**: Required, integer between 5-100
- **price**: Required, float between $1-$100
- **image**: Required, valid URL
- **id**: Valid MongoDB ObjectId for GET/PUT/DELETE operations

Validation errors are returned in the requested language.

## Project Structure

```
inventory-management/
├── index.js                 # Main application file
├── models/
│   └── book.model.js        # Book schema and model
├── routes/
│   └── books.routes.js      # Book routes and handlers
├── validators/
│   └── book.validator.js    # Input validation rules
├── locals/                  # Internationalization files
│   ├── en.json
│   ├── sv.json
│   └── de.json
├── package.json
└── README.md
```

## Dependencies

- **express**: Web framework for Node.js
- **mongoose**: MongoDB object modeling
- **express-validator**: Middleware for validation and sanitization
- **i18next**: Internationalization framework
- **i18next-fs-backend**: File system backend for i18next
- **i18next-http-middleware**: HTTP middleware for i18next
- **dotenv**: Environment variable management
- **nodemon**: Development tool for auto-restart

## License

ISC
