
const popup = document.getElementById('popup');
const avatar = document.getElementById('avatarSmall');
const openBtn = document.getElementById('aboutMeBtn');
const closeBtn = document.getElementById('closePopupBtn');

openBtn.addEventListener('click', () => {
    popup.classList.add('show');
    avatar.classList.add('hidden');
});

closeBtn.addEventListener('click', () => {
    popup.classList.remove('show');
    avatar.classList.remove('hidden');
});