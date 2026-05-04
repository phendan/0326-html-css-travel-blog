let navButton = document.querySelector('.header-button');
navButton.addEventListener('click', toggleNavigation);

function toggleNavigation() {
    let navigation = document.querySelector('.main-navigation');
    navigation.classList.toggle('active');
}
