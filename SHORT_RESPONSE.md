# Short Response Questions

Answer each of these questions completely but concisely. Use the proper technical terminology. You may refer to the [Marcy Lab School Docs](https://marcylabschool.gitbook.io/marcy-lab-school-docs) or Google but do NOT copy and paste definitions or explanations verbatim. 

You can earn up to 6 points for each response (3 points for writing quality, 3 points for technical content). 

Before submitting your responses, use a spell checker / AI to ensure that you have no grammar or spelling mistakes.

## Question 1: Asynchronous Code

Functions like `fetch()` are "asynchronous". Explain what that means and why it is so important to be able to execute code asynchronously?

**Your Answer:**
The `fetch()` function being labeled as "asynchronous" means that the code will wait to run rather than running as soon as the program reads it. In the case of `fetch()`, all the code inside the function will only run once the data inside `fetch()` is loaded in. It's important to be able to execute code asynchronously because if programs didn't wait to get data first before executing code, then the program will probably get a ton of reference errors due to using code that requires data before the data even loads and becomes a part of the program.

## Question 2: GET vs. POST

What is the difference between a `GET` request and a `POST` request? Provide examples in real world applications where each might be used under the hood?

**Your Answer:**
`GET` requests are HTTP methods used read data from a server, while `POST` requests are HTTP methods that create data. For example, if a user wanted to read someone's post on their LinkedIn profile, they'd have to request that person's data using `GET` and load in that data. If a user wanted to post something of their own on LinkedIn, that's creating new data, so a `POST` method would be used to create that data.



## Question 3: What is Vite and Why Use It?

What is Vite? What problem does it solve? And are there alternatives?

**Your Answer:**
Vite is a build tool mainly for convenience. It comes with a development server thats made for serving local files over HTTP and a build command that bundles your code. It solves the problem of having CORS errors and the only alternative to this is the live server extension.
