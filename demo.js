/* Store Manager — demo seed
 * Everything here is fabricated sample data created in the visitor's own browser.
 * There is no server, no database connection and no external request anywhere in this build.
 */
(function () {
  'use strict';

  var SESSION_KEY = 'store_manager_demo_session_v1';
  var SEED_FLAG = 'demoSeed';

  /* The demo build is never locked. The paid build ships a real license.js in this slot. */
  window.Lic = {
    TRIAL_DAYS: 0,
    SUPPORT: { phone: '', whatsapp: '', email: '' },
    init: function () { return Promise.resolve({ locked: false, active: true, ready: true }); },
    status: function () {
      return {
        ready: true, active: true, licensed: true, locked: false,
        daysLeft: 0, hoursLeft: 0, endsAt: 0,
        startedAt: new Date().toISOString(), device: 'DEMO', reason: ''
      };
    },
    deviceCode: function () { return 'DEMO'; },
    activate: function () { return Promise.resolve({ ok: true }); }
  };

  function isoDate(offsetDays) {
    var d = new Date();
    d.setDate(d.getDate() + (offsetDays || 0));
    return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  }

  function pad(n) { return String(n).padStart(2, '0'); }

  /* Back-date a record so the demo shows a week of activity. */
  async function stamp(store, rec, daysAgo, hour, minute) {
    if (!rec) return;
    var fresh = await DB.get(store, rec.id);
    if (!fresh) return;
    var d = new Date();
    d.setDate(d.getDate() - (daysAgo || 0));
    d.setHours(hour === null || hour === undefined ? 10 : hour, minute || 0, 0, 0);
    fresh.ts = d.toISOString();
    await DB.put(store, fresh);
  }

  function rememberSession(user) {
    try {
      localStorage.setItem(SESSION_KEY, JSON.stringify({ userId: user.id, at: Date.now() }));
    } catch (e) { /* private mode */ }
  }

  /* Sample catalogue: generic grocery lines, no brands and no real supplier data. */
  var ITEMS = [
    { name: 'أرز ١ كجم', barcode: '2000000000011', unit: 'كيس', qty: 48, cost: 22, price: 28, minQty: 8 },
    { name: 'سكر ١ كجم', barcode: '2000000000028', unit: 'كيس', qty: 35, cost: 26, price: 32, minQty: 8 },
    { name: 'زيت ١ لتر', barcode: '2000000000035', unit: 'زجاجة', qty: 24, cost: 48, price: 58, minQty: 6 },
    { name: 'شاي ٤٠٠ جم', barcode: '2000000000042', unit: 'علبة', qty: 18, cost: 62, price: 75, minQty: 4 },
    { name: 'قهوة سريعة ١٠٠ جم', barcode: '2000000000059', unit: 'برطمان', qty: 9, cost: 145, price: 175, minQty: 3 },
    { name: 'لبن ١ لتر', barcode: '2000000000066', unit: 'كرتونة', qty: 14, cost: 32, price: 38, minQty: 6, hasExpiry: true, expiry: isoDate(8) },
    { name: 'جبنة بيضاء ٥٠٠ جم', barcode: '2000000000073', unit: 'علبة', qty: 7, cost: 55, price: 68, minQty: 4, hasExpiry: true, expiry: isoDate(21) },
    { name: 'بيض طبق ٣٠', barcode: '2000000000080', unit: 'طبق', qty: 15, cost: 95, price: 115, minQty: 5, hasExpiry: true, expiry: isoDate(12) },
    { name: 'مكرونة ٤٠٠ جم', barcode: '2000000000097', unit: 'كيس', qty: 40, cost: 12, price: 16, minQty: 10 },
    { name: 'صلصة طماطم ٣٢٠ جم', barcode: '2000000000103', unit: 'علبة', qty: 26, cost: 9, price: 13, minQty: 8 },
    { name: 'مياه ١.٥ لتر', barcode: '2000000000110', unit: 'زجاجة', qty: 60, cost: 4, price: 6, minQty: 12 },
    { name: 'عصير ١ لتر', barcode: '2000000000127', unit: 'كرتونة', qty: 10, cost: 18, price: 24, minQty: 6, hasExpiry: true, expiry: isoDate(-3) },
    { name: 'مقرمشات', barcode: '2000000000134', unit: 'كيس', qty: 30, cost: 7, price: 10, minQty: 10 },
    { name: 'بسكويت شاي', barcode: '2000000000141', unit: 'باكو', qty: 22, cost: 5, price: 8, minQty: 10 },
    { name: 'صابون غسيل ١ كجم', barcode: '2000000000158', unit: 'قطعة', qty: 14, cost: 18, price: 24, minQty: 5 },
    { name: 'معجون أسنان', barcode: '2000000000165', unit: 'أنبوب', qty: 8, cost: 24, price: 32, minQty: 4 },
    { name: 'مناديل ورقية', barcode: '2000000000172', unit: 'باكو', qty: 3, cost: 18, price: 26, minQty: 6 },
    { name: 'شامبو ٤٠٠ مل', barcode: '2000000000189', unit: 'زجاجة', qty: 6, cost: 62, price: 78, minQty: 3 },
    { name: 'بطاريات AA', barcode: '2000000000196', unit: 'باكو', qty: 11, cost: 15, price: 22, minQty: 4 },
    { name: 'لمبة ١٢ وات', barcode: '2000000000202', unit: 'قطعة', qty: 0, cost: 35, price: 48, minQty: 4 }
  ];

  var SALES = [
    { d: 6, h: 11, lines: [['أرز ١ كجم', 2], ['سكر ١ كجم', 1], ['شاي ٤٠٠ جم', 1]] },
    { d: 5, h: 18, lines: [['لبن ١ لتر', 2], ['جبنة بيضاء ٥٠٠ جم', 1], ['بيض طبق ٣٠', 1]] },
    { d: 4, h: 10, lines: [['مياه ١.٥ لتر', 6], ['مقرمشات', 3], ['بسكويت شاي', 2]] },
    { d: 3, h: 13, lines: [['زيت ١ لتر', 2], ['مكرونة ٤٠٠ جم', 3], ['صلصة طماطم ٣٢٠ جم', 2]], discount: 5 },
    { d: 2, h: 9, lines: [['أرز ١ كجم', 1], ['سكر ١ كجم', 2], ['شاي ٤٠٠ جم', 1], ['قهوة سريعة ١٠٠ جم', 1]] },
    { d: 2, h: 17, lines: [['لبن ١ لتر', 1], ['عصير ١ لتر', 2], ['مناديل ورقية', 1]] },
    { d: 1, h: 12, lines: [['صابون غسيل ١ كجم', 2], ['معجون أسنان', 1], ['شامبو ٤٠٠ مل', 1]] },
    { d: 1, h: 20, lines: [['بطاريات AA', 2], ['لمبة ١٢ وات', 1], ['مياه ١.٥ لتر', 3]] },
    { d: 0, h: 9, lines: [['بيض طبق ٣٠', 1], ['جبنة بيضاء ٥٠٠ جم', 1], ['لبن ١ لتر', 2]] },
    { d: 0, h: 12, lines: [['أرز ١ كجم', 3], ['سكر ١ كجم', 2], ['زيت ١ لتر', 1], ['شاي ٤٠٠ جم', 1]] }
  ];

  window.Demo = {
    ensure: async function () {
      try {
        var users = await DB.all('users');
        if (users.length) {
          // Already seeded or already in use: just make sure a session exists.
          var hasSession = false;
          try { hasSession = !!localStorage.getItem(SESSION_KEY); } catch (e) {}
          if (!hasSession) {
            var admin = users.filter(function (u) { return u.role === 'admin'; })[0] || users[0];
            if (admin) rememberSession(admin);
          }
          var flag = await DB.get('meta', SEED_FLAG);
          if (!flag || !flag.value) await DB.put('meta', { key: SEED_FLAG, value: 1 });
          return;
        }
        await Demo.seed();
      } catch (err) {
        if (typeof console !== 'undefined' && console.warn) console.warn('demo seed:', err);
      }
    },

    seed: async function () {
      var owner = await Core.createUser({ name: 'مدير المحل', username: 'admin', password: 'demo1234', role: 'admin' });
      await Core.createUser({ name: 'كاشير', username: 'cashier', password: 'demo1234', role: 'seller' });
      await Core.createUser({ name: 'المحاسب', username: 'accountant', password: 'demo1234', role: 'accountant' });

      await Core.saveSettings({
        storeName: 'محل تجريبي',
        currency: 'ج.م',
        mode: 'advanced',
        phone: '',
        receiptHeader: 'محل تجريبي — بقالة',
        receiptFooter: 'شكرًا لتعاملكم معنا · الاستبدال خلال ٣ أيام بالإيصال',
        lowStockDefault: 5,
        expiryWarnDays: 30
      });

      var byName = {};
      for (var i = 0; i < ITEMS.length; i++) {
        var saved = await Core.saveItem(ITEMS[i], owner);
        byName[saved.name] = saved;
      }

      var cashCustomer = await Core.saveCustomer({ name: 'عميل حساب شهري', phone: '', note: 'بيانات تجريبية' });
      await Core.saveCustomer({ name: 'عميل ٢', phone: '', note: 'بيانات تجريبية' });

      var wholesale = await Core.saveSupplier({ name: 'مورد الجملة', phone: '', note: 'توريد أسبوعي' });
      var dairy = await Core.saveSupplier({ name: 'مورد الألبان', phone: '', note: 'ألبان وجبن' });

      var p1 = await Core.createPurchase({
        supplierId: wholesale.id, user: owner, paid: '', note: 'توريد بداية الشهر',
        lines: [
          { itemId: byName['أرز ١ كجم'].id, qty: 40, cost: 22 },
          { itemId: byName['سكر ١ كجم'].id, qty: 30, cost: 26 },
          { itemId: byName['زيت ١ لتر'].id, qty: 20, cost: 48 },
          { itemId: byName['مكرونة ٤٠٠ جم'].id, qty: 30, cost: 12 },
          { itemId: byName['مياه ١.٥ لتر'].id, qty: 48, cost: 4 }
        ]
      });
      await stamp('purchases', p1, 9, 9, 30);

      var p2 = await Core.createPurchase({
        supplierId: dairy.id, user: owner, paid: 600, note: 'ألبان — الباقي الأسبوع الجاي',
        lines: [
          { itemId: byName['لبن ١ لتر'].id, qty: 24, cost: 32, expiry: isoDate(8) },
          { itemId: byName['جبنة بيضاء ٥٠٠ جم'].id, qty: 12, cost: 55, expiry: isoDate(21) },
          { itemId: byName['عصير ١ لتر'].id, qty: 12, cost: 18, expiry: isoDate(-3) }
        ]
      });
      await stamp('purchases', p2, 5, 8, 15);

      for (var s = 0; s < SALES.length; s++) {
        var spec = SALES[s];
        var lines = [];
        for (var l = 0; l < spec.lines.length; l++) {
          var item = byName[spec.lines[l][0]];
          var qty = spec.lines[l][1];
          var current = await Core.getItem(item.id);
          if (current && current.qty >= qty) lines.push({ itemId: current.id, qty: qty });
        }
        if (!lines.length) continue;
        var sale = await Core.createSale({
          lines: lines,
          discount: spec.discount || 0,
          user: owner,
          customerId: s === 3 ? cashCustomer.id : null,
          paid: s === 3 ? 0 : '',
          note: s === 3 ? 'آجل — يتسدد آخر الشهر' : ''
        });
        await stamp('sales', sale, spec.d, spec.h, 25);
      }

      var pay1 = await Core.addPayment({ partyType: 'customer', partyId: cashCustomer.id, partyName: cashCustomer.name, amount: 40, note: 'دفعة من الحساب', user: owner });
      await stamp('payments', pay1, 1, 16, 10);
      var pay2 = await Core.addPayment({ partyType: 'supplier', partyId: dairy.id, partyName: dairy.name, amount: 200, note: 'سداد جزء من فاتورة الألبان', user: owner });
      await stamp('payments', pay2, 2, 11, 40);

      await DB.put('meta', { key: SEED_FLAG, value: 1 });
      rememberSession(owner);
    },

    reset: async function () {
      try {
        await DB.clearAll();
        localStorage.removeItem(SESSION_KEY);
      } catch (e) {}
      location.reload();
    }
  };
})();
