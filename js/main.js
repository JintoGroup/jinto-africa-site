(function () {
  "use strict";

  // ==================== 三语字典（公司简介版 · 不上价格 · 引流 WhatsApp / 微信）====================
  var I18N = {
    zh: {
      rfq: "询价单", nav_products: "产品", nav_categories: "品类", nav_about: "关于我们", nav_downloads: "资料下载", nav_contact: "联系我们", quote_now: "询价咨询",
      rfq_page_title: "我的询价单", rfq_page_desc: "选好产品与数量，一键发给销售获取报价。不在线成交，仅用于询价。", qty: "数量",
      // 首页 Hero
      hero_eyebrow: "中国采购 · 验货 · 交付配套服务",
      hero_title_a: "Jinto Group", hero_title_b: "金拓集团", hero_title_c: "",
      hero_desc: "我们为中国优质商品与莫桑比克及周边市场架起采购桥梁。手机、电脑、打印机、办公用品、劳保用品等多品类批发供应，服务企业、渠道商与批发客户。",
      hero_btn1: "浏览产品", hero_btn2: "WhatsApp 咨询", hero_btn3: "微信咨询",
      hero_note: "本站仅作公司与产品展示，不在线报价、不在线收款。价格、交期与成交均通过 WhatsApp / 微信一对一沟通。",
      hero_card_title: "为什么选择 Jinto",
      stat_categories: "产品品类", stat_products: "在售产品", stat_lead: "采购周期", stat_shipping: "发货方式",
      stat_lead_short: "3–6周", stat_shipping_short: "马普托交付",
      shipping_val: "空运 / 海运 · 运费实报实销",
      // 物流
      logistics_title: "关于交付与交期", logistics_desc: "完成采购、质检及中国集货后发运，支持空运或海运至海外目的地，运费按实际发生实报实销；配套发票、装箱单与报关资料。交期以双方书面沟通确认为准。",
      logistics_badge: "空运 / 海运 · 运费实报实销 · 交期书面确认", logistics_inline: "中国集货后空运或海运发往海外，运费实报实销，配套单证；交期以书面沟通确认为准。",
      // 采购流程
      why_eyebrow: "简单直接", why_title: "合作流程",
      why_desc: "选产品、发咨询、私域里谈价成交。没有购物车，没有中间环节。",
      step1_t: "1. 浏览产品目录", step1_d: "按品类查看产品与规格，记录感兴趣的型号。",
      step2_t: "2. 添加 WhatsApp / 微信", step2_d: "点击页面咨询按钮，或扫码添加，产品信息自动带入。",
      step3_t: "3. 一对一谈价成交", step3_d: "在私域确认供货、交期、付款与发货细节。",
      // 品类 / 精选
      cat_title: "产品品类", cat_subtitle: "一站式采购，覆盖多个品类", view_all: "查看全部产品",
      feat_title: "主营品类精选", feat_subtitle: "为批发买家挑选",
      // CTA
      cta_title: "需要报价或想看样品？", cta_desc: "把产品清单和数量发给我们，WhatsApp / 微信一对一沟通，尽快回复。", cta_btn: "WhatsApp 咨询", cta_btn2: "微信咨询",
      // 页脚
      footer_tag: "面向莫桑比克及东非的批发供应服务。中国集货，空运 / 海运可发往海外。",
      footer_menu: "导航", footer_contact: "联系方式", footer_rights: "保留所有权利。", footer_country: "莫桑比克", footer_disclaimer: "独立采购代理，非品牌授权经销商。所有商标归各自权利人所有，品牌名仅用于产品识别。",
      footer_wechat: "微信", footer_whatsapp: "WhatsApp",
      // 产品页
      products_eyebrow: "产品目录", products_title: "全部产品", products_desc: "以下为可供品类与产品，规格与起订量请在 WhatsApp / 微信咨询。",
      filter_all: "全部", search_placeholder: "搜索产品、品牌或型号…",
      result_prefix: "件产品", load_more: "加载更多", moq: "起订量", pieces: "件", per_piece: "/件", unit: "件", condition_new: "全新", condition_label: "成色",
      inquire: "询价咨询", view_details: "查看详情", price_on_request: "询价",
      back: "返回产品列表", specs: "规格参数", certifications: "认证",
      inquire_title: "咨询库存与供货", inquire_btn: "WhatsApp 询价", inquire_btn2: "微信询价",
      lead_time: "交期", pack: "包装", brand: "品牌", related: "相关产品",
      // 关于我们
      about_eyebrow: "关于我们", about_title: "Jinto Group · 金拓集团",
      about_desc: "连接中国优质供应链与莫桑比克及周边市场，为企业、渠道商与批发客户提供一站式采购服务。",
      about_p1: "金拓集团聚焦非洲市场，重点服务莫桑比克、赞比亚、坦桑尼亚、南非等国家企业客户。国内端直接对接工厂与一级货源渠道，承接货源遴选、质量把控与货物交付配套。",
      about_p2: "实地看货比价、拍照留档，不单纯依托网络图片报价；出货前逐批核查留档，把质量隐患处置在发货之前。按型号与采购数量核算，一单一议。",
      about_p3: "本站是产品展示窗口，不在线报价、不在线交易。供货、交期、付款与发货全部通过 WhatsApp 或微信一对一沟通确认。",
      about_p4: "我们专注批发业务，服务企业、渠道商与批发客户，按批发起订量配单。欢迎发送采购清单，在私域获取一对一报价。",
      wholesale_title: "批发供应 · 满足起订量即可", wholesale_desc: "专注服务企业、渠道商与批发客户，按批发起订量配单；达到起订量即可按批发方式合作。",
      strength_title: "我们的优势", strength_sub: "为什么客户选择 Jinto",
      st1_t: "多品类一站式", st1_d: "10 大品类、2000 余款产品，一次采购覆盖多种需求。",
      st2_t: "中国直采", st2_d: "对接工厂与集货仓，源头把控品质与供应。",
      st3_t: "中国集货 · 全球发运", st3_d: "统一集货，支持空运 / 海运发往海外，运费实报实销。",
      st4_t: "私域一对一", st4_d: "WhatsApp / 微信专属沟通，报价、交期、售后快速响应。",
      company_profile_title: "公司信息", company_profile_sub: "信息来自公司简介，部分字段待补充",
      cp_founded: "成立时间", cp_scale: "团队规模", cp_warehouse: "仓储能力", cp_markets: "覆盖市场", cp_strength: "核心优势", cp_payment: "付款方式", cp_terms: "起订与试单",
      // 资料下载
      downloads_eyebrow: "资料", downloads_title: "资料下载", downloads_desc: "产品目录与询价模板，方便您整理需求后在线咨询。",
      dl_catalog_zh: "产品目录 — 中文", dl_catalog_en: "产品目录 — English", dl_catalog_pt: "产品目录 — Português",
      dl_catalog_d: "可打印为 PDF 的完整品类目录（不含价格）",
      dl_quote_zh: "询价单模板 — 中文", dl_quote_en: "询价单模板 — EN", dl_quote_pt: "询价单模板 — PT",
      dl_quote_d: "填写后通过 WhatsApp 或微信发送，即可获得报价。",
      dl_open: "打开", dl_print: "打印 / 存为 PDF",
      // 联系
      contact_eyebrow: "联系我们", contact_title: "联系销售团队", contact_desc: "最快获得报价的方式是 WhatsApp 或微信，一对一沟通。",
      contact_wa_title: "WhatsApp", contact_wa_desc: "点击直接打开对话，产品信息自动带入。", contact_wa_btn: "打开 WhatsApp",
      contact_wx_title: "微信", contact_wx_desc: "扫码添加或搜索微信号，随时咨询。", contact_wx_btn: "复制微信号",
      contact_wx_id: "微信号", contact_wx_scan: "微信二维码", contact_wx_scan_hint: "扫一扫添加微信",
      contact_live_title: "企业微信客服", contact_live_desc: "点击在线发起会话，在浏览器或企业微信中直接沟通。",
      contact_live_hint: "工作时间实时响应", contact_live_value: "网页会话 · 实时响应", contact_live_btn: "打开企业微信客服",
      contact_form_title: "或填写采购需求",
      field_name: "姓名", field_company: "公司", field_country: "国家", field_whatsapp: "WhatsApp / 电话",
      field_interest: "感兴趣的产品", field_qty: "预计数量", field_msg: "留言（选填）",
      send_btn: "通过 WhatsApp 发送", form_note: "提交后会打开 WhatsApp 并自动填入您填写的信息。",
      // 目录页
      catalog_title: "产品目录", catalog_sub: "可供品类与产品 · 规格与起订量请在 WhatsApp / 微信咨询",
      print_hint: "按 Ctrl+P（或 Cmd+P）保存为 PDF。", not_found: "未找到该产品。",
      terms_title: "使用条款", privacy_title: "隐私政策",
      address_text: "高轶奇（Paul Gao） · 中国采购 · 验货 · 交付配套服务",
      quote_title_zh: "询价单", quote_title_en: "Quotation request", quote_title_pt: "Pedido de cotação",
      q_name: "姓名", q_company: "公司", q_country: "国家 · WhatsApp", q_sku: "型号", q_product: "产品", q_qty: "数量", q_notes: "备注", price_note: "价格、交期与付款方式请在 WhatsApp / 微信一对一咨询。",
      "faq_title": "常见问题", "faq_sub": "关于产品、询价、物流与付款的常见问题", "faq_q1": "你们提供哪些产品？", "faq_a1": "覆盖手机、电脑笔记本、打印机及耗材、办公用品、劳保用品、音频设备、医疗器械等 10 大品类，一站式代采供应，服务企业与渠道商。", "faq_q2": "如何询价与下单？", "faq_a2": "浏览产品目录记录型号，通过 WhatsApp 或微信一对一咨询，销售按型号报价、确认交期与付款，成交后安排采购与发运。", "faq_q3": "物流与交期多久？", "faq_a3": "所有商品自中国采购、深圳集货后发运，跨境采购与清关需时间，到货通常 3–6 周，请提前规划库存。", "faq_q4": "付款方式是怎样的？", "faq_a4": "小单现结；大单定金加尾款，商务协商。具体以双方书面沟通确认为准。", "faq_q5": "有起订量要求吗？", "faq_a5": "整箱起订视品类沟通，支持小批量试单，欢迎新客户先试样品。", "faq_q6": "如何联系你们？", "faq_a6": "通过 WhatsApp、微信或企业微信客服联系，也可在询价单填写需求，销售会尽快回复。"
    },
    en: {
      rfq: "RFQ list", nav_products: "Products", nav_categories: "Categories", nav_about: "About us", nav_downloads: "Resources", nav_contact: "Contact", quote_now: "Enquire",
      rfq_page_title: "My RFQ list", rfq_page_desc: "Select products and quantities, then send to our sales team for a quote. No online payment — enquiry only.", qty: "Qty",
      hero_eyebrow: "Sourced in China · Delivered in Mozambique & East Africa",
      hero_title_a: "Jinto Group", hero_title_b: "Your sourcing", hero_title_c: " partner in China",
      hero_desc: "We bridge quality Chinese supply with Mozambique and neighbouring markets. Smartphones, computers, printers, office supplies, PPE and more — wholesale sourcing for companies, distributors and trade buyers.",
      hero_btn1: "Browse products", hero_btn2: "Chat on WhatsApp", hero_btn3: "Chat on WeChat",
      hero_note: "Showcase site only — no online quotation or payment. Availability, lead time and deals are discussed one-to-one on WhatsApp / WeChat.",
      hero_card_title: "Why Jinto Group",
      stat_categories: "Categories", stat_products: "Products listed", stat_lead: "Sourcing cycle", stat_shipping: "Shipping",
      stat_lead_short: "3–6 wks", stat_shipping_short: "Maputo",
      shipping_val: "Air / sea freight · charged at cost",
      logistics_title: "Delivery & lead time", logistics_desc: "After sourcing, QC and consolidation in China, we ship by air or sea to overseas destinations, with freight charged at actual cost. Invoice, packing list and customs documents are provided. Lead time is confirmed in writing.",
      logistics_badge: "Air / sea freight · charged at cost · lead time in writing", logistics_inline: "Shipped by air or sea from China with freight at actual cost and full documents; lead time confirmed in writing.",
      why_eyebrow: "Simple and direct", why_title: "How we work",
      why_desc: "Pick a product, get in touch and close the deal in private chat. No cart, no hassle.",
      step1_t: "1. Browse the catalogue", step1_d: "Explore categories and specs; note the models you like.",
      step2_t: "2. Add WhatsApp / WeChat", step2_d: "Tap the enquiry button or scan the QR — product details are filled in for you.",
      step3_t: "3. Talk & close privately", step3_d: "Confirm availability, lead time, payment and shipping one-to-one.",
      cat_title: "Categories", cat_subtitle: "Everything you need from one supplier", view_all: "View all products",
      feat_title: "Category highlights", feat_subtitle: "Selected for wholesale buyers",
      cta_title: "Need a quote or a sample?", cta_desc: "Send us your list and quantities. Talk to us one-to-one on WhatsApp / WeChat.", cta_btn: "Chat on WhatsApp", cta_btn2: "Chat on WeChat",
      footer_tag: "Wholesale supply for Mozambique and East Africa. Consolidated in China, shipped by air or sea worldwide.",
      footer_menu: "Navigation", footer_contact: "Contact", footer_rights: "All rights reserved.", footer_country: "Mozambique", footer_disclaimer: "Independent sourcing agent, not an authorized dealer of any brand. All trademarks belong to their respective owners; brand names are used for product identification only.",
      footer_wechat: "WeChat", footer_whatsapp: "WhatsApp",
      products_eyebrow: "Catalogue", products_title: "All products", products_desc: "Products by category — check specs and MOQ on WhatsApp / WeChat.",
      filter_all: "All", search_placeholder: "Search product, brand or model…",
      result_prefix: "products found", load_more: "Load more", moq: "MOQ", pieces: "pcs", per_piece: "/pc", unit: "pc", condition_new: "Brand new", condition_label: "Condition",
      inquire: "Enquire", view_details: "View details", price_on_request: "Enquire",
      back: "Back to products", specs: "Specifications", certifications: "Certifications",
      inquire_title: "Check availability", inquire_btn: "Ask on WhatsApp", inquire_btn2: "Ask on WeChat",
      lead_time: "Lead time", pack: "Packing", brand: "Brand", related: "Related products",
      about_eyebrow: "About us", about_title: "Jinto Group",
      about_desc: "Connecting quality Chinese supply chains with Mozambique and neighbouring markets — one-stop wholesale sourcing for companies, distributors and trade buyers.",
      about_p1: "Jinto Group focuses on African markets, serving corporate clients in Mozambique, Zambia, Tanzania and South Africa. We work directly with factories and first-tier sources in China for supplier selection, quality control and delivery support.",
      about_p2: "We inspect and compare sources on site with photo records, and check every batch before shipment. Quotations are prepared by model and quantity — one order, one quote.",
      about_p3: "This site is a showcase. We do not quote or sell online — availability, lead time, payment and shipping are confirmed one-to-one on WhatsApp or WeChat.",
      about_p4: "We focus on wholesale, serving companies, distributors and trade buyers with MOQ-based assembly. Send us your list for a one-to-one quote in private chat.",
      wholesale_title: "Wholesale supply · MOQ applies", wholesale_desc: "For companies, distributors and trade buyers. Mixed containers by MOQ — meet the minimum and buy wholesale.",
      strength_title: "Our strengths", strength_sub: "Why clients choose Jinto",
      st1_t: "One-stop, multi-category", st1_d: "10 categories and 2,000+ products to cover varied needs in one order.",
      st2_t: "Direct from China", st2_d: "Working with factories and consolidation warehouses — quality and supply controlled at source.",
      st3_t: "Consolidation in China", st3_d: "One-stop consolidation, shipped by air or sea worldwide with freight at actual cost.",
      st4_t: "One-to-one private chat", st4_d: "Dedicated WhatsApp / WeChat support for fast quotes, lead times and after-sales.",
      company_profile_title: "Company information", company_profile_sub: "Sourced from the company profile; some fields pending",
      cp_founded: "Founded", cp_scale: "Team size", cp_warehouse: "Warehouse", cp_markets: "Markets", cp_strength: "Core strength", cp_payment: "Payment", cp_terms: "MOQ & trial orders",
      downloads_eyebrow: "Resources", downloads_title: "Downloads", downloads_desc: "Catalogues and enquiry templates to help you organise your request.",
      dl_catalog_zh: "Product catalogue — 中文", dl_catalog_en: "Product catalogue — English", dl_catalog_pt: "Catálogo de produtos — Português",
      dl_catalog_d: "Print-ready PDF catalogue by category (no prices)",
      dl_quote_zh: "Quotation request — 中文", dl_quote_en: "Quotation request — EN", dl_quote_pt: "Pedido de cotação — PT",
      dl_quote_d: "Fill it in and send via WhatsApp or WeChat for a quote.",
      dl_open: "Open", dl_print: "Print / save as PDF",
      contact_eyebrow: "Contact", contact_title: "Talk to our sales team", contact_desc: "The fastest way to get a quote is WhatsApp or WeChat — one-to-one.",
      contact_wa_title: "WhatsApp", contact_wa_desc: "Tap to open a chat with your product details filled in.", contact_wa_btn: "Open WhatsApp",
      contact_wx_title: "WeChat", contact_wx_desc: "Scan the QR or search our WeChat ID to chat anytime.", contact_wx_btn: "Copy WeChat ID",
      contact_wx_id: "WeChat ID", contact_wx_scan: "WeChat QR code", contact_wx_scan_hint: "Scan to add on WeChat",
      contact_live_title: "WeCom support", contact_live_desc: "Open a live chat in your browser or in WeCom.",
      contact_live_hint: "Live response during business hours", contact_live_value: "Web chat · live response", contact_live_btn: "Open WeCom support",
      contact_form_title: "Or send your request details",
      field_name: "Name", field_company: "Company", field_country: "Country", field_whatsapp: "WhatsApp / phone",
      field_interest: "Product of interest", field_qty: "Estimated quantity", field_msg: "Message (optional)",
      send_btn: "Send via WhatsApp", form_note: "Submitting opens WhatsApp with your details filled in.",
      catalog_title: "Product catalogue", catalog_sub: "Products by category · Check specs and MOQ on WhatsApp / WeChat",
      print_hint: "Use Ctrl+P (or Cmd+P) to save as PDF.", not_found: "Product not found.",
      terms_title: "Terms of Use", privacy_title: "Privacy Policy",
      address_text: "Paul Gao · Sourcing, inspection & delivery support in China",
      quote_title_zh: "询价单", quote_title_en: "Quotation request", quote_title_pt: "Pedido de cotação",
      q_name: "Name", q_company: "Company", q_country: "Country · WhatsApp", q_sku: "Model", q_product: "Product", q_qty: "Qty", q_notes: "Notes", price_note: "Price, lead time and payment terms are discussed one-to-one on WhatsApp / WeChat.",
      "faq_title": "FAQ", "faq_sub": "Common questions about products, enquiries, logistics and payment", "faq_q1": "What products do you offer?", "faq_a1": "Smartphones, computers & laptops, printers & consumables, office supplies, PPE, audio, medical equipment and more across 10 categories — one-stop sourcing for businesses and distributors.", "faq_q2": "How do I enquire and order?", "faq_a2": "Browse the catalog, note the models, then chat one-to-one on WhatsApp or WeChat. Sales quote by model, confirm lead time and payment, then arrange sourcing and shipping.", "faq_q3": "What are the shipping and lead times?", "faq_a3": "All goods are sourced in China and consolidated in Shenzhen before shipping. Cross-border sourcing and customs clearance take time — delivery is usually 3–6 weeks. Plan inventory in advance.", "faq_q4": "What are the payment terms?", "faq_a4": "Small orders paid in full; larger orders use deposit plus balance, negotiable. Confirmed in writing.", "faq_q5": "Is there a minimum order quantity?", "faq_a5": "MOQ by carton varies by category; small trial orders are welcome — new customers are encouraged to test with samples first.", "faq_q6": "How do I contact you?", "faq_a6": "Reach us via WhatsApp, WeChat or WeCom, or submit an RFQ form and our sales team will respond promptly."
    },
    pt: {
      rfq: "Pedido de cotação", nav_products: "Produtos", nav_categories: "Categorias", nav_about: "Sobre nós", nav_downloads: "Documentos", nav_contact: "Contacto", quote_now: "Consultar",
      rfq_page_title: "O meu pedido", rfq_page_desc: "Escolha produtos e quantidades e envie à nossa equipa para cotação. Sem pagamento online — apenas consulta.", qty: "Qtd.",
      hero_eyebrow: "Comprado na China · Entregue em Moçambique e África Oriental",
      hero_title_a: "Jinto Group", hero_title_b: "O seu parceiro de", hero_title_c: " sourcing na China",
      hero_desc: "Ligamos o fornecimento chinês de qualidade a Moçambique e países vizinhos. Smartphones, computadores, impressoras, artigos de escritório, EPI e muito mais — fornecimento por atacado para empresas, distribuidores e compradores grossistas.",
      hero_btn1: "Ver produtos", hero_btn2: "Falar no WhatsApp", hero_btn3: "Falar no WeChat",
      hero_note: "Site apenas de apresentação, sem cotação ou pagamento online. Disponibilidade, prazo e negócio são tratados individualmente no WhatsApp / WeChat.",
      hero_card_title: "Porquê a Jinto Group",
      stat_categories: "Categorias", stat_products: "Produtos em catálogo", stat_lead: "Prazo de sourcing", stat_shipping: "Envio",
      stat_lead_short: "3–6 sem.", stat_shipping_short: "Maputo",
      shipping_val: "Frete aéreo / marítimo · a custo real",
      logistics_title: "Entrega e prazo", logistics_desc: "Após aquisição, QC e consolidação na China, enviamos por via aérea ou marítima para o exterior, com frete a custo real. Fatura, lista de embalagem e documentos aduaneiros incluídos. O prazo é confirmado por escrito.",
      logistics_badge: "Frete aéreo / marítimo · a custo real · prazo por escrito", logistics_inline: "Enviado da China por via aérea ou marítima, frete a custo real e documentos completos; prazo confirmado por escrito.",
      why_eyebrow: "Simples e direto", why_title: "Como trabalhamos",
      why_desc: "Escolha o produto, contacte-nos e feche o negócio em chat privado. Sem carrinho.",
      step1_t: "1. Explore o catálogo", step1_d: "Consulte categorias e especificações; anote os modelos que lhe interessam.",
      step2_t: "2. Adicione WhatsApp / WeChat", step2_d: "Toque no botão ou leia o QR — os dados do produto são preenchidos automaticamente.",
      step3_t: "3. Negocie em privado", step3_d: "Confirme disponibilidade, prazo, pagamento e envio individualmente.",
      cat_title: "Categorias", cat_subtitle: "Tudo o que precisa num único fornecedor", view_all: "Ver todos os produtos",
      feat_title: "Destaques por categoria", feat_subtitle: "Seleção para compradores grossistas",
      cta_title: "Precisa de cotação ou amostra?", cta_desc: "Envie a sua lista e quantidades. Fale connosco individualmente no WhatsApp / WeChat.", cta_btn: "Falar no WhatsApp", cta_btn2: "Falar no WeChat",
      footer_tag: "Fornecimento por atacado para Moçambique e África Oriental. Consolidação na China, envio aéreo ou marítimo.",
      footer_menu: "Navegação", footer_contact: "Contacto", footer_rights: "Todos os direitos reservados.", footer_country: "Moçambique", footer_disclaimer: "Agente de compras independente, não revendedor autorizado de nenhuma marca. Todas as marcas pertencem aos respetivos titulares; os nomes de marca são usados apenas para identificação do produto.",
      footer_wechat: "WeChat", footer_whatsapp: "WhatsApp",
      products_eyebrow: "Catálogo", products_title: "Todos os produtos", products_desc: "Produtos por categoria — consulte especificações e MOQ no WhatsApp / WeChat.",
      filter_all: "Todos", search_placeholder: "Pesquisar produto, marca ou modelo…",
      result_prefix: "produtos encontrados", load_more: "Carregar mais", moq: "MOQ", pieces: "unid.", per_piece: "/unid.", unit: "unid.", condition_new: "Novo", condition_label: "Estado",
      inquire: "Consultar", view_details: "Ver detalhes", price_on_request: "Consultar",
      back: "Voltar aos produtos", specs: "Especificações", certifications: "Certificações",
      inquire_title: "Consultar disponibilidade", inquire_btn: "Consultar no WhatsApp", inquire_btn2: "Consultar no WeChat",
      lead_time: "Prazo", pack: "Embalagem", brand: "Marca", related: "Produtos relacionados",
      about_eyebrow: "Sobre nós", about_title: "Jinto Group",
      about_desc: "Ligamos cadeias de abastecimento chinesas de qualidade a Moçambique e países vizinhos — sourcing por atacado para empresas, distribuidores e compradores grossistas.",
      about_p1: "A Jinto Group foca-se nos mercados africanos, servindo clientes empresariais em Moçambique, Zâmbia, Tanzânia e África do Sul. Trabalhamos diretamente com fábricas e fontes de primeiro nível na China para seleção de fornecedores, controlo de qualidade e entrega.",
      about_p2: "Verificamos e comparamos fornecedores no local com registo fotográfico, e controlamos cada lote antes do envio. As cotações são preparadas por modelo e quantidade — uma encomenda, uma proposta.",
      about_p3: "Este site é uma montra. Não fazemos cotação nem venda online — disponibilidade, prazo, pagamento e envio são confirmados individualmente no WhatsApp ou WeChat.",
      about_p4: "Focamo-nos no atacado, servindo empresas, distribuidores e compradores grossistas com pedidos por MOQ. Envie a sua lista para uma cotação individual em chat privado.",
      wholesale_title: "Fornecimento por atacado · MOQ aplicável", wholesale_desc: "Para empresas, distribuidores e compradores grossistas. Pedidos mistos por MOQ — atinja o mínimo e compre por atacado.",
      strength_title: "As nossas vantagens", strength_sub: "Porquê escolher a Jinto",
      st1_t: "Um só lugar, várias categorias", st1_d: "10 categorias e mais de 2.000 produtos para cobrir várias necessidades numa encomenda.",
      st2_t: "Direto da China", st2_d: "Fábricas e armazéns de consolidação — qualidade e abastecimento controlados na origem.",
      st3_t: "Consolidação na China", st3_d: "Consolidação num só ponto, envio aéreo ou marítimo para o exterior, frete a custo real.",
      st4_t: "Atendimento privado", st4_d: "Suporte dedicado no WhatsApp / WeChat para cotações, prazos e pós-venda rápidos.",
      company_profile_title: "Dados da empresa", company_profile_sub: "Dados do perfil da empresa; alguns campos por preencher",
      cp_founded: "Fundação", cp_scale: "Equipa", cp_warehouse: "Armazém", cp_markets: "Mercados", cp_strength: "Vantagem principal", cp_payment: "Pagamento", cp_terms: "MOQ e encomendas de teste",
      downloads_eyebrow: "Documentos", downloads_title: "Ficheiros para descarregar", downloads_desc: "Catálogos e modelos para facilitar a sua consulta.",
      dl_catalog_zh: "Catálogo de produtos — 中文", dl_catalog_en: "Product catalogue — English", dl_catalog_pt: "Catálogo de produtos — Português",
      dl_catalog_d: "Catálogo para impressão em PDF por categoria (sem preços)",
      dl_quote_zh: "Pedido de cotação — 中文", dl_quote_en: "Quotation request — EN", dl_quote_pt: "Pedido de cotação — PT",
      dl_quote_d: "Preencha e envie pelo WhatsApp ou WeChat para receber uma proposta.",
      dl_open: "Abrir", dl_print: "Imprimir / guardar PDF",
      contact_eyebrow: "Contacto", contact_title: "Fale com a nossa equipa", contact_desc: "A forma mais rápida de obter uma cotação é o WhatsApp ou WeChat — atendimento individual.",
      contact_wa_title: "WhatsApp", contact_wa_desc: "Toque para abrir a conversa com os dados do produto preenchidos.", contact_wa_btn: "Abrir WhatsApp",
      contact_wx_title: "WeChat", contact_wx_desc: "Leia o QR ou procure o nosso ID para falar a qualquer momento.", contact_wx_btn: "Copiar ID WeChat",
      contact_wx_id: "ID WeChat", contact_wx_scan: "QR do WeChat", contact_wx_scan_hint: "Leia para adicionar no WeChat",
      contact_live_title: "Atendimento WeCom", contact_live_desc: "Abra um chat no navegador ou no WeCom.",
      contact_live_hint: "Resposta em tempo real no horário comercial", contact_live_value: "Chat web · resposta em direto", contact_live_btn: "Abrir atendimento WeCom",
      contact_form_title: "Ou envie os dados do seu pedido",
      field_name: "Nome", field_company: "Empresa", field_country: "País", field_whatsapp: "WhatsApp / telefone",
      field_interest: "Produto de interesse", field_qty: "Quantidade estimada", field_msg: "Mensagem (opcional)",
      send_btn: "Enviar via WhatsApp", form_note: "Ao enviar, abre-se o WhatsApp com os seus dados preenchidos.",
      catalog_title: "Catálogo de produtos", catalog_sub: "Produtos por categoria · Consulte especificações e MOQ no WhatsApp / WeChat",
      print_hint: "Use Ctrl+P (ou Cmd+P) para guardar como PDF.", not_found: "Produto não encontrado.",
      terms_title: "Termos de Uso", privacy_title: "Política de Privacidade",
      address_text: "Paul Gao · Sourcing, inspeção e entrega na China",
      quote_title_zh: "询价单", quote_title_en: "Quotation request", quote_title_pt: "Pedido de cotação",
      q_name: "Nome", q_company: "Empresa", q_country: "País · WhatsApp", q_sku: "Modelo", q_product: "Produto", q_qty: "Qtd.", q_notes: "Observações", price_note: "Preço, prazo e condições de pagamento são tratados individualmente no WhatsApp / WeChat.",
      "faq_title": "Perguntas frequentes", "faq_sub": "Perguntas comuns sobre produtos, consultas, logística e pagamento", "faq_q1": "Que produtos oferecem?", "faq_a1": "Telemóveis, computadores e portáteis, impressoras e consumíveis, material de escritório, EPI, áudio, equipamento médico e mais, em 10 categorias — fornecimento completo para empresas e distribuidores.", "faq_q2": "Como consulto e encomendo?", "faq_a2": "Navegue pelo catálogo, anote os modelos e fale individualmente no WhatsApp ou WeChat. As vendas cotam por modelo, confirmam prazo e pagamento, e tratam da compra e envio.", "faq_q3": "Quais são os prazos de envio?", "faq_a3": "Todas as mercadorias são compradas na China e consolidadas em Shenzhen antes do envio. Compra e desalfandegamento demoram — a entrega leva normalmente 3–6 semanas. Planeie o stock com antecedência.", "faq_q4": "Quais são as condições de pagamento?", "faq_a4": "Encomendas pequenas pagas à vista; encomendas maiores usam sinal e saldo, negociável. Confirmado por escrito.", "faq_q5": "Há quantidade mínima?", "faq_a5": "O MOQ por caixa varia por categoria; aceitamos pequenas encomendas de teste — os novos clientes podem começar com amostras.", "faq_q6": "Como vos contacto?", "faq_a6": "Contacte-nos via WhatsApp, WeChat ou WeCom, ou envie o formulário de cotação e a nossa equipa responderá rapidamente."
    }
  };

  var data = window.SITE_DATA;
  var site = data.site;
  var LANGS = ["zh", "en", "pt"];
  var LANG_LABEL = { zh: "中", en: "EN", pt: "PT" };
  var LANG_FULL = { zh: "中文", en: "English", pt: "Português" };
  var params = new URLSearchParams(location.search);
  // 支持分享链接直达指定语言：?lang=zh / en / pt（优先级高于浏览器记忆，并同步写入记忆）
  var urlLang = params.get("lang");
  var lang = "zh";
  if (LANGS.indexOf(urlLang) !== -1) {
    lang = urlLang;
    try { localStorage.setItem("jinto-lang", lang); } catch (e) {}
  } else {
    try { lang = localStorage.getItem("jinto-lang") || "zh"; } catch (e) {}
  }
  if (LANGS.indexOf(lang) === -1) lang = "zh";

  function t(key) { return (I18N[lang] && I18N[lang][key]) || I18N.en[key] || key; }
  function val(field) { return field && field[lang] ? field[lang] : (field && field.en ? field.en : ""); }
  function waLink(text) { return "https://wa.me/" + site.whatsapp + "?text=" + encodeURIComponent(text); }

  function applyI18n() {
    document.documentElement.lang = lang === "zh" ? "zh-CN" : lang;
    document.title = (document.title.split(" — ")[0]) + " — Jinto Group";
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      var badge = el.querySelector("[data-rfq-badge]");
      if (badge) {
        // 含角标的元素只改文本节点，避免角标被清空
        if (el.firstChild && el.firstChild.nodeType === 3) el.firstChild.nodeValue = t(key);
        else el.insertBefore(document.createTextNode(t(key)), el.firstChild);
      } else {
        el.textContent = t(key);
      }
    });
    document.querySelectorAll("[data-i18n-ph]").forEach(function (el) {
      el.placeholder = t(el.getAttribute("data-i18n-ph"));
    });
    document.querySelectorAll(".lang-switch").forEach(function (wrap) {
      wrap.innerHTML = LANGS.map(function (l) {
        return '<button type="button" data-lang="' + l + '" class="lang-opt' + (l === lang ? " active" : "") + '" title="' + LANG_FULL[l] + '">' + LANG_LABEL[l] + '</button>';
      }).join("");
    });
    injectFaqJsonLd();
  }

  function injectFaqJsonLd() {
    // FAQPage 结构化数据：利于 AI/大模型（GEO）与搜索引擎富媒体结果引用常见问题
    try {
      var qas = [];
      for (var i = 1; i <= 6; i++) {
        var q = t("faq_q" + i), a = t("faq_a" + i);
        if (q && q.indexOf("faq_q") === -1) qas.push({ "@type": "Question", "name": q, "acceptedAnswer": { "@type": "Answer", "text": a } });
      }
      if (!qas.length) return;
      var old = document.getElementById("faq-jsonld");
      if (old) old.remove();
      var ld = { "@context": "https://schema.org", "@type": "FAQPage", "mainEntity": qas };
      var s = document.createElement("script");
      s.type = "application/ld+json";
      s.id = "faq-jsonld";
      s.textContent = JSON.stringify(ld);
      document.head.appendChild(s);
    } catch (e) {}
  }

  function setLang(next) {
    if (LANGS.indexOf(next) === -1) return;
    lang = next;
    localStorage.setItem("jinto-lang", lang);
    // 若链接自带 ?lang=，切换语言时同步 URL，避免刷新后被参数拉回旧语言
    try {
      if (params.has("lang")) {
        var u = new URL(location.href);
        u.searchParams.set("lang", lang);
        history.replaceState(null, "", u.toString());
      }
    } catch (e) {}
    applyI18n();
    if (document.getElementById("category-grid")) renderCategories();
    if (document.getElementById("featured-grid")) renderFeatured();
    if (document.getElementById("hero-showcase")) renderHeroShowcase();
    if (document.getElementById("product-grid")) renderProductGrid();
    if (document.getElementById("detail-root")) renderDetail();
    if (document.getElementById("catalog-grid")) renderCatalog();
    if (document.getElementById("download-list-wrap")) renderDownloads();
    if (document.getElementById("company-profile")) renderCompanyProfile();
    if (window.RFQ && window.RFQ.rerender) window.RFQ.rerender();
  }

  function inquiryText(p) {
    var name = val(p.name);
    if (lang === "zh") return "您好！我对 " + name + "（型号 " + p.sku + "）感兴趣。请提供报价、交期与付款方式。谢谢！";
    if (lang === "pt") return "Olá! Tenho interesse em " + name + " (" + p.sku + "). Por favor enviem cotação, prazo e condições de pagamento. Obrigado!";
    return "Hello! I am interested in " + name + " (" + p.sku + "). Please send quotation, lead time and payment terms. Thank you!";
  }

  function productVisual(p) {
    var badge = p.badge ? '<span class="product-badge">' + val(p.badge) + '</span>' : "";
    var img = p.image
      ? '<img src="' + window.withShare(p.image) + '" alt="' + val(p.name).replace(/"/g, "&quot;") + '" loading="lazy">'
      : window.icon(p.icon || catIcon(p.category));
    return badge + img;
  }

  // 品牌名（三语），供应商名已清空时返回空字符串，前端据此跳过空标签
  function brandText(p) { return lang === "zh" ? (p.brand || "") : (lang === "pt" ? (p.brandPt || "") : (p.brandEn || "")); }

  function productCard(p) {
    return '<article class="product-card">' +
      '<div class="product-visual" data-detail-sku="' + p.sku + '">' + productVisual(p) + '</div>' +
      '<div class="product-body">' +
        (brandText(p) ? '<div class="product-brand">' + brandText(p) + '</div>' : '') +
        '<div class="product-name" data-detail-sku="' + p.sku + '">' + val(p.name) + '</div>' +
        '<div class="product-sku">' + p.sku + '</div>' +
        '<div class="product-meta">' + t("condition_new") + ' · ' + val({ zh: "中国集货", en: "From China", pt: "Da China" }) + '</div>' +
        '<div class="rfq-add-row"><input type="number" min="1" value="1" class="rfq-qty" data-qty-for="' + p.sku + '" aria-label="' + t("qty") + '">' +
        '<button type="button" class="btn btn-rfq btn-sm" data-add-rfq="' + p.sku + '">' + (window.RFQ ? window.RFQ.t("add_to_rfq") : "加入询价单") + '</button></div>' +
        '<a class="btn btn-whatsapp btn-sm btn-block" target="_blank" rel="noopener" href="' + waLink(inquiryText(p)) + '">' + window.icon("chat") + ' ' + t("inquire") + '</a>' +
        '<a class="btn btn-outline btn-sm btn-block" href="product?sku=' + encodeURIComponent(p.sku) + '">' + t("view_details") + '</a>' +
      '</div></article>';
  }

  function catIcon(id) {
    var c = data.categories.filter(function (x) { return x.id === id; })[0];
    return c ? c.icon : "box";
  }

  function categoryCard(c) {
    var count = data.products.filter(function (p) { return p.category === c.id; }).length;
    return '<a class="category-card" href="products?cat=' + c.id + '">' +
      '<div class="category-icon">' + window.icon(c.icon) + '</div>' +
      '<div><h3>' + val(c.name) + '</h3><p>' + val(c.desc) + ' · ' + count + '</p></div></a>';
  }

  function renderCategories() {
    document.getElementById("category-grid").innerHTML = data.categories.map(categoryCard).join("");
  }

  // 首页展示黑名单：这些 sku 的图不适合做主视觉（耗材/配件/供应商广告图等），hero 与精选取样时都跳过
  var HERO_BLOCKLIST = ["S03-R0006"]; // 爱普生 LQ-82KF：图是色带架耗材，观感差，改用同品类好看的整机
  // 品类首选 sku：该品类在首页优先展示指定款（比 badge 更优先）
  var HERO_PREFERRED = { "printing": "S03-R0009" }; // 爱普生 L4366/L4368：白色墨仓整机，图好看现代

  function renderFeatured() {
    // 按品类分散取样：每个品类挑「主营(badge)优先」的几款好产品，覆盖全品类；跳过黑名单
    var grid = document.getElementById("featured-grid");
    if (!grid) return;
    var byCat = {};
    data.products.forEach(function (p) {
      if (HERO_BLOCKLIST.indexOf(p.sku) !== -1) return;
      (byCat[p.category] = byCat[p.category] || []).push(p);
    });
    var picks = [];
    Object.keys(byCat).forEach(function (cat) {
      var list = byCat[cat];
      // 品类首选 sku 优先 → 该品类里有 badge 的（主营精选）优先，其次按顺序取
      var preferred = HERO_PREFERRED[cat];
      var chosen = [];
      if (preferred) {
        list.forEach(function (p) { if (p.sku === preferred) chosen.push(p); });
      }
      var starred = list.filter(function (p) { return p.badge && p.sku !== preferred; });
      var rest = list.filter(function (p) { return !p.badge && p.sku !== preferred; });
      chosen = chosen.concat(starred).concat(rest).slice(0, 2); // 每品类最多 2 款
      picks = picks.concat(chosen);
    });
    if (picks.length < 8) picks = picks.concat(data.products.filter(function (p) { return HERO_BLOCKLIST.indexOf(p.sku) === -1; })).slice(0, 8);
    grid.innerHTML = picks.slice(0, 12).map(productCard).join("");
  }

  // ==================== 首页 Hero · 左竖轴产品列表 + 右大图联动 ====================
  function renderHeroShowcase() {
    var el = document.getElementById("hero-showcase");
    if (!el) return;
    var featured = data.products.filter(function (p) { return p.badge && HERO_BLOCKLIST.indexOf(p.sku) === -1; });
    var others = data.products.filter(function (p) { return !p.badge && HERO_BLOCKLIST.indexOf(p.sku) === -1; });
    // 品类分散取样：先保证每个品类都有代表，再补足数量
    var byCat = {}, catOrder = [];
    data.products.forEach(function (p) {
      if (HERO_BLOCKLIST.indexOf(p.sku) !== -1) return;
      if (!byCat[p.category]) { byCat[p.category] = []; catOrder.push(p.category); }
      byCat[p.category].push(p);
    });
    var picks = [], seen = {};
    function pickFrom(arr) {
      for (var i = 0; i < arr.length && picks.length < 8; i++) {
        var p = arr[i];
        if (seen[p.sku]) continue;
        seen[p.sku] = 1;
        picks.push(p);
      }
    }
    // 第一轮：每个品类各挑 1 款（品类首选 sku 优先 → badge 优先 → 第一个，跳过黑名单）
    catOrder.forEach(function (cat) {
      if (picks.length >= 8) return;
      var list = byCat[cat];
      var preferred = HERO_PREFERRED[cat];
      var chosen = null;
      if (preferred) {
        for (var k = 0; k < list.length; k++) if (list[k].sku === preferred) { chosen = list[k]; break; }
      }
      if (!chosen) {
        var starred = list.filter(function (p) { return p.badge; });
        chosen = (starred.length ? starred[0] : list[0]);
      }
      if (chosen && !seen[chosen.sku]) { seen[chosen.sku] = 1; picks.push(chosen); }
    });
    // 第二轮：补足到 8 款（继续按品类轮转，覆盖更全）
    pickFrom(featured); pickFrom(others);
    if (picks.length < 3) picks = data.products.filter(function (p) { return HERO_BLOCKLIST.indexOf(p.sku) === -1; }).slice(0, 8);
    if (!picks.length) return;

    // 右侧大图（默认第一张）
    var panels = picks.map(function (p, i) {
      var img = p.image
        ? '<img src="' + window.withShare(p.image) + '" alt="' + val(p.name).replace(/"/g, "&quot;") + '" loading="' + (i === 0 ? "eager" : "lazy") + '">'
        : (window.icon ? window.icon("box") : "");
      var badge = p.badge ? '<span class="hero-discount">' + val(p.badge) + '</span>' : "";
      return '<a class="hero-panel' + (i === 0 ? " active" : "") + '" data-panel="' + i + '" ' +
        'href="' + window.withShare("product?sku=" + encodeURIComponent(p.sku)) + '">' +
        '<div class="hero-panel-img">' + img + badge + '</div>' +
        '<div class="hero-panel-caption"><div class="hero-slide-name">' + val(p.name) + '</div>' +
        (brandText(p) ? '<div class="hero-slide-brand">' + brandText(p) + '</div>' : '') + '</div>' +
        '</a>';
    }).join("");

    // 左侧竖轴产品列表
    var list = picks.map(function (p, i) {
      var thumb = p.image
        ? '<img src="' + window.withShare(p.image) + '" alt="" loading="lazy">'
        : (window.icon ? window.icon("box") : "");
      return '<a class="hero-list-item' + (i === 0 ? " active" : "") + '" data-index="' + i + '" ' +
        'href="' + window.withShare("product?sku=" + encodeURIComponent(p.sku)) + '">' +
        '<span class="hero-list-thumb">' + thumb + '</span>' +
        '<span class="hero-list-info"><span class="hero-list-name">' + val(p.name) + '</span>' +
        (brandText(p) ? '<span class="hero-list-brand">' + brandText(p) + '</span>' : '') + '</span>' +
        '</a>';
    }).join("");

    el.innerHTML =
      '<div class="hero-showcase-grid">' +
        '<div class="hero-list">' + list + '</div>' +
        '<div class="hero-panels">' + panels + '</div>' +
      '</div>';

    startHeroShowcase(el, picks.length);
  }

  // 左侧列表 ↔ 右侧大图 联动控制器（hover 切换）
  function startHeroShowcase(root, total) {
    if (!total || total < 2) return;
    var idx = 0;
    var items = root.querySelectorAll(".hero-list-item");
    var panels = root.querySelectorAll(".hero-panel");
    function go(n) {
      idx = n;
      items.forEach(function (it, i) { it.classList.toggle("active", i === idx); });
      panels.forEach(function (pn, i) { pn.classList.toggle("active", i === idx); });
    }
    items.forEach(function (it, i) {
      it.addEventListener("mouseenter", function () { go(i); });
    });
  }

  var PAGE_SIZE = 48;
  var shownCount = PAGE_SIZE;
  var currentList = [];

  function renderProductGrid(reset) {
    var grid = document.getElementById("product-grid");
    if (!grid) return;
    if (reset) shownCount = PAGE_SIZE;
    var cat = params.get("cat");
    var query = (document.getElementById("search-input") || {}).value || "";
    query = query.trim().toLowerCase();
    currentList = data.products.filter(function (p) {
      var matchCat = !cat || p.category === cat;
      var hay = (p.sku + " " + p.brand + " " + p.brandEn + " " + p.brandPt + " " +
        val(p.name) + " " + val(p.specs).join(" ") + " " + (p.model || "")).toLowerCase();
      return matchCat && (!query || hay.indexOf(query) !== -1);
    });
    var shown = currentList.slice(0, shownCount);
    grid.innerHTML = shown.map(productCard).join("");
    var count = document.getElementById("result-count");
    if (count) count.textContent = currentList.length + " " + t("result_prefix") +
      (shownCount < currentList.length ? " · " + shown.length + " / " + currentList.length : "");
    var more = document.getElementById("load-more");
    if (more) {
      more.style.display = shownCount < currentList.length ? "block" : "none";
      more.textContent = t("load_more") + " (" + Math.min(PAGE_SIZE, currentList.length - shownCount) + ")";
    }
    document.querySelectorAll(".filter-btn").forEach(function (btn) {
      btn.classList.toggle("active", btn.getAttribute("data-cat") === (cat || ""));
    });
  }

  function initFilters() {
    var wrap = document.getElementById("filters");
    if (!wrap) return;
    var all = '<button class="filter-btn' + (params.get("cat") ? "" : " active") + '" data-cat="">' + t("filter_all") + '</button>';
    var rest = data.categories.map(function (c) {
      return '<button class="filter-btn' + (params.get("cat") === c.id ? " active" : "") + '" data-cat="' + c.id + '">' + val(c.name) + '</button>';
    }).join("");
    wrap.innerHTML = all + rest;
    wrap.addEventListener("click", function (e) {
      var btn = e.target.closest(".filter-btn");
      if (!btn) return;
      var cat = btn.getAttribute("data-cat");
      location.href = window.withShare(cat ? "products?cat=" + encodeURIComponent(cat) : "products");
    });
    var input = document.getElementById("search-input");
    if (input) input.addEventListener("input", function () { renderProductGrid(true); });
    var more = document.getElementById("load-more");
    if (more) more.addEventListener("click", function () { shownCount += PAGE_SIZE; renderProductGrid(false); });
  }

  function renderDetail() {
    var rootEl = document.getElementById("detail-root");
    if (!rootEl) return;
    var sku = params.get("sku");
    var p = data.products.filter(function (x) { return x.sku === sku; })[0];
    if (!p) { rootEl.innerHTML = '<p>' + t("not_found") + '</p>'; return; }
    var related = data.products.filter(function (x) { return x.category === p.category && x.sku !== p.sku; }).slice(0, 4);
    var brandName = brandText(p);
    var wxId = site.wechatDisplay || site.wechat;
    rootEl.innerHTML =
      '<div class="detail-layout"><div>' +
        '<div class="detail-visual">' + productVisual(p) + '</div>' +
      '</div><div>' +
        '<div class="breadcrumb"><a href="products?cat=' + p.category + '">' + t("back") + '</a></div>' +
        (brandName ? '<div class="detail-brand">' + t("brand") + ': ' + brandName + '</div>' : '') +
        '<h1 class="detail-title">' + val(p.name) + '</h1>' +
        '<div class="detail-sku">' + p.sku + '</div>' +
        '<div class="logistics-inline">' + window.icon("clock") + '<span>' + t("logistics_inline") + '</span></div>' +
        '<div class="spec-table"><table><tbody>' +
          '<tr><td>' + t("condition_label") + '</td><td>' + t("condition_new") + '</td></tr>' +
          (brandName ? '<tr><td>' + t("brand") + '</td><td>' + brandName + '</td></tr>' : '') +
          val(p.specs).map(function (s, i) {
            return '<tr><td>' + (i === 0 ? t("specs") : "") + '</td><td>' + s + '</td></tr>';
          }).join("") +
          (p.note ? '<tr><td>' + (lang === "zh" ? "备注" : lang === "pt" ? "Nota" : "Note") + '</td><td>' + p.note + '</td></tr>' : "") +
        '</tbody></table></div>' +
        '<div style="margin-top:22px">' +
          '<h3 style="font-size:14px;font-weight:600;margin:0 0 8px">' + t("inquire_title") + '</h3>' +
          '<div class="rfq-add-row rfq-add-row-detail"><input type="number" min="1" value="1" class="rfq-qty" data-qty-for="' + p.sku + '" aria-label="' + t("qty") + '">' +
          '<button type="button" class="btn btn-rfq btn-block" data-add-rfq="' + p.sku + '">' + (window.RFQ ? window.RFQ.t("add_to_rfq") : "加入询价单") + '</button></div>' +
          '<a class="btn btn-outline btn-block" href="rfq" style="margin-top:8px">' + (window.RFQ ? window.RFQ.t("view_rfq") : "查看询价单") + ' <span data-rfq-badge style="display:none"></span></a>' +
          '<div class="contact-channels" style="margin-top:10px">' +
            '<a class="btn btn-whatsapp btn-block" target="_blank" rel="noopener" href="' + waLink(inquiryText(p)) + '">' + window.icon("chat") + ' ' + t("inquire_btn") + '</a>' +
            '<button type="button" class="btn btn-wechat btn-block" data-copy-wechat="' + wxId + '">' + t("inquire_btn2") + ' · ' + wxId + '</button>' +
          '</div>' +
        '</div>' +
      '</div></div>' +
      (related.length ? '<div style="margin-top:56px"><div class="section-head"><h2>' + t("related") + '</h2></div><div class="product-grid" id="related-grid">' + related.map(productCard).join("") + '</div></div>' : "");
    injectProductJsonLd(p);
  }

  function injectProductJsonLd(p) {
    // 注入 Product 结构化数据（schema.org）；代采模式不公开价格，offers 仅声明可售与币种
    try {
      var bn = brandText(p) || "";
      var url = new URL(location.href);
      var canonical = "https://www.jintogroupafrica.com" + url.pathname.replace(/\/$/, "") + "?sku=" + encodeURIComponent(p.sku);
      var ld = {
        "@context": "https://schema.org",
        "@type": "Product",
        "@id": canonical,
        "sku": p.sku,
        "mpn": p.model || p.sku,
        "name": val(p.name),
        "description": val(p.name) + (val(p.specs).length ? " — " + val(p.specs).join(" / ") : ""),
        "image": new URL(p.image, "https://www.jintogroupafrica.com/").href,
        "category": val(data.categories.filter(function (c) { return c.id === p.category; })[0] ? data.categories.filter(function (c) { return c.id === p.category; })[0].name : {}),
        "offers": {
          "@type": "Offer",
          "url": canonical,
          "availability": "https://schema.org/InStock",
          "priceCurrency": "MZN",
          "priceSpecification": { "@type": "PriceSpecification", "priceCurrency": "MZN" }
        }
      };
      if (bn) ld.brand = { "@type": "Brand", "name": bn };
      var s = document.createElement("script");
      s.type = "application/ld+json";
      s.textContent = JSON.stringify(ld);
      document.head.appendChild(s);
    } catch (e) {}
  }

  function renderCatalog() {
    var grid = document.getElementById("catalog-grid");
    if (!grid) return;
    grid.innerHTML = data.categories.map(function (c) {
      var items = data.products.filter(function (p) { return p.category === c.id; });
      if (!items.length) return "";
      return '<div style="margin-bottom:28px;break-inside:avoid"><h2 style="font-size:18px;font-weight:600;border-bottom:2px solid var(--blue);padding-bottom:6px">' + val(c.name) + '</h2>' +
        '<table class="spec-table"><tbody>' + items.map(function (p) {
          return '<tr><td><strong>' + p.sku + '</strong><br><span style="color:var(--muted)">' + val(p.name) + '</span></td>' +
            '<td style="text-align:right;width:140px;color:var(--muted)">' + t("inquire") + '</td></tr>';
        }).join("") + '</tbody></table></div>';
    }).join("");
  }

  function renderCompanyProfile() {
    var root = document.getElementById("company-profile");
    if (!root) return;
    var c = site.company || {};
    var rows = [
      ["cp_founded", c.founded], ["cp_scale", c.scale], ["cp_warehouse", c.warehouse],
      ["cp_markets", c.markets], ["cp_strength", c.strength],
      ["cp_payment", c.payment], ["cp_terms", c.terms]
    ];
    root.innerHTML = '<div class="company-profile-grid">' + rows.map(function (r) {
      var v = val(r[1]) || (typeof r[1] === "string" ? r[1] : "") || "—";
      return '<div class="company-profile-item"><span class="cp-label">' + t(r[0]) + '</span><span class="cp-value">' + v + '</span></div>';
    }).join("") + '</div>';
  }

  function renderDownloads() {
    var wrap = document.getElementById("download-list-wrap");
    if (!wrap) return;
    wrap.innerHTML =
      downloadItem("PDF", "dl_catalog_zh", "catalog?lang=zh") +
      downloadItem("PDF", "dl_catalog_en", "catalog?lang=en") +
      downloadItem("PDF", "dl_catalog_pt", "catalog?lang=pt") +
      downloadItem("DOC", "dl_quote_zh", "quote-template?lang=zh") +
      downloadItem("DOC", "dl_quote_en", "quote-template?lang=en") +
      downloadItem("DOC", "dl_quote_pt", "quote-template?lang=pt");
  }
  function downloadItem(icon, titleKey, href) {
    return '<div class="download-item"><div class="doc-icon">' + icon + '</div>' +
      '<div><h3>' + t(titleKey) + '</h3><p>' + t("dl_catalog_d") + '</p></div>' +
      '<a href="' + href + '" class="btn btn-outline btn-sm">' + t("dl_open") + '</a></div>';
  }

  function initContactForm() {
    var form = document.getElementById("contact-form");
    if (!form) return;
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var f = new FormData(form);
      var intro = lang === "zh" ? "您好！我想咨询产品供货与采购。" : lang === "pt" ? "Olá! Gostaria de consultar produtos e disponibilidade." : "Hello! I would like to enquire about products and availability.";
      var lines = [intro,
        (lang === "zh" ? "姓名" : lang === "pt" ? "Nome" : "Name") + ": " + f.get("name"),
        (lang === "zh" ? "公司" : lang === "pt" ? "Empresa" : "Company") + ": " + f.get("company"),
        (lang === "zh" ? "国家" : lang === "pt" ? "País" : "Country") + ": " + f.get("country"),
        "WhatsApp: " + f.get("phone"),
        (lang === "zh" ? "产品" : lang === "pt" ? "Produto" : "Product") + ": " + f.get("interest"),
        (lang === "zh" ? "数量" : lang === "pt" ? "Quantidade" : "Quantity") + ": " + f.get("qty"),
        (lang === "zh" ? "留言" : lang === "pt" ? "Mensagem" : "Message") + ": " + (f.get("message") || "-")];
      window.open(waLink(lines.join("\n")), "_blank", "noopener");
    });
  }

  function initHeader() {
    document.querySelectorAll("[data-wa]").forEach(function (el) {
      el.addEventListener("click", function (e) {
        e.preventDefault();
        var text = lang === "zh" ? "您好！我想咨询产品供货与采购。" : lang === "pt" ? "Olá! Gostaria de consultar produtos e disponibilidade." : "Hello! I would like to enquire about products and availability.";
        window.open(waLink(text), "_blank", "noopener");
      });
    });
    // 复制微信号
    document.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-copy-wechat]");
      if (!btn) return;
      var id = btn.getAttribute("data-copy-wechat");
      var done = function () {
        var old = btn.textContent;
        btn.textContent = (lang === "zh" ? "已复制：" : lang === "pt" ? "Copiado: " : "Copied: ") + id;
        setTimeout(function () { btn.textContent = old; }, 1800);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(id).then(done, done);
      } else { done(); }
    });
    document.addEventListener("click", function (e) {
      var btn = e.target.closest(".lang-opt");
      if (btn) { setLang(btn.getAttribute("data-lang")); return; }
    });
    var mobile = document.getElementById("mobile-toggle");
    if (mobile) mobile.addEventListener("click", function () {
      document.getElementById("nav").classList.toggle("open");
    });
    document.querySelectorAll(".nav a").forEach(function (a) {
      var path = a.getAttribute("href");
      if (path && path === location.pathname.split("/").pop()) a.classList.add("active");
    });
    document.querySelectorAll("[data-site-whatsapp]").forEach(function (el) { el.textContent = site.whatsappDisplay; });
    document.querySelectorAll("[data-site-wechat]").forEach(function (el) { el.textContent = site.wechatDisplay || site.wechat; });
    document.querySelectorAll("[data-site-email]").forEach(function (el) { el.textContent = site.email; });
    // 企业微信客服：链接由 site.liveChatUrl 一处配置；未配置则隐藏整个通道卡
    document.querySelectorAll("[data-site-livechat]").forEach(function (el) {
      if (site.liveChatUrl) {
        el.setAttribute("href", site.liveChatUrl);
      } else {
        var card = el.closest(".channel-card");
        if (card) card.style.display = "none";
      }
    });
    // 品牌 Logo：替换字母 J 占位为真实 Logo（配置在 site.logo，换图只改数据一处）
    if (site.logo) {
      document.querySelectorAll(".brand-mark").forEach(function (el) {
        el.classList.add("brand-mark-img");
        el.innerHTML = '<img src="' + window.withShare(site.logo) + '" alt="Jinto Group">';
      });
    }
    // 微信二维码：有图则显示图片，无图则显示占位
    var qrSlots = document.querySelectorAll("[data-wechat-qr]");
    if (qrSlots.length) {
      var qrHtml = site.wechatQr
        ? '<img src="' + window.withShare(site.wechatQr) + '" alt="WeChat QR">'
        : '<div class="qr-placeholder"><span>' + window.icon("chat") + '</span><small data-i18n="contact_wx_scan_hint">' + t("contact_wx_scan_hint") + '</small></div>';
      qrSlots.forEach(function (el) { el.innerHTML = qrHtml; });
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    applyI18n();
    initHeader();
    if (document.getElementById("category-grid")) renderCategories();
    if (document.getElementById("featured-grid")) renderFeatured();
    if (document.getElementById("hero-showcase")) renderHeroShowcase();
    if (document.getElementById("product-grid")) { initFilters(); renderProductGrid(true); }
    if (document.getElementById("detail-root")) renderDetail();
    if (document.getElementById("catalog-grid")) renderCatalog();
    if (document.getElementById("download-list-wrap")) renderDownloads();
    if (document.getElementById("company-profile")) renderCompanyProfile();
    initContactForm();
  });
})();
