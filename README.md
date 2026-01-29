# React Feedback Form | reactjs | feedback form | small project

A simple React-based feedback form that allows users to submit their feedback and see their input in a popup confirmation before submission.

This project demonstrates basic React concepts like state management, forms, event handling, and component-based architecture.

### Demo
After filling the form and clicking Submit, a popup will display the submitted details for confirmation. If confirmed, the form resets and a thank-you message is displayed.


### Features

- Two input fields: Name and Email
- One textarea: Feedback
- Submit button: Confirms user data via popup
- Form validation: Basic browser validation (HTML5)
- Responsive design: Works well on desktop and mobile
- Styled with CSS: Modern and clean UI with hover and focus effects


### Technologies Used

- React 18+
- JavaScript (ES6+)
- HTML5 & CSS3
- Vite (for development server and bundling)


### Project Structure
react-feedback-form/
│
├─ public/
│   └─ index.html
│
├─ src/
│   ├─ assets/
│   │   ├─ feedbackform.jsx
│   │   └─ style.css
│   │
│   ├─ App.jsx
│   └─ main.jsx
│
├─ package.json
└─ README.md


### Key Components:

- App.jsx: Main component that renders FeedbackForm.
- feedbackform.jsx: Contains the form, state management, and submit logic.
- style.css: Contains styling for the form and page layout.


### Usage

- Enter your Name, Email, and Feedback.
- Click Submit.
- A confirmation popup will appear showing your submitted details.
- Click OK to submit. The form will reset, and a thank-you alert will be displayed.