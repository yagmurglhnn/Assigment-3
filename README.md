# University Course Management System

This project is a simple university course and grading system written in JavaScript.

## File Structure
- models.js: Defines the Student class and keeps the student ID immutable.
- database.js: Simulates fetching student data with a callback and setTimeout.
- analytics.js: Contains functions for calculating averages and filtering students.
- main.js: Runs the program and prints the results to the console.

## How It Works
Student data is fetched asynchronously.  
The raw data is converted into Student objects and then analyzed using helper functions.

## Challenges
Making the student ID read-only and handling asynchronous callbacks were the main challenges.
