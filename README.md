🌐 Fullstack Development Lab Journal

Name: Sadaf Shaikh
Subject: Fullstack Development
Technologies Covered: Node.js, Express.js, React, MySQL, Sequelize
Roll No: 2305034
Seat No: 40289
Class: TYBCA, A

📖 Overview

This journal contains my practical work and learnings from the Fullstack Development laboratory sessions.
Across these labs, I explored both frontend and backend technologies — learning how to create servers, work with databases, and build interactive web applications using Node.js, Express, React, and MySQL.

Each lab progressively built upon the previous one, helping me understand how complete fullstack applications are developed from scratch.

🧩 Lab 1 – Introduction to Node.js Servers

In this session, I learned how to create servers using:

Native Node.js HTTP module: for handling basic server requests.

Express.js framework: for simplified routing and middleware handling.

This helped me understand the difference between manual server creation and using a framework that abstracts complex operations.

📦 Lab 2 – Working with Modules

We studied various types of modules in Node.js:

Built-in module: Used fs for reading and writing files.

External module: Installed and used lodash for utility functions.

Custom module: Created user-defined functions for mathematical operations (addition, subtraction, etc.).

This lab introduced the modular structure of Node.js applications.

⚙️ Lab 3 – Core Concepts in Node.js

I explored key programming concepts in Node.js such as:

Functions and callbacks for code reusability.

EventEmitter for custom event handling.

Error handling using try...catch blocks.

Timers using setTimeout for delayed code execution.

🕒 Lab 4 – CLI-Based Reminder Application

We developed a command-line reminder app that combined multiple modules:

Used the readline module for user input.

Implemented EventEmitter to trigger reminders.

Stored reminders in files using the fs module.

This was my first mini-project combining logic, I/O handling, and event-driven programming.

🌐 Lab 5 – Routing and File Streams

In this lab, I created different routes such as:

/student

/teacher

/subject

I also learned to handle large files using:

fs.createReadStream() and

fs.createWriteStream()

This improved my understanding of routing and streaming in backend systems.

⏰ Lab 6 – Cron Jobs and Gateway Server

This lab covered two important backend concepts:

Cron Jobs: Automated tasks scheduled at specific intervals.

Gateway Server: A middleware server acting as a bridge between multiple backend services.

I learned how automation and API gateways help in managing complex systems.

🗄️ Lab 7 – Sequelize and MySQL Setup

We installed and configured Sequelize ORM to connect Node.js with MySQL.
Key tasks included:

Setting up the database connection.

Understanding Sequelize’s model-based structure.

Testing the connection successfully.

🧱 Lab 8 – Creating Models and Writing Queries

In this lab, I learned how to:

Define Sequelize models with appropriate data types.

Perform CRUD operations such as create, update, and retrieve data.

This introduced the concept of ORM mapping between code and database tables.

🔗 Lab 9 – Associations and Joins in Sequelize

We implemented relationships between tables:

One-to-Many relationship between Subject and Student.

Used Sequelize methods to perform inner joins and fetch related data.

This lab helped me understand relational data handling through ORM.

⚛️ Lab 10 – React Setup using Vite

We created a React application using Vite for faster setup and development.
I developed the following components:

Greeting Component: Displayed student information using props.

Counter Component: Used useState to increase or decrease values.

Card Component: Displayed multiple student cards using data arrays.

CountReducer Component: Managed state with useReducer.

This was my introduction to React component-based architecture and state management.

🧠 Lab 11 – React Context API

We explored React Context API for state sharing across components:

Created a UserContext to hold username and password.

Built a Form component for input collection.

Used UserContext.Provider to pass data to ViewData.

Displayed user inputs dynamically in ViewData.

This helped me understand global state management in React.

🔄 Lab 12 – Frontend–Backend Integration

In the final lab, we connected React frontend with a Node.js backend.
Backend:

Created models for Student and Marks.

Built routes to post and retrieve data.

Frontend:

Designed a form that sends data to the backend using fetch().

This lab completed the fullstack workflow — from frontend data collection to backend processing and database storage.

🧰 Technologies Used
Category	Tools / Frameworks
Frontend	React, Vite, HTML, CSS, JavaScript
Backend	    Node.js, Express.js
Database	MySQL, Sequelize ORM
Utilities	Lodash, Nodemon, EventEmitter, CORS


💡 Reflection

This lab series gave me a strong foundation in fullstack web development.
I learned how individual technologies connect to form a complete web application:

Node.js for server logic

Express for routing and middleware

Sequelize for ORM-based database management

React for dynamic frontend interfaces

By the end of these labs, I gained the confidence to build and integrate frontend and backend systems efficiently.