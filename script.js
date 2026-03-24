
const contentWrapper = document.querySelector('.contentWrapper');
const signup = document.querySelector('.signup');
const signin = document.querySelector('.signin');
const background = document.querySelector('.background');
const circle = document.querySelector('.circle');


signup.addEventListener('click', () => { contentWrapper.style.transform = 'rotate(180deg)' });
signin.addEventListener('click', () => { contentWrapper.style.transform = 'rotate(0deg)' });

let counter = 0;

setInterval(() =>
{
    background.style.transform = `rotate(${counter}deg)`;
    circle.style.transform = `rotate(${counter+5}deg)`;
    counter += 1;
    if (counter >= 360)
        counter = 0;
}, 300);

// Smooth wavy movement
let time = 0;

function smoothWaveMovement() {
    if (!circle) return;
    
    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;
    const circleWidth = circle.offsetWidth;
    const circleHeight = circle.offsetHeight;

    
    const x = (Math.sin(time * 0.5) * 0.5 + 0.5) * (viewportWidth - circleWidth);
    const y = (Math.cos(time * 0.7) * 0.5 + 0.5) * (viewportHeight - circleHeight);
    
    circle.style.transition = 'all 0.05s linear';
    circle.style.left = x + 'px';
    circle.style.top = y + 'px';
    
    time += 0.008;
    requestAnimationFrame(smoothWaveMovement);
}

smoothWaveMovement();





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