# CodeZero AI IDE – Usage Documentation

## Introduction

During the development of TaskFlow, I used CodeZero AI IDE to review my code and help with the testing process. I used it for three activities: reviewing the backend, reviewing the frontend, and preparing a manual testing plan.

## Activity 1: Backend Code Review
Objective:
To check the backend code for possible errors, security issues, and areas that could be improved.

Work done using CodeZero:  
I asked CodeZero to review my Express.js and MongoDB backend, especially the API routes, validation, and error handling.

Suggestions provided:
- Add authentication and authorization to protect task routes.
- Restrict CORS instead of allowing requests from every website.
- Improve validation for task inputs.
- Set a maximum length for task titles.
- Handle database errors more clearly.
- Improve database connection handling and request limits.

My verification: 
I checked the suggestions against my `backend/server.js` file and reviewed the API routes, middleware, and database connection code.

Result: 
The review helped me understand the security and validation improvements needed in the backend. CodeZero did not make any changes to my source code.

## Activity 2: Frontend Code Review
Objective:
To review the frontend and identify possible issues with React functionality, API requests, and user experience.

Work done using CodeZero:
I asked CodeZero to review `src/App.jsx` and `src/App.css`, focusing on API integration, state management, error handling, and accessibility.

Suggestions provided:
- Avoid duplicate API requests during development.
- Prevent repeated actions while a request is processing.
- Improve loading and error messages.
- Add confirmation before deleting tasks.
- Add proper labels to form inputs.
- Improve accessibility and mobile layout.

My verification:  
I compared the API calls in the frontend with the backend routes. I also checked the main task operations, including adding, completing, filtering, and deleting tasks.

Result:  
The review confirmed that the main frontend and backend operations were connected correctly. It also helped identify areas where the application could be improved. No source code was modified by CodeZero.

## Activity 3: Manual Testing Plan
Objective: 
To prepare test cases for checking the main features of TaskFlow and how the application responds to errors.

Work done using CodeZero:  
I asked CodeZero to prepare a manual testing plan with testing steps and expected results.

Test cases generated:
1. Adding a task with a valid title.
2. Submitting an empty task.
3. Selecting Low, Medium, and High priorities.
4. Marking a task as completed.
5. Changing a completed task back to pending.
6. Filtering all tasks.
7. Filtering pending tasks.
8. Filtering completed tasks.
9. Deleting a task.
10. Checking whether tasks remain after refreshing the page.
11. Checking whether completion status is saved after refreshing.
12. Checking whether deleted tasks remain deleted after refreshing.
13. Checking application behaviour when the backend is unavailable.
14. Trying to add a task when the backend is unavailable.
15. Checking database connection failure.
16. Checking how the frontend responds when the database is unavailable.

My verification:  
I manually checked the main application features, including task creation, priority selection, completion, filtering, deletion, and data persistence after refreshing the browser.

Result:  
CodeZero generated 16 test cases with steps and expected results. This provided a clear plan for checking the application's functionality and handling possible errors.

## Overall Experience
Using CodeZero helped me review parts of my application that I might not have considered during development. The backend review highlighted security and validation concerns, while the frontend review helped identify improvements in state handling and accessibility.
The testing activity also gave me a structured way to check the application's features. I reviewed the suggestions myself and kept the final code changes under my control.
CodeZero was used as a development support tool, and it did not automatically modify my project files.