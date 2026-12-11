## Author: Tungyshbay Symbat, SE-2510
**Assignment 1: Server-Side Programming Fundamentals with Node.js**

## 1.	Create a new Node.js project:
![alt text](images/image.png)

## 2-3.	Create an Express Server and Middleware & Request Parsing: 
![alt text](images/image-1.png)

## 4.	Create the BMI Calculator Endpoint:
![alt text](images/image-2.png) 
![alt text](images/image-3.png)

## 5.	Return the BMI Result: 
![alt text](images/image-4.png)
![alt text](images/image-5.png)

## 6.	Enhance User Interface:
![alt text](images/image-6.png)

### Summary
I set up bmi_calc with Node.js and Express on port 3000, enabling express.urlencoded middleware so POST form data is read from req.body. I built the GET / form route and the POST /calculate-bmi route with server-side checks to ensure weight and height are present, finite numbers, and greater than 0.
Valid inputs calculate BMI using weight divided by height squared, round to two decimal places, and assign a category (underweight, normal weight, overweight, or obese). I also added client-side validation alerts, CSS styling with color-coded category badges, and pushed the project to GitHub with node_modules/ ignored via .gitignore.
