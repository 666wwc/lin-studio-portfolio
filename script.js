const filters = document.querySelectorAll('.filter');
const cards = document.querySelectorAll('.project-card');
filters.forEach(button => button.addEventListener('click', () => {
  filters.forEach(item => item.classList.toggle('active', item === button));
  const category = button.dataset.filter;
  cards.forEach(card => { card.hidden = category !== 'all' && card.dataset.category !== category; });
}));
const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.topbar nav');
toggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(open));
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false');
}));

const modelDialog = document.querySelector('#model-dialog');
document.querySelector('.model-open:not([data-z-model])')?.addEventListener('click', () => modelDialog.showModal());
modelDialog?.querySelector('[data-close]')?.addEventListener('click', () => modelDialog.close());
modelDialog?.addEventListener('click', event => {
  if (event.target === modelDialog) modelDialog.close();
});

const zDialog = document.querySelector('#z-model-dialog');
const zViewer = zDialog?.querySelector('model-viewer');
const zStatus = zDialog?.querySelector('[role="status"]');
document.querySelectorAll('[data-z-model]').forEach(button => {
  button.addEventListener('click', () => {
    const title = button.dataset.title;
    zDialog.querySelector('[data-model-title]').textContent = title + ' · 3D 预览';
    zViewer.setAttribute('alt', title + '的 ZBrush 三维模型');
    zStatus.textContent = '正在加载模型…';
    zDialog.showModal();
    zViewer.setAttribute('src', button.dataset.zModel);
  });
});
zViewer?.addEventListener('load', () => {
  zStatus.textContent = '拖拽旋转，滚轮或双指缩放。';
});
zViewer?.addEventListener('error', () => {
  zStatus.textContent = '模型加载失败，请关闭后重试。';
});
zDialog?.querySelector('[data-close]')?.addEventListener('click', () => zDialog.close());
zDialog?.addEventListener('click', event => {
  if (event.target === zDialog) zDialog.close();
});
zDialog?.addEventListener('close', () => zViewer.removeAttribute('src'));
