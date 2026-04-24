# This assignment we will practice controlled user input/form. 

# Creating the Docker Enironment & Vite Project

Begin by creating a vite react project that runs locally. Next, make containers for your API, UI, DynamoDB Admin. Afterwards, confirm that the UI is properly connected to the API. Finally, run docker-compose to make sure there are no errors. 

(1) Create a new Vite React project using {npm create vite@least}
(2) Place over your API & Docker
(3) Add containers
(4) Run docker-compose 

# Making the Form

Start by making a react component that stores all fields of the form. Then add onChange handlers so all of the input updates quickly. Create a fieldErrors state object to store validation. Display error messages to the user.

(1) Make a new React component and create a fields state object with name, email, phone, and category.
(2) Add inputs using the state {onChange}
(3) Make a {fieldErrors} state object to store validation messages
(4) Present error messages to the user.

# Add Real-Time Validation 

Write a validateField fuction to check all fields and returns error texts to the user. Create validateForm function that checks all fields at the same time. Use this function to disable the submit button until all fields are valid. 

(1) Write a {validateField} function that checks all fields.
(2) Call function inside {onChange} so errors show.
(3) Write a {validateForm} function that checks fields before user submission. 
(4) Disable the Submit button until every field is valid and has no errors.

# API Connection & Handle 

(1) Use {useEffect} to fetch the signup list from your API when the page loads.

(2) When the form is submitted, set {_saveStatus} to “SAVING” so the user sees a loading state.

(3) Add a 5‑second delay in your API’s POST route so the loading state is visible.

(4) After a successful save, clear the form, update the list, and show a success message.

# Dynamic Filtering and View Separation 

(1) Add a dropdown at the bottom of the page that lets the user pick a category.

(2) When the user selects one, send a GET request like {/signups?category=Red}.

(2) In your API, use DynamoDB’s GSI query pattern to return only matching items.

(3) Show only the filtered results in the UI so the user can browse by category.


# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is enabled on this template. See [this documentation](https://react.dev/learn/react-compiler) for more information.

Note: This will impact Vite dev & build performances.

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
