/**
 * RFQ 询价清单模块 —— 选品 + 数量 + 清单生成/解析 + CSV 导出
 * 纯前端：数据存 localStorage，通过 WhatsApp 文本 / CSV 文件在客户与销售之间中转
 * 依赖：window.SITE_DATA（data/products.js）
 */
(function (root) {
  "use strict";

  var CART_KEY = "jinto-rfq-cart";
  var ORDERS_KEY = "jinto-rfq-orders";

  // ---------- 三语文案（本模块专用）----------
  var I18N = {
    zh: {
      rfq: "询价单", rfq_page_title: "我的询价单", rfq_page_desc: "选好产品与数量，一键发给销售获取报价。不在线成交，仅用于询价。",
      add_to_rfq: "加入询价单", added: "已加入", qty: "数量", empty_cart: "询价单还是空的", empty_cart_d: "在产品页点击「加入询价单」开始选品。",
      browse_products: "去选产品", clear_cart: "清空清单", remove: "移除",
      customer_info: "客户信息", company: "公司名称", country: "国家", contact: "WhatsApp / 联系方式",
      summary: "清单汇总", total_items: "共 {n} 款", total_qty: "共 {n} 件", no_customer: "（未填写）",
      send_whatsapp: "把清单发给销售 (WhatsApp)", copy_list: "复制清单", copy_ok: "已复制清单",
      download_excel: "导出 Excel", download_csv: "导出 CSV",
      verify_hint: "请核对下面的型号、规格与数量，确认无误后再发送。报价由我们收到清单后单独提供。",
      order_no: "单号", date: "日期", list_header: "产品清单", note_line: "请把以上清单发给销售，我们会尽快回复整体报价。",
      // 后台
      admin_title: "询价汇总后台", admin_desc: "把客户从 WhatsApp 发来的询价清单粘贴到下方，或直接读取本机已保存的清单。系统会按型号合并数量，方便整体询报价与甩单给供应商比价。",
      paste_label: "粘贴客户询价清单", paste_ph: "把 WhatsApp 收到的清单文本整段粘贴到这里…", parse_btn: "解析并汇总",
      local_orders: "本机已保存的清单", no_orders: "暂无本机清单，可粘贴客户清单导入。",
      import_selected: "导入所选", merge_title: "汇总结果（按型号合并）", merge_desc: "相同型号的数量已自动累加，可直接导出给供应商比价。",
      export_supplier_csv: "导出供应商询价 CSV", copy_supplier: "复制汇总文本",
      sku: "型号", product: "产品", brand: "品牌", specs: "规格", qty_col: "数量", source: "来源客户", actions: "操作",
      parsed_ok: "已解析 {n} 条，型号 {k} 个", parsed_fail: "未识别到有效清单行，请检查格式。",
      demo_btn: "载入示例清单", demo_loaded: "已载入 3 张示例询价单",
      supplier_note: "导出文件可直接发送给供应商进行询价比对。",
      live_chat: "企业微信客服", live_chat_soon: "正在打开企业微信客服，如未响应请改用 WhatsApp / 微信。",
      chat_title: "与我们沟通", chat_wa: "WhatsApp", chat_wx: "微信", chat_live: "企业微信客服", chat_close: "关闭",
      qty_added_toast: "已加入询价单", view_rfq: "查看询价单", cart_badge: "询价单",
      unit_pcs: "件", confirm_clear: "确定清空询价单？"
    },
    en: {
      rfq: "RFQ list", rfq_page_title: "My RFQ list", rfq_page_desc: "Select products and quantities, then send to our sales team for a quote. No online payment — enquiry only.",
      add_to_rfq: "Add to RFQ", added: "Added", qty: "Qty", empty_cart: "Your RFQ list is empty", empty_cart_d: "Tap 'Add to RFQ' on any product page to start.",
      browse_products: "Browse products", clear_cart: "Clear list", remove: "Remove",
      customer_info: "Customer details", company: "Company", country: "Country", contact: "WhatsApp / contact",
      summary: "Summary", total_items: "{n} models", total_qty: "{n} pcs", no_customer: "(not provided)",
      send_whatsapp: "Send list to sales (WhatsApp)", copy_list: "Copy list", copy_ok: "List copied",
      download_excel: "Export Excel", download_csv: "Export CSV",
      verify_hint: "Please check the model, specification and quantity below before sending. We will prepare the quotation after receiving your list.",
      order_no: "RFQ No.", date: "Date", list_header: "Product list", note_line: "Please send this list to our sales team; we will reply with a consolidated quotation shortly.",
      admin_title: "RFQ consolidation desk", admin_desc: "Paste the RFQ list received from WhatsApp below, or load lists saved on this device. Identical models are merged by quantity for consolidated quoting and supplier price comparison.",
      paste_label: "Paste customer RFQ list", paste_ph: "Paste the full list text received on WhatsApp here…", parse_btn: "Parse & consolidate",
      local_orders: "Lists saved on this device", no_orders: "No local lists — paste a customer list to import.",
      import_selected: "Import selected", merge_title: "Consolidated result (merged by model)", merge_desc: "Quantities of identical models are summed automatically — export directly for supplier price comparison.",
      export_supplier_csv: "Export supplier RFQ CSV", copy_supplier: "Copy summary text",
      sku: "SKU", product: "Product", brand: "Brand", specs: "Specification", qty_col: "Qty", source: "Source customer", actions: "Actions",
      parsed_ok: "Parsed {n} lines, {k} unique models", parsed_fail: "No valid list lines found. Please check the format.",
      demo_btn: "Load demo lists", demo_loaded: "Loaded 3 demo RFQ lists",
      supplier_note: "The exported file can be sent directly to suppliers for price comparison.",
      live_chat: "WeCom support", live_chat_soon: "Opening WeCom support — if it does not open, please use WhatsApp / WeChat.",
      chat_title: "Talk to us", chat_wa: "WhatsApp", chat_wx: "WeChat", chat_live: "WeCom support", chat_close: "Close",
      qty_added_toast: "Added to RFQ", view_rfq: "View RFQ list", cart_badge: "RFQ",
      unit_pcs: "pcs", confirm_clear: "Clear the RFQ list?"
    },
    pt: {
      rfq: "Pedido de cotação", rfq_page_title: "O meu pedido", rfq_page_desc: "Escolha produtos e quantidades e envie à nossa equipa para cotação. Sem pagamento online — apenas consulta.",
      add_to_rfq: "Adicionar ao pedido", added: "Adicionado", qty: "Qtd.", empty_cart: "O seu pedido está vazio", empty_cart_d: "Toque em 'Adicionar ao pedido' num produto para começar.",
      browse_products: "Ver produtos", clear_cart: "Limpar lista", remove: "Remover",
      customer_info: "Dados do cliente", company: "Empresa", country: "País", contact: "WhatsApp / contacto",
      summary: "Resumo", total_items: "{n} modelos", total_qty: "{n} unid.", no_customer: "(não indicado)",
      send_whatsapp: "Enviar lista para vendas (WhatsApp)", copy_list: "Copiar lista", copy_ok: "Lista copiada",
      download_excel: "Exportar Excel", download_csv: "Exportar CSV",
      verify_hint: "Confirme o modelo, a especificação e a quantidade abaixo antes de enviar. A cotação será preparada após recebermos a sua lista.",
      order_no: "N.º do pedido", date: "Data", list_header: "Lista de produtos", note_line: "Envie esta lista à nossa equipa; responderemos com uma cotação consolidada em breve.",
      admin_title: "Consolidação de pedidos", admin_desc: "Cole abaixo a lista recebida pelo WhatsApp ou carregue listas guardadas neste dispositivo. Modelos iguais são agrupados por quantidade para cotação consolidada e comparação de preços.",
      paste_label: "Colar lista do cliente", paste_ph: "Cole aqui o texto completo recebido no WhatsApp…", parse_btn: "Analisar e consolidar",
      local_orders: "Listas guardadas neste dispositivo", no_orders: "Sem listas locais — cole uma lista para importar.",
      import_selected: "Importar selecionados", merge_title: "Resultado consolidado (agrupado por modelo)", merge_desc: "As quantidades de modelos iguais são somadas automaticamente — exporte diretamente para comparação.",
      export_supplier_csv: "Exportar CSV para fornecedores", copy_supplier: "Copiar resumo",
      sku: "SKU", product: "Produto", brand: "Marca", specs: "Especificação", qty_col: "Qtd.", source: "Cliente de origem", actions: "Ações",
      parsed_ok: "Analisadas {n} linhas, {k} modelos únicos", parsed_fail: "Nenhuma linha válida encontrada. Verifique o formato.",
      demo_btn: "Carregar exemplos", demo_loaded: "Carregadas 3 listas de exemplo",
      supplier_note: "O ficheiro exportado pode ser enviado diretamente aos fornecedores para comparação de preços.",
      live_chat: "Atendimento WeCom", live_chat_soon: "A abrir o atendimento WeCom — se não abrir, use WhatsApp / WeChat.",
      chat_title: "Fale connosco", chat_wa: "WhatsApp", chat_wx: "WeChat", chat_live: "Atendimento WeCom", chat_close: "Fechar",
      qty_added_toast: "Adicionado ao pedido", view_rfq: "Ver pedido", cart_badge: "Pedido",
      unit_pcs: "unid.", confirm_clear: "Limpar o pedido?"
    }
  };

  var lang = "zh";
  try {
    var uLang = new URLSearchParams(location.search).get("lang");
    lang = (["zh", "en", "pt"].indexOf(uLang) !== -1 ? uLang : null) || localStorage.getItem("jinto-lang") || "zh";
  } catch (e) {}
  if (!I18N[lang]) lang = "zh";
  function t(key, vars) {
    var s = (I18N[lang] && I18N[lang][key]) || I18N.en[key] || key;
    if (vars) Object.keys(vars).forEach(function (k) { s = s.split("{" + k + "}").join(vars[k]); });
    return s;
  }
  function productBySku(sku) {
    return (root.SITE_DATA.products || []).filter(function (p) { return p.sku === sku; })[0];
  }
  function catById(id) {
    return (root.SITE_DATA.categories || []).filter(function (c) { return c.id === id; })[0];
  }
  function pname(p) {
    if (!p) return "";
    return p.name[lang] || p.name.en || p.name.zh;
  }
  function siteInfo() { return root.SITE_DATA.site || {}; }

  // ---------- 购物车 CRUD ----------
  function readCart() {
    try { return JSON.parse(localStorage.getItem(CART_KEY) || "[]"); } catch (e) { return []; }
  }
  function writeCart(cart) { localStorage.setItem(CART_KEY, JSON.stringify(cart)); refreshBadge(); }
  function addToCart(sku, qty) {
    qty = Math.max(1, parseInt(qty, 10) || 1);
    var cart = readCart();
    var item = cart.filter(function (x) { return x.sku === sku; })[0];
    if (item) item.qty += qty; else cart.push({ sku: sku, qty: qty });
    writeCart(cart);
    toast(t("qty_added_toast") + " · " + sku);
    return cart;
  }
  function updateQty(sku, qty) {
    var cart = readCart();
    var item = cart.filter(function (x) { return x.sku === sku; })[0];
    if (!item) return;
    qty = parseInt(qty, 10) || 1;
    if (qty <= 0) { cart = cart.filter(function (x) { return x.sku !== sku; }); }
    else item.qty = Math.max(1, qty);
    writeCart(cart);
  }
  function removeFromCart(sku) {
    writeCart(readCart().filter(function (x) { return x.sku !== sku; }));
  }
  function clearCart() { localStorage.removeItem(CART_KEY); refreshBadge(); }

  // ---------- 已提交订单 ----------
  function readOrders() {
    try { return JSON.parse(localStorage.getItem(ORDERS_KEY) || "[]"); } catch (e) { return []; }
  }
  function saveOrder(order) {
    var orders = readOrders();
    orders.unshift(order);
    localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
  }
  function orderNo() {
    var d = new Date();
    var stamp = "" + d.getFullYear() + String(d.getMonth() + 1).padStart(2, "0") + String(d.getDate()).padStart(2, "0");
    return "RFQ-" + stamp + "-" + String(Math.floor(Math.random() * 9000) + 1000);
  }

  // ---------- 清单文本（可被解析）----------
  // 行格式：[SKU] 产品名 × 数量 —— 中英葡通用，解析器只认 [SKU] 与 ×数字
  function itemLine(it) {
    var spec = it.spec ? " (" + it.spec + ")" : "";
    return "[" + it.sku + "] " + (it.name || "") + spec + " × " + it.qty;
  }
  function buildListText(info, items, no) {
    var lines = [];
    lines.push("【JINTO GROUP · " + t("rfq") + "】");
    lines.push(t("order_no") + ": " + (no || orderNo()));
    lines.push(t("company") + ": " + (info.company || t("no_customer")));
    lines.push(t("country") + ": " + (info.country || t("no_customer")));
    lines.push(t("contact") + ": " + (info.contact || t("no_customer")));
    lines.push(t("date") + ": " + new Date().toISOString().slice(0, 10));
    lines.push("------------------------");
    items.forEach(function (it, i) { lines.push((i + 1) + ". " + itemLine(it)); });
    lines.push("------------------------");
    lines.push(t("total_items", { n: items.length }) + " / " + t("total_qty", { n: items.reduce(function (s, x) { return s + x.qty; }, 0) }));
    lines.push(t("note_line"));
    return lines.join("\n");
  }
  function parseListText(text) {
    var out = [];
    var re = /\[([A-Za-z0-9_-]+)\][^\n]*?×\s*(\d+)/g;
    var m;
    while ((m = re.exec(text || "")) !== null) {
      var p = productBySku(m[1]);
      out.push({ sku: m[1], qty: parseInt(m[2], 10), name: p ? pname(p) : "" });
    }
    return out;
  }
  function mergeItems(lists) {
    var map = {};
    lists.forEach(function (list) {
      (list.items || []).forEach(function (it) {
        if (!map[it.sku]) {
          var p = productBySku(it.sku);
          map[it.sku] = { sku: it.sku, qty: 0, name: p ? pname(p) : (it.name || ""), brand: p ? (p.brandEn || p.brand) : "", category: p ? p.category : "", sources: [] };
        }
        map[it.sku].qty += (parseInt(it.qty, 10) || 0);
        if (list.info && list.info.company) map[it.sku].sources.push(list.info.company);
      });
    });
    return Object.keys(map).map(function (k) { return map[k]; }).sort(function (a, b) { return a.sku.localeCompare(b.sku); });
  }

  // ---------- 导出 ----------
  function csvCell(v) { return '"' + String(v == null ? "" : v).replace(/"/g, '""') + '"'; }
  function toCSV(rows) {
    return "\uFEFF" + rows.map(function (r) { return r.map(csvCell).join(","); }).join("\r\n");
  }
  function esc(v) { return String(v == null ? "" : v).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
  // 生成 Excel 可直接打开的 .xls（HTML 表格方式，无需第三方库）
  function toExcel(headerLines, cols, rows) {
    var h = headerLines.map(function (line) {
      return '<tr><td colspan="' + cols.length + '" style="font-weight:bold">' + esc(line) + '</td></tr>';
    }).join("");
    var thead = '<tr>' + cols.map(function (c) { return '<th style="background:#DCE6F1;border:1px solid #999">' + esc(c) + '</th>'; }).join("") + '</tr>';
    var tbody = rows.map(function (r) {
      return '<tr>' + r.map(function (c) { return '<td style="border:1px solid #ccc">' + esc(c) + '</td>'; }).join("") + '</tr>';
    }).join("");
    return '\uFEFF<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel">' +
      '<head><meta charset="UTF-8"></head><body><table>' + h + thead + tbody + '</table></body></html>';
  }
  function download(filename, text, mime) {
    var blob = new Blob([text], { type: mime || "text/plain;charset=utf-8" });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url; a.download = filename; document.body.appendChild(a); a.click();
    setTimeout(function () { document.body.removeChild(a); URL.revokeObjectURL(url); }, 500);
  }
  function copyText(text, okMsg) {
    function done() { toast(okMsg || t("copy_ok")); }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, function () { fallbackCopy(text, done); });
    } else fallbackCopy(text, done);
  }
  function fallbackCopy(text, done) {
    var ta = document.createElement("textarea");
    ta.value = text; document.body.appendChild(ta); ta.select();
    try { document.execCommand("copy"); } catch (e) {}
    document.body.removeChild(ta); done();
  }
  function toast(msg) {
    var el = document.getElementById("rfq-toast");
    if (!el) { el = document.createElement("div"); el.id = "rfq-toast"; el.className = "rfq-toast"; document.body.appendChild(el); }
    el.textContent = msg; el.classList.add("show");
    clearTimeout(el._timer); el._timer = setTimeout(function () { el.classList.remove("show"); }, 2200);
  }

  // ---------- 角标 ----------
  function refreshBadge() {
    var n = readCart().length;
    document.querySelectorAll("[data-rfq-badge]").forEach(function (el) {
      el.textContent = n;
      el.style.display = n ? "inline-flex" : "none";
    });
  }

  // ---------- 客户页渲染 ----------
  function renderRFQPage() {
    var rootEl = document.getElementById("rfq-root");
    if (!rootEl) return;
    var cart = readCart();
    if (!cart.length) {
      rootEl.innerHTML = '<div class="rfq-empty"><div class="rfq-empty-icon">' + (root.icon ? root.icon("box") : "") + '</div>' +
        '<h2>' + t("empty_cart") + '</h2><p>' + t("empty_cart_d") + '</p>' +
        '<a href="products.html" class="btn btn-primary">' + t("browse_products") + '</a></div>';
      refreshBadge(); return;
    }
    var items = cart.map(function (x) {
      var p = productBySku(x.sku);
      var specs = p && p.specs ? (p.specs[lang] || p.specs.en || p.specs.zh || []) : [];
      return {
        sku: x.sku, qty: x.qty,
        name: p ? pname(p) : "",
        brand: p ? (lang === "pt" ? (p.brandPt || p.brand) : (p.brandEn || p.brand)) : "",
        spec: specs.join(" · "),
        cat: p ? p.category : ""
      };
    });
    var totalQty = items.reduce(function (s, x) { return s + x.qty; }, 0);
    rootEl.innerHTML =
      '<div class="rfq-layout"><div class="rfq-main">' +
        '<div class="rfq-list-head"><h2>' + t("list_header") + ' <span class="rfq-count">' + t("total_items", { n: items.length }) + '</span></h2>' +
        '<button type="button" class="btn btn-outline btn-sm" id="rfq-clear">' + t("clear_cart") + '</button></div>' +
        '<div class="rfq-verify-hint">' + t("verify_hint") + '</div>' +
        '<div class="rfq-table-wrap"><table class="rfq-table"><thead><tr><th>' + t("sku") + '</th><th>' + t("product") + '</th><th>' + t("specs") + '</th><th>' + t("qty") + '</th><th>' + t("actions") + '</th></tr></thead><tbody>' +
        items.map(function (it) {
          return '<tr><td><code>' + it.sku + '</code></td><td>' + it.name + '<div class="rfq-brand">' + it.brand + '</div></td>' +
            '<td class="rfq-spec-cell">' + (it.spec || "—") + '</td>' +
            '<td><input type="number" min="1" class="rfq-qty-input" data-qty-sku="' + it.sku + '" value="' + it.qty + '"></td>' +
            '<td><button type="button" class="rfq-remove" data-remove-sku="' + it.sku + '" title="' + t("remove") + '">×</button></td></tr>';
        }).join("") +
        '</tbody></table></div>' +
        '<div class="rfq-summary-line">' + t("total_items", { n: items.length }) + ' · ' + t("total_qty", { n: totalQty }) + '</div>' +
      '</div><aside class="rfq-side">' +
        '<div class="rfq-side-card"><h3>' + t("customer_info") + '</h3>' +
          '<div class="field"><label>' + t("company") + '</label><input id="rfq-company"></div>' +
          '<div class="field"><label>' + t("country") + '</label><input id="rfq-country" placeholder="Moçambique"></div>' +
          '<div class="field"><label>' + t("contact") + '</label><input id="rfq-contact"></div>' +
        '</div>' +
        '<div class="rfq-side-card"><h3>' + t("summary") + '</h3>' +
          '<div class="rfq-total"><span>' + t("total_items", { n: items.length }) + '</span><strong>' + t("total_qty", { n: totalQty }) + '</strong></div>' +
          '<button type="button" class="btn btn-whatsapp btn-block" id="rfq-send-wa">' + (root.icon ? root.icon("chat") : "") + ' ' + t("send_whatsapp") + '</button>' +
          '<button type="button" class="btn btn-outline btn-block" id="rfq-copy">' + t("copy_list") + '</button>' +
          '<div class="rfq-dl-row"><button type="button" class="btn btn-outline btn-sm" id="rfq-dl-excel">' + t("download_excel") + '</button>' +
          '<button type="button" class="btn btn-outline btn-sm" id="rfq-dl-csv">' + t("download_csv") + '</button></div>' +
          '<a href="contact.html#wechat" class="btn btn-wechat btn-block">' + t("chat_wx") + '</a>' +
        '</div>' +
      '</aside></div>';

    // 事件
    document.getElementById("rfq-clear").addEventListener("click", function () {
      if (confirm(t("confirm_clear"))) { clearCart(); renderRFQPage(); }
    });
    rootEl.querySelectorAll("[data-qty-sku]").forEach(function (inp) {
      inp.addEventListener("change", function () { updateQty(inp.getAttribute("data-qty-sku"), inp.value); renderRFQPage(); });
    });
    rootEl.querySelectorAll("[data-remove-sku]").forEach(function (btn) {
      btn.addEventListener("click", function () { removeFromCart(btn.getAttribute("data-remove-sku")); renderRFQPage(); });
    });
    function collect() {
      return {
        company: document.getElementById("rfq-company").value.trim(),
        country: document.getElementById("rfq-country").value.trim(),
        contact: document.getElementById("rfq-contact").value.trim()
      };
    }
    document.getElementById("rfq-send-wa").addEventListener("click", function () {
      var info = collect();
      var no = orderNo();
      var text = buildListText(info, items, no);
      saveOrder({ no: no, date: new Date().toISOString(), info: info, items: items, raw: text });
      var site = siteInfo();
      var wa = "https://wa.me/" + (site.whatsapp || "") + "?text=" + encodeURIComponent(text);
      window.open(wa, "_blank", "noopener");
    });
    document.getElementById("rfq-copy").addEventListener("click", function () {
      copyText(buildListText(collect(), items, orderNo()));
    });
    document.getElementById("rfq-dl-excel").addEventListener("click", function () {
      var no = orderNo();
      var info = collect();
      var header = ["JINTO GROUP · " + t("rfq"), t("order_no") + ": " + no, t("company") + ": " + info.company, t("country") + ": " + info.country, t("contact") + ": " + info.contact];
      var cols = [t("sku"), t("product"), t("brand"), t("specs"), t("qty_col")];
      var rows = items.map(function (it) { return [it.sku, it.name, it.brand, it.spec, it.qty]; });
      download("Jinto-RFQ-" + no + ".xls", toExcel(header, cols, rows), "application/vnd.ms-excel;charset=utf-8");
    });
    document.getElementById("rfq-dl-csv").addEventListener("click", function () {
      var no = orderNo();
      var info = collect();
      var rows = [[t("order_no"), no], [t("company"), info.company], [t("country"), info.country], [t("contact"), info.contact]];
      rows.push([]);
      rows.push([t("sku"), t("product"), t("brand"), t("specs"), t("qty_col")]);
      items.forEach(function (it) { rows.push([it.sku, it.name, it.brand, it.spec, it.qty]); });
      download("Jinto-RFQ-" + no + ".csv", toCSV(rows), "text/csv;charset=utf-8");
    });
    refreshBadge();
  }

  // ---------- 后台页渲染 ----------
  function renderAdminPage() {
    var rootEl = document.getElementById("admin-root");
    if (!rootEl) return;
    var orders = readOrders();
    rootEl.innerHTML =
      '<div class="admin-grid">' +
        '<div class="admin-panel">' +
          '<h2>' + t("paste_label") + '</h2>' +
          '<textarea id="admin-paste" rows="10" placeholder="' + t("paste_ph") + '"></textarea>' +
          '<div class="admin-btns"><button type="button" class="btn btn-primary" id="admin-parse">' + t("parse_btn") + '</button>' +
          '<button type="button" class="btn btn-outline" id="admin-demo">' + t("demo_btn") + '</button></div>' +
          '<div id="admin-parse-msg" class="admin-msg"></div>' +
          '<h3 style="font-size:15px;margin:22px 0 10px">' + t("local_orders") + ' <span class="rfq-count">' + orders.length + '</span></h3>' +
          '<div id="admin-local-list">' + localOrdersHTML(orders) + '</div>' +
        '</div>' +
        '<div class="admin-panel">' +
          '<h2>' + t("merge_title") + '</h2>' +
          '<p class="admin-sub">' + t("merge_desc") + '</p>' +
          '<div id="admin-merge"></div>' +
          '<div class="admin-export"><button type="button" class="btn btn-whatsapp btn-block" id="admin-export">' + t("export_supplier_csv") + '</button>' +
          '<button type="button" class="btn btn-outline btn-block" id="admin-copy">' + t("copy_supplier") + '</button>' +
          '<p class="admin-note">' + t("supplier_note") + '</p></div>' +
        '</div>' +
      '</div>';
    var merged = [];
    function setMerged(list) { merged = list; document.getElementById("admin-merge").innerHTML = mergeHTML(merged); }

    document.getElementById("admin-parse").addEventListener("click", function () {
      var text = document.getElementById("admin-paste").value;
      var items = parseListText(text);
      if (!items.length) {
        document.getElementById("admin-parse-msg").textContent = t("parsed_fail");
        document.getElementById("admin-parse-msg").className = "admin-msg err"; return;
      }
      var noMatch = (text.match(/RFQ-\d{8}-\d{4}/g) || [])[0] || orderNo();
      var company = (text.match(/^(?:公司|Company|Empresa):\s*(.+)$/m) || [])[1] || "";
      var order = { no: noMatch, date: new Date().toISOString(), info: { company: company.trim() }, items: items, raw: text };
      saveOrder(order);
      setMerged(mergeItems(readOrders()));
      document.getElementById("admin-local-list").innerHTML = localOrdersHTML(readOrders());
      document.getElementById("admin-parse-msg").textContent = t("parsed_ok", { n: items.length, k: mergeItems([order]).length });
      document.getElementById("admin-parse-msg").className = "admin-msg ok";
    });
    document.getElementById("admin-demo").addEventListener("click", function () {
      var pick = function (cat) {
        var p = (root.SITE_DATA.products || []).filter(function (x) { return x.category === cat; })[0];
        return p ? p.sku : "";
      };
      var sPhones = pick("phones"), sSafety = pick("safety"), sComp = pick("computers"), sPrint = pick("printing");
      var demos = [
        { no: "RFQ-20261201-1001", info: { company: "Maputo Office Ltd" }, items: [{ sku: sPhones, qty: 50 }, { sku: sSafety, qty: 200 }] },
        { no: "RFQ-20261202-1002", info: { company: "Beira Distribuidora" }, items: [{ sku: sPhones, qty: 30 }, { sku: sComp, qty: 15 }] },
        { no: "RFQ-20261203-1003", info: { company: "Nampula Supply" }, items: [{ sku: sSafety, qty: 120 }, { sku: sPrint, qty: 8 }] }
      ].filter(function (d) { return d.items.every(function (x) { return x.sku; }); });
      demos.forEach(saveOrder);
      setMerged(mergeItems(readOrders()));
      document.getElementById("admin-local-list").innerHTML = localOrdersHTML(readOrders());
      toast(t("demo_loaded"));
    });
    document.getElementById("admin-export").addEventListener("click", function () {
      if (!merged.length) { toast(t("no_orders")); return; }
      var rows = [[t("sku"), t("product"), t("brand"), t("qty_col")]];
      merged.forEach(function (m) { rows.push([m.sku, m.name, m.brand, m.qty]); });
      download("Jinto-Supplier-RFQ-" + new Date().toISOString().slice(0, 10) + ".csv", toCSV(rows), "text/csv;charset=utf-8");
    });
    document.getElementById("admin-copy").addEventListener("click", function () {
      var lines = ["【JINTO · " + t("merge_title") + "】", ""];
      merged.forEach(function (m, i) { lines.push((i + 1) + ". [" + m.sku + "] " + m.name + " × " + m.qty + " " + t("unit_pcs")); });
      copyText(lines.join("\n"));
    });

    setMerged(mergeItems(orders));
  }
  function localOrdersHTML(orders) {
    if (!orders.length) return '<p class="admin-empty">' + t("no_orders") + '</p>';
    return '<div class="admin-order-list">' + orders.map(function (o, i) {
      var qty = (o.items || []).reduce(function (s, x) { return s + (parseInt(x.qty, 10) || 0); }, 0);
      return '<div class="admin-order"><div><strong>' + o.no + '</strong><div class="rfq-brand">' + ((o.info && o.info.company) || t("no_customer")) + ' · ' + (o.date || "").slice(0, 10) + '</div></div>' +
        '<span class="admin-order-meta">' + (o.items || []).length + ' ' + t("total_items", { n: "" }).replace(/^\s*/, "") + ' / ' + qty + ' ' + t("unit_pcs") + '</span>' +
        '<button type="button" class="rfq-remove" data-del-order="' + i + '" title="' + t("remove") + '">×</button></div>';
    }).join("") + '</div>';
  }
  function mergeHTML(merged) {
    if (!merged.length) return '<p class="admin-empty">' + t("no_orders") + '</p>';
    return '<div class="rfq-table-wrap"><table class="rfq-table"><thead><tr><th>' + t("sku") + '</th><th>' + t("product") + '</th><th>' + t("qty_col") + '</th></tr></thead><tbody>' +
      merged.map(function (m) {
        return '<tr><td><code>' + m.sku + '</code></td><td>' + m.name + '<div class="rfq-brand">' + m.brand + '</div></td>' +
          '<td><strong class="admin-qty">' + m.qty + '</strong></td></tr>';
      }).join("") + '</tbody></table></div>' +
      '<div class="rfq-summary-line">' + t("total_items", { n: merged.length }) + ' · ' + t("total_qty", { n: merged.reduce(function (s, m) { return s + m.qty; }, 0) }) + '</div>';
  }

  // ---------- 在线客服悬浮组件 ----------
  function initChatWidget() {
    if (document.getElementById("jinto-chat-widget")) return;
    var site = siteInfo();
    var wa = "https://wa.me/" + (site.whatsapp || "") + "?text=" + encodeURIComponent(
      lang === "zh" ? "您好！我想咨询产品供货与采购。" : lang === "pt" ? "Olá! Gostaria de consultar produtos e disponibilidade." : "Hello! I would like to enquire about products and availability."
    );
    var liveUrl = site.liveChatUrl || "";
    var html =
      '<div class="chat-widget" id="jinto-chat-widget">' +
        '<div class="chat-panel" id="chat-panel">' +
          '<div class="chat-panel-head"><strong>' + t("chat_title") + '</strong><button type="button" id="chat-close">×</button></div>' +
          '<a class="chat-opt" href="' + wa + '" target="_blank" rel="noopener"><span class="chat-dot wa"></span>' + t("chat_wa") + '</a>' +
          '<a class="chat-opt" href="contact.html#wechat"><span class="chat-dot wx"></span>' + t("chat_wx") + '</a>' +
          (liveUrl
            ? '<a class="chat-opt" href="' + liveUrl + '" target="_blank" rel="noopener"><span class="chat-dot live"></span>' + t("chat_live") + '</a>'
            : '<button type="button" class="chat-opt" id="chat-live-soon"><span class="chat-dot live"></span>' + t("chat_live") + '</button>') +
        '</div>' +
        '<button type="button" class="chat-fab" id="chat-fab" aria-label="' + t("chat_title") + '">' + (root.icon ? root.icon("chat") : "💬") + '</button>' +
      '</div>';
    document.body.insertAdjacentHTML("beforeend", html);
    var panel = document.getElementById("chat-panel");
    document.getElementById("chat-fab").addEventListener("click", function () { panel.classList.toggle("open"); });
    document.getElementById("chat-close").addEventListener("click", function () { panel.classList.remove("open"); });
    var soon = document.getElementById("chat-live-soon");
    if (soon) soon.addEventListener("click", function () { toast(t("live_chat_soon")); });
  }

  function rerender() {
    lang = "zh";
    try {
      var uLang2 = new URLSearchParams(location.search).get("lang");
      lang = (["zh", "en", "pt"].indexOf(uLang2) !== -1 ? uLang2 : null) || localStorage.getItem("jinto-lang") || "zh";
    } catch (e) {}
    if (!I18N[lang]) lang = "zh";
    renderRFQPage();
    renderAdminPage();
    var widget = document.getElementById("jinto-chat-widget");
    if (widget) { widget.remove(); initChatWidget(); }
  }

  // ---------- 全局事件：加入询价单按钮 ----------
  document.addEventListener("click", function (e) {
    var btn = e.target.closest("[data-add-rfq]");
    if (!btn) return;
    e.preventDefault();
    var sku = btn.getAttribute("data-add-rfq");
    var qtyInput = document.querySelector("[data-qty-for='" + sku + "']");
    var qty = qtyInput ? qtyInput.value : (btn.getAttribute("data-qty") || 1);
    addToCart(sku, qty);
  });

  document.addEventListener("DOMContentLoaded", function () {
    refreshBadge();
    renderRFQPage();
    renderAdminPage();
    initChatWidget();
    // 删除本机订单（后台）
    document.addEventListener("click", function (e) {
      var del = e.target.closest("[data-del-order]");
      if (!del) return;
      var orders = readOrders();
      orders.splice(parseInt(del.getAttribute("data-del-order"), 10), 1);
      localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
      renderAdminPage();
    });
  });

  root.RFQ = {
    addToCart: addToCart,
    itemLine: itemLine,
    buildListText: buildListText,
    parseListText: parseListText,
    mergeItems: mergeItems,
    readCart: readCart,
    readOrders: readOrders,
    t: t,
    rerender: rerender
  };
})(typeof window !== "undefined" ? window : globalThis);
