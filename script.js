document.addEventListener('DOMContentLoaded', () => {
  const money = n => new Intl.NumberFormat('vi-VN').format(n) + ' ₫';

  // Hai biểu đồ tương tác được tạo từ dữ liệu minh họa.
  const lineCanvas = document.getElementById('performanceChart');
  if (lineCanvas && window.Chart) {
    const lineChart = new Chart(lineCanvas, {
      type: 'line',
      data: { labels: ['Tháng 6','Tháng 7','Tháng 8','Tháng 9','Tháng 10','Tháng 11'], datasets: [
        { label: 'Danh mục của tôi', data: [1080,1115,1095,1160,1202,1284], borderColor: '#4778ed', backgroundColor: 'rgba(71,120,237,.10)', fill: true, tension: .38, borderWidth: 2, pointRadius: 0 },
        { label: 'Thị trường tham chiếu', data: [1080,1090,1105,1120,1135,1150], borderColor: '#c5cedb', fill: false, tension: .38, borderWidth: 1.5, pointRadius: 0 }
      ]},
      options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false }, tooltip: { mode: 'index', intersect: false } }, interaction: { mode: 'index', intersect: false }, scales: { x: { grid: { display: false }, border: { display: false }, ticks: { color: '#9aa4b3', font: { size: 9 } } }, y: { min: 1000, max: 1350, grid: { color: '#f0f2f6' }, border: { display: false }, ticks: { color: '#9aa4b3', font: { size: 9 }, callback: v => v.toLocaleString('vi-VN') + 'tr' } } } }
    });
    document.getElementById('chartRange').addEventListener('change', e => {
      const yearly = e.target.value === '12';
      lineChart.data.labels = yearly ? ['Tháng 12','Tháng 2','Tháng 4','Tháng 6','Tháng 8','Tháng 10','Tháng 11'] : ['Tháng 6','Tháng 7','Tháng 8','Tháng 9','Tháng 10','Tháng 11'];
      lineChart.data.datasets[0].data = yearly ? [990,1020,1060,1080,1115,1202,1284] : [1080,1115,1095,1160,1202,1284];
      lineChart.data.datasets[1].data = yearly ? [990,1010,1030,1080,1105,1135,1150] : [1080,1090,1105,1120,1135,1150];
      lineChart.update();
    });
  }
  const donutCanvas = document.getElementById('allocationChart');
  if (donutCanvas && window.Chart) new Chart(donutCanvas, { type: 'doughnut', data: { labels: ['Cổ phiếu','Quỹ ETF','Tiền mặt','Trái phiếu'], datasets: [{ data: [45,25,20,10], backgroundColor: ['#4778ed','#9a85e6','#efbd63','#59b7a0'], borderWidth: 0, hoverOffset: 5 }] }, options: { responsive: true, maintainAspectRatio: false, cutout: '76%', plugins: { legend: { display: false }, tooltip: { callbacks: { label: c => c.label + ': ' + c.raw + '%' } } } } });

  // Tìm kiếm tài sản.
  const search = document.getElementById('searchInput');
  search.addEventListener('input', () => {
    const q = search.value.trim().toLocaleLowerCase('vi');
    document.querySelectorAll('#assetRows tr').forEach(row => row.hidden = !row.dataset.name.toLocaleLowerCase('vi').includes(q));
    updateVisibleCount();
  });

  // Thêm tài sản và lưu vào localStorage.
  const dialog = document.getElementById('addDialog');
  const form = document.getElementById('addForm');
  document.getElementById('openAdd').addEventListener('click', () => dialog.showModal());
  document.getElementById('closeDialog').addEventListener('click', () => dialog.close());
  form.addEventListener('submit', e => {
    e.preventDefault();
    if (!form.reportValidity()) return;
    const d = new FormData(form);
    const item = { name: String(d.get('name')).trim(), type: String(d.get('type')).trim(), quantity: Number(d.get('quantity')), price: Number(d.get('price')) };
    if (!item.name || !item.type || !Number.isFinite(item.quantity) || !Number.isFinite(item.price) || item.quantity <= 0 || item.price <= 0) return;
    addRow(item, 'Mới thêm');
    const stored = JSON.parse(localStorage.getItem('investpro-assets') || '[]');
    stored.push(item);
    localStorage.setItem('investpro-assets', JSON.stringify(stored));
    updateAssetCount();
    form.reset();
    dialog.close();
  });

  function addRow(item, badgeText) {
    const row = document.createElement('tr');
    row.dataset.name = item.name;
    const assetCell = document.createElement('td');
    const asset = document.createElement('div'); asset.className = 'asset';
    const icon = document.createElement('span'); icon.className = 'asset-icon etf'; icon.textContent = item.name.charAt(0).toUpperCase();
    const details = document.createElement('div');
    const title = document.createElement('b'); title.textContent = item.name;
    const subtitle = document.createElement('small'); subtitle.textContent = item.type;
    details.append(title, subtitle); asset.append(icon, details); assetCell.append(asset);
    const qty = document.createElement('td'); qty.textContent = Number(item.quantity).toLocaleString('vi-VN');
    const price = document.createElement('td'); price.textContent = money(Number(item.price));
    const value = document.createElement('td'); value.className = 'strong-cell'; value.textContent = money(Number(item.quantity) * Number(item.price));
    const status = document.createElement('td'); const pill = document.createElement('span'); pill.className = 'profit'; pill.textContent = badgeText; status.append(pill);
    const more = document.createElement('td'); more.textContent = '•••';
    row.append(assetCell, qty, price, value, status, more);
    document.getElementById('assetRows').append(row);
  }

  // Khôi phục các khoản đầu tư đã lưu sau khi tải lại trang.
  try {
    const stored = JSON.parse(localStorage.getItem('investpro-assets') || '[]');
    if (Array.isArray(stored)) stored.forEach(item => {
      if (item && typeof item.name === 'string' && Number(item.quantity) > 0 && Number(item.price) > 0) addRow(item, 'Đã lưu');
    });
  } catch (error) { console.warn('Không thể khôi phục tài sản:', error); }
  updateAssetCount();

  function updateAssetCount() {
    const total = document.querySelectorAll('#assetRows tr').length;
    document.getElementById('assetCount').textContent = String(total + 3).padStart(2, '0');
    updateVisibleCount();
  }
  function updateVisibleCount() {
    const visible = document.querySelectorAll('#assetRows tr:not([hidden])').length;
    document.getElementById('rowCount').textContent = 'Đang hiển thị ' + visible + ' tài sản';
  }

  // Xuất các dòng hiện tại ra CSV để mở bằng Excel.
  document.getElementById('exportBtn').addEventListener('click', () => {
    const rows = [['Tên tài sản','Số lượng','Giá hiện tại','Tổng giá trị']];
    document.querySelectorAll('#assetRows tr:not([hidden])').forEach(row => {
      const cells = row.querySelectorAll('td');
      rows.push([row.dataset.name, cells[1].textContent.trim(), cells[2].textContent.trim(), cells[3].textContent.trim()]);
    });
    const csv = '\uFEFF' + rows.map(row => row.map(v => '"' + String(v).replaceAll('"','""') + '"').join(',')).join('\n');
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8;' }));
    const link = document.createElement('a'); link.href = url; link.download = 'investpro-portfolio.csv'; link.click();
    URL.revokeObjectURL(url);
  });

  // Menu điều hướng cho thiết bị di động.
  const sidebar = document.getElementById('sidebar');
  document.getElementById('mobileMenu').addEventListener('click', () => sidebar.classList.toggle('open'));
  document.querySelectorAll('.nav-item').forEach(link => link.addEventListener('click', () => sidebar.classList.remove('open')));
  document.getElementById('rangeSelect').addEventListener('change', e => {
    document.querySelector('.metric-main .metric-label').title = 'Khoảng thời gian: ' + e.target.options[e.target.selectedIndex].text;
  });
});