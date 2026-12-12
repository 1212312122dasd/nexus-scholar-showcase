/*
 * 演示逻辑 —— 全部在浏览器本地运行。
 *
 * 这里没有任何 fetch / XMLHttpRequest / WebSocket / API 调用。
 * "执行流程"只是把 mock/data.js 里的文案按固定节奏显示出来，
 * 用于展示界面外观。真实功能请访问官网 paperseed.cn。
 */
(function () {
  'use strict';

  var D = window.DEMO_DATA;
  var $ = function (s, root) { return (root || document).querySelector(s); };

  var input = $('#topic');
  var stepsEl = $('#steps');
  var deliverEl = $('#deliverables');
  var deliverPanel = $('#deliverPanel');
  var statusEl = $('#status');
  var startBtn = $('#startBtn');

  var running = false;
  var timers = [];

  function clearTimers() {
    timers.forEach(clearTimeout);
    timers = [];
  }

  function setStatus(text, kind) {
    statusEl.textContent = text;
    statusEl.className = 'status ' + (kind || '');
  }

  function renderSamples() {
    var box = $('#samples');
    D.samples.forEach(function (text) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'sample';
      b.textContent = text.length > 34 ? text.slice(0, 34) + '…' : text;
      b.title = text;
      b.addEventListener('click', function () {
        input.value = text;
        input.focus();
      });
      box.appendChild(b);
    });
  }

  function reset() {
    clearTimers();
    stepsEl.innerHTML = '';
    deliverEl.innerHTML = '';
    deliverPanel.hidden = true;
    startBtn.disabled = false;
    startBtn.textContent = '开始演示';
    running = false;
    setStatus('等待输入', '');
  }

  function stepNode(step, index) {
    var li = document.createElement('li');
    li.className = 'step';
    li.style.setProperty('--d', (index * 0.12) + 's');
    li.innerHTML =
      '<span class="ic">·</span>' +
      '<div><b></b><em></em></div>';
    li.querySelector('b').textContent = step.title;
    li.querySelector('em').textContent = step.detail;
    return li;
  }

  function deliverNode(item) {
    var d = document.createElement('div');
    d.className = 'dcard';
    d.innerHTML =
      '<div class="di"></div><h4></h4><p></p><span class="tag"></span>';
    d.querySelector('.di').textContent = item.icon;
    d.querySelector('h4').textContent = item.name;
    d.querySelector('p').textContent = item.desc;
    d.querySelector('.tag').textContent = item.fmt;
    return d;
  }

  function run() {
    if (running) return;
    if (!input.value.trim()) {
      setStatus('请先输入一个课题（或点上面的示例）', 'warn');
      input.focus();
      return;
    }
    reset();
    running = true;
    startBtn.disabled = true;
    startBtn.textContent = '演示中…';
    setStatus('演示运行中 · 以下均为写死的示例文案', 'run');

    D.steps.forEach(function (step, i) {
      timers.push(setTimeout(function () {
        var node = stepNode(step, i);
        stepsEl.appendChild(node);
        // 逐个点亮，纯视觉动画
        timers.push(setTimeout(function () { node.classList.add('done'); }, 40));
      }, 350 + i * 480));
    });

    var doneAt = 350 + D.steps.length * 480 + 250;
    timers.push(setTimeout(function () {
      D.deliverables.forEach(function (item) {
        deliverEl.appendChild(deliverNode(item));
      });
      deliverPanel.hidden = false;
      setStatus('演示结束 · 这些卡片是示例，不是真实交付物', 'done');
      startBtn.disabled = false;
      startBtn.textContent = '再演示一次';
      running = false;
    }, doneAt));
  }

  startBtn.addEventListener('click', run);
  $('#resetBtn').addEventListener('click', reset);

  renderSamples();
  reset();
})();
