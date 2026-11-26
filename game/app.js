/* Dompet Rumah — pelacak anggaran rumah tangga (IDR).
   Vanilla JS, tanpa pustaka dan tanpa jaringan. Semua data tinggal di
   localStorage di bawah kunci dompet-rumah-v1; muatan pertama memakai data
   contoh Juni–November 2026 yang realistis untuk satu rumah tangga. */

'use strict';

var STORAGE_KEY = 'dompet-rumah-v1';
var MONTHS_ID = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
  'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
var MONTHS_SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun',
  'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];

var EXPENSE_CATS = ['Belanja', 'Tagihan', 'Transport', 'Makan', 'Hiburan',
  'Kesehatan', 'Pendidikan', 'Lainnya'];
var INCOME_CATS = ['Gaji', 'Bonus', 'Usaha', 'Lainnya'];

var CAT_COLORS = {
  Belanja: '#f59e0b', Tagihan: '#ef4444', Transport: '#3b82f6',
  Makan: '#22c55e', Hiburan: '#a855f7', Kesehatan: '#ec4899',
  Pendidikan: '#14b8a6', Lainnya: '#94a3b8',
  Gaji: '#16a34a', Bonus: '#0ea5e9', Usaha: '#f97316'
};

var BUDGET_CATS = ['Belanja', 'Tagihan', 'Transport', 'Makan', 'Hiburan',
  'Kesehatan', 'Pendidikan'];

function catKey(name) {
  return name.toLowerCase().replace(/[^a-z]/g, '');
}

function sampleTransactions() {
  var rows = [
    // [tanggal, jenis, kategori, jumlah, catatan]
    ['2026-06-01', 'income', 'Gaji', 8500000, 'Gaji bulanan'],
    ['2026-06-03', 'expense', 'Belanja', 620000, 'Belanja bulanan supermarket'],
    ['2026-06-05', 'expense', 'Tagihan', 340000, 'Listrik PLN'],
    ['2026-06-08', 'expense', 'Transport', 140000, 'Bensin motor'],
    ['2026-06-12', 'expense', 'Makan', 150000, 'Makan siang keluarga'],
    ['2026-06-18', 'expense', 'Belanja', 280000, 'Belanja mingguan'],
    ['2026-06-20', 'expense', 'Tagihan', 299000, 'Internet + TV kabel'],
    ['2026-07-01', 'income', 'Gaji', 8600000, 'Gaji bulanan'],
    ['2026-07-04', 'expense', 'Belanja', 590000, 'Belanja bulanan supermarket'],
    ['2026-07-07', 'expense', 'Tagihan', 365000, 'Listrik PLN'],
    ['2026-07-10', 'expense', 'Transport', 130000, 'Bensin motor'],
    ['2026-07-15', 'expense', 'Makan', 175000, 'Makan malam di luar'],
    ['2026-07-19', 'expense', 'Hiburan', 149000, 'Langganan streaming'],
    ['2026-07-24', 'expense', 'Kesehatan', 180000, 'Obat & vitamin'],
    ['2026-08-01', 'income', 'Gaji', 8500000, 'Gaji bulanan'],
    ['2026-08-03', 'expense', 'Belanja', 640000, 'Belanja bulanan supermarket'],
    ['2026-08-06', 'expense', 'Tagihan', 410000, 'Listrik + air PDAM'],
    ['2026-08-11', 'expense', 'Transport', 160000, 'Bensin motor'],
    ['2026-08-16', 'expense', 'Makan', 190000, 'Makan siang keluarga'],
    ['2026-08-21', 'expense', 'Pendidikan', 250000, 'Buku & alat tulis anak'],
    ['2026-09-01', 'income', 'Gaji', 8700000, 'Gaji bulanan'],
    ['2026-09-02', 'expense', 'Belanja', 700000, 'Belanja bulanan supermarket'],
    ['2026-09-05', 'expense', 'Tagihan', 390000, 'Listrik PLN'],
    ['2026-09-09', 'expense', 'Transport', 145000, 'Bensin motor'],
    ['2026-09-14', 'expense', 'Makan', 165000, 'Makan malam di luar'],
    ['2026-09-20', 'expense', 'Belanja', 300000, 'Belanja mingguan'],
    ['2026-10-01', 'income', 'Gaji', 8700000, 'Gaji bulanan'],
    ['2026-10-03', 'expense', 'Belanja', 680000, 'Belanja bulanan supermarket'],
    ['2026-10-06', 'expense', 'Tagihan', 420000, 'Listrik + internet'],
    ['2026-10-10', 'expense', 'Transport', 150000, 'Bensin motor'],
    ['2026-10-14', 'expense', 'Makan', 200000, 'Makan siang keluarga'],
    ['2026-10-18', 'expense', 'Hiburan', 149000, 'Langganan streaming'],
    ['2026-10-22', 'expense', 'Kesehatan', 230000, 'Periksa ke dokter'],
    ['2026-10-25', 'expense', 'Belanja', 310000, 'Belanja mingguan'],
    ['2026-11-01', 'income', 'Gaji', 8500000, 'Gaji bulanan'],
    ['2026-11-02', 'expense', 'Belanja', 650000, 'Belanja bulanan supermarket'],
    ['2026-11-03', 'expense', 'Tagihan', 385000, 'Listrik PLN'],
    ['2026-11-04', 'expense', 'Transport', 150000, 'Bensin motor'],
    ['2026-11-05', 'expense', 'Tagihan', 299000, 'Internet + TV kabel'],
    ['2026-11-06', 'expense', 'Makan', 180000, 'Makan siang keluarga'],
    ['2026-11-07', 'income', 'Bonus', 1500000, 'Bonus proyek'],
    ['2026-11-08', 'expense', 'Hiburan', 149000, 'Langganan streaming'],
    ['2026-11-09', 'expense', 'Belanja', 320000, 'Belanja mingguan'],
    ['2026-11-10', 'expense', 'Tagihan', 125000, 'Air PDAM'],
    ['2026-11-11', 'expense', 'Pendidikan', 331750, 'Buku & alat tulis anak'],
    ['2026-11-12', 'expense', 'Transport', 95000, 'Ojek online'],
    ['2026-11-14', 'expense', 'Makan', 75000, 'Jajan anak sekolah'],
    ['2026-11-15', 'expense', 'Belanja', 480250, 'Belanja online kebutuhan rumah'],
    ['2026-11-16', 'expense', 'Kesehatan', 215000, 'Obat & vitamin'],
    ['2026-11-19', 'expense', 'Transport', 120000, 'Bensin motor'],
    ['2026-11-20', 'income', 'Usaha', 450000, 'Jualan online'],
    ['2026-11-21', 'expense', 'Belanja', 260000, 'Belanja mingguan'],
    ['2026-11-22', 'expense', 'Makan', 210000, 'Makan malam di luar'],
    ['2026-11-26', 'expense', 'Belanja', 200000, 'Sayur & buah pasar']
  ];
  return rows.map(function (r, i) {
    return { id: 't' + (i + 1), date: r[0], type: r[1], category: r[2],
      amount: r[3], note: r[4] };
  });
}

function sampleState() {
  return {
    transactions: sampleTransactions(),
    budgets: { belanja: 2500000, tagihan: 1200000, transport: 800000,
      makan: 1500000, hiburan: 500000, kesehatan: 400000,
      pendidikan: 600000 },
    goals: [
      { id: 'g1', name: 'Dana Darurat', target: 10000000, saved: 6250000 },
      { id: 'g2', name: 'Liburan Keluarga', target: 5000000, saved: 1800000 },
      { id: 'g3', name: 'DP Motor Baru', target: 12000000, saved: 3400000 }
    ]
  };
}

function loadState() {
  try {
    var raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      var parsed = JSON.parse(raw);
      if (parsed && Array.isArray(parsed.transactions) &&
          parsed.budgets && Array.isArray(parsed.goals)) return parsed;
    }
  } catch (e) { /* data rusak: jatuh ke contoh */ }
  var fresh = sampleState();
  saveState(fresh);
  return fresh;
}

function saveState(state) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

/* ---- keadaan tampilan ---- */

var state = loadState();
var viewMonth = { year: 2026, month: 10 }; // November 2026 (0-based)
var currentView = 'dashboard';
var formType = 'expense';
var editingId = null;

function $(sel) { return document.querySelector(sel); }
function $all(sel) { return Array.prototype.slice.call(document.querySelectorAll(sel)); }

function rupiah(n) {
  return 'Rp' + Number(n).toLocaleString('id-ID');
}

function monthKey(y, m) {
  return y + '-' + String(m + 1).padStart(2, '0');
}

function monthTx(year, month) {
  var prefix = monthKey(year, month);
  return state.transactions.filter(function (t) {
    return t.date.indexOf(prefix) === 0;
  });
}

function monthTotals(year, month) {
  var income = 0, expense = 0;
  monthTx(year, month).forEach(function (t) {
    if (t.type === 'income') income += t.amount; else expense += t.amount;
  });
  return { income: income, expense: expense };
}

function monthLabel(year, month) {
  return MONTHS_ID[month] + ' ' + year;
}

function fmtDate(iso) {
  var parts = iso.split('-');
  return Number(parts[2]) + ' ' + MONTHS_ID[Number(parts[1]) - 1] + ' ' + parts[0];
}

/* ---- render: ringkasan ---- */

function renderSummary() {
  var totals = monthTotals(viewMonth.year, viewMonth.month);
  $('#sum-income').textContent = rupiah(totals.income);
  $('#sum-expense').textContent = rupiah(totals.expense);
  $('#sum-left').textContent = rupiah(totals.income - totals.expense);
  var saved = 0, target = 0;
  state.goals.forEach(function (g) { saved += g.saved; target += g.target; });
  $('#sum-saved').textContent = rupiah(saved);
  var pct = target > 0 ? Math.round(saved / target * 100) : 0;
  $('#sum-saved-pct').textContent = pct + '% dari target ' + rupiah(target);
  $('#month-label').textContent = monthLabel(viewMonth.year, viewMonth.month);
}

/* ---- render: grafik ---- */

function drawDonut() {
  var canvas = $('#donut-canvas');
  var legend = $('#donut-legend');
  var byCat = {};
  var total = 0;
  monthTx(viewMonth.year, viewMonth.month).forEach(function (t) {
    if (t.type !== 'expense') return;
    byCat[t.category] = (byCat[t.category] || 0) + t.amount;
    total += t.amount;
  });
  var cats = Object.keys(byCat).sort(function (a, b) { return byCat[b] - byCat[a]; });
  legend.innerHTML = '';
  cats.forEach(function (cat) {
    var row = document.createElement('div');
    row.className = 'leg';
    var dot = document.createElement('span');
    dot.className = 'dot';
    dot.style.background = CAT_COLORS[cat] || '#94a3b8';
    row.appendChild(dot);
    row.appendChild(document.createTextNode(' ' + cat + ' — ' +
      rupiah(byCat[cat]) + ' (' + Math.round(byCat[cat] / total * 100) + '%)'));
    legend.appendChild(row);
  });
  if (total === 0) {
    legend.innerHTML = '<div class="leg">Belum ada pengeluaran bulan ini.</div>';
  }
  // Jangan menggambar saat kanvas tersembunyi (ukuran nol) — menggambar
  // busur dengan jari-jari negatif akan melempar DOMException.
  var w = canvas.clientWidth, h = canvas.clientHeight;
  if (!w || !h || total === 0) return;
  var ctx = canvas.getContext('2d');
  var dpr = window.devicePixelRatio || 1;
  canvas.width = w * dpr;
  canvas.height = h * dpr;
  ctx.scale(dpr, dpr);
  ctx.clearRect(0, 0, w, h);
  var cx = w / 2, cy = h / 2, r = Math.min(w, h) / 2 - 8, inner = r * 0.62;
  var start = -Math.PI / 2;
  cats.forEach(function (cat) {
    var sweep = byCat[cat] / total * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, r, start, start + sweep);
    ctx.closePath();
    ctx.fillStyle = CAT_COLORS[cat] || '#94a3b8';
    ctx.fill();
    start += sweep;
  });
  ctx.globalCompositeOperation = 'destination-out';
  ctx.beginPath();
  ctx.arc(cx, cy, inner, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalCompositeOperation = 'source-over';
  ctx.fillStyle = '#e8ecf3';
  ctx.font = 'bold 15px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(rupiah(total), cx, cy - 2);
  ctx.font = '11px system-ui, sans-serif';
  ctx.fillStyle = '#9aa5b8';
  ctx.fillText('total belanja', cx, cy + 16);
}

function drawBars() {
  var canvas = $('#bars-canvas');
  var legend = $('#bars-legend');
  legend.innerHTML = '';
  [['#22c55e', 'Pemasukan'], ['#ef4444', 'Pengeluaran']].forEach(function (pair) {
    var row = document.createElement('div');
    row.className = 'leg';
    var dot = document.createElement('span');
    dot.className = 'dot';
    dot.style.background = pair[0];
    row.appendChild(dot);
    row.appendChild(document.createTextNode(' ' + pair[1]));
    legend.appendChild(row);
  });
  var w = canvas.clientWidth, h = canvas.clientHeight;
  if (!w || !h) return;
  var months = [];
  for (var i = 5; i >= 0; i--) {
    var m = viewMonth.month - i;
    var y = viewMonth.year;
    while (m < 0) { m += 12; y -= 1; }
    months.push({ year: y, month: m, totals: monthTotals(y, m) });
  }
  var max = 0;
  months.forEach(function (mo) {
    max = Math.max(max, mo.totals.income, mo.totals.expense);
  });
  if (max === 0) max = 1;
  var dpr = window.devicePixelRatio || 1;
  canvas.width = w * dpr;
  canvas.height = h * dpr;
  var ctx = canvas.getContext('2d');
  ctx.scale(dpr, dpr);
  ctx.clearRect(0, 0, w, h);
  var gutter = 58; // ruang kanan untuk label sumbu-y
  var plotW = w - gutter - 12;
  var padTop = 14, padBottom = 26;
  var plotH = h - padTop - padBottom;
  ctx.strokeStyle = '#2a3242';
  ctx.fillStyle = '#9aa5b8';
  ctx.font = '11px system-ui, sans-serif';
  ctx.textAlign = 'left';
  [0, 0.5, 1].forEach(function (frac) {
    var y = padTop + plotH - frac * plotH;
    ctx.beginPath();
    ctx.moveTo(8, y);
    ctx.lineTo(8 + plotW, y);
    ctx.stroke();
    var label = frac === 0 ? '0' : 'Rp' + Math.round(max * frac / 1000000) + ' jt';
    ctx.fillText(label, 8 + plotW + 6, y + 4);
  });
  var slot = plotW / months.length;
  var barW = Math.min(22, (slot - 14) / 2);
  months.forEach(function (mo, i) {
    var x0 = 8 + i * slot + (slot - barW * 2 - 4) / 2;
    var hi = mo.totals.income / max * plotH;
    var he = mo.totals.expense / max * plotH;
    ctx.fillStyle = '#22c55e';
    ctx.fillRect(x0, padTop + plotH - hi, barW, hi);
    ctx.fillStyle = '#ef4444';
    ctx.fillRect(x0 + barW + 4, padTop + plotH - he, barW, he);
    ctx.fillStyle = '#c4cddb';
    ctx.textAlign = 'center';
    ctx.fillText(MONTHS_SHORT[mo.month], x0 + barW + 2, h - 8);
  });
}

/* ---- render: daftar transaksi ---- */

function txRow(t) {
  var li = document.createElement('li');
  li.setAttribute('data-tx', t.id);
  var dot = document.createElement('span');
  dot.className = 'dot';
  dot.style.background = CAT_COLORS[t.category] || '#94a3b8';
  var main = document.createElement('div');
  main.className = 'tx-main';
  var note = document.createElement('span');
  note.className = 'tx-note';
  note.textContent = t.note || t.category;
  var meta = document.createElement('span');
  meta.className = 'tx-meta';
  meta.textContent = fmtDate(t.date) + ' · ' + t.category;
  main.appendChild(note);
  main.appendChild(meta);
  var amt = document.createElement('span');
  amt.className = 'tx-amount ' + (t.type === 'income' ? 'income' : 'expense');
  amt.textContent = (t.type === 'income' ? '+' : '−') + rupiah(t.amount);
  var actions = document.createElement('span');
  actions.className = 'tx-actions';
  var edit = document.createElement('button');
  edit.type = 'button';
  edit.setAttribute('data-edit', t.id);
  edit.textContent = 'Ubah';
  var del = document.createElement('button');
  del.type = 'button';
  del.setAttribute('data-del', t.id);
  del.textContent = 'Hapus';
  actions.appendChild(edit);
  actions.appendChild(del);
  li.appendChild(dot);
  li.appendChild(main);
  li.appendChild(amt);
  li.appendChild(actions);
  return li;
}

function renderTxList() {
  var list = $('#tx-list');
  var typeF = $('#filter-type').value;
  var catF = $('#filter-category').value;
  var q = $('#filter-text').value.trim().toLowerCase();
  var rows = monthTx(viewMonth.year, viewMonth.month)
    .filter(function (t) {
      if (typeF !== 'all' && t.type !== typeF) return false;
      if (catF !== 'all' && t.category !== catF) return false;
      if (q && (t.note || '').toLowerCase().indexOf(q) === -1 &&
          t.category.toLowerCase().indexOf(q) === -1) return false;
      return true;
    })
    .sort(function (a, b) {
      if (a.date !== b.date) return a.date < b.date ? 1 : -1;
      return a.id < b.id ? 1 : -1;
    });
  list.innerHTML = '';
  rows.forEach(function (t) { list.appendChild(txRow(t)); });
  $('#tx-empty').hidden = rows.length !== 0;

  var recent = $('#recent-list');
  recent.innerHTML = '';
  monthTx(viewMonth.year, viewMonth.month)
    .sort(function (a, b) {
      if (a.date !== b.date) return a.date < b.date ? 1 : -1;
      return a.id < b.id ? 1 : -1;
    })
    .slice(0, 5)
    .forEach(function (t) { recent.appendChild(txRow(t)); });
}

function fillCategoryOptions() {
  var sel = $('#tx-category');
  var cats = formType === 'income' ? INCOME_CATS : EXPENSE_CATS;
  sel.innerHTML = '';
  cats.forEach(function (c) {
    var opt = document.createElement('option');
    opt.value = c;
    opt.textContent = c;
    sel.appendChild(opt);
  });
  var filterCat = $('#filter-category');
  var current = filterCat.value;
  filterCat.innerHTML = '';
  var all = document.createElement('option');
  all.value = 'all';
  all.textContent = 'Semua kategori';
  filterCat.appendChild(all);
  EXPENSE_CATS.concat(INCOME_CATS).filter(function (c, i, arr) {
    return arr.indexOf(c) === i;
  }).forEach(function (c) {
    var opt = document.createElement('option');
    opt.value = c;
    opt.textContent = c;
    filterCat.appendChild(opt);
  });
  if (current) filterCat.value = current;
}

function setFormType(type) {
  formType = type;
  $all('#tx-type-toggle .type-btn').forEach(function (b) {
    b.classList.toggle('active', b.getAttribute('data-type') === type);
  });
  fillCategoryOptions();
}

function prefillForm(t) {
  editingId = t ? t.id : null;
  if (t) {
    $('#tx-date').value = t.date;
    setFormType(t.type);
    $('#tx-category').value = t.category;
    $('#tx-amount').value = String(t.amount);
    $('#tx-note').value = t.note || '';
    $('#tx-form-title').textContent = 'Ubah Transaksi';
    $('#tx-submit').textContent = 'Simpan Perubahan';
    $('#tx-cancel').hidden = false;
  } else {
    $('#tx-date').value = monthKey(viewMonth.year, viewMonth.month) + '-26';
    setFormType('expense');
    $('#tx-category').value = 'Belanja';
    $('#tx-amount').value = '';
    $('#tx-note').value = '';
    $('#tx-form-title').textContent = 'Tambah Transaksi';
    $('#tx-submit').textContent = 'Tambah Transaksi';
    $('#tx-cancel').hidden = true;
  }
}

/* ---- render: anggaran ---- */

function renderBudgets() {
  var wrap = $('#budget-list');
  wrap.innerHTML = '';
  var totalSpent = 0, totalLimit = 0;
  BUDGET_CATS.forEach(function (cat) {
    var key = catKey(cat);
    var limit = state.budgets[key] || 0;
    var spent = 0;
    monthTx(viewMonth.year, viewMonth.month).forEach(function (t) {
      if (t.type === 'expense' && t.category === cat) spent += t.amount;
    });
    totalSpent += spent;
    totalLimit += limit;
    var row = document.createElement('div');
    row.className = 'budget-row';
    row.setAttribute('data-cat', key);
    var head = document.createElement('div');
    head.className = 'budget-head';
    var name = document.createElement('strong');
    name.textContent = cat;
    var nums = document.createElement('span');
    nums.className = 'nums';
    nums.textContent = rupiah(spent) + ' dari ' + rupiah(limit);
    head.appendChild(name);
    head.appendChild(nums);
    var bar = document.createElement('div');
    bar.className = 'progress';
    var fill = document.createElement('div');
    fill.className = 'fill';
    var pct = limit > 0 ? spent / limit * 100 : 0;
    fill.style.width = Math.min(100, pct) + '%';
    if (spent > limit) fill.classList.add('over');
    else if (pct >= 80) fill.classList.add('warn');
    bar.appendChild(fill);
    var foot = document.createElement('div');
    foot.className = 'budget-foot';
    var rest = document.createElement('span');
    rest.textContent = spent > limit
      ? 'Lebih ' + rupiah(spent - limit)
      : 'Sisa ' + rupiah(limit - spent);
    var limitLabel = document.createElement('label');
    limitLabel.textContent = 'Batas: Rp ';
    var input = document.createElement('input');
    input.type = 'number';
    input.min = '0';
    input.step = '1';
    input.setAttribute('data-budget-input', key);
    input.value = String(limit);
    input.setAttribute('aria-label', 'Batas anggaran ' + cat);
    // Listener langsung pada input: Event('change') sintetis dari
    // penguji tidak menggelembung, jadi delegasi di induk tidak sampai.
    input.addEventListener('change', function () {
      var val = Number(input.value);
      if (!val || val < 0) return;
      state.budgets[key] = val;
      saveState(state);
      renderBudgets();
    });
    limitLabel.appendChild(input);
    foot.appendChild(rest);
    foot.appendChild(limitLabel);
    row.appendChild(head);
    row.appendChild(bar);
    row.appendChild(foot);
    wrap.appendChild(row);
  });
  var total = $('#budget-total');
  total.innerHTML = '';
  var strong = document.createElement('strong');
  strong.textContent = 'Total';
  var nums = document.createElement('span');
  nums.className = 'nums';
  nums.textContent = rupiah(totalSpent) + ' dari ' + rupiah(totalLimit);
  total.appendChild(strong);
  total.appendChild(nums);
}

/* ---- render: tujuan ---- */

function renderGoals() {
  var wrap = $('#goals-list');
  wrap.innerHTML = '';
  state.goals.forEach(function (g) {
    var card = document.createElement('article');
    card.className = 'goal-card';
    card.setAttribute('data-goal', g.id);
    var title = document.createElement('h3');
    title.textContent = g.name;
    var nums = document.createElement('p');
    nums.className = 'goal-nums';
    nums.textContent = rupiah(g.saved) + ' dari ' + rupiah(g.target);
    var bar = document.createElement('div');
    bar.className = 'progress';
    var fill = document.createElement('div');
    fill.className = 'fill';
    var pct = g.target > 0 ? Math.min(100, g.saved / g.target * 100) : 0;
    fill.style.width = pct + '%';
    bar.appendChild(fill);
    var meta = document.createElement('p');
    meta.className = 'goal-meta';
    meta.textContent = Math.round(g.target > 0 ? g.saved / g.target * 100 : 0) +
      '% tercapai · Sisa ' + rupiah(Math.max(0, g.target - g.saved));
    var actions = document.createElement('div');
    actions.className = 'goal-actions';
    var input = document.createElement('input');
    input.type = 'number';
    input.min = '1';
    input.step = '1';
    input.placeholder = 'Jumlah (Rp)';
    input.setAttribute('data-goal-add', g.id);
    input.setAttribute('aria-label', 'Tambah dana ' + g.name);
    var fund = document.createElement('button');
    fund.type = 'button';
    fund.className = 'btn primary';
    fund.setAttribute('data-goal-fund', g.id);
    fund.textContent = 'Tambah';
    var del = document.createElement('button');
    del.type = 'button';
    del.className = 'btn danger';
    del.setAttribute('data-goal-del', g.id);
    del.textContent = 'Hapus';
    actions.appendChild(input);
    actions.appendChild(fund);
    actions.appendChild(del);
    card.appendChild(title);
    card.appendChild(nums);
    card.appendChild(bar);
    card.appendChild(meta);
    card.appendChild(actions);
    wrap.appendChild(card);
  });
}

/* ---- tampilan & gambar ---- */

function showView(name) {
  currentView = name;
  $all('.pill').forEach(function (b) {
    b.classList.toggle('active', b.getAttribute('data-nav') === name);
  });
  $all('.view').forEach(function (v) {
    v.hidden = v.id !== 'view-' + name;
  });
  renderAll();
}

function renderAll() {
  renderSummary();
  renderTxList();
  renderBudgets();
  renderGoals();
  drawDonut();
  drawBars();
}

window.renderAll = renderAll;

function applyShot() {
  var params = new URLSearchParams(window.location.search);
  var shot = params.get('shot');
  if (!shot) return;
  if (shot === 'add') {
    showView('transaksi');
    prefillForm(null);
    $('#tx-date').value = '2026-11-26';
    setFormType('expense');
    $('#tx-category').value = 'Belanja';
    $('#tx-amount').value = '125000';
    $('#tx-note').value = 'Sayur & buah pasar';
  } else if (shot === 'budget') {
    showView('anggaran');
  } else if (shot === 'goals') {
    showView('tujuan');
  } else {
    showView('dashboard');
  }
}

/* ---- kejadian ---- */

function bindEvents() {
  $all('.pill').forEach(function (b) {
    b.addEventListener('click', function () {
      showView(b.getAttribute('data-nav'));
    });
  });
  $('#month-prev').addEventListener('click', function () {
    viewMonth.month -= 1;
    if (viewMonth.month < 0) { viewMonth.month = 11; viewMonth.year -= 1; }
    renderAll();
  });
  $('#month-next').addEventListener('click', function () {
    viewMonth.month += 1;
    if (viewMonth.month > 11) { viewMonth.month = 0; viewMonth.year += 1; }
    renderAll();
  });

  $all('#tx-type-toggle .type-btn').forEach(function (b) {
    b.addEventListener('click', function () {
      setFormType(b.getAttribute('data-type'));
    });
  });

  $('#tx-form').addEventListener('submit', function (ev) {
    ev.preventDefault();
    var amount = Number($('#tx-amount').value);
    if (!amount || amount <= 0) return;
    var date = $('#tx-date').value || monthKey(viewMonth.year, viewMonth.month) + '-01';
    if (editingId) {
      var tx = state.transactions.find(function (t) { return t.id === editingId; });
      if (tx) {
        tx.date = date;
        tx.type = formType;
        tx.category = $('#tx-category').value;
        tx.amount = amount;
        tx.note = $('#tx-note').value.trim();
      }
    } else {
      state.transactions.push({
        id: 'tx-' + Date.now(),
        date: date,
        type: formType,
        category: $('#tx-category').value,
        amount: amount,
        note: $('#tx-note').value.trim()
      });
      var parts = date.split('-');
      viewMonth = { year: Number(parts[0]), month: Number(parts[1]) - 1 };
    }
    saveState(state);
    prefillForm(null);
    renderAll();
  });
  $('#tx-cancel').addEventListener('click', function () { prefillForm(null); });

  $('#tx-list').addEventListener('click', function (ev) {
    var editBtn = ev.target.closest('[data-edit]');
    var delBtn = ev.target.closest('[data-del]');
    if (editBtn) {
      var tx = state.transactions.find(function (t) {
        return t.id === editBtn.getAttribute('data-edit');
      });
      if (tx) {
        showView('transaksi');
        prefillForm(tx);
        $('#tx-note').focus();
      }
      return;
    }
    if (delBtn) {
      if (!window.confirm('Hapus transaksi ini?')) return;
      var id = delBtn.getAttribute('data-del');
      state.transactions = state.transactions.filter(function (t) { return t.id !== id; });
      saveState(state);
      renderAll();
    }
  });
  $('#recent-list').addEventListener('click', function (ev) {
    var editBtn = ev.target.closest('[data-edit]');
    var delBtn = ev.target.closest('[data-del]');
    if (editBtn) {
      var tx = state.transactions.find(function (t) {
        return t.id === editBtn.getAttribute('data-edit');
      });
      if (tx) { showView('transaksi'); prefillForm(tx); }
      return;
    }
    if (delBtn) {
      if (!window.confirm('Hapus transaksi ini?')) return;
      var id = delBtn.getAttribute('data-del');
      state.transactions = state.transactions.filter(function (t) { return t.id !== id; });
      saveState(state);
      renderAll();
    }
  });

  ['change', 'input'].forEach(function (evt) {
    $('#filter-type').addEventListener(evt, renderTxList);
    $('#filter-category').addEventListener(evt, renderTxList);
    $('#filter-text').addEventListener(evt, renderTxList);
  });

  // (Batas anggaran ditangani per-input di renderBudgets — lihat di sana.)

  $('#goals-list').addEventListener('click', function (ev) {
    var fundBtn = ev.target.closest('[data-goal-fund]');
    var delBtn = ev.target.closest('[data-goal-del]');
    if (fundBtn) {
      var id = fundBtn.getAttribute('data-goal-fund');
      var card = fundBtn.closest('[data-goal]');
      var input = card.querySelector('[data-goal-add]');
      var val = Number(input.value);
      if (!val || val <= 0) return;
      var goal = state.goals.find(function (g) { return g.id === id; });
      if (goal) {
        goal.saved += val;
        saveState(state);
        renderGoals();
        renderSummary();
      }
      return;
    }
    if (delBtn) {
      if (!window.confirm('Hapus tujuan ini?')) return;
      var gid = delBtn.getAttribute('data-goal-del');
      state.goals = state.goals.filter(function (g) { return g.id !== gid; });
      saveState(state);
      renderAll();
    }
  });

  $('#goal-form').addEventListener('submit', function (ev) {
    ev.preventDefault();
    var name = $('#goal-name').value.trim();
    var target = Number($('#goal-target').value);
    if (!name || !target || target <= 0) return;
    state.goals.push({ id: 'g-' + Date.now(), name: name, target: target, saved: 0 });
    saveState(state);
    $('#goal-name').value = '';
    $('#goal-target').value = '';
    renderGoals();
    renderSummary();
  });

  $('#reset-data').addEventListener('click', function () {
    if (!window.confirm('Reset semua data ke data contoh?')) return;
    state = sampleState();
    saveState(state);
    viewMonth = { year: 2026, month: 10 };
    prefillForm(null);
    renderAll();
  });

  window.addEventListener('resize', function () {
    if (currentView === 'dashboard') { drawDonut(); drawBars(); }
  });
}

fillCategoryOptions();
bindEvents();
prefillForm(null);
applyShot();
if (currentView === 'dashboard') renderAll();
