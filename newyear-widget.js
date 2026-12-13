/*!
 * newyear-widget.js — кнопка «До Нового года» со снегопадом.
 * Без зависимостей, 25 КБ (7 КБ gzip). Подключение:
 *
 *   <script src="newyear-widget.js" defer data-ny-widget></script>
 *
 * Настройки — data-атрибутами на том же теге (см. README.md).
 * Лицензия: MIT.
 */
(function () {
  'use strict';

  if (window.NYWidget) return;

  var STORAGE_KEY = 'nyw:snow';
  var scriptEl = document.currentScript || document.querySelector('script[data-ny-widget]');

  function attr(name, fallback) {
    if (!scriptEl) return fallback;
    var value = scriptEl.getAttribute('data-' + name);
    return value === null || value === '' ? fallback : value;
  }

  var POSITIONS = { 'bottom-right': 1, 'bottom-left': 1, 'top-right': 1, 'top-left': 1 };
  var position = attr('position', 'bottom-right');

  var config = {
    position: POSITIONS[position] ? position : 'bottom-right',
    initialSnow: attr('snow', 'on') !== 'off',
    remember: attr('remember', 'on') !== 'off',
    label: attr('label', 'До Нового года'),
    accent: attr('accent', '#0d5c46'),
    accentDeep: attr('accent-2', '#062a22'),
    gold: attr('gold', '#ffd479'),
    flakeColor: attr('flake-color', '#ffffff'),
    zIndex: Math.max(1, parseInt(attr('z', '2147483000'), 10) || 2147483000)
  };

  /* ------------------------------------------------------------------ */
  /*  Стили                                                              */
  /* ------------------------------------------------------------------ */

  var CSS = [
    '.nyw{position:fixed;z-index:var(--nyw-z,2147483000);display:flex;flex-direction:column;gap:12px;',
    'align-items:flex-end;pointer-events:none;',
    'font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,"Helvetica Neue",Arial,sans-serif;',
    '-webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility}',
    '.nyw *{box-sizing:border-box}',
    '.nyw--bottom-right{right:22px;bottom:22px;align-items:flex-end}',
    '.nyw--bottom-left{left:22px;bottom:22px;align-items:flex-start}',
    '.nyw--top-right{right:22px;top:22px;align-items:flex-end;flex-direction:column-reverse}',
    '.nyw--top-left{left:22px;top:22px;align-items:flex-start;flex-direction:column-reverse}',

    '.nyw__capsule{position:relative;display:flex;align-items:center;gap:4px;padding:7px 7px 7px 15px;',
    'border-radius:999px;color:#fff;pointer-events:auto;overflow:hidden;isolation:isolate;',
    'background:radial-gradient(130% 170% at 12% -20%,rgba(255,255,255,.22),transparent 55%),',
    'linear-gradient(135deg,var(--nyw-a,#0d5c46) 0%,var(--nyw-b,#062a22) 100%);',
    'border:1px solid rgba(255,212,121,.4);',
    'box-shadow:0 22px 45px -18px rgba(2,20,16,.85),0 4px 14px -6px rgba(2,20,16,.5),inset 0 1px 0 rgba(255,255,255,.22);',
    'animation:nyw-rise .55s cubic-bezier(.2,.85,.2,1) both}',
    '.nyw__capsule::after{content:"";position:absolute;inset:-60% -70%;pointer-events:none;',
    'background:linear-gradient(115deg,transparent 42%,rgba(255,228,168,.2) 50%,transparent 58%);',
    'transform:translateX(-75%);animation:nyw-shine 7.5s ease-in-out 1.4s infinite}',
    '.nyw__capsule:focus-within{box-shadow:0 22px 45px -18px rgba(2,20,16,.85),0 0 0 2px rgba(255,212,121,.55)}',

    '.nyw__main{display:flex;flex-direction:column;gap:1px;margin:0;padding:4px 8px 4px 0;',
    'border:0;border-radius:12px;background:none;color:inherit;font:inherit;text-align:left;',
    'cursor:pointer;outline:none}',
    '.nyw__main:focus-visible{outline:2px solid var(--nyw-gold,#ffd479);outline-offset:4px}',
    '.nyw__caption{font-size:10.5px;font-weight:600;letter-spacing:.14em;text-transform:uppercase;',
    'color:rgba(255,255,255,.7);white-space:nowrap;line-height:1.1}',
    '.nyw__value{display:flex;align-items:baseline;gap:6px;line-height:1}',
    '.nyw__num{font-size:22px;font-weight:800;letter-spacing:-.02em;font-variant-numeric:tabular-nums;',
    'color:#fff;text-shadow:0 1px 0 rgba(0,0,0,.25)}',
    '.nyw__unit{font-size:12.5px;font-weight:600;color:var(--nyw-gold,#ffd479);white-space:nowrap}',

    '.nyw__sep{width:1px;height:28px;flex:none;margin:0 5px;background:rgba(255,255,255,.2)}',
    '.nyw__snow{position:relative;display:grid;place-items:center;flex:none;width:40px;height:40px;',
    'padding:0;border-radius:50%;border:1px solid rgba(255,255,255,.24);background:rgba(255,255,255,.1);',
    'color:#fff;cursor:pointer;transition:background .2s,color .2s,transform .4s cubic-bezier(.2,.8,.2,1)}',
    '.nyw__snow:hover{background:rgba(255,255,255,.2);transform:rotate(35deg)}',
    '.nyw__snow:focus-visible{outline:2px solid var(--nyw-gold,#ffd479);outline-offset:3px}',
    '.nyw__snow svg{display:block;width:20px;height:20px}',
    '.nyw__slash{position:absolute;left:50%;top:50%;width:26px;height:1.8px;border-radius:2px;',
    'background:var(--nyw-gold,#ffd479);box-shadow:0 0 7px rgba(255,212,121,.75);',
    'transform:translate(-50%,-50%) rotate(-45deg) scaleX(0);',
    'transition:transform .28s cubic-bezier(.2,.8,.2,1)}',
    '.nyw__snow[aria-pressed="false"]{color:rgba(255,255,255,.4);background:rgba(0,0,0,.22);',
    'border-color:rgba(255,255,255,.12)}',
    '.nyw__snow[aria-pressed="false"] .nyw__slash{transform:translate(-50%,-50%) rotate(-45deg) scaleX(1)}',
    '.nyw__snow[aria-pressed="false"]:hover{transform:none;background:rgba(0,0,0,.32)}',

    '.nyw__panel{width:312px;max-width:calc(100vw - 32px);padding:14px;border-radius:20px;color:#fff;',
    'background:linear-gradient(165deg,rgba(15,55,46,.97),rgba(5,22,19,.99));',
    'border:1px solid rgba(255,212,121,.26);',
    'box-shadow:0 34px 70px -28px rgba(0,0,0,.9),inset 0 1px 0 rgba(255,255,255,.12);',
    'backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);',
    'opacity:0;visibility:hidden;transform:translateY(10px) scale(.97);transform-origin:bottom right;',
    'transition:opacity .24s ease,transform .24s cubic-bezier(.2,.85,.2,1),visibility .24s;',
    'pointer-events:auto}',
    '.nyw--bottom-left .nyw__panel{transform-origin:bottom left}',
    '.nyw--top-right .nyw__panel{transform-origin:top right}',
    '.nyw--top-left .nyw__panel{transform-origin:top left}',
    '.nyw__panel.is-open{opacity:1;visibility:visible;transform:none}',

    '.nyw__head{display:flex;align-items:center;justify-content:space-between;gap:10px;margin:0 0 10px}',
    '.nyw__title{font-size:11px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;',
    'color:rgba(255,255,255,.78)}',
    '.nyw__close{display:grid;place-items:center;width:26px;height:26px;padding:0;border:0;',
    'border-radius:50%;background:rgba(255,255,255,.08);color:rgba(255,255,255,.7);font-size:13px;',
    'line-height:1;cursor:pointer;transition:background .2s,color .2s}',
    '.nyw__close:hover{background:rgba(255,255,255,.18);color:#fff}',
    '.nyw__close:focus-visible{outline:2px solid var(--nyw-gold,#ffd479);outline-offset:2px}',

    '.nyw__grid{display:grid;grid-template-columns:repeat(4,1fr);gap:7px}',
    '.nyw__cell{display:flex;flex-direction:column;align-items:center;gap:3px;padding:9px 3px 8px;',
    'border-radius:12px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.08)}',
    '.nyw__cell b{font-size:20px;font-weight:800;line-height:1;letter-spacing:-.02em;',
    'font-variant-numeric:tabular-nums;color:#fff}',
    '.nyw__cell span{font-size:9px;font-weight:600;letter-spacing:.1em;text-transform:uppercase;',
    'color:rgba(255,255,255,.52)}',
    '.nyw__cell:first-child b{color:var(--nyw-gold,#ffd479)}',
    '.nyw__hint{display:flex;align-items:flex-start;gap:7px;margin:11px 1px 0;',
    'font-size:11.5px;line-height:1.45;color:rgba(255,255,255,.58)}',
    '.nyw__hint svg{flex:none;width:13px;height:13px;margin-top:2px;color:var(--nyw-gold,#ffd479)}',

    '.nyw-canvas{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;',
    'z-index:var(--nyw-snow-z,2147482998)}',

    '@keyframes nyw-rise{from{opacity:0;transform:translateY(16px) scale(.94)}to{opacity:1;transform:none}}',
    '@keyframes nyw-shine{0%,62%{transform:translateX(-75%)}92%,100%{transform:translateX(75%)}}',

    '@media (max-width:560px){',
    '.nyw--bottom-right{right:14px;bottom:14px}',
    '.nyw--bottom-left{left:14px;bottom:14px}',
    '.nyw--top-right{right:14px;top:14px}',
    '.nyw--top-left{left:14px;top:14px}',
    '.nyw__capsule{padding:6px 6px 6px 13px}',
    '.nyw__caption{font-size:9.5px;letter-spacing:.1em}',
    '.nyw__num{font-size:19px}',
    '.nyw__unit{font-size:11.5px}',
    '.nyw__snow{width:36px;height:36px}',
    '.nyw__snow svg{width:18px;height:18px}',
    '.nyw__panel{width:300px}}',

    '@media (prefers-reduced-motion:reduce){',
    '.nyw__capsule{animation:none}',
    '.nyw__capsule::after{animation:none}',
    '.nyw__snow:hover{transform:none}}'
  ].join('');

  function injectStyles() {
    if (document.getElementById('nyw-styles')) return;
    var style = document.createElement('style');
    style.id = 'nyw-styles';
    style.textContent = CSS;
    (document.head || document.documentElement).appendChild(style);
  }

  /* ------------------------------------------------------------------ */
  /*  Снежинки                                                           */
  /* ------------------------------------------------------------------ */

  var snow = (function () {
    var canvas = null;
    var ctx = null;
    var dpr = 1;
    var width = 0;
    var height = 0;
    var flakes = [];
    var raf = 0;
    var lastTs = 0;
    var running = false;
    var paused = false;
    var resizeTimer = 0;
    var dotSprite = null;
    var flakeSprite = null;

    function makeSpriteDot() {
      var size = 64;
      var c = document.createElement('canvas');
      c.width = c.height = size;
      var x = c.getContext('2d');
      var g = x.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
      g.addColorStop(0, 'rgba(255,255,255,1)');
      g.addColorStop(0.4, 'rgba(255,255,255,.9)');
      g.addColorStop(0.75, 'rgba(255,255,255,.32)');
      g.addColorStop(1, 'rgba(255,255,255,0)');
      x.fillStyle = g;
      x.fillRect(0, 0, size, size);
      x.globalCompositeOperation = 'source-in';
      x.fillStyle = config.flakeColor;
      x.fillRect(0, 0, size, size);
      x.globalCompositeOperation = 'source-over';
      return c;
    }

    function makeSpriteFlake() {
      var size = 96;
      var c = document.createElement('canvas');
      c.width = c.height = size;
      var x = c.getContext('2d');
      x.translate(size / 2, size / 2);
      x.strokeStyle = config.flakeColor;
      x.shadowColor = 'rgba(140,185,255,.65)';
      x.shadowBlur = 7;
      x.lineWidth = 3;
      x.lineCap = 'round';
      for (var i = 0; i < 6; i++) {
        x.save();
        x.rotate((i * Math.PI) / 3);
        x.beginPath();
        x.moveTo(0, 0);
        x.lineTo(0, -size * 0.42);
        x.stroke();
        x.beginPath();
        x.moveTo(0, -size * 0.29);
        x.lineTo(-size * 0.1, -size * 0.37);
        x.stroke();
        x.beginPath();
        x.moveTo(0, -size * 0.29);
        x.lineTo(size * 0.1, -size * 0.37);
        x.stroke();
        x.beginPath();
        x.moveTo(0, -size * 0.13);
        x.lineTo(-size * 0.08, -size * 0.2);
        x.stroke();
        x.beginPath();
        x.moveTo(0, -size * 0.13);
        x.lineTo(size * 0.08, -size * 0.2);
        x.stroke();
        x.restore();
      }
      x.shadowBlur = 0;
      x.fillStyle = config.flakeColor;
      x.beginPath();
      x.arc(0, 0, size * 0.03, 0, Math.PI * 2);
      x.fill();
      return c;
    }

    function rand(min, max) {
      return min + Math.random() * (max - min);
    }

    function makeFlake(anywhere) {
      var r = rand(0.9, 3);
      return {
        x: Math.random() * width,
        y: anywhere ? Math.random() * height : -20 - Math.random() * height * 0.5,
        r: r,
        vy: 16 + r * 11 + Math.random() * 26,
        drift: (Math.random() - 0.5) * 16,
        sway: rand(0.35, 1.4),
        phase: Math.random() * Math.PI * 2,
        amp: rand(5, 18),
        alpha: rand(0.25, 0.8),
        glyph: Math.random() < 0.16,
        size: rand(6, 15),
        rot: Math.random() * Math.PI * 2,
        vr: (Math.random() - 0.5) * 0.9
      };
    }

    function seed() {
      var target = Math.max(30, Math.min(180, Math.round((width * height) / 17000)));
      flakes = [];
      for (var i = 0; i < target; i++) flakes.push(makeFlake(true));
    }

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = width + 'px';
      canvas.style.height = height + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seed();
    }

    function frame(ts) {
      if (!running) return;
      var dt = (ts - lastTs) / 1000;
      lastTs = ts;
      if (!isFinite(dt) || dt <= 0) dt = 0.016;
      dt = Math.min(dt, 0.05);

      ctx.clearRect(0, 0, width, height);
      for (var i = 0; i < flakes.length; i++) {
        var f = flakes[i];
        f.phase += f.sway * dt;
        f.x += (f.drift + Math.sin(f.phase) * f.amp) * dt;
        f.y += f.vy * dt;
        f.rot += f.vr * dt;

        if (f.y > height + 24 || f.x < -50 || f.x > width + 50) {
          flakes[i] = makeFlake(false);
          continue;
        }

        ctx.globalAlpha = f.alpha;
        if (f.glyph) {
          ctx.save();
          ctx.translate(f.x, f.y);
          ctx.rotate(f.rot);
          ctx.drawImage(flakeSprite, -f.size / 2, -f.size / 2, f.size, f.size);
          ctx.restore();
        } else {
          var d = f.r * 2.4;
          ctx.drawImage(dotSprite, f.x - d, f.y - d, d * 2, d * 2);
        }
      }
      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(frame);
    }

    function start() {
      if (running) return;
      if (!canvas) {
        canvas = document.createElement('canvas');
        canvas.className = 'nyw-canvas';
        canvas.setAttribute('aria-hidden', 'true');
        canvas.style.setProperty('--nyw-snow-z', String(Math.max(1, config.zIndex - 2)));
        (document.body || document.documentElement).appendChild(canvas);
        ctx = canvas.getContext('2d');
        dotSprite = makeSpriteDot();
        flakeSprite = makeSpriteFlake();
      }
      running = true;
      paused = false;
      resize();
      lastTs = performance.now();
      raf = requestAnimationFrame(frame);
    }

    function stop() {
      running = false;
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
      if (ctx) ctx.clearRect(0, 0, width, height);
    }

    function setColor(color) {
      config.flakeColor = color;
      if (!canvas) return;
      dotSprite = makeSpriteDot();
      flakeSprite = makeSpriteFlake();
    }

    function reset() {
      stop();
      if (canvas && canvas.parentNode) canvas.parentNode.removeChild(canvas);
      canvas = null;
      ctx = null;
      dotSprite = null;
      flakeSprite = null;
      flakes = [];
    }

    document.addEventListener('visibilitychange', function () {
      if (!running) return;
      if (document.hidden) {
        paused = true;
        if (raf) cancelAnimationFrame(raf);
        raf = 0;
      } else if (paused) {
        paused = false;
        lastTs = performance.now();
        raf = requestAnimationFrame(frame);
      }
    });

    window.addEventListener('resize', function () {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(function () {
        if (running) resize();
      }, 150);
    });

    return { start: start, stop: stop, reset: reset, setColor: setColor };
  })();

  /* ------------------------------------------------------------------ */
  /*  Разметка                                                           */
  /* ------------------------------------------------------------------ */

  var flakeIcon = (function () {
    var arms = '';
    for (var i = 0; i < 6; i++) {
      arms +=
        '<g transform="rotate(' + i * 60 + ' 12 12)">' +
        '<path d="M12 2.8V12"/>' +
        '<path d="M12 5.5 13.5 3.4M12 5.5 10.5 3.4"/>' +
        '<path d="M12 8.2 13 6.7M12 8.2 11 6.7"/>' +
        '</g>';
    }
    return (
      '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true">' +
      '<g stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">' +
      arms +
      '</g><circle cx="12" cy="12" r="1.1" fill="currentColor"/></svg>'
    );
  })();

  var root = null;
  var panel = null;
  var mainBtn = null;
  var snowBtn = null;
  var numEl = null;
  var unitEl = null;
  var captionEl = null;
  var cells = {};
  var lastShown = '';
  var panelOpen = false;
  var snowOn = false;
  var timer = 0;
  function build() {
    injectStyles();

    root = document.createElement('div');
    root.className = 'nyw nyw--' + config.position;
    root.style.setProperty('--nyw-a', config.accent);
    root.style.setProperty('--nyw-b', config.accentDeep);
    root.style.setProperty('--nyw-gold', config.gold);
    root.style.setProperty('--nyw-z', String(config.zIndex));

    var panelId = 'nyw-panel-' + Math.random().toString(36).slice(2, 8);

    root.innerHTML =
      '<div class="nyw__panel" id="' + panelId + '" role="group" aria-label="Точный отсчёт до Нового года" aria-hidden="true">' +
        '<div class="nyw__head">' +
          '<span class="nyw__title">До Нового года</span>' +
          '<button type="button" class="nyw__close" aria-label="Закрыть отсчёт">&#10005;</button>' +
        '</div>' +
        '<div class="nyw__grid">' +
          '<div class="nyw__cell"><b data-nyw-unit="d">0</b><span>дн</span></div>' +
          '<div class="nyw__cell"><b data-nyw-unit="h">00</b><span>час</span></div>' +
          '<div class="nyw__cell"><b data-nyw-unit="m">00</b><span>мин</span></div>' +
          '<div class="nyw__cell"><b data-nyw-unit="s">00</b><span>сек</span></div>' +
        '</div>' +
        '<p class="nyw__hint">' + flakeIcon +
          '<span>Снегопад отключается снежинкой на кнопке — выбор сохранится</span></p>' +
      '</div>' +
      '<div class="nyw__capsule">' +
        '<button type="button" class="nyw__main" aria-expanded="false" aria-controls="' + panelId + '">' +
          '<span class="nyw__caption"></span>' +
          '<span class="nyw__value"><span class="nyw__num">—</span><span class="nyw__unit">дней</span></span>' +
        '</button>' +
        '<span class="nyw__sep" aria-hidden="true"></span>' +
        '<button type="button" class="nyw__snow" aria-pressed="true" aria-label="Отключить снегопад" title="Отключить снегопад">' +
          flakeIcon + '<span class="nyw__slash" aria-hidden="true"></span>' +
        '</button>' +
      '</div>';

    (document.body || document.documentElement).appendChild(root);

    panel = root.querySelector('.nyw__panel');
    mainBtn = root.querySelector('.nyw__main');
    snowBtn = root.querySelector('.nyw__snow');
    numEl = root.querySelector('.nyw__num');
    unitEl = root.querySelector('.nyw__unit');
    captionEl = root.querySelector('.nyw__caption');
    cells = {
      d: root.querySelector('[data-nyw-unit="d"]'),
      h: root.querySelector('[data-nyw-unit="h"]'),
      m: root.querySelector('[data-nyw-unit="m"]'),
      s: root.querySelector('[data-nyw-unit="s"]')
    };

    captionEl.textContent = config.label;

    var titleEl = root.querySelector('.nyw__title');
    if (titleEl) titleEl.textContent = config.label;

    var hintEl = root.querySelector('.nyw__hint span');
    if (hintEl) {
      hintEl.textContent = config.remember
        ? 'Снегопад отключается снежинкой на кнопке — выбор сохранится'
        : 'Снегопад отключается снежинкой на кнопке';
    }

    mainBtn.addEventListener('click', function () {
      setPanel(!panelOpen);
    });
    root.querySelector('.nyw__close').addEventListener('click', function () {
      setPanel(false);
      mainBtn.focus();
    });
    snowBtn.addEventListener('click', function (event) {
      event.stopPropagation();
      setSnow(!snowOn);
    });
  }

  /* ------------------------------------------------------------------ */
  /*  Логика                                                             */
  /* ------------------------------------------------------------------ */

  function pad(value, length) {
    var s = String(value);
    while (s.length < length) s = '0' + s;
    return s;
  }

  function plural(number, forms) {
    var n10 = number % 10;
    var n100 = number % 100;
    if (n10 === 1 && n100 !== 11) return forms[0];
    if (n10 >= 2 && n10 <= 4 && (n100 < 12 || n100 > 14)) return forms[1];
    return forms[2];
  }

  function newYearTarget(now) {
    return new Date(now.getFullYear() + 1, 0, 1, 0, 0, 0, 0);
  }

  function update() {
    var now = new Date();
    var target = newYearTarget(now);
    var ms = Math.max(0, target.getTime() - now.getTime());
    var fullDays = Math.floor(ms / 86400000);
    var number;
    var unit;

    if (fullDays >= 1) {
      number = fullDays;
      unit = plural(fullDays, ['день', 'дня', 'дней']);
    } else {
      number = Math.max(1, Math.ceil(ms / 3600000));
      unit = plural(number, ['час', 'часа', 'часов']);
    }

    var shown = number + '|' + unit;
    if (shown !== lastShown) {
      numEl.textContent = String(number);
      unitEl.textContent = unit;
      mainBtn.setAttribute(
        'aria-label',
        config.label + ': ' + number + ' ' + unit + '. Показать точный отсчёт'
      );
      lastShown = shown;
    }

    if (panelOpen) {
      var total = Math.floor(ms / 1000);
      var d = Math.floor(total / 86400);
      var h = Math.floor((total % 86400) / 3600);
      var m = Math.floor((total % 3600) / 60);
      var s = total % 60;
      if (cells.d.textContent !== String(d)) cells.d.textContent = String(d);
      if (cells.h.textContent !== pad(h, 2)) cells.h.textContent = pad(h, 2);
      if (cells.m.textContent !== pad(m, 2)) cells.m.textContent = pad(m, 2);
      if (cells.s.textContent !== pad(s, 2)) cells.s.textContent = pad(s, 2);
    }
  }

  function setPanel(open) {
    if (!panel) return;
    panelOpen = !!open;
    panel.classList.toggle('is-open', panelOpen);
    panel.setAttribute('aria-hidden', String(!panelOpen));
    mainBtn.setAttribute('aria-expanded', String(panelOpen));
    if (panelOpen) update();
  }

  function setSnow(on, persist) {
    snowOn = !!on;
    if (snowBtn) {
      snowBtn.setAttribute('aria-pressed', String(snowOn));
      var label = snowOn ? 'Отключить снегопад' : 'Включить снегопад';
      snowBtn.setAttribute('aria-label', label);
      snowBtn.title = label;
    }
    if (snowOn) snow.start();
    else snow.stop();
    if (persist !== false && config.remember) {
      try {
        window.localStorage.setItem(STORAGE_KEY, snowOn ? 'on' : 'off');
      } catch (e) {
        /* приватный режим или file:// — просто не запоминаем */
      }
    }
  }

  function storedSnow() {
    if (!config.remember) return null;
    try {
      return window.localStorage.getItem(STORAGE_KEY);
    } catch (e) {
      return null;
    }
  }

  function destroy() {
    clearInterval(timer);
    snow.reset();
    document.removeEventListener('keydown', onKeydown);
    document.removeEventListener('pointerdown', onDocPointerDown);
    if (root && root.parentNode) root.parentNode.removeChild(root);
    root = panel = mainBtn = snowBtn = null;
    window.NYWidget = null;
  }

  function onKeydown(event) {
    if (event.key === 'Escape' && panelOpen) {
      setPanel(false);
      if (mainBtn) mainBtn.focus();
    }
  }

  function onDocPointerDown(event) {
    if (panelOpen && root && !root.contains(event.target)) setPanel(false);
  }

  /* ------------------------------------------------------------------ */
  /*  Старт                                                              */
  /* ------------------------------------------------------------------ */

  var reduceMotion =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var saved = storedSnow();
  var initialSnow =
    saved === 'off' ? false : saved === 'on' ? true : config.initialSnow && !reduceMotion;

  function init() {
    if (window.NYWidget) return;
    panelOpen = false;
    lastShown = '';
    build();
    setSnow(initialSnow, false);
    update();
    timer = setInterval(update, 1000);
    document.addEventListener('keydown', onKeydown);
    document.addEventListener('pointerdown', onDocPointerDown);

    window.NYWidget = {
      version: '1.1.0',
      setSnow: function (on) {
        setSnow(on);
      },
      toggleSnow: function () {
        setSnow(!snowOn);
      },
      isSnowing: function () {
        return snowOn;
      },
      setFlakeColor: function (color) {
        if (typeof color !== 'string' || !color) return;
        snow.setColor(color);
      },
      openPanel: function () {
        setPanel(true);
      },
      closePanel: function () {
        setPanel(false);
      },
      refresh: function () {
        update();
      },
      destroy: destroy
    };

    try {
      document.dispatchEvent(new CustomEvent('nyw:ready'));
    } catch (e) {
      /* очень старые браузеры — просто пропускаем событие */
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
