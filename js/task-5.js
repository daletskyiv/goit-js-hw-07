function getRandomHexColor() {
  return `#${Math.floor(Math.random() * 16777215)
    .toString(16)
    .padStart(6, 0)}`;
}

const refs = {
  themeBtn: document.querySelector('.change-color'),
  themeColor: document.querySelector('.color')
}
refs.themeBtn.addEventListener('click', onThemeBtnClick); 

function onThemeBtnClick() {
  const colorValue = getRandomHexColor();
  document.body.style.backgroundColor = colorValue;
  refs.themeColor.textContent = colorValue;
}
