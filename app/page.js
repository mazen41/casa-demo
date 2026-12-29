"use client";
import { useEffect, useMemo, useState } from "react";
import { IMAGES } from "./images.js";

const GOVS = [
  ["القاهرة","Cairo",80],["الجيزة","Giza",80],["الإسكندرية","Alexandria",110],["القليوبية","Qalyubia",95],
  ["الشرقية","Sharqia",120],["الدقهلية","Dakahlia",120],["الغربية","Gharbia",120],["المنوفية","Monufia",115],
  ["البحيرة","Beheira",125],["كفر الشيخ","Kafr El Sheikh",130],["دمياط","Damietta",135],["بورسعيد","Port Said",130],
  ["الإسماعيلية","Ismailia",130],["السويس","Suez",130],["الفيوم","Fayoum",130],["بني سويف","Beni Suef",140],
  ["المنيا","Minya",150],["أسيوط","Asyut",160],["سوهاج","Sohag",170],["قنا","Qena",180],
  ["الأقصر","Luxor",190],["أسوان","Aswan",200],["البحر الأحمر","Red Sea",210],["الوادي الجديد","New Valley",240],
  ["مطروح","Matrouh",220],["شمال سيناء","North Sinai",230],["جنوب سيناء","South Sinai",230],
];

const CHAPTERS = [
  { id:"ancient", rn:"I", img:IMAGES["unbound-cartouche"],
    ar:"مصر القديمة", en:"Ancient Egypt",
    dar:"العنخ وعين حورس والخرطوش — رموز المعابد تُعاد صياغتها كعمارة صغيرة تُلبَس.",
    den:"Ankh, Eye of Horus and cartouche — temple symbols rebuilt as miniature architecture." },
  { id:"cairo", rn:"II", img:IMAGES["bab-el-hara-intro"],
    ar:"القاهرة القديمة والإسلامية", en:"Old Cairo & Islamic",
    dar:"بوابات الحارة والمشربية والزخرفة الإسلامية، من حيّ عاش فيه التاريخ وما زال.",
    den:"Hara gateways, mashrabiya screens and Islamic ornament from living old quarters." },
  { id:"nubia", rn:"III", img:IMAGES["dar-al-zaman"],
    ar:"النوبة", en:"Nubia",
    dar:"بيوت الطين الملوّنة على ضفاف النيل — روح النوبة في فضة خالصة.",
    den:"Painted mud-brick houses on the Nile — the soul of Nubia in pure silver." },
  { id:"mixed", rn:"IV", img:IMAGES["casa-anthology"],
    ar:"حضارات مختلطة", en:"Mixed Civilizations",
    dar:"حيث تلتقي العصور في قطعة واحدة: فرعوني ونوبي وإسلامي وآرت ديكو.",
    den:"Where eras meet in one piece: Pharaonic, Nubian, Islamic and Art Deco." },
];

const PRODUCTS = [
  { id:1, ch:"ancient", img:IMAGES["column-of-life"], price:4850, type:{ar:"قلادة فضة خالصة",en:"Pure-silver pendant"},
    name:{ar:"عمود الحياة",en:"Column of Life"},
    story:{ar:"مفتاح الحياة ممدودًا كعمود معماري، بحواف آرت ديكو متدرّجة ولوتس متفتّح وعين حورس حارسة.",en:"The Key of Life stretched into an architectural column, with stepped Art Deco edges, a blooming lotus and the protective Eye of Horus."} },
  { id:2, ch:"ancient", img:IMAGES["unbound-cartouche"], price:4650, type:{ar:"قلادة فضة خالصة",en:"Pure-silver pendant"},
    name:{ar:"الخرطوش الحر",en:"Unbound Cartouche"},
    story:{ar:"خرطوش تحرّر من إطاره التقليدي؛ منحنيات انسيابية من أحجار المعابد وجريان النيل، وفي قلبه الجعران واللوتس.",en:"A cartouche liberated from its traditional frame — fluid curves from temple stones and the Nile's flow, scarab and lotus at its heart."} },
  { id:3, ch:"ancient", img:IMAGES["ancient-egypt-nile"], price:4400, type:{ar:"قلادة فضة خالصة",en:"Pure-silver pendant"},
    name:{ar:"مصر القديمة على النيل",en:"Ancient Egypt on the Nile"},
    story:{ar:"رحلة إلى قلب العظمة القديمة — الخرطوش أمام معابد النيل كما صوّرتها الدار.",en:"A journey into the heart of ancient wonder — the cartouche before the Nile temples, as the house photographed it."} },
  { id:4, ch:"ancient", img:IMAGES["wearable-architecture"], price:2450, type:{ar:"دبوس فضة خالصة",en:"Pure-silver lapel pin"},
    name:{ar:"عمارة تُلبَس — دبوس العنخ",en:"Wearable Architecture — Ankh Pin"},
    story:{ar:"حيث تلتقي الرمزية والعمارة والتراث: عنخ صغير على صدر بدلة، كنصب تذكاري مصغّر.",en:"Where symbolism, architecture and heritage meet: a small ankh worn as a miniature monument."} },
  { id:5, ch:"cairo", img:IMAGES["bab-el-hara"], price:3950, type:{ar:"قلادة فضة خالصة",en:"Pure-silver pendant"},
    name:{ar:"باب الحارة",en:"Bab El Hara"},
    story:{ar:"بين التراث والعمارة القديمة — بوابة حارة قاهرية تحوّلت إلى قلادة.",en:"Between heritage and old architecture — a Cairene hara gateway turned into a pendant."} },
  { id:6, ch:"cairo", img:IMAGES["bab-el-hara-intro"], price:3750, type:{ar:"قلادة فضة خالصة",en:"Pure-silver pendant"},
    name:{ar:"بطاقة من مصر القديمة",en:"Postcard from Old Egypt"},
    story:{ar:"بوابة إلى مصر القديمة حيث يشعر رمضان كالبيت — قطعة باب الحارة في تقديمها البريدي.",en:"A gateway to old Egypt where Ramadan feels like home — the Bab El Hara piece in its postcard presentation."} },
  { id:7, ch:"cairo", img:IMAGES["living-heritage"], price:4200, type:{ar:"قطعة فضة خالصة",en:"Pure-silver piece"},
    name:{ar:"التراث الحي — حكاية الدار",en:"The Living Heritage"},
    story:{ar:"حوار معماري بين الجذور والغد، مستوحى من الزخارف التقليدية والملمس الترابي والهوية الثقافية.",en:"An architectural dialogue between roots and tomorrow, inspired by traditional patterns, earthy textures and cultural identity."} },
  { id:8, ch:"nubia", img:IMAGES["dar-al-zaman"], price:4350, type:{ar:"قطعة فضة خالصة",en:"Pure-silver piece"},
    name:{ar:"دار الزمان",en:"Dar Al-Zaman"},
    story:{ar:"تفسير معاصر للتراث المصري بروح النوبة — حيث يصبح الزمن مكانًا.",en:"A contemporary interpretation of Egyptian heritage shaped by the soul of Nubia — where time becomes a place."} },
  { id:9, ch:"nubia", img:IMAGES["mashrabiya"], price:4550, type:{ar:"قطعة فضة خالصة",en:"Pure-silver piece"},
    name:{ar:"روح المشربية القديمة",en:"Soul of the Old Mashrabiya"},
    story:{ar:"حوار مكاني تُعاد فيه قراءة التراث النوبي والزخرفة الإسلامية عبر الضوء والظل وإيقاع المادة.",en:"A spatial dialogue where Nubian heritage and Islamic ornament are reinterpreted through light, shadow and material rhythm."} },
  { id:10, ch:"mixed", img:IMAGES["casa-anthology"], price:5250, type:{ar:"عقد فضة خالصة بدلّايات",en:"Pure-silver charm necklace"},
    name:{ar:"أنثولوجيا كاسا",en:"Casa Anthology"},
    story:{ar:"مجموعة حضارات. حكاية واحدة. تراث واحد — دلّايات من عصور مصر على سلسلة واحدة.",en:"A collection of civilizations. One story. One heritage — charms from Egypt's eras on a single chain."} },
  { id:11, ch:"mixed", img:IMAGES["three-visions"], price:5450, type:{ar:"قطعة فضة خالصة",en:"Pure-silver piece"},
    name:{ar:"حضارات مختلطة",en:"Mixed Civilizations"},
    story:{ar:"ثلاث رؤى. إرث واحد. قطعة تخلط الرموز الفرعونية وواجهات النوبة والأقواس الإسلامية وهندسة الآرت ديكو.",en:"Three visions. One legacy. A piece blending Pharaonic symbols, Nubian facades, Islamic arches and Art Deco geometry."} },
  { id:12, ch:"mixed", img:IMAGES["ancient-egypt-future"], price:4950, type:{ar:"قطعة فضة خالصة",en:"Pure-silver piece"},
    name:{ar:"مستقبل مصر القديمة",en:"The Ancient Egypt Future"},
    story:{ar:"ادخل روح مصر حيث ينفتح حوار جديد بين ماضٍ مهيب ومستقبل راقٍ.",en:"Step into the soul of Egypt, where a new dialogue unfolds between a monumental past and a refined future."} },
];

const T = {
  ar:{ dir:"rtl", ribbon:"نسخة تجريبية لعرض المتجر — الأسعار تقديرية للعرض فقط وليست أسعار الدار الرسمية",
    nav:["المجموعات","القطع","حكاية الدار"], cart:"السلة", lang:"EN",
    kicker:"فضة خالصة مصنوعة يدويًا في مصر", h1a:"عمارة مصر،", h1b:"تُلبَس فضةً.",
    lede:"مهندسة معمارية تعيد تخيّل تراث مصر الثقافي — الفرعوني والإسلامي والنوبي والآرت ديكو — في قطع فضة خالصة يصنعها حرفيون مصريون يدويًا، قطعةً قطعة.",
    shop:"تصفّح القطع", storyBtn:"حكاية الدار",
    figcap:"عمود الحياة — مفتاح الحياة كعمود معماري · صورة حقيقية من الدار",
    stats:[["28K+","متابع على إنستجرام"],["شهر","لكل تصميم"],["100%","فضة خالصة يدوية"]],
    chNo:"الفصل الأول", chTitle:"مجموعات بالعصور", chSub:"كل مجموعة فصل من عمارة مصر — اختر فصلًا لتصفية القطع.",
    catNo:"الفصل الثاني", catTitle:"القطع", catSub:"صور حقيقية من إنستجرام الدار. الأسعار تقديرية للعرض التجريبي.",
    all:"كل القطع", est:"سعر تقديري (عرض)", add:"أضف إلى السلة", added:"أُضيفت ✓",
    storyNo:"الفصل الثالث", storyTitle:"حكاية الدار",
    storyP:["أسّست المهندسة المعمارية أثيل مدحت «كاسا دي إيثيل» في فبراير ٢٠٢٣ — وكاسا تعني «البيت» — لتكون مشروعًا أوسع يعيد قراءة التراث المعماري والهوية الثقافية لمصر، أبعد من قطع الفضة نفسها.",
      "كل تصميم يستغرق نحو شهر: بحث في الزخارف والأشكال، رسم للفكرة، ثم نمذجة دقيقة ببرامج العمارة نفسها، قبل أن يصل إلى ورش حرفيين مصريين يصنعونه يدويًا من الفضة الخالصة.",
      "عُرضت الدار في فعاليات بالمتحف المصري الكبير، وتبيع اليوم عبر إنستجرام وفيسبوك فقط — وهذا المتجر تصوّر لما يمكن أن تكون عليه خطوتها التالية."],
    steps:[["٠١","بحث ورسم","دراسة النقش أو المبنى الملهم ورسم الفكرة الأولى."],
      ["٠٢","نمذجة معمارية","ضبط النسب والبنية والفراغ بأدوات المهندس المعماري."],
      ["٠٣","صناعة يدوية","حرفيون مصريون ينفّذون القطعة يدويًا من فضة خالصة."]],
    cartTitle:"سلة المقتنيات", empty:"سلتك فارغة — لم تُقتنَ أي قطعة بعد.", subtotal:"المجموع الفرعي",
    shipping:"الشحن", total:"الإجمالي", checkout:"إتمام الطلب", continue:"متابعة التصفّح", remove:"إزالة",
    shipCalc:"يُحسب عند إتمام الطلب حسب المحافظة",
    coTitle:"إتمام الطلب", coSub:"طلب حقيقي داخل هذا العرض التجريبي — لا يُرسَل شيء إلى الدار.",
    name:"الاسم بالكامل", mobile:"رقم الموبايل المصري", email:"البريد الإلكتروني",
    gov:"المحافظة", city:"المدينة / الحي", address:"العنوان بالتفصيل", notes:"ملاحظات (اختياري)",
    payTitle:"طريقة الدفع", cod:"الدفع عند الاستلام", codSub:"ادفع نقدًا عند وصول القطعة",
    instapay:"إنستاباي", instapaySub:"تحويل فوري — سنؤكد بيانات التحويل بعد الطلب",
    fawry:"فوري", fawrySub:"كود دفع يُرسَل بعد تأكيد الطلب",
    card:"بطاقة بنكية", cardSub:"دفع تجريبي — لا تُدخل بيانات بطاقة حقيقية",
    sender:"رقم/حساب إنستاباي المُرسِل منه", cardNo:"رقم البطاقة (تجريبي)", exp:"الانتهاء MM/YY", cvv:"CVV",
    summary:"ملخص الطلب", place:"تأكيد الطلب", estNote:"كل الأسعار تقديرية لعرض تجريبي.",
    errName:"اكتب الاسم بالكامل", errMobile:"رقم مصري صحيح: 01 ثم 0/1/2/5 ثم 8 أرقام",
    errEmail:"بريد إلكتروني صحيح", errGov:"اختر المحافظة", errCity:"اكتب المدينة / الحي",
    errAddr:"اكتب العنوان بالتفصيل", errSender:"اكتب حساب إنستاباي", errCard:"16 رقمًا (تجريبي)",
    errExp:"MM/YY", errCvv:"3 أرقام",
    doneTitle:"شكرًا — تم استلام طلبك التجريبي", orderNo:"رقم الطلب",
    doneP:"هذا طلب داخل نسخة عرض فقط، ولم يُرسَل إلى CASA DE' ETHYL. في المتجر الحقيقي تصلك رسالة تأكيد وتفاصيل الدفع والشحن.",
    back:"العودة إلى القطع", egp:"ج.م",
    foot1:"CASA DE' ETHYL — عمارة تُلبَس. تصوّر متجر تجريبي أُعدّ للعرض على الدار؛ الصور حقيقية من حسابها، والأسعار تقديرية.",
    foot2:"الدار تبيع حاليًا عبر إنستجرام وفيسبوك فقط.", ig:"إنستجرام الدار",
    qty:"الكمية" },
  en:{ dir:"ltr", ribbon:"Demo store concept — prices are estimated for display only, not the house's official prices",
    nav:["Collections","Pieces","The House"], cart:"Cart", lang:"عربي",
    kicker:"Handmade pure silver · Egypt", h1a:"Egypt's architecture,", h1b:"worn in silver.",
    lede:"An architect reimagining Egypt's cultural heritage — Pharaonic, Islamic, Nubian and Art Deco — in pure-silver pieces handmade by Egyptian artisans, one piece at a time.",
    shop:"Browse the pieces", storyBtn:"The house story",
    figcap:"Column of Life — the Key of Life as an architectural column · real photo from the house",
    stats:[["28K+","Instagram followers"],["~1 month","per design"],["100%","handmade pure silver"]],
    chNo:"Chapter One", chTitle:"Collections by era", chSub:"Each collection is a chapter of Egyptian architecture — pick one to filter the pieces.",
    catNo:"Chapter Two", catTitle:"The Pieces", catSub:"Real photos from the house's Instagram. Prices are estimated for this demo.",
    all:"All pieces", est:"estimated (demo)", add:"Add to cart", added:"Added ✓",
    storyNo:"Chapter Three", storyTitle:"The House",
    storyP:["Architect Atheel Medhat founded CASA DE' ETHYL in February 2023 — casa means “home” — as a wider project reinterpreting Egypt's architectural heritage and cultural identity, beyond the silver pieces themselves.",
      "Each design takes about a month: researching patterns and forms, sketching the concept, refining it in architectural software, then Egyptian artisans make it by hand in pure silver.",
      "The house has appeared at Grand Egyptian Museum events and today sells through Instagram and Facebook only — this store is a concept for its next step."],
    steps:[["01","Research & sketch","Studying the motif or building, drawing the first concept."],
      ["02","Architectural modelling","Proportion, structure and void tuned with an architect's tools."],
      ["03","Handmade in silver","Egyptian artisans execute the piece by hand in pure silver."]],
    cartTitle:"Your collection", empty:"Your cart is empty — no piece collected yet.", subtotal:"Subtotal",
    shipping:"Shipping", total:"Total", checkout:"Checkout", continue:"Continue browsing", remove:"Remove",
    shipCalc:"calculated at checkout by governorate",
    coTitle:"Checkout", coSub:"A real order flow inside this demo — nothing is sent to the house.",
    name:"Full name", mobile:"Egyptian mobile number", email:"Email",
    gov:"Governorate", city:"City / district", address:"Full address", notes:"Notes (optional)",
    payTitle:"Payment method", cod:"Cash on delivery", codSub:"Pay in cash when your piece arrives",
    instapay:"InstaPay", instapaySub:"Instant transfer — details confirmed after ordering",
    fawry:"Fawry", fawrySub:"A payment code is sent after order confirmation",
    card:"Bank card", cardSub:"Demo payment — never enter a real card",
    sender:"Your InstaPay number / account", cardNo:"Card number (demo)", exp:"Expiry MM/YY", cvv:"CVV",
    summary:"Order summary", place:"Place order", estNote:"All prices are estimated for this demo.",
    errName:"Enter your full name", errMobile:"Valid Egyptian number: 01 + 0/1/2/5 + 8 digits",
    errEmail:"Enter a valid email", errGov:"Choose a governorate", errCity:"Enter city / district",
    errAddr:"Enter your full address", errSender:"Enter your InstaPay account", errCard:"16 digits (demo)",
    errExp:"MM/YY", errCvv:"3 digits",
    doneTitle:"Thank you — demo order received", orderNo:"Order number",
    doneP:"This order lives inside a demo only and was not sent to CASA DE' ETHYL. In the real store you would receive confirmation, payment and shipping details.",
    back:"Back to the pieces", egp:"EGP",
    foot1:"CASA DE' ETHYL — wearable architecture. A demo store concept prepared for the house; photos are real from its account, prices are estimated.",
    foot2:"The house currently sells via Instagram and Facebook only.", ig:"House Instagram",
    qty:"Qty" },
};

const fmt = (n, lang) => n.toLocaleString(lang === "ar" ? "ar-EG" : "en-US");

export default function Page() {
  const [lang, setLang] = useState("ar");
  const t = T[lang];
  const [filter, setFilter] = useState("all");
  const [cart, setCart] = useState({});
  const [view, setView] = useState("shop"); // shop | checkout | done
  const [drawer, setDrawer] = useState(false);
  const [addedId, setAddedId] = useState(null);
  const [order, setOrder] = useState(null);
  const [form, setForm] = useState({ name:"", mobile:"", email:"", gov:"", city:"", address:"", notes:"", pay:"cod", sender:"", cardNo:"", exp:"", cvv:"" });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = t.dir;
  }, [lang, t.dir]);
  useEffect(() => { try { setCart(JSON.parse(localStorage.getItem("casa-cart") || "{}")); } catch {} }, []);
  useEffect(() => { try { localStorage.setItem("casa-cart", JSON.stringify(cart)); } catch {} }, [cart]);

  const items = useMemo(() => Object.entries(cart)
    .map(([id, qty]) => ({ p: PRODUCTS.find(x => x.id === +id), qty }))
    .filter(x => x.p && x.qty > 0), [cart]);
  const count = items.reduce((s, x) => s + x.qty, 0);
  const subtotal = items.reduce((s, x) => s + x.p.price * x.qty, 0);
  const gov = GOVS.find(g => g[1] === form.gov);
  const shipping = gov ? gov[2] : 0;
  const total = subtotal + shipping;
  const shown = filter === "all" ? PRODUCTS : PRODUCTS.filter(p => p.ch === filter);

  const add = (id) => { setCart(c => ({ ...c, [id]: (c[id] || 0) + 1 })); setAddedId(id); setTimeout(() => setAddedId(null), 1400); };
  const setQty = (id, qty) => setCart(c => { const n = { ...c }; if (qty <= 0) delete n[id]; else n[id] = qty; return n; });
  const set = (k, v) => { setForm(f => ({ ...f, [k]: v })); setErrors(e => ({ ...e, [k]: null })); };

  const validate = () => {
    const e = {};
    if (form.name.trim().length < 3) e.name = t.errName;
    if (!/^01[0125]\d{8}$/.test(form.mobile.replace(/[\s-]/g, ""))) e.mobile = t.errMobile;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = t.errEmail;
    if (!form.gov) e.gov = t.errGov;
    if (form.city.trim().length < 2) e.city = t.errCity;
    if (form.address.trim().length < 8) e.address = t.errAddr;
    if (form.pay === "instapay" && form.sender.trim().length < 5) e.sender = t.errSender;
    if (form.pay === "card") {
      if (!/^\d{16}$/.test(form.cardNo.replace(/\s/g, ""))) e.cardNo = t.errCard;
      if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(form.exp)) e.exp = t.errExp;
      if (!/^\d{3}$/.test(form.cvv)) e.cvv = t.errCvv;
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const place = () => {
    if (!items.length || !validate()) { window.scrollTo({ top: 0, behavior: "smooth" }); return; }
    const no = "CASA-" + Math.random().toString(36).slice(2, 7).toUpperCase();
    setOrder({ no, total, count });
    setCart({});
    setView("done");
    window.scrollTo(0, 0);
  };

  const summary = (
    <div className="summary">
      <h3 className="serif">{t.summary}</h3>
      {items.map(({ p, qty }) => (
        <div className="line" key={p.id}>
          <img src={p.img} alt={p.name[lang]} />
          <div className="grow">
            <div>{p.name[lang]}</div>
            <small style={{ color: "var(--muted)" }}>{t.qty} {fmt(qty, lang)} · {t.est}</small>
            <div className="qty">
              <button aria-label="-" onClick={() => setQty(p.id, qty - 1)}>−</button>
              <span>{fmt(qty, lang)}</span>
              <button aria-label="+" onClick={() => setQty(p.id, qty + 1)}>+</button>
            </div>
          </div>
          <div>{fmt(p.price * qty, lang)} {t.egp}</div>
        </div>
      ))}
      <div className="tot"><span>{t.subtotal}</span><span>{fmt(subtotal, lang)} {t.egp}</span></div>
      <div className="tot"><span>{t.shipping}</span><span>{gov ? fmt(shipping, lang) + " " + t.egp : t.shipCalc}</span></div>
      <div className="tot grand"><span>{t.total}</span><span>{fmt(total, lang)} {t.egp}</span></div>
      <p className="note">{t.estNote}</p>
    </div>
  );

  return (
    <>
      <div className="ribbon">{t.ribbon}</div>
      <header className="site">
        <div className="bar">
          <a className="wordmark" href="#" onClick={e => { e.preventDefault(); setView("shop"); window.scrollTo(0,0); }}>
            CASA DE' ETHYL<small>WEARABLE ARCHITECTURE</small>
          </a>
          <nav className="main">
            <a href="#chapters" onClick={() => setView("shop")}>{t.nav[0]}</a>
            <a href="#pieces" onClick={() => setView("shop")}>{t.nav[1]}</a>
            <a href="#house" onClick={() => setView("shop")}>{t.nav[2]}</a>
          </nav>
          <button className="langbtn" style={{ marginInlineStart: "auto" }} onClick={() => setLang(lang === "ar" ? "en" : "ar")}>{t.lang}</button>
          <button className="cartbtn" onClick={() => setDrawer(true)}>{t.cart} <b>({fmt(count, lang)})</b></button>
        </div>
      </header>

      {view === "shop" && (
        <main>
          <div className="hero">
            <div className="hero-in">
              <div>
                <div className="kicker">{t.kicker}</div>
                <h1 className="serif">{t.h1a}<br /><em>{t.h1b}</em></h1>
                <p className="lede">{t.lede}</p>
                <a className="cta" href="#pieces">{t.shop}</a>
                <a className="cta ghost" href="#house">{t.storyBtn}</a>
                <div className="stats">
                  {t.stats.map(([b, s]) => <div key={s}><b>{b}</b><span>{s}</span></div>)}
                </div>
              </div>
              <figure className="hero-fig">
                <img src={IMAGES["column-of-life"]} alt={t.figcap} />
                <figcaption className="figcap">{t.figcap}</figcaption>
              </figure>
            </div>
          </div>

          <section id="chapters"><div className="wrap">
            <div className="sec-head"><span className="no">{t.chNo}</span><h2 className="serif">{t.chTitle}</h2><p>{t.chSub}</p></div>
            <div className="chapters">
              {CHAPTERS.map(c => (
                <button key={c.id} className={"chapter" + (filter === c.id ? " on" : "")}
                  onClick={() => { setFilter(filter === c.id ? "all" : c.id); document.getElementById("pieces")?.scrollIntoView({ behavior: "smooth" }); }}>
                  <img src={c.img} alt={c[lang]} loading="lazy" />
                  <div className="ch-in">
                    <div className="rn">{c.rn}</div>
                    <h3 className="serif">{c[lang]}</h3>
                    <p>{lang === "ar" ? c.dar : c.den}</p>
                  </div>
                </button>
              ))}
            </div>
          </div></section>

          <section id="pieces" style={{ paddingTop: 0 }}><div className="wrap">
            <div className="sec-head"><span className="no">{t.catNo}</span><h2 className="serif">{t.catTitle}</h2><p>{t.catSub}</p></div>
            <div className="filters">
              <button className={filter === "all" ? "on" : ""} onClick={() => setFilter("all")}>{t.all}</button>
              {CHAPTERS.map(c => (
                <button key={c.id} className={filter === c.id ? "on" : ""} onClick={() => setFilter(c.id)}>{c[lang]}</button>
              ))}
            </div>
            <div className="grid">
              {shown.map(p => (
                <article className="card" key={p.id}>
                  <div className="ph">
                    <img src={p.img} alt={p.name[lang]} loading="lazy" />
                    <span className="tag">{CHAPTERS.find(c => c.id === p.ch)[lang]}</span>
                  </div>
                  <div className="bd">
                    <div className="catno">No. {String(p.id).padStart(2, "0")} · {p.type[lang]}</div>
                    <h3 className="serif">{p.name[lang]}</h3>
                    <p className="story">{p.story[lang]}</p>
                    <div className="meta"><span>{lang === "ar" ? "فضة خالصة · يدوي" : "Pure silver · handmade"}</span><span>{lang === "ar" ? "مصر" : "Egypt"}</span></div>
                    <div className="price">{fmt(p.price, lang)} {t.egp} <small>{t.est}</small></div>
                    <button className="add" onClick={() => add(p.id)}>{addedId === p.id ? t.added : t.add}</button>
                  </div>
                </article>
              ))}
            </div>
          </div></section>

          <section id="house" className="story-band"><div className="wrap">
            <div className="sec-head"><span className="no">{t.storyNo}</span><h2 className="serif">{t.storyTitle}</h2></div>
            <div className="story-grid">
              <img src={IMAGES["mashrabiya"]} alt={t.storyTitle} loading="lazy" />
              <div>{t.storyP.map((p, i) => <p key={i}>{p}</p>)}</div>
            </div>
            <div className="steps">
              {t.steps.map(([n, h, p]) => (
                <div className="step" key={n}><b>{n}</b><h4 className="serif">{h}</h4><p>{p}</p></div>
              ))}
            </div>
          </div></section>
        </main>
      )}

      {view === "checkout" && (
        <main><section><div className="wrap">
          <div className="sec-head"><h2 className="serif">{t.coTitle}</h2><p>{t.coSub}</p></div>
          {items.length === 0 ? (
            <div className="empty"><p>{t.empty}</p><br />
              <button className="cta" onClick={() => setView("shop")}>{t.continue}</button></div>
          ) : (
            <div className="checkout-grid">
              <form noValidate onSubmit={e => { e.preventDefault(); place(); }}>
                <div className="fld"><label htmlFor="name">{t.name} *</label>
                  <input id="name" value={form.name} onChange={e => set("name", e.target.value)} autoComplete="name" />
                  {errors.name && <div className="err">{errors.name}</div>}</div>
                <div className="row2">
                  <div className="fld"><label htmlFor="mobile">{t.mobile} *</label>
                    <input id="mobile" inputMode="tel" dir="ltr" placeholder="01xxxxxxxxx" value={form.mobile} onChange={e => set("mobile", e.target.value)} autoComplete="tel" />
                    {errors.mobile && <div className="err">{errors.mobile}</div>}</div>
                  <div className="fld"><label htmlFor="email">{t.email} *</label>
                    <input id="email" type="email" dir="ltr" value={form.email} onChange={e => set("email", e.target.value)} autoComplete="email" />
                    {errors.email && <div className="err">{errors.email}</div>}</div>
                </div>
                <div className="row2">
                  <div className="fld"><label htmlFor="gov">{t.gov} *</label>
                    <select id="gov" value={form.gov} onChange={e => set("gov", e.target.value)}>
                      <option value="">—</option>
                      {GOVS.map(g => <option key={g[1]} value={g[1]}>{lang === "ar" ? g[0] : g[1]} · {fmt(g[2], lang)} {t.egp}</option>)}
                    </select>
                    {errors.gov && <div className="err">{errors.gov}</div>}</div>
                  <div className="fld"><label htmlFor="city">{t.city} *</label>
                    <input id="city" value={form.city} onChange={e => set("city", e.target.value)} />
                    {errors.city && <div className="err">{errors.city}</div>}</div>
                </div>
                <div className="fld"><label htmlFor="address">{t.address} *</label>
                  <input id="address" value={form.address} onChange={e => set("address", e.target.value)} autoComplete="street-address" />
                  {errors.address && <div className="err">{errors.address}</div>}</div>
                <div className="fld"><label htmlFor="notes">{t.notes}</label>
                  <textarea id="notes" rows="2" value={form.notes} onChange={e => set("notes", e.target.value)} /></div>

                <h3 className="serif" style={{ fontSize: 24, color: "var(--paper)", margin: "26px 0 6px" }}>{t.payTitle}</h3>
                <div className="pay">
                  {[["cod", t.cod, t.codSub], ["instapay", t.instapay, t.instapaySub], ["fawry", t.fawry, t.fawrySub], ["card", t.card, t.cardSub]].map(([v, h, s]) => (
                    <label key={v} className={form.pay === v ? "on" : ""}>
                      <input type="radio" name="pay" checked={form.pay === v} onChange={() => set("pay", v)} />
                      <span>{h}<small>{s}</small></span>
                    </label>
                  ))}
                </div>
                {form.pay === "instapay" && (
                  <div className="fld"><label htmlFor="sender">{t.sender} *</label>
                    <input id="sender" dir="ltr" value={form.sender} onChange={e => set("sender", e.target.value)} />
                    {errors.sender && <div className="err">{errors.sender}</div>}</div>
                )}
                {form.pay === "card" && (
                  <>
                    <div className="fld"><label htmlFor="cardNo">{t.cardNo} *</label>
                      <input id="cardNo" inputMode="numeric" dir="ltr" placeholder="4242 4242 4242 4242" value={form.cardNo} onChange={e => set("cardNo", e.target.value)} />
                      {errors.cardNo && <div className="err">{errors.cardNo}</div>}</div>
                    <div className="row2">
                      <div className="fld"><label htmlFor="exp">{t.exp} *</label>
                        <input id="exp" dir="ltr" placeholder="MM/YY" value={form.exp} onChange={e => set("exp", e.target.value)} />
                        {errors.exp && <div className="err">{errors.exp}</div>}</div>
                      <div className="fld"><label htmlFor="cvv">{t.cvv} *</label>
                        <input id="cvv" inputMode="numeric" dir="ltr" value={form.cvv} onChange={e => set("cvv", e.target.value)} />
                        {errors.cvv && <div className="err">{errors.cvv}</div>}</div>
                    </div>
                  </>
                )}
                <button className="place" type="submit">{t.place} · {fmt(total, lang)} {t.egp}</button>
                <p className="note">{t.estNote}</p>
              </form>
              <aside>{summary}</aside>
            </div>
          )}
        </div></section>
        {items.length > 0 && (
          <div className="stickybar">
            <span className="amt">{fmt(total, lang)} {t.egp}</span>
            <button className="place" onClick={place}>{t.place}</button>
          </div>
        )}
      </main>
      )}

      {view === "done" && order && (
        <main><section><div className="wrap"><div className="confirm">
          <div className="seal">𓋹</div>
          <h2 className="serif">{t.doneTitle}</h2>
          <div style={{ color: "var(--muted)", marginTop: 14 }}>{t.orderNo}</div>
          <div className="orderno" dir="ltr">{order.no}</div>
          <p style={{ color: "var(--silver)" }}>{fmt(order.count, lang)} · {fmt(order.total, lang)} {t.egp} <small>({t.est})</small></p>
          <p style={{ color: "var(--muted)", margin: "18px 0 28px" }}>{t.doneP}</p>
          <button className="cta" onClick={() => setView("shop")}>{t.back}</button>
        </div></div></section></main>
      )}

      <footer><div className="wrap"><div className="foot">
        <div>
          <div className="wordmark">CASA DE' ETHYL</div>
          <p style={{ maxWidth: "52ch", marginTop: 12 }}>{t.foot1}</p>
          <p style={{ marginTop: 8 }}>{t.foot2}</p>
        </div>
        <div>
          <p><a href="https://www.instagram.com/casa_de_ethyl/" target="_blank" rel="noreferrer" style={{ textDecoration: "underline", minHeight: 44, display: "inline-flex", alignItems: "center" }}>{t.ig} @casa_de_ethyl</a></p>
          <p style={{ marginTop: 8 }}>{t.estNote}</p>
        </div>
      </div></div></footer>

      {drawer && (
        <div className="drawer" onClick={() => setDrawer(false)}>
          <div className="panel" onClick={e => e.stopPropagation()}>
            <button className="close" aria-label="×" onClick={() => setDrawer(false)}>×</button>
            <h3 className="serif">{t.cartTitle}</h3>
            {items.length === 0 ? <div className="empty">{t.empty}</div> : (
              <>
                {items.map(({ p, qty }) => (
                  <div className="line" key={p.id}>
                    <img src={p.img} alt={p.name[lang]} />
                    <div className="grow">
                      <div>{p.name[lang]}</div>
                      <small style={{ color: "var(--muted)" }}>{fmt(p.price, lang)} {t.egp} · {t.est}</small>
                      <div className="qty">
                        <button aria-label="-" onClick={() => setQty(p.id, qty - 1)}>−</button>
                        <span>{fmt(qty, lang)}</span>
                        <button aria-label="+" onClick={() => setQty(p.id, qty + 1)}>+</button>
                      </div>
                      <br /><button className="rm" onClick={() => setQty(p.id, 0)}>{t.remove}</button>
                    </div>
                    <div>{fmt(p.price * qty, lang)} {t.egp}</div>
                  </div>
                ))}
                <div className="tot"><span>{t.subtotal}</span><span>{fmt(subtotal, lang)} {t.egp}</span></div>
                <div className="tot"><span>{t.shipping}</span><span>{t.shipCalc}</span></div>
                <button className="place" onClick={() => { setDrawer(false); setView("checkout"); window.scrollTo(0, 0); }}>{t.checkout}</button>
                <p className="note">{t.estNote}</p>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}
