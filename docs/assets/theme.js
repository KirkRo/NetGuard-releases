// Тема до первой отрисовки, как в окне NetGuard 2: ночь (тёмная) или день (светлая).
// Выбор кнопки хранится в этом браузере (localStorage) и никуда не уходит; без выбора -
// как в системе.
(function () {
  "use strict";
  var t = null;
  try { t = localStorage.getItem("ng-theme"); } catch (e) { /* хранилище закрыто */ }
  if (t !== "light" && t !== "dark") {
    t = window.matchMedia && matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
  }
  document.documentElement.setAttribute("data-theme", t);
})();
