const categoryBar = document.querySelector('.category_bar');

let isDown = false;
let startX;
let scrollLeft;

categoryBar.addEventListener('mousedown', (e) => {
  isDown = true;
  startX = e.pageX - categoryBar.offsetLeft;
  scrollLeft = categoryBar.scrollLeft;
});

categoryBar.addEventListener('mouseleave', () => {
  isDown = false;
});

categoryBar.addEventListener('mouseup', () => {
  isDown = false;
});

categoryBar.addEventListener('mousemove', (e) => {
  if (!isDown) return;
  e.preventDefault();
  const x = e.pageX - categoryBar.offsetLeft;
  const walk = (x - startX) * 2; // 스크롤 속도 조절
  categoryBar.scrollLeft = scrollLeft - walk;
});