const [counter, increment, decrement, reset] = [
  document.querySelector('.box .counter'),
  document.querySelector('.box .increment'),
  document.querySelector('.box .decrement'),
  document.querySelector('.box .reset')]


let cv = Number(localStorage.getItem('cv')) || 0;
counter.textContent = cv;

increment.onclick = () => {
  cv++;
  localStorage.setItem('cv', cv);
  counter.textContent = cv;
}
decrement.onclick = () => {
  cv--;
  localStorage.setItem('cv', cv);
  counter.textContent = cv;
}
reset.onclick = () => {
  cv = 0;
  localStorage.setItem('cv', cv);
  counter.textContent = cv;
}