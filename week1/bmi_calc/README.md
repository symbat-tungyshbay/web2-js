## Author: Tungyshbay Symbat, SE-2510
**Assignment 1: Server-Side Programming Fundamentals with Node.js**

## 1.	Create a new Node.js project:
First, I created a new project directory named bmi_calc and initialized it using npm init -y. Then, I installed Express.js using npm install express, which added Express as a project dependency.
![alt text](images/image.png)

## 2-3.	Create an Express Server and Middleware & Request Parsing: 
I created an Express server that listens for incoming requests on port 3000. I also added the express.urlencoded({ extended: true }) middleware to parse form data submitted through POST requests, making it accessible through req.body.
![alt text](images/image-1.png)

## 4.	Create the BMI Calculator Endpoint:
I implemented two routes: GET / and POST /calculate-bmi. The GET route displays an HTML form where users can enter their weight in kilograms and height in meters. The POST route receives the submitted values and performs server-side validation to ensure that both fields are provided, contain valid numbers, and are greater than zero.
![alt text](images/image-2.png) 
![alt text](images/image-3.png)

## 5.	Return the BMI Result: 
After validating the input, the application calculates BMI using the formula: weight divided by height squared. The result is rounded to two decimal places and classified into one of four categories: Underweight, Normal weight, Overweight, or Obese. The calculated BMI and its category are then displayed on the result page.
![alt text](images/image-4.png)
![alt text](images/image-5.png)

## 6.	Enhance User Interface:
I improved the user interface by adding CSS styling, a responsive layout, and styled input fields and buttons. I also implemented client-side validation to alert users when they enter invalid values. Different BMI categories are displayed using color-coded badges to make the results easier to understand.
![alt text](images/image-6.png)

### Summary
I set up bmi_calc with Node.js and Express on port 3000, enabling express.urlencoded middleware so POST form data is read from req.body. I built the GET / form route and the POST /calculate-bmi route with server-side checks to ensure weight and height are present, finite numbers, and greater than 0.
Valid inputs calculate BMI using weight divided by height squared, round to two decimal places, and assign a category (underweight, normal weight, overweight, or obese). I also added client-side validation alerts, CSS styling with color-coded category badges, and pushed the project to GitHub with node_modules/ ignored via .gitignore.
