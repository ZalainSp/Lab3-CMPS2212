const box = document.querySelector('.box');
box.addEventListener('click', (event) => {

  event.currentTarget.classList.add('active');
});

//This fails because arrow functions dont have their own "this". The arrow function doesn't point to the box element 
//but rather points to the window object and the window object does not have a classList.

//event.currentTarget creates a link to the element that triggered the event, it replaxes "this" and works inside the arrow function
//because it comes from the event object instead of the window object.