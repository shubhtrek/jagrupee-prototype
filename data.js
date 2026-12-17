/* Jagrupee prototype: all text (English + Marathi) and SAMPLE data. No backend. */

const STR = {
  en: {
    topbar: "Asked to pay for free treatment? Call <b>14555</b>",
    prototype: "Prototype", features: "Features",
    nav_bill: "Bill Check", nav_treat: "Treatment", nav_meter: "₹0 Meter", nav_complaint: "Complaint",
    back: "Back", listen: "Listen", close: "Close", dark_mode: "Dark mode", light_mode: "Light mode",
    home_h1: "Free treatment should stay free.",
    home_sub: "Check hospital bills, know your rights, and complain easily. In your language, with voice.",
    btn_bill: "Check a hospital bill", btn_bill_sub: "Take a photo of the bill. We check every charge against government rates and show you what is extra.",
    btn_treat: "Is my treatment free?", btn_treat_sub: "Check Ayushman Bharat cover.",
    link_meter: "Hospital asking for money now?", link_meter_cta: "Open the ₹0 Meter",
    link_complaint: "Make a complaint", link_complaint_sub: "We write it for you.",
    privacy: "Your bill stays on your phone. No sign-up needed.",
    textsize: "Text size", sample_note: "Prototype · sample data only",

    step: "Step {a} of {b}",
    bill_h1: "Let’s check your hospital bill",
    upload_title: "Take a photo of the bill", upload_hint: "Make sure all prices are clear.",
    use_sample: "Try a sample bill", sample_who: "Ramesh, 72 · eye surgery · Nashik", or: "or", retake: "Change photo",
    q_age: "How old is the patient?", age_u60: "Under 60", age_60: "60–69", age_70: "70 or above",
    q_card: "Do they have an Ayushman card?", yes: "Yes", no: "No", dk: "Don't know",
    check_bill: "Check bill", bill_need: "Add a photo and pick the age first.",
    reading_h: "Checking your bill", reading1: "Reading every line of the bill", reading2: "Checking each charge with government rates", reading3: "Writing it in simple words",
    res_label: "We found", res_big_sub: "may be extra on this bill", res_meta: "Bill total {x} · {n} items checked",
    fair_lbl: "Fair price", extra_lbl: "Extra",
    st_no: "Not allowed", st_high: "Too high", st_ok: "OK",
    elig70: "The patient is 70+, so Ayushman Bharat covers this treatment. This whole bill could be ₹0.",
    eligcard: "The patient has an Ayushman card. If this treatment was under the card, this whole bill should be ₹0.",
    items_h: "Here is every charge", rates_note: "Government reference rates (CGHS / NPPA). Sample data.",
    proto_note: "Prototype: showing a sample result for your photo.",
    make_complaint: "Make a complaint", share_family: "Send to family", check_another: "Check another bill",
    next_h: "What you can do now", next_c: "We write it for you from this bill.", next_s: "Share the result on WhatsApp or SMS.", next_a: "Start again with a new photo.",
    res_share: "Jagrupee: {x} may be extra on the hospital bill. Free treatment should stay free. Helpline 14555.",

    treat_h1: "Is my treatment free?", treat_sub: "Tell us the treatment. We check if Ayushman Bharat covers it.",
    q_treat: "Which treatment?", treat_ph: "Type or speak, e.g. eye surgery", speak: "Speak",
    check_treat: "Check",
    covered_h: "This treatment is free", cov_70: "Everyone aged 70+ gets it free, whatever their income.",
    cov_card: "Free with an Ayushman card. No card? Ask at the hospital's Ayushman desk or call 14555.",
    free_h: "What is free", free1: "Operation and stay", free2: "Medicines", free3: "Tests and scans", free4: "Food",
    free5: "3 days before and 15 days after", carry: "Carry your Aadhaar card.",
    hosp_h: "Ayushman hospitals near you", paid0: "paid ₹0", sample_data: "Sample data",
    show_rights: "Show Rights Screen", check_another_t: "Check another treatment",
    nf_h: "We couldn't find this treatment", nf_p: "Try another name, or call 14555 and ask.", call_14555: "Call 14555",

    meter_h1: "₹0 Meter", meter_sub: "In the hospital? Each time someone asks for money, note it here. We tell you if it is allowed.",
    should_pay: "You should pay", asked_so_far: "Asked so far",
    taken_rules: "{x} was taken against the rules.",
    log_demand: "Log a money demand", demands_h: "Money demands", no_demands: "Nothing logged yet.",
    clear_all: "Clear all", paid: "Paid", not_paid: "Not paid",
    how_much: "How much did they ask?", what_for: "What for?", did_pay: "Did you pay?", save: "Save",
    saved_no: "This is not allowed! Show the Rights Screen.", saved_ok: "Saved.",
    meter_speak: "The hospital asked {x} so far. You should pay zero rupees.",
    show_staff: "Show this to hospital staff",

    complaint_h1: "Make a complaint", complaint_sub: "We have written it for you. Check the names and send it.",
    f_patient: "Patient's name", f_hospital: "Hospital", your_complaint: "Your complaint",
    copy: "Copy complaint", copied: "Copied!", share: "Share",
    where_send: "Where to send it", w1: "Call 14555", w1s: "Free · 24x7", w2: "File online (CGRMS)",
    w3: "Ayushman desk at the hospital", w3s: "Ask for the Arogya Mitra", call: "Call", open: "Open",

    no_voice: "Voice is not available in this browser.", no_mic: "Mic is not available here. Please type.",
    listening: "Listening… speak now", mic_err: "Couldn't hear that. Please try again.",

    journey_h: "Your hospital journey", j_before: "Before", j_during: "During", j_after: "After",
    how_h: "How it works", why_h: "Why it matters",
    how_bill: ["Take a photo of the bill", "We read every line and price", "Each charge is checked with CGHS and NPPA rates", "You see what is extra, in simple words"],
    why_bill: "Hospital bills are long and hard to read. Many families pay extra without knowing.",
    how_treat: ["Tell us the treatment, by typing or speaking", "We check if Ayushman Bharat covers it", "See what is free, and hospitals where patients paid ₹0"],
    why_treat: "Everyone aged 70+ is covered for free. Many families still don’t know it.",
    how_meter: ["Each time staff ask for money, note it here", "We tell you at once if it is allowed", "If it isn’t, show the Rights Screen"],
    why_meter: "Ayushman treatment is cashless. No deposit is allowed, and every note becomes proof.",
    how_complaint: ["We write the complaint from your records", "Check the names and copy it", "Send it to 14555 or the CGRMS portal"],
    why_complaint: "A complaint with proof is quicker to check, and the money can be returned.",
    help_h: "Asked to pay for free treatment?", help_p: "Call the PM-JAY helpline. Free, 24x7.",
    proto_foot: "Prototype with sample data"
  },
  mr: {
    topbar: "मोफत उपचारासाठी पैसे मागितले? <b>14555</b> वर कॉल करा",
    prototype: "प्रोटोटाइप", features: "सुविधा",
    nav_bill: "बिल तपासा", nav_treat: "उपचार", nav_meter: "₹0 मीटर", nav_complaint: "तक्रार",
    back: "मागे", listen: "ऐका", close: "बंद करा", dark_mode: "डार्क मोड", light_mode: "लाइट मोड",
    home_h1: "मोफत उपचार मोफतच राहिला पाहिजे.",
    home_sub: "हॉस्पिटलचे बिल तपासा, तुमचे हक्क जाणून घ्या आणि सहज तक्रार करा. तुमच्या भाषेत, आवाजासह.",
    btn_bill: "हॉस्पिटलचे बिल तपासा", btn_bill_sub: "बिलाचा फोटो काढा. आम्ही प्रत्येक शुल्क सरकारी दरांशी तपासून जास्तीचे पैसे दाखवू.",
    btn_treat: "माझा उपचार मोफत आहे का?", btn_treat_sub: "आयुष्मान भारत अंतर्गत तपासा.",
    link_meter: "हॉस्पिटल आत्ता पैसे मागत आहे?", link_meter_cta: "₹0 मीटर उघडा",
    link_complaint: "तक्रार करा", link_complaint_sub: "आम्ही तुमच्यासाठी लिहून देऊ.",
    privacy: "तुमचे बिल तुमच्या फोनवरच राहते. साइन-अपची गरज नाही.",
    textsize: "अक्षरांचा आकार", sample_note: "प्रोटोटाइप · फक्त नमुना माहिती",

    step: "पायरी {a} / {b}",
    bill_h1: "चला, हॉस्पिटलचे बिल तपासूया",
    upload_title: "बिलाचा फोटो काढा", upload_hint: "सर्व किमती स्पष्ट दिसल्या पाहिजेत.",
    use_sample: "नमुना बिल वापरून पहा", sample_who: "रमेश, 72 · डोळ्याची शस्त्रक्रिया · नाशिक", or: "किंवा", retake: "फोटो बदला",
    q_age: "रुग्णाचे वय किती आहे?", age_u60: "60 पेक्षा कमी", age_60: "60–69", age_70: "70 किंवा जास्त",
    q_card: "त्यांच्याकडे आयुष्मान कार्ड आहे का?", yes: "हो", no: "नाही", dk: "माहीत नाही",
    check_bill: "बिल तपासा", bill_need: "आधी फोटो जोडा आणि वय निवडा.",
    reading_h: "तुमचे बिल तपासत आहोत", reading1: "बिलाची प्रत्येक ओळ वाचत आहोत", reading2: "प्रत्येक शुल्क सरकारी दरांशी तपासत आहोत", reading3: "सोप्या शब्दांत लिहित आहोत",
    res_label: "आम्हाला आढळले", res_big_sub: "या बिलात जास्त लावले असू शकतात", res_meta: "एकूण बिल {x} · {n} बाबी तपासल्या",
    fair_lbl: "योग्य किंमत", extra_lbl: "जास्तीचे",
    st_no: "नियमबाह्य", st_high: "जास्त दर", st_ok: "ठीक",
    elig70: "रुग्ण 70+ आहेत, त्यामुळे आयुष्मान भारत हा उपचार कव्हर करते. हे संपूर्ण बिल ₹0 असू शकते.",
    eligcard: "रुग्णाकडे आयुष्मान कार्ड आहे. हा उपचार कार्डवर झाला असल्यास हे संपूर्ण बिल ₹0 असायला हवे.",
    items_h: "प्रत्येक शुल्क पहा", rates_note: "सरकारी संदर्भ दर (CGHS / NPPA). नमुना माहिती.",
    proto_note: "प्रोटोटाइप: तुमच्या फोटोसाठी नमुना निकाल दाखवत आहोत.",
    make_complaint: "तक्रार करा", share_family: "कुटुंबाला पाठवा", check_another: "दुसरे बिल तपासा",
    next_h: "आता तुम्ही काय करू शकता", next_c: "या बिलावरून आम्ही तक्रार लिहून देतो.", next_s: "निकाल WhatsApp किंवा SMS ने पाठवा.", next_a: "नवीन फोटोसह पुन्हा सुरू करा.",
    res_share: "Jagrupee: हॉस्पिटल बिलात {x} जास्त लावले असू शकतात. मोफत उपचार मोफतच राहिला पाहिजे. हेल्पलाइन 14555.",

    treat_h1: "माझा उपचार मोफत आहे का?", treat_sub: "उपचाराचे नाव सांगा. आम्ही आयुष्मान भारत कव्हर तपासू.",
    q_treat: "कोणता उपचार?", treat_ph: "टाइप करा किंवा बोला, उदा. मोतीबिंदू", speak: "बोला",
    check_treat: "तपासा",
    covered_h: "हा उपचार मोफत आहे", cov_70: "70+ वयाच्या सर्वांना हा उपचार मोफत मिळतो, उत्पन्न कितीही असो.",
    cov_card: "आयुष्मान कार्ड असल्यास मोफत. कार्ड नाही? हॉस्पिटलच्या आयुष्मान डेस्कवर विचारा किंवा 14555 वर कॉल करा.",
    free_h: "काय मोफत आहे", free1: "ऑपरेशन आणि राहणे", free2: "औषधे", free3: "तपासण्या आणि स्कॅन", free4: "जेवण",
    free5: "उपचारापूर्वी 3 दिवस आणि नंतर 15 दिवस", carry: "सोबत आधार कार्ड न्या.",
    hosp_h: "जवळची आयुष्मान हॉस्पिटल्स", paid0: "जणांनी ₹0 दिले", sample_data: "नमुना माहिती",
    show_rights: "हक्क स्क्रीन दाखवा", check_another_t: "दुसरा उपचार तपासा",
    nf_h: "हा उपचार सापडला नाही", nf_p: "दुसरे नाव वापरून पहा किंवा 14555 वर कॉल करून विचारा.", call_14555: "14555 वर कॉल करा",

    meter_h1: "₹0 मीटर", meter_sub: "हॉस्पिटलमध्ये आहात? कोणी पैसे मागितले की इथे नोंद करा. ते नियमात आहे का ते आम्ही सांगू.",
    should_pay: "तुम्ही द्यायचे", asked_so_far: "आतापर्यंत मागितले",
    taken_rules: "{x} नियमांविरुद्ध घेतले गेले.",
    log_demand: "पैशांची मागणी नोंदवा", demands_h: "नोंदवलेल्या मागण्या", no_demands: "अजून काही नोंद नाही.",
    clear_all: "सर्व पुसा", paid: "दिले", not_paid: "दिले नाहीत",
    how_much: "किती पैसे मागितले?", what_for: "कशासाठी?", did_pay: "तुम्ही पैसे दिले का?", save: "नोंद करा",
    saved_no: "हे नियमबाह्य आहे! हक्क स्क्रीन दाखवा.", saved_ok: "नोंद झाली.",
    meter_speak: "हॉस्पिटलने आतापर्यंत {x} मागितले. तुम्ही शून्य रुपये द्यायचे आहेत.",
    show_staff: "हे हॉस्पिटल स्टाफला दाखवा",

    complaint_h1: "तक्रार करा", complaint_sub: "आम्ही तक्रार लिहून ठेवली आहे. नावे तपासा आणि पाठवा.",
    f_patient: "रुग्णाचे नाव", f_hospital: "हॉस्पिटल", your_complaint: "तुमची तक्रार",
    copy: "तक्रार कॉपी करा", copied: "कॉपी झाले!", share: "पाठवा",
    where_send: "कुठे पाठवायची", w1: "14555 वर कॉल करा", w1s: "मोफत · 24x7", w2: "ऑनलाइन तक्रार (CGRMS)",
    w3: "हॉस्पिटलमधील आयुष्मान डेस्क", w3s: "आरोग्य मित्रांना भेटा", call: "कॉल", open: "उघडा",

    no_voice: "या ब्राउझरमध्ये आवाज उपलब्ध नाही.", no_mic: "इथे माइक उपलब्ध नाही. कृपया टाइप करा.",
    listening: "ऐकत आहोत… आता बोला", mic_err: "आवाज समजला नाही. पुन्हा प्रयत्न करा.",

    journey_h: "तुमचा हॉस्पिटल प्रवास", j_before: "आधी", j_during: "दरम्यान", j_after: "नंतर",
    how_h: "हे कसे काम करते", why_h: "हे का महत्त्वाचे",
    how_bill: ["बिलाचा फोटो काढा", "आम्ही प्रत्येक ओळ आणि किंमत वाचतो", "प्रत्येक शुल्क CGHS आणि NPPA दरांशी तपासले जाते", "जास्तीचे पैसे सोप्या शब्दांत दिसतात"],
    why_bill: "हॉस्पिटलची बिले मोठी आणि समजायला अवघड असतात. अनेक कुटुंबे नकळत जास्त पैसे देतात.",
    how_treat: ["उपचाराचे नाव टाइप करा किंवा बोला", "आयुष्मान भारत कव्हर आहे का ते आम्ही तपासतो", "काय मोफत आहे आणि जिथे रुग्णांनी ₹0 दिले ती हॉस्पिटल्स पहा"],
    why_treat: "70+ वयाच्या सर्वांना मोफत कव्हर आहे. पण अनेक कुटुंबांना हे माहीत नाही.",
    how_meter: ["स्टाफने पैसे मागितले की इथे नोंद करा", "ते नियमात आहे का ते लगेच कळते", "नियमबाह्य असल्यास हक्क स्क्रीन दाखवा"],
    why_meter: "आयुष्मान उपचार कॅशलेस आहे. डिपॉझिट घेता येत नाही, आणि प्रत्येक नोंद पुरावा बनते.",
    how_complaint: ["तुमच्या नोंदींवरून आम्ही तक्रार लिहितो", "नावे तपासा आणि कॉपी करा", "14555 किंवा CGRMS पोर्टलवर पाठवा"],
    why_complaint: "पुराव्यासह केलेली तक्रार लवकर तपासली जाते आणि पैसे परत मिळू शकतात.",
    help_h: "मोफत उपचारासाठी पैसे मागितले?", help_p: "PM-JAY हेल्पलाइनवर कॉल करा. मोफत, 24x7.",
    proto_foot: "नमुना माहितीसह प्रोटोटाइप"
  }
};

/* ---------- SAMPLE bill (sample prices; reference rates are illustrative) ---------- */
const BILL = {
  hospital: "ASHA CARE HOSPITAL", city: "Nashik", no: "4821", date: "15/12/2026", patient: "Ramesh Pawar (72)",
  items: [
    { name: { en: "Cataract surgery", mr: "मोतीबिंदू शस्त्रक्रिया" }, charged: 28000, fair: 18000, status: "high",
      why: { en: "Higher than the government rate (₹18,000).", mr: "सरकारी दरापेक्षा (₹18,000) जास्त." } },
    { name: { en: "Eye drops × 2", mr: "डोळ्याचे ड्रॉप्स × 2" }, charged: 840, fair: 370, status: "no",
      why: { en: "Charged above MRP (₹370). This is not allowed.", mr: "MRP (₹370) पेक्षा जास्त आकारले. हे नियमबाह्य आहे." } },
    { name: { en: "Blood tests", mr: "रक्त तपासण्या" }, charged: 1800, fair: 450, status: "high",
      why: { en: "4 times the government rate (₹450).", mr: "सरकारी दराच्या (₹450) 4 पट." } },
    { name: { en: "Misc. charges", mr: "इतर शुल्क" }, charged: 2500, fair: 0, status: "high",
      why: { en: "No details given. Ask for a written breakup.", mr: "तपशील दिलेला नाही. लेखी तपशील मागा." } },
    { name: { en: "Lens (IOL)", mr: "लेन्स (IOL)" }, charged: 12000, fair: 12000, status: "ok",
      why: { en: "Normal price.", mr: "योग्य किंमत." } },
    { name: { en: "Room, 1 day", mr: "खोली, 1 दिवस" }, charged: 3000, fair: 3000, status: "ok",
      why: { en: "Normal price.", mr: "योग्य किंमत." } }
  ]
};

/* ---------- treatments covered under PM-JAY (sample list) ---------- */
const TREATMENTS = [
  { id: "cataract", name: { en: "Eye surgery (cataract)", mr: "मोतीबिंदू शस्त्रक्रिया" }, keys: ["eye", "cataract", "motibindu", "मोतीबिंदू", "डोळ", "मोतियाबिंद", "आँख"] },
  { id: "dialysis", name: { en: "Dialysis", mr: "डायलिसिस" }, keys: ["dialysis", "kidney", "डायलिसिस", "किडनी"] },
  { id: "hernia", name: { en: "Hernia surgery", mr: "हर्निया शस्त्रक्रिया" }, keys: ["hernia", "हर्निया"] },
  { id: "knee", name: { en: "Knee replacement", mr: "गुडघा प्रत्यारोपण" }, keys: ["knee", "गुडघ", "घुटन"] },
  { id: "heart", name: { en: "Heart stent", mr: "हृदय स्टेंट" }, keys: ["heart", "stent", "angioplasty", "हृदय", "स्टेंट", "हार्ट"] }
];

/* ---------- SAMPLE hospitals (fictional names; trust = % of patients who paid ₹0) ---------- */
const HOSPITALS = [
  { name: { en: "Asha Care Hospital", mr: "आशा केअर हॉस्पिटल" }, km: 2.1, trust: 96 },
  { name: { en: "Godavari Netralaya", mr: "गोदावरी नेत्रालय" }, km: 3.4, trust: 74 },
  { name: { en: "Shree Multispeciality", mr: "श्री मल्टिस्पेशालिटी" }, km: 5.0, trust: 41 }
];

/* ---------- ₹0 Meter demand types ---------- */
const DT = {
  deposit:   { en: "Deposit",       mr: "डिपॉझिट",     verdict: "no",   why: { en: "Ayushman treatment is cashless. No deposit.", mr: "आयुष्मान उपचार कॅशलेस आहे. डिपॉझिट नाही." } },
  medicines: { en: "Medicines",     mr: "औषधे",        verdict: "no",   why: { en: "Medicines are part of the package.", mr: "औषधे पॅकेजमध्ये समाविष्ट आहेत." } },
  tests:     { en: "Tests",         mr: "तपासण्या",     verdict: "no",   why: { en: "Tests are part of the package.", mr: "तपासण्या पॅकेजमध्ये समाविष्ट आहेत." } },
  other:     { en: "Other charge",  mr: "इतर शुल्क",    verdict: "high", why: { en: "Ask for a written bill before paying.", mr: "पैसे देण्यापूर्वी लेखी बिल मागा." } }
};

const SAMPLE_DEMANDS = [
  { id: 1, type: "deposit", amount: 10000, paid: true, time: "2026-12-14T10:20:00" },
  { id: 2, type: "medicines", amount: 1850, paid: true, time: "2026-12-14T16:05:00" }
];
