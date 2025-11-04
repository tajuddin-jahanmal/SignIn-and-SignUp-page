
const contentWrapper = document.querySelector('.contentWrapper');
const signup = document.querySelector('.signup');
const signin = document.querySelector('.signin');


signup.addEventListener('click', () => {
  contentWrapper.style.transform = 'rotate(180deg)';
});

signin.addEventListener('click', () => {
  contentWrapper.style.transform = 'rotate(0deg)';
});







// THIS CODE IS GOOD IF YOU WANT TO USE THIS CODE YOU SHOULD ALSO USE THE NEW CSS CODE IN THE CSS FILE BELOVE.
// const contentWrapper = document.querySelector('.contentWrapper');
// const signup = document.querySelector('.signup');
// const signin = document.querySelector('.signin');

// signup.addEventListener('click', (e) => {
//   e.preventDefault();
//   contentWrapper.style.transform = 'rotateY(180deg)';
// });

// signin.addEventListener('click', (e) => {
//   e.preventDefault();
//   contentWrapper.style.transform = 'rotateY(0deg)';
// });