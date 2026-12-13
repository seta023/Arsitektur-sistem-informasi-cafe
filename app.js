// =========================================================================
// DATA MASTER MENU (HARGA DINE-IN & HARGA DELIVERY +25% KOMPENSASI KOMISI)
// =========================================================================
const defaultMenus = [
    { id: 1, name: "Kopi Susu Rinduni", category: "kopi", price: 12000, deliveryPrice: 15000, stockKey: "biji_kopi", desc: "Espresso robusta-arabika dengan gula aren & susu segar.", img: "https://images.unsplash.com/photo-1541167760496-1628856ab772?w=400&q=80" },
    { id: 2, name: "Kopi Hitam Tubruk Warkop", category: "kopi", price: 8000, deliveryPrice: 10000, stockKey: "biji_kopi", desc: "Kopi hitam klasik seduh panas, cocok untuk teman nongkrong.", img: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=400&q=80" },
    { id: 3, name: "Es Teh Manis Jumbo", category: "non-kopi", price: 6000, deliveryPrice: 8000, stockKey: "teh_gula", desc: "Teh melati segar dingin ukuran gelas besar.", img: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=400&q=80" },
    { id: 4, name: "Cokelat Klasik Dingin", category: "non-kopi", price: 13000, deliveryPrice: 16500, stockKey: "bubuk_cokelat", desc: "Minuman cokelat pekat creamy tanpa kopi.", img: "https://images.unsplash.com/photo-1542990253-0d0f5be5f0ed?w=400&q=80" },
    { id: 5, name: "Cireng Bumbu Rujak", category: "camilan", price: 10000, deliveryPrice: 12500, stockKey: "paket_cireng", desc: "Cireng renyah hangat dengan sambal rujak pedas manis.", img: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=400&q=80" },
    { id: 6, name: "Indomie Goreng Telur Warkop", category: "camilan", price: 12000, deliveryPrice: 15000, stockKey: "indomie_telur", desc: "Menu andalan malam hari lengkap dengan telur & sawi.", img: "https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?w=400&q=80" }
];

const defaultStocks = {
    biji_kopi: { label: "Biji Kopi (Porsi)", qty: 25, min: 5 },
    teh_gula: { label: "Teh & Gula (Porsi)", qty: 30, min: 8 },
    bubuk_cokelat: { label: "Bubuk Cokelat (Porsi)", qty: 15, min: 5 },
    paket_cireng: { label: "Paket Cireng", qty: 4, min: 5 }, // Sengaja dibuat < min untuk simulasi alert
    indomie_telur: { label: "Paket Indomie + Telur", qty: 18, min: 5 }
};

let cart = {};
let currentFilter = 'all';
let claimedPromo = null;
let isSuperAdminUnlocked = false;

// =========================================================================
// PENYIMPANAN LOKAL (SIMULASI DATABASE MYSQL)
// =========================================================================
function getStocks() {
    const saved = localStorage.getItem('rinduni_stocks');
    if (!saved) {
        localStorage.setItem('rinduni_stocks', JSON.stringify(defaultStocks));
        return defaultStocks;
    }
    return JSON.parse(saved);
}
function saveStocks(stocks) { localStorage.setItem('rinduni_stocks', JSON.stringify(stocks)); }

function getOrders() {
    const saved = localStorage.getItem('rinduni_orders');
    if (!saved) {
        const initialOrders = [
            { id: "ORD-101", customer: "Dimas (Murid IT)", table: "Meja 03 (Zona Live Music)", channel: "Self-Service Web", items: [{ menuId: 1, name: "Kopi Susu Rinduni", qty: 2, price: 12000 }], total: 24000, qrisVerified: false, status: "Dibuat", reason: "", time: "19:15" }
        ];
        localStorage.setItem('rinduni_orders', JSON.stringify(initialOrders));
        return initialOrders;
    }
    return JSON.parse(saved);
}
function saveOrders(orders) { localStorage.setItem('rinduni_orders', JSON.stringify(orders)); }

function getExpenses() {
    const saved = localStorage.getItem('rinduni_expenses');
    if (!saved) {
        const initialExp = [
            { id: "EXP-01", date: "Tgl 06", category: "Listrik & Internet Oxygen (Tgl 6)", note: "Tagihan Wi-Fi Oxygen & Token", amount: 350000 },
            { id: "EXP-02", date: "Tgl 14", category: "Belanja Bahan Baku Dapur (Tgl 14)", note: "Biji Kopi & Cireng (Shopee)", amount: 420000 },
            { id: "EXP-03", date: "Mingguan", category: "Kasbon Mingguan Karyawan", note: "Kasbon Rizki (Smt 8)", amount: 300000 }
        ];
        localStorage.setItem('rinduni_expenses', JSON.stringify(initialExp));
        return initialExp;
    }
    return JSON.parse(saved);
}
function saveExpenses(exp) { localStorage.setItem('rinduni_expenses', JSON.stringify(exp)); }

function getAttendances() {
    const saved = localStorage.getItem('rinduni_attendances');
    if (!saved) {
        const initialAtt = [
            { name: "Rizki (Smt 8 - Kasir/Barista)", time: "16:55 WIB", coords: "-6.334812, 106.821409", status: "GPS + Swafoto Valid" }
        ];
        localStorage.setItem('rinduni_attendances', JSON.stringify(initialAtt));
        return initialAtt;
    }
    return JSON.parse(saved);
}
function saveAttendances(att) { localStorage.setItem('rinduni_attendances', JSON.stringify(att)); }

function formatRupiah(angka) {
    return "Rp " + angka.toLocaleString("id-ID");
}

// =========================================================================
// AUDIO ALERT (SIMULASI NOTIFIKASI SUARA REAL-TIME PESANAN MASUK)
// =========================================================================
function playNotificationSound() {
    try {
        const ctx = new (window.AudioContext || window.webkitAudioContext)();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(880, ctx.currentTime);
        osc.frequency.setValueAtTime(1100, ctx.currentTime + 0.15);
        gain.gain.setValueAtTime(0.2, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.4);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.4);
    } catch (e) {
        console.log("Audio alert triggered");
    }
}

// =========================================================================
// LOGIKA HALAMAN PELANGGAN (index.html)
// =========================================================================
function renderMenu() {
    const grid = document.getElementById('menuGrid');
    if (!grid) return;

    const stocks = getStocks();
    const filtered = currentFilter === 'all' ? defaultMenus : defaultMenus.filter(m => m.category === currentFilter);

    grid.innerHTML = filtered.map(menu => {
        const sisaStok = stocks[menu.stockKey]?.qty || 0;
        const habis = sisaStok <= 0;
        const qtyInCart = cart[menu.id] || 0;

        return `
        <div class="bg-white rounded-xl shadow-sm border overflow-hidden flex flex-col justify-between ${habis ? 'opacity-60' : ''}">
            <div class="flex sm:flex-col">
                <img src="${menu.img}" alt="${menu.name}" class="w-28 h-28 sm:w-full sm:h-40 object-cover">
                <div class="p-3.5 flex-1">
                    <div class="flex justify-between items-start gap-2">
                        <h3 class="menu-title font-bold text-stone-800 leading-tight">${menu.name}</h3>
                        <span class="text-[11px] px-2 py-0.5 rounded bg-stone-100 text-stone-600 whitespace-nowrap">Stok: ${sisaStok}</span>
                    </div>
                    <p class="text-xs text-stone-500 mt-1 line-clamp-2">${menu.desc}</p>
                    <p class="menu-price font-extrabold text-amber-900 mt-2">${formatRupiah(menu.price)}</p>
                </div>
            </div>
            <div class="px-3.5 pb-3.5 pt-1">
                ${habis ? `<button disabled class="w-full bg-stone-300 text-stone-600 py-2 rounded-lg text-xs font-bold">Stok Habis</button>` :
                qtyInCart === 0 ? `
                    <button onclick="addToCart(${menu.id})" class="w-full bg-amber-100 hover:bg-amber-900 text-amber-950 hover:text-white py-2 rounded-lg text-xs font-bold transition">
                        + Tambah Pesanan
                    </button>
                ` : `
                    <div class="flex items-center justify-between bg-amber-50 border border-amber-300 rounded-lg p-1">
                        <button onclick="updateCart(${menu.id}, -1)" class="w-8 h-8 bg-white rounded shadow text-amber-900 font-bold">-</button>
                        <span class="font-bold text-sm">${qtyInCart}</span>
                        <button onclick="updateCart(${menu.id}, 1)" class="w-8 h-8 bg-amber-900 rounded shadow text-white font-bold">+</button>
                    </div>
                `}
            </div>
        </div>`;
    }).join('');
}

function filterMenu(category, btnEl) {
    currentFilter = category;
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('bg-amber-900', 'text-white');
        btn.classList.add('bg-white', 'text-stone-700');
    });
    if (btnEl) {
        btnEl.classList.remove('bg-white', 'text-stone-700');
        btnEl.classList.add('bg-amber-900', 'text-white');
    }
    renderMenu();
}

function addToCart(id) {
    cart[id] = 1;
    updateCartBar();
    renderMenu();
}

function updateCart(id, delta) {
    const stocks = getStocks();
    const menu = defaultMenus.find(m => m.id === id);
    const maxStock = stocks[menu.stockKey]?.qty || 0;

    if (delta > 0 && (cart[id] + delta) > maxStock) {
        alert("Maaf, jumlah melebihi stok bahan baku yang tersedia!");
        return;
    }

    cart[id] = (cart[id] || 0) + delta;
    if (cart[id] <= 0) delete cart[id];
    updateCartBar();
    renderMenu();
}

function toggleElderlyMode() {
    document.body.classList.toggle('elderly-mode');
    const btn = document.getElementById('toggleElderly');
    if (document.body.classList.contains('elderly-mode')) {
        btn.classList.replace('bg-amber-100', 'bg-green-500');
        btn.classList.replace('text-amber-950', 'text-white');
        btn.innerHTML = `<i class="fas fa-check-circle"></i> <span>Mode Lansia: AKTIF</span>`;
    } else {
        btn.classList.replace('bg-green-500', 'bg-amber-100');
        btn.classList.replace('text-white', 'text-amber-950');
        btn.innerHTML = `<i class="fas fa-text-height"></i> <span>Mode Lansia 50+</span>`;
    }
}

function openPromoModal() { document.getElementById('promoModal').classList.replace('hidden', 'flex'); }

function claimPromoVoucher(e) {
    e.preventDefault();
    const platform = document.getElementById('promoPlatform').value;
    const username = document.getElementById('socialUsername').value;

    claimedPromo = { code: "FOLLOW2K", discount: 2000, platform: platform, username: username };

    const btn = document.getElementById('btnClaimPromo');
    btn.classList.replace('bg-yellow-400', 'bg-green-500');
    btn.classList.replace('text-amber-950', 'text-white');
    btn.innerHTML = `<i class="fas fa-check-circle"></i> <span>Voucher Aktif (-Rp 2.000)</span>`;

    closeModal('promoModal');
    updateCartBar();
    alert(`Voucher Rp 2.000 aktif untuk akun ${username}!`);
}

function updateCartBar() {
    const bar = document.getElementById('cartBar');
    if (!bar) return;

    let totalQty = 0, totalPrice = 0;
    for (const [id, qty] of Object.entries(cart)) {
        const menu = defaultMenus.find(m => m.id == id);
        if (menu) { totalQty += qty; totalPrice += menu.price * qty; }
    }

    if (totalQty > 0) {
        const discount = claimedPromo ? claimedPromo.discount : 0;
        const finalPrice = Math.max(0, totalPrice - discount);
        bar.classList.remove('hidden');
        document.getElementById('cartCount').innerText = totalQty;
        document.getElementById('cartTotal').innerHTML = discount > 0
            ? `<span class="line-through text-xs text-stone-400 mr-1">${formatRupiah(totalPrice)}</span> ${formatRupiah(finalPrice)}`
            : formatRupiah(totalPrice);
    } else {
        bar.classList.add('hidden');
    }
}

function openCheckoutModal() {
    const container = document.getElementById('checkoutItems');
    let html = '', total = 0;

    for (const [id, qty] of Object.entries(cart)) {
        const menu = defaultMenus.find(m => m.id == id);
        const sub = menu.price * qty;
        total += sub;
        html += `<div class="flex justify-between"><span>${qty}x ${menu.name}</span><span class="font-semibold">${formatRupiah(sub)}</span></div>`;
    }

    let discount = 0;
    if (claimedPromo) {
        discount = claimedPromo.discount;
        html += `<div class="flex justify-between text-green-700 font-semibold"><span>Voucher Follow (${claimedPromo.username})</span><span>- ${formatRupiah(discount)}</span></div>`;
    }

    const finalTotal = Math.max(0, total - discount);
    html += `<div class="flex justify-between font-bold text-base pt-2 border-t text-amber-900"><span>Total Bayar</span><span>${formatRupiah(finalTotal)}</span></div>`;
    container.innerHTML = html;
    document.getElementById('checkoutModal').classList.replace('hidden', 'flex');
}

function submitOrder(e) {
    e.preventDefault();
    const name = document.getElementById('customerName').value;
    const table = document.getElementById('tableNumber').value;
    const stocks = getStocks();
    const orders = getOrders();

    let orderItems = [], total = 0;
    for (const [id, qty] of Object.entries(cart)) {
        const menu = defaultMenus.find(m => m.id == id);
        orderItems.push({ menuId: menu.id, name: menu.name, qty: qty, price: menu.price });
        total += menu.price * qty;
        if (stocks[menu.stockKey]) {
            stocks[menu.stockKey].qty = Math.max(0, stocks[menu.stockKey].qty - qty);
        }
    }

    const discount = claimedPromo ? claimedPromo.discount : 0;
    const finalTotal = Math.max(0, total - discount);
    const channelLabel = claimedPromo ? `Self-Service (Promo ${claimedPromo.platform})` : "Self-Service Web";

    const now = new Date();
    const timeStr = now.getHours().toString().padStart(2, '0') + ":" + now.getMinutes().toString().padStart(2, '0');

    const newOrder = {
        id: "ORD-" + Math.floor(100 + Math.random() * 900),
        customer: name,
        table: table,
        channel: channelLabel,
        items: orderItems,
        total: finalTotal,
        qrisVerified: false,
        status: "Dibuat",
        reason: "",
        time: timeStr
    };

    orders.unshift(newOrder);
    saveOrders(orders);
    saveStocks(stocks);
    playNotificationSound();

    cart = {};
    updateCartBar();
    renderMenu();
    closeModal('checkoutModal');

    document.getElementById('receiptTotal').innerText = formatRupiah(finalTotal);
    document.getElementById('receiptInfo').innerText = `Pemesan: ${name} | ${table} (${newOrder.id})`;
    document.getElementById('receiptModal').classList.replace('hidden', 'flex');
}

function openStatusModal() {
    const orders = getOrders();
    const list = document.getElementById('customerStatusList');
    list.innerHTML = orders.map(o => `
        <div class="p-3 border rounded-xl bg-stone-50 flex justify-between items-center">
            <div>
                <p class="font-bold text-stone-800">${o.customer} <span class="text-xs font-normal text-stone-500">(${o.table})</span></p>
                <p class="text-xs text-stone-600">${o.items.map(i => `${i.qty}x ${i.name}`).join(', ')}</p>
                <p class="text-[11px] text-stone-400 mt-0.5">Pukul ${o.time} • ${formatRupiah(o.total)}</p>
            </div>
            <span class="px-2.5 py-1 rounded-full text-xs font-bold ${
                o.status === 'Selesai' ? 'bg-green-100 text-green-800' :
                o.status === 'Dibatalkan' ? 'bg-red-100 text-red-800' : 'bg-amber-100 text-amber-800'
            }">${o.status}</span>
        </div>
    `).join('');
    document.getElementById('statusModal').classList.replace('hidden', 'flex');
}

// =========================================================================
// LOGIKA SISTEM INTERNAL (kasir.html - RBAC, DAPUR, ABSENSI & SUPER ADMIN)
// =========================================================================
function switchInternalTab(tabName, btnEl) {
    document.querySelectorAll('.tab-section').forEach(sec => sec.classList.add('hidden'));
    document.getElementById('tab-' + tabName).classList.remove('hidden');

    document.querySelectorAll('.internal-tab').forEach(btn => {
        btn.classList.remove('border-amber-400', 'text-amber-400');
        btn.classList.add('border-transparent', 'text-stone-300');
    });
    if (btnEl) {
        btnEl.classList.remove('border-transparent', 'text-stone-300');
        btnEl.classList.add('border-amber-400', 'text-amber-400');
    }

    renderAllInternalViews();
}

function requestSuperAdminAccess(btnEl) {
    if (!isSuperAdminUnlocked) {
        const pin = prompt("Masukkan PIN Super Admin Pak Aryo (Gunakan PIN demo: 1234):");
        if (pin !== "1234") {
            alert("Akses Ditolak! Hanya Super Admin (Pak Aryo) yang berhak melihat laporan keuangan.");
            return;
        }
        isSuperAdminUnlocked = true;
    }
    switchInternalTab('superAdmin', btnEl);
}

function renderAllInternalViews() {
    renderCashierDashboard();
    renderKitchenAndOpname();
    renderAttendanceView();
    if (isSuperAdminUnlocked) renderSuperAdminDashboard();
}

function renderCashierDashboard() {
    const orderList = document.getElementById('cashierOrderList');
    if (!orderList) return;

    const orders = getOrders();
    const stocks = getStocks();

    orderList.innerHTML = orders.map(o => {
        const badgeChannel = o.channel.includes('GoFood') ? 'bg-green-600 text-white' :
                             o.channel.includes('ShopeeFood') ? 'bg-orange-500 text-white' :
                             o.channel.includes('Tunai') ? 'bg-blue-600 text-white' : 'bg-stone-700 text-white';

        return `
        <div class="bg-white p-4 rounded-xl shadow-sm border ${o.status === 'Dibatalkan' ? 'opacity-60 bg-red-50/30' : ''}">
            <div class="flex justify-between items-start border-b pb-2 mb-2">
                <div>
                    <div class="flex flex-wrap gap-1.5 items-center">
                        <span class="text-[10px] px-2 py-0.5 rounded font-bold ${badgeChannel}">${o.channel}</span>
                        ${o.qrisVerified
                            ? `<span class="text-[10px] px-2 py-0.5 rounded font-bold bg-emerald-100 text-emerald-800"><i class="fas fa-check-double"></i> Pembayaran Terverifikasi</span>`
                            : `<span class="text-[10px] px-2 py-0.5 rounded font-bold bg-yellow-100 text-yellow-800"><i class="fas fa-clock"></i> Cek Bunyi EDC / Tunai</span>`
                        }
                    </div>
                    <h4 class="font-bold text-base mt-1">${o.customer} • <span class="text-amber-800">${o.table}</span></h4>
                    <p class="text-xs text-stone-400">ID: ${o.id} • Masuk pukul ${o.time}</p>
                </div>
                <div class="text-right">
                    <span class="px-2.5 py-1 rounded-full text-xs font-bold ${
                        o.status === 'Selesai' ? 'bg-green-100 text-green-800' :
                        o.status === 'Dibatalkan' ? 'bg-red-100 text-red-800' : 'bg-amber-100 text-amber-800'
                    }">${o.status}</span>
                    <p class="font-extrabold text-sm mt-1">${formatRupiah(o.total)}</p>
                </div>
            </div>
            <ul class="text-xs text-stone-700 space-y-1 mb-3">
                ${o.items.map(i => `<li>• <strong>${i.qty}x</strong> ${i.name} (${formatRupiah(i.price)})</li>`).join('')}
            </ul>
            ${o.status === 'Dibatalkan' ? `<p class="text-xs text-red-600 font-semibold"><i class="fas fa-info-circle"></i> Alasan Void: ${o.reason}</p>` : `
            <div class="flex flex-wrap gap-2 justify-end">
                ${!o.qrisVerified ? `
                    <button onclick="verifyPaymentEDC('${o.id}')" class="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1.5 rounded-lg text-xs font-bold">
                        <i class="fas fa-receipt mr-1"></i> Verifikasi QRIS/Tunai
                    </button>
                ` : ''}
                ${o.status === 'Dibuat' ? `
                    <button onclick="markOrderDone('${o.id}')" class="bg-green-600 hover:bg-green-700 text-white px-3 py-1.5 rounded-lg text-xs font-bold">
                        <i class="fas fa-check mr-1"></i> Tandai Selesai
                    </button>
                ` : ''}
                <button onclick="openVoidModal('${o.id}')" class="bg-red-100 hover:bg-red-200 text-red-700 px-3 py-1.5 rounded-lg text-xs font-bold">
                    <i class="fas fa-ban mr-1"></i> Batalkan (Void)
                </button>
            </div>
            `}
        </div>`;
    }).join('');

    const stockList = document.getElementById('stockList');
    stockList.innerHTML = Object.entries(stocks).map(([key, item]) => {
        const low = item.qty <= item.min;
        return `
        <div class="flex justify-between items-center p-2 rounded-lg ${low ? 'bg-red-50 border border-red-200' : 'bg-stone-50'}">
            <div>
                <p class="font-semibold text-xs ${low ? 'text-red-800' : 'text-stone-700'}">${item.label}</p>
                ${low ? `<span class="text-[10px] text-red-600 font-bold"><i class="fas fa-exclamation-circle"></i> Masuk Daftar Belanja Dapur!</span>` : ''}
            </div>
            <span class="font-bold text-sm ${low ? 'text-red-700' : 'text-stone-800'}">${item.qty}</span>
        </div>`;
    }).join('');
}

function verifyPaymentEDC(id) {
    const orders = getOrders();
    const target = orders.find(o => o.id === id);
    if (target) {
        target.qrisVerified = true;
        saveOrders(orders);
        renderAllInternalViews();
    }
}

function markOrderDone(id) {
    const orders = getOrders();
    const target = orders.find(o => o.id === id);
    if (target) {
        target.status = "Selesai";
        saveOrders(orders);
        renderAllInternalViews();
    }
}

function openVoidModal(id) {
    document.getElementById('voidOrderId').value = id;
    document.getElementById('voidModal').classList.replace('hidden', 'flex');
}

function confirmVoidOrder(e) {
    e.preventDefault();
    const id = document.getElementById('voidOrderId').value;
    const reason = document.getElementById('voidReason').value;
    const orders = getOrders();
    const stocks = getStocks();
    const target = orders.find(o => o.id === id);

    if (target) {
        target.status = "Dibatalkan";
        target.reason = reason;
        // Reversal stok otomatis saat pembatalan (sesuai BPMN To-Be)
        target.items.forEach(item => {
            const menu = defaultMenus.find(m => m.name === item.name);
            if (menu && stocks[menu.stockKey]) {
                stocks[menu.stockKey].qty += item.qty;
            }
        });
        saveOrders(orders);
        saveStocks(stocks);
        closeModal('voidModal');
        renderAllInternalViews();
    }
}

function openManualOrderModal() {
    updateManualMenuPrices();
    document.getElementById('manualOrderModal').classList.replace('hidden', 'flex');
}

function updateManualMenuPrices() {
    const channel = document.getElementById('manualChannel').value;
    const isDelivery = channel.includes('Food');
    const select = document.getElementById('manualMenuSelect');
    select.innerHTML = defaultMenus.map(m => {
        const appliedPrice = isDelivery ? m.deliveryPrice : m.price;
        return `<option value="${m.id}">${m.name} (${formatRupiah(appliedPrice)})</option>`;
    }).join('');
}

function submitManualOrder(e) {
    e.preventDefault();
    const channel = document.getElementById('manualChannel').value;
    const isDelivery = channel.includes('Food');
    const name = document.getElementById('manualName').value;
    const menuId = parseInt(document.getElementById('manualMenuSelect').value);
    const qty = parseInt(document.getElementById('manualQty').value);

    const menu = defaultMenus.find(m => m.id === menuId);
    const appliedPrice = isDelivery ? menu.deliveryPrice : menu.price;
    const stocks = getStocks();
    const orders = getOrders();

    if (stocks[menu.stockKey]) {
        stocks[menu.stockKey].qty = Math.max(0, stocks[menu.stockKey].qty - qty);
    }

    const now = new Date();
    const timeStr = now.getHours().toString().padStart(2, '0') + ":" + now.getMinutes().toString().padStart(2, '0');

    orders.unshift({
        id: "ORD-" + Math.floor(100 + Math.random() * 900),
        customer: name,
        table: isDelivery ? "Online Delivery" : "Kasir Tunai",
        channel: channel,
        items: [{ menuId: menu.id, name: menu.name, qty: qty, price: appliedPrice }],
        total: appliedPrice * qty,
        qrisVerified: isDelivery ? true : false,
        status: "Dibuat",
        reason: "",
        time: timeStr
    });

    saveOrders(orders);
    saveStocks(stocks);
    playNotificationSound();
    closeModal('manualOrderModal');
    renderAllInternalViews();
}

// =========================================================================
// TAB 2: TIM DAPUR & STOK OPNAME
// =========================================================================
function renderKitchenAndOpname() {
    const shopList = document.getElementById('kitchenShoppingList');
    const opnameList = document.getElementById('opnameFormList');
    const restockSelect = document.getElementById('restockKey');
    if (!shopList) return;

    const stocks = getStocks();
    const lowItems = Object.entries(stocks).filter(([_, item]) => item.qty <= item.min);

    shopList.innerHTML = lowItems.length === 0
        ? `<div class="p-3 bg-green-50 text-green-800 rounded-lg text-xs font-semibold"><i class="fas fa-check-circle mr-1"></i> Semua stok bahan baku aman di atas batas minimum.</div>`
        : lowItems.map(([_, item]) => `
            <div class="p-3 bg-red-50 border border-red-200 rounded-lg flex justify-between items-center text-xs">
                <div>
                    <p class="font-bold text-red-900">${item.label}</p>
                    <p class="text-red-700">Sisa: ${item.qty} (Batas Min: ${item.min})</p>
                </div>
                <span class="bg-red-600 text-white px-2 py-1 rounded font-bold">Wajib Belanja</span>
            </div>
        `).join('');

    restockSelect.innerHTML = Object.entries(stocks).map(([key, item]) => `<option value="${key}">${item.label}</option>`).join('');

    opnameList.innerHTML = Object.entries(stocks).map(([key, item]) => `
        <div class="flex justify-between items-center p-2.5 bg-stone-50 border rounded-lg">
            <div>
                <p class="font-bold text-stone-800">${item.label}</p>
                <p class="text-[11px] text-stone-500">Stok Sistem: <strong>${item.qty}</strong></p>
            </div>
            <div class="flex items-center gap-1.5">
                <input type="number" id="opname-${key}" value="${item.qty}" class="w-16 border rounded px-2 py-1 text-center font-bold">
                <button onclick="saveSingleOpname('${key}')" class="bg-amber-800 text-white px-2.5 py-1 rounded font-semibold hover:bg-amber-900">Sesuaikan</button>
            </div>
        </div>
    `).join('');
}

function saveSingleOpname(key) {
    const stocks = getStocks();
    const newQty = parseInt(document.getElementById('opname-' + key).value);
    if (!isNaN(newQty) && newQty >= 0) {
        stocks[key].qty = newQty;
        saveStocks(stocks);
        renderAllInternalViews();
        alert(`Stok opname ${stocks[key].label} berhasil diperbarui menjadi ${newQty}.`);
    }
}

function submitRestockPurchase(e) {
    e.preventDefault();
    const key = document.getElementById('restockKey').value;
    const qty = parseInt(document.getElementById('restockQty').value);
    const supplier = document.getElementById('restockSupplier').value;
    const cost = parseInt(document.getElementById('restockCost').value);

    const stocks = getStocks();
    stocks[key].qty += qty;
    saveStocks(stocks);

    const expenses = getExpenses();
    expenses.unshift({
        id: "EXP-" + Math.floor(10 + Math.random() * 90),
        date: "Hari Ini",
        category: "Belanja Tim Dapur (" + supplier + ")",
        note: `Restock +${qty} ${stocks[key].label}`,
        amount: cost
    });
    saveExpenses(expenses);

    renderAllInternalViews();
    alert(`Restock berhasil! Stok bertambah & nota Rp ${cost.toLocaleString('id-ID')} otomatis tercatat di buku kas Super Admin.`);
}

// =========================================================================
// TAB 3: ABSENSI GPS + SWAFOTO
// =========================================================================
function renderAttendanceView() {
    const list = document.getElementById('attendanceLogList');
    if (!list) return;
    const logs = getAttendances();
    list.innerHTML = logs.map(a => `
        <div class="p-3 bg-stone-50 border rounded-lg flex justify-between items-center">
            <div>
                <p class="font-bold text-stone-800">${a.name}</p>
                <p class="text-[11px] text-stone-500">Masuk: ${a.time} • GPS: ${a.coords}</p>
            </div>
            <span class="bg-green-100 text-green-800 px-2 py-1 rounded text-[11px] font-bold">${a.status}</span>
        </div>
    `).join('');
}

function submitAttendance(e) {
    e.preventDefault();
    const name = document.getElementById('attEmployeeName').value;
    const now = new Date();
    const timeStr = now.getHours().toString().padStart(2, '0') + ":" + now.getMinutes().toString().padStart(2, '0') + " WIB";

    const logs = getAttendances();
    logs.unshift({ name: name, time: timeStr, coords: "-6.334812, 106.821409", status: "GPS + Swafoto Valid" });
    saveAttendances(logs);
    renderAttendanceView();
    alert(`Absensi ${name} berhasil diverifikasi dengan koordinat GPS kafe!`);
}

// =========================================================================
// TAB 4: SUPER ADMIN DASHBOARD (PAK ARYO)
// =========================================================================
function renderSuperAdminDashboard() {
    const orders = getOrders();
    const expenses = getExpenses();

    let grossRev = 0, validCount = 0;
    orders.forEach(o => {
        if (o.status !== 'Dibatalkan') { grossRev += o.total; validCount++; }
    });

    let totalExp = 0;
    expenses.forEach(ex => totalExp += ex.amount);

    const net = grossRev - totalExp;

    document.getElementById('saGrossRevenue').innerText = formatRupiah(grossRev);
    document.getElementById('saOrderStats').innerText = `${validCount} Transaksi Valid`;
    document.getElementById('saTotalExpenses').innerText = formatRupiah(totalExp);
    document.getElementById('saNetProfit').innerText = formatRupiah(net);

    const expList = document.getElementById('expenseList');
    expList.innerHTML = expenses.map(ex => `
        <div class="p-2.5 bg-stone-50 border rounded-lg flex justify-between items-center">
            <div>
                <p class="font-bold text-stone-800">${ex.note}</p>
                <p class="text-[11px] text-stone-500">${ex.date} • ${ex.category}</p>
            </div>
            <span class="font-bold text-red-600">- ${formatRupiah(ex.amount)}</span>
        </div>
    `).join('');
}

function submitExpense(e) {
    e.preventDefault();
    const category = document.getElementById('expCategory').value;
    const note = document.getElementById('expNote').value;
    const amount = parseInt(document.getElementById('expAmount').value);

    const expenses = getExpenses();
    expenses.unshift({ id: "EXP-" + Math.floor(10 + Math.random() * 90), date: "Hari Ini", category: category, note: note, amount: amount });
    saveExpenses(expenses);
    renderSuperAdminDashboard();
    e.target.reset();
}

function exportReportCSV() {
    const orders = getOrders();
    let csv = "ID Pesanan,Waktu,Channel,Pemesan,Meja,Total,Status,Alasan Void\n";
    orders.forEach(o => {
        csv += `${o.id},${o.time},"${o.channel}","${o.customer}","${o.table}",${o.total},${o.status},"${o.reason}"\n`;
    });

    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "Laporan_Keuangan_Rinduni_Cafe.csv";
    link.click();
}

function archiveAndPurge6Months() {
    if (confirm("Jalankan prosedur Archive-Before-Purge 6 Bulanan?\n\nRingkasan omzet & laba bersih akan disimpan permanen ke arsip bulanan sebelum detail struk lama dibersihkan agar database MySQL tetap ringan.")) {
        alert("Sukses! Ringkasan bulanan berhasil diarsipkan (monthly_archives) dan cadangan terenkripsi siap dikirim ke Google Drive Off-Site Backup.");
    }
}

function resetDemoData() {
    localStorage.removeItem('rinduni_orders');
    localStorage.removeItem('rinduni_stocks');
    localStorage.removeItem('rinduni_expenses');
    localStorage.removeItem('rinduni_attendances');
    renderAllInternalViews();
    alert("Data simulasi telah dikembalikan ke kondisi awal.");
}

function closeModal(id) {
    document.getElementById(id).classList.replace('flex', 'hidden');
}

document.addEventListener('DOMContentLoaded', () => {
    renderMenu();
    renderAllInternalViews();
});