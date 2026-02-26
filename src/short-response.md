# Short Response Questions

Answer the following questions in 2-4 sentences each. Be specific and use vocabulary from the lessons. Your responses will be evaluated out of 6 points. You can earn 3 points for writing quality and 3 points for the accuracy and precision of the technical content.

## Question 1: Loading JavaScript

Examine the HTML code below:

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Button Clicker</title>
    <link rel="stylesheet" href="style.css" />
    <script src="index.js"></script>
  </head>
  <body>
    <h1>Button Clicker</h1>
    <button id="my-button">Click Me!</button>
  </body>
</html>
```

In the `index.js` file, they have the code:

```js
document.querySelector('#my-button').style.color = 'red';
```

But an error is thrown.

1. What is the error (be specific)?
It will be a *TypeError*
2. Why does this error occur?
This error occurs because the Javascript file `index.js` is in the head section so it runs before it reads the rest of the HTML page, making the button element not exist yet. So `document.querySelector('#my-button')` returns null, and tying to access the style property of null will result in a TypeError.
3. What can you do to fix it?
What you need to do to fix it is just have the `<script>index.js</script>` on the bottom of the `<body>` element, so that the html loads first and then the js file could use it.

**Your Answer:**

## Question 2: event.target vs event.currentTarget

Consider this HTML:

```html
<div id='button-container'>
  <button>Click Me</button>
</div>
```

And this JavaScript:

```js
const div = document.querySelector('#button-container');
div.addEventListener('click', (event) => {
  console.log(event.target);
  console.log(event.currentTarget);
});
```

When a user clicks the button, both `event.target` and `event.currentTarget` are logged. Explain what each property represents in this scenario and why they might be different.
**Your Answer:**
The `event.target` is the element that triggered the event, and `event.currentTarget` is the element that is handling the event, the one that the listener is attached to, so in this case the `<div>` element. In this scenario `event.target` logs the button, and `event.currentTarget` logs the container `<div>` element. They might be different because like in this case the `event.target` the button is the one being clicked and then the event bubbles up threw its parents until it goes to the element that is listening for the event which in this case is the `<div>`.


## Question 3: Creating Elements Dynamically

Look at the JavaScript code below that is attempting to create a product card dynamically and add it to the body.

```js
const product = {
  name: 'iPhone 17',
  price: 1099.99,
  img: './images/iphone17.png'
}

/* Desired structure: 
<div>
  <img src="./images/iphone17.png">
  <h3>iPhone 17</h3>
  <p>$1099.99</p>
</div>
*/

const productCard = document.createElement('div');
const productImage = document.createElement('img');
const productName = document.createElement('h3');
const productPrice = document.createElement('p');

productImage.src = product.img;
productName.textContent = product.name;
productPrice.textContent = `$${product.price}`;

document.body.append(productCard);
```

However, when the page loads and the code is executed, the user isn't able to see the image, product name or product price. What is the issue with this code?

**Your Answer:**
The issue with the code is that he is appending the div element to the document.body but the div element is empty since he hasn't appended the other elements in the div yet. So what he has to do is `productCard.append(productImg, productName, productPrice)` this will set the img, name, and price elements into the div and then he could append the div element to the body with `document.body.append(productCard);`


## Question 4: Event Delegation and event.target.closest()

Consider this HTML:

```html
<ul id="todo-list">
  <li id="todo-1">
    <p class='description'>Walk the dog</p>
    <p class='is-complete'>✅</p>
  </li>
  <li id="todo-2">
    <p class='description'>Take out the trash</p>
    <p class='is-complete'>❌</p>
  </li>
  <li id="todo-3">
    <p class='description'>Wash the dishes</p>
    <p class='is-complete'>❌</p>
  </li>
</ul>
```

And this JavaScript:

```js
const todoList = document.querySelector('#todo-list');
todoList.addEventListener('click', (event) => {
  const clickedLi = event.target.closest('li');

  if (!clickedLi) return;

  clickedLi.querySelector('.is-complete').textContent = "✅";
});
```

1. What is the name for this approach to event handling? What is the alternative and why is this approach better?

The approach is called **event delegation**. The alternative is adding each event listener to each `<li>` element. Event delegation is better because it reduces the number of listeners which improves performance and works automatically for dynamically added elements.

2. Explain what the `event.target.closest('li')` method does and why it is essential to this approach. 

The `event.target.closest('li')` method starts from the element that was clicked and travels up the DOM tree until it finds the nearest ancestor of the element that was specified. 

**Your Answer:**

## Question 5: NodeList

Do some independent learning and reading about the `querySelectorAll()` method. Then, answer these questions:

1. What is the difference between `querySelectorAll()` and `querySelector()`. Give an example of when you would use `querySelectorAll()`.
2. What is the difference between a `NodeList` and an array? Why is it important to know this difference?

**Your Answer:**
The `querySelectorAll()` selects all elements that match the specified selectors. Example: `.classes`, `#ids`, element name `<p>`. The `querySelector()` selects the first element that match the specified selector. Example: `.classes`, `#ids`, element name `<p>`. 

The difference between `nodeList` and an array is `nodeList` is a collection of *DOM nodes* which is basically an element which gets transformed to a object in the HTML tree, example: `const items = document.querySelectorAll('li')` means a `nodeList` with all the li elements. `nodeList` are not mutable unlike arrays, and you can't use many array methods on it. Its important to know the difference because if you want to mutate a nodeList or treat it like an array it won't work as intended and you have to know how to change it to an array by using `Array.from()` or the spread operator `[...]`.
