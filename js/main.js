'use strict';

{
  const open = document.getElementById('open');
  const overlay = document.querySelector('.overlay');
  const close = document.getElementById('close');
  const entryclose = document.getElementById('entryclose');
  const detailclose = document.getElementById('detailclose');
  const meritclose = document.getElementById('meritclose');
  const conclose = document.getElementById('conclose');
  const companyclose = document.getElementById('companyclose');

  open.addEventListener('click', () => {
    overlay.classList.add('show');
    open.classList.add('hide');
  });

  close.addEventListener('click', () => {
    overlay.classList.remove('show');
    open.classList.remove('hide');
  });
  
  entryclose.addEventListener('click', () => {
    overlay.classList.remove('show');
    open.classList.remove('hide');
  });
  
  detailclose.addEventListener('click', () => {
    overlay.classList.remove('show');
    open.classList.remove('hide');
  });

  meritclose.addEventListener('click', () => {
    overlay.classList.remove('show');
    open.classList.remove('hide');
  });
  
  conclose.addEventListener('click', () => {
    overlay.classList.remove('show');
    open.classList.remove('hide');
  });

  companyclose.addEventListener('click', () => {
    overlay.classList.remove('show');
    open.classList.remove('hide');
  });
  
}