// Keep footer year always up to date.
const currentYearElement = document.getElementById("currentYear");
if (currentYearElement) {
  currentYearElement.textContent = new Date().getFullYear();
}

// Bilingual dictionary for all UI text (Arabic + English).
// Keys map to elements that use data-i18n / data-i18n-placeholder.
const translations = {
  ar: {
    pageTitle: "منتجات RIO | شركة سيدرا للصناعات الغذائية",
    navWho: "من نحن",
    navProducts: "منتجاتنا",
    navWhy: "لماذا تختارنا",
    navDistribution: "التوزيع",
    navContact: "تواصل معنا",
    navLocation: "الموقع",
    heroBadge: "منتجات RIO من شركة سيدرا للصناعات الغذائية",
    heroTitle: "الجودة التي تثق بها… والطعم الذي يرافقك في كل يوم",
    heroText: "نقدّم منتجات غذائية ومخبوزات بمعايير تصنيع حديثة، تجمع بين الجودة العالية والطعم المميز لتكون الخيار اليومي للعائلة الليبية.",
    heroBtnContact: "تواصل معنا",
    heroBtnProducts: "اكتشف منتجاتنا",
    heroQuick: "لمحة سريعة",
    heroPoint1: "- جودة تصنيع عالية وثابتة",
    heroPoint2: "- منتجات تلائم مختلف الأذواق",
    heroPoint3: "- شبكة توزيع داخل السوق الليبي",
    heroPoint4: "- شراكات فعالة مع الموزعين",
    whoTitle: "من نحن",
    whoText1: "شركة سيدرا للصناعات الغذائية هي شركة ليبية متخصصة في إنتاج المخبوزات والمنتجات الغذائية وفق أعلى معايير الجودة.",
    whoText2: "نلتزم بتقديم منتجات تجمع بين الطعم المميز وتقنيات التصنيع الحديثة، بما يلبي احتياجات السوق ويعزز ثقة المستهلك، لنكون خياراً أساسياً لدى العائلة الليبية.",
    visionTitle: "رؤيتنا",
    visionText: "أن نكون علامة موثوقة في الصناعات الغذائية داخل ليبيا عبر تقديم جودة مستمرة ومنتجات تواكب احتياجات المستهلك اليومية.",
    productsTitle: "منتجاتنا",
    productsText: "نقدم مجموعة متنوعة من المخبوزات والمنتجات المغلفة بعناية، لتناسب مختلف الأذواق وأنماط الاستهلاك اليومية، مع الحفاظ على جودة ثابتة في كل منتج.",
    product1Title: "المخبوزات",
    product1Text: "تشكيلة متنوعة بطعم غني وجودة تصنيع موثوقة.",
    product2Title: "منتجات مغلفة",
    product2Text: "تغليف عملي يحافظ على الجودة والطزاجة طوال اليوم.",
    product3Title: "منتجات يومية",
    product3Text: "حلول غذائية مناسبة للاستهلاك اليومي للعائلة الليبية.",
    product4Title: "منتجات RIO",
    product4Text: "جودة تثق بها وطعم يرافقك في كل يوم.",
    whyTitle: "لماذا تختارنا",
    whyCard1Title: "جودة في كل مرحلة",
    whyCard1Text: "نهتم بكافة مراحل الإنتاج بدءاً من اختيار المكونات وحتى التغليف النهائي.",
    whyCard2Title: "طعم مميز",
    whyCard2Text: "نقدّم منتجات تجمع بين المذاق الرائع والمعايير الحديثة للتصنيع.",
    whyCard3Title: "ثقة واستمرارية",
    whyCard3Text: "منتج يعكس الجودة والثقة والاستمرارية ويعزز حضورنا في السوق.",
    distributionTitle: "التوزيع",
    distributionText: "نعمل على توسيع شبكة التوزيع داخل السوق الليبي، ونسعى إلى بناء شراكات فعالة مع الموزعين، بما يحقق انتشاراً أوسع لمنتجات RIO.",
    distributionPoint1: "تغطية مستمرة لمختلف المناطق داخل ليبيا",
    distributionPoint2: "شراكات فعالة مع موزعين معتمدين",
    distributionPoint3: "انتشار أوسع لمنتجات RIO في السوق",
    distributionPoint4: "التزام بجودة المنتج أثناء النقل والتسليم",
    networkTitle: "مؤشرات الشبكة",
    stat1: "نقطة بيع",
    stat2: "مدينة مستهدفة",
    stat3: "انتظام في التوريد",
    stat4: "جاهزية للتواصل",
    contactTitle: "تواصل معنا",
    contactText: "نسعد بتواصلكم معنا للاستفسارات وبناء الشراكات وتوفير منتجات RIO ضمن شبكة التوزيع.",
    contactAddress: "طرابلس – عين زارة الجنوبي",
    contactPhone: "0912257400 / 0912257300",
    labelName: "الاسم الكامل",
    labelEmail: "البريد الإلكتروني",
    labelSubject: "الموضوع",
    labelMessage: "الرسالة",
    placeholderName: "اكتب اسمك",
    placeholderSubject: "موضوع الرسالة",
    placeholderMessage: "اكتب رسالتك هنا...",
    sendMessage: "إرسال الرسالة",
    locationTitle: "الموقع",
    locationText: "مقر شركة سيدرا للصناعات الغذائية - طرابلس، عين زارة الجنوبي.",
    footerRights: "&copy; <span id=\"currentYear\"></span> منتجات RIO - شركة سيدرا للصناعات الغذائية. جميع الحقوق محفوظة.",
    footerTagline: "الجودة التي تثق بها… والطعم الذي يرافقك في كل يوم",
    formError: "يرجى تعبئة جميع الحقول.",
    formOpening: "يتم الآن فتح برنامج البريد الإلكتروني...",
    emailBodyName: "الاسم",
    emailBodyEmail: "البريد الإلكتروني",
    emailBodyMessage: "الرسالة",
    langButton: "English"
  },
  en: {
    pageTitle: "RIO Products | Sidra Food Industries",
    navWho: "Who We Are",
    navProducts: "Our Products",
    navWhy: "Why Us",
    navDistribution: "Distribution",
    navContact: "Contact",
    navLocation: "Location",
    heroBadge: "RIO Products by Sidra Food Industries",
    heroTitle: "Quality You Trust... and Taste in Every Day",
    heroText: "We deliver baked and food products with modern manufacturing standards, combining premium quality and great taste for Libyan families.",
    heroBtnContact: "Contact Us",
    heroBtnProducts: "Explore Products",
    heroQuick: "Quick Overview",
    heroPoint1: "- Consistent high manufacturing quality",
    heroPoint2: "- Products for different tastes",
    heroPoint3: "- Distribution network across Libya",
    heroPoint4: "- Effective distributor partnerships",
    whoTitle: "Who We Are",
    whoText1: "Sidra Food Industries is a Libyan company specialized in producing bakery and food products according to the highest quality standards.",
    whoText2: "We are committed to delivering products that combine distinctive taste with modern manufacturing techniques to meet market needs and strengthen consumer trust.",
    visionTitle: "Our Vision",
    visionText: "To be a trusted name in Libya's food industry by delivering consistent quality and products that match daily consumer needs.",
    productsTitle: "Our Products",
    productsText: "We offer a diverse range of carefully packed bakery and food products to match different tastes and daily consumption patterns with consistent quality.",
    product1Title: "Bakery Products",
    product1Text: "A rich variety with great taste and reliable quality.",
    product2Title: "Packaged Products",
    product2Text: "Practical packaging that maintains quality and freshness.",
    product3Title: "Daily Products",
    product3Text: "Food solutions suitable for everyday family use.",
    product4Title: "RIO Products",
    product4Text: "Quality you trust and taste that stays with you.",
    whyTitle: "Why Choose Us",
    whyCard1Title: "Quality at Every Stage",
    whyCard1Text: "We focus on every production stage from ingredient selection to final packaging.",
    whyCard2Title: "Distinctive Taste",
    whyCard2Text: "Our products combine delicious taste with modern manufacturing standards.",
    whyCard3Title: "Trust and Continuity",
    whyCard3Text: "Products that reflect quality, trust, and long-term consistency.",
    distributionTitle: "Distribution",
    distributionText: "We are expanding our distribution network in the Libyan market and building effective partnerships with distributors to increase RIO product reach.",
    distributionPoint1: "Continuous coverage across Libyan regions",
    distributionPoint2: "Effective partnerships with approved distributors",
    distributionPoint3: "Wider market presence for RIO products",
    distributionPoint4: "Commitment to quality in transport and delivery",
    networkTitle: "Network Highlights",
    stat1: "Sales Points",
    stat2: "Target Cities",
    stat3: "Supply Consistency",
    stat4: "Ready to Respond",
    contactTitle: "Contact Us",
    contactText: "We are happy to connect for inquiries, partnerships, and RIO product distribution opportunities.",
    contactAddress: "Tripoli - Ain Zara South",
    contactPhone: "0912257400 / 0912257300",
    labelName: "Full Name",
    labelEmail: "Email Address",
    labelSubject: "Subject",
    labelMessage: "Message",
    placeholderName: "Enter your name",
    placeholderSubject: "Message subject",
    placeholderMessage: "Write your message here...",
    sendMessage: "Send Message",
    locationTitle: "Location",
    locationText: "Sidra Food Industries headquarters - Tripoli, Ain Zara South.",
    footerRights: "&copy; <span id=\"currentYear\"></span> RIO Products - Sidra Food Industries. All rights reserved.",
    footerTagline: "Quality You Trust... and Taste in Every Day",
    formError: "Please fill in all fields.",
    formOpening: "Opening your email application...",
    emailBodyName: "Name",
    emailBodyEmail: "Email",
    emailBodyMessage: "Message",
    langButton: "العربية"
  }
};

// Language toggle button reference and initial language state.
// Language persists using localStorage.
const langToggleButton = document.getElementById("langToggle");
let currentLanguage = localStorage.getItem("rioLang") || "ar";

// Applies language to:
// - document metadata (lang/dir/title)
// - text elements
// - input placeholders
// - language button label
function applyLanguage(language) {
  const selected = translations[language];
  if (!selected) return;

  currentLanguage = language;
  localStorage.setItem("rioLang", language);
  document.documentElement.lang = language;
  document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
  document.title = selected.pageTitle;

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.getAttribute("data-i18n");
    if (selected[key] !== undefined) {
      // Footer rights include dynamic year span, so we render as HTML.
      if (key === "footerRights") {
        element.innerHTML = selected[key];
        const yearElement = document.getElementById("currentYear");
        if (yearElement) {
          yearElement.textContent = new Date().getFullYear();
        }
      } else {
        element.textContent = selected[key];
      }
    }
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
    const key = element.getAttribute("data-i18n-placeholder");
    if (selected[key] !== undefined) {
      element.setAttribute("placeholder", selected[key]);
    }
  });

  if (langToggleButton) {
    langToggleButton.textContent = selected.langButton;
  }
}

// Contact form behavior: validation + opens mail client.
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

if (contactForm && formStatus) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    // Read and trim user input values.
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("message").value.trim();

    // Simple required-field validation before creating email draft.
    if (!name || !email || !subject || !message) {
      formStatus.textContent = translations[currentLanguage].formError;
      formStatus.style.color = "#dc3545";
      return;
    }

    // Build localized mailto body with encoded text.
    const mailTo = `mailto:info@sidraco.ly?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
      `${translations[currentLanguage].emailBodyName}: ${name}\n${translations[currentLanguage].emailBodyEmail}: ${email}\n\n${translations[currentLanguage].emailBodyMessage}:\n${message}`
    )}`;

    // Open user's email app and show success feedback.
    window.location.href = mailTo;
    formStatus.textContent = translations[currentLanguage].formOpening;
    formStatus.style.color = "#198754";
    contactForm.reset();
  });
}

// Toggle between Arabic and English on click.
if (langToggleButton) {
  langToggleButton.addEventListener("click", () => {
    applyLanguage(currentLanguage === "ar" ? "en" : "ar");
  });
}

// Initialize page language on first load.
applyLanguage(currentLanguage);
