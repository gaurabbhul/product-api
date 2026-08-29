# Product API

This project is being developed as part of my Full-Stack Development internship.

The current stage focuses on setting up the development environment, creating the project structure, configuring MongoDB, and connecting MongoDB with the Node.js application.

## Technologies Used

- Node.js
- npm
- Express.js
- MongoDB
- Mongoose
- Git
- GitHub
- Visual Studio Code

---

## 1. Check Development Tools

Before creating the project, I checked whether Node.js, npm, and Git were installed.

### Check Node.js

```cmd
node -v
```

Output:

```text
v22.20.0
```

### Check npm

```cmd
npm -v
```

Output:

```text
10.4.0
```

### Check Git

```cmd
git --version
```

Output:

```text
git version 2.47.1.windows.2
```

---

## 2. Create the Project

I created the project folder using the Command Prompt.

```cmd
mkdir product-api
```

Then I moved into the project folder:

```cmd
cd product-api
```

To check the contents of the folder:

```cmd
dir
```

At this point the folder was empty.

---

## 3. Initialize the Node.js Project

I initialized the project using npm:

```cmd
npm init -y
```

This created the `package.json` file.

---

## 4. Install Project Packages

### Install Express

```cmd
npm install express
```

### Install Mongoose

```cmd
npm install mongoose
```

### Install Nodemon

```cmd
npm install --save-dev nodemon
```

To check the installed packages:

```cmd
npm list --depth=0
```

---

## 5. Create MVC Folder Structure

The project uses a simple MVC-based structure.

The folders were created using:

```cmd
mkdir controllers models routes config middleware
```

Current structure:

```text
product-api/
│
├── config/
│   └── db.js
├── controllers/
│   └── productController.js
├── middleware/
│   └── errorHandler.js
├── models/
│   └── productModel.js
├── routes/
│   └── productRoutes.js
│
├── .gitignore
├── node_modules/
├── package-lock.json
├── package.json
├── server.js
└── README.md
```

### Folder Purpose

- `config/` - Configuration files such as the database connection
- `controllers/` - Request handling logic
- `models/` - Database models
- `routes/` - Application routes
- `middleware/` - Middleware functions
- `server.js` - Main application entry point

---

## 6. Create the Basic Express Server

The main server file is:

```text
server.js
```

The application was tested using:

```cmd
npm start
```

The server runs on:

```text
http://localhost:3000
```

The current test response is:

```text
Product API is running
```

---

## 7. MongoDB Setup

MongoDB Server 8.0.6 is installed locally.

The MongoDB Server installation is located at:

```text
C:\Program Files\MongoDB\Server\8.0\bin
```

### Check MongoDB Server Version

From the MongoDB `bin` folder:

```cmd
mongod.exe --version
```

Output:

```text
db version v8.0.6
```

### Check MongoDB Shell

```cmd
mongosh --version
```

The installed MongoDB Shell version is:

```text
2.5.6
```

---

## 8. Create MongoDB Data Directory

A local data directory was created for MongoDB:

```cmd
mkdir C:\data\db
```

---

## 9. Start MongoDB Server

MongoDB Server was started using the following command:

```cmd
"C:\Program Files\MongoDB\Server\8.0\bin\mongod.exe" --dbpath C:\data\db
```

MongoDB runs locally on:

```text
127.0.0.1:27017
```

The MongoDB server terminal needs to remain open while the application is using the database.

---

## 10. Connect to MongoDB Using Mongosh

A new terminal was opened and MongoDB Shell was started with:

```cmd
mongosh
```

MongoDB Shell connected to the local server:

```text
mongodb://127.0.0.1:27017/
```

### Check Available Databases

```javascript
show dbs
```

The default databases shown were:

```text
admin
config
local
```

---

## 11. Select the Project Database

The project database was selected using:

```javascript
use product-api
```

MongoDB returned:

```text
switched to db product-api
```

To check the current database:

```javascript
db
```

Output:

```text
product-api
```

---

## 12. Connect Node.js with MongoDB

The MongoDB connection is handled in:

```text
config/db.js
```

The application uses the following local MongoDB connection:

```text
mongodb://127.0.0.1:27017/product-api
```

Mongoose is used to establish the connection between Node.js and MongoDB.

---

## 13. Run the Application

After starting MongoDB, the Node.js application can be started with:

```cmd
npm start
```

A successful connection shows:

```text
Server is running on port 3000
MongoDB connected
```

The application can then be accessed from:

```text
http://localhost:3000
```

---

## 14. Basic Terminal Commands Used

The following basic commands were used during the setup:

```cmd
node -v
npm -v
git --version

mkdir product-api
cd product-api
dir

npm init -y

npm install express
npm install mongoose
npm install --save-dev nodemon
npm list --depth=0

mkdir controllers models routes config middleware

mongod.exe --version
mongosh --version

mkdir C:\data\db

mongod.exe

mongosh
```

MongoDB commands used inside `mongosh`:

```javascript
show dbs
use product-api
db
```

---

## 15. Current Project Status

The following setup work has been completed:

- Node.js installed and checked
- npm installed and checked
- Git installed and checked
- Node.js project initialized
- Express installed
- Mongoose installed
- Nodemon installed
- MVC folder structure created
- Basic Express server created
- MongoDB Server 8.0.6 configured
- MongoDB Shell tested
- `product-api` database selected
- MongoDB connected with Mongoose
- Local server tested successfully

---
