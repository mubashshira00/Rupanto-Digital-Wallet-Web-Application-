const api = {
  async request(url, options = {}) {
    let response;
    try {
      response = await fetch(url, {
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        ...options
      });
    } catch (error) {
      throw new Error("Server is not running. In VS Code Terminal, run: npm.cmd start");
    }
    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.message || "Something went wrong");
    }
    return data;
  },
  get(url) {
    return this.request(url);
  },
  post(url, body) {
    return this.request(url, { method: "POST", body: JSON.stringify(body) });
  },
  put(url, body) {
    return this.request(url, { method: "PUT", body: JSON.stringify(body) });
  },
  delete(url) {
    return this.request(url, { method: "DELETE" });
  }
};

const translations = {
  bn: {
    "Dashboard": "ড্যাশবোর্ড",
    "Check Bonus": "বোনাস দেখুন",
    "Users": "ব্যবহারকারী",
    "Transactions": "লেনদেন",
    "Logout": "লগআউট",
    "Welcome": "স্বাগতম",
    "Loading...": "লোড হচ্ছে...",
    "Wallet Balance": "ওয়ালেট ব্যালেন্স",
    "Send Money": "টাকা পাঠান",
    "Add Money": "টাকা যোগ করুন",
    "Mobile Recharge": "মোবাইল রিচার্জ",
    "Cash Out": "ক্যাশ আউট",
    "Pay Bill": "বিল পরিশোধ",
    "More Services": "আরও সেবা",
    "Other Services": "অন্যান্য সেবা",
    "Manage Other Services": "অন্যান্য সেবা পরিচালনা",
    "Travel Ticket": "ভ্রমণ টিকিট",
    "Shopping": "শপিং",
    "Shopping Payment": "শপিং পেমেন্ট",
    "Create Shopping Scan Code": "শপিং স্ক্যান কোড তৈরি করুন",
    "Generate Scan Code": "স্ক্যান কোড তৈরি করুন",
    "Customer Scan Code": "গ্রাহকের স্ক্যান কোড",
    "Scan Code Text": "স্ক্যান কোড টেক্সট",
    "Copy Scan Code": "স্ক্যান কোড কপি করুন",
    "Shop Phone": "দোকানের ফোন",
    "Order Note": "অর্ডার নোট",
    "Food Pay": "ফুড পে",
    "Scan QR Payment": "QR পেমেন্ট স্ক্যান",
    "Scan Code Payment": "স্ক্যান কোড পেমেন্ট",
    "Pay With Scan Code": "স্ক্যান কোড দিয়ে পেমেন্ট",
    "Paste the Rupanto payment scan code from a merchant, review the details, then confirm payment.": "মার্চেন্টের রূপান্তর পেমেন্ট স্ক্যান কোড পেস্ট করুন, তথ্য দেখুন, তারপর পেমেন্ট নিশ্চিত করুন।",
    "Scan Code": "স্ক্যান কোড",
    "Check Scan Code": "স্ক্যান কোড যাচাই করুন",
    "Use Scan Code": "স্ক্যান কোড ব্যবহার করুন",
    "Transaction History": "লেনদেনের ইতিহাস",
    "Recent Transactions": "সাম্প্রতিক লেনদেন",
    "View all": "সব দেখুন",
    "Type": "ধরন",
    "From": "প্রেরক",
    "To": "প্রাপক",
    "Amount": "পরিমাণ",
    "Receiver Phone": "প্রাপকের ফোন",
    "Mobile Number": "মোবাইল নম্বর",
    "Operator": "অপারেটর",
    "Recharge": "রিচার্জ",
    "Agent Phone": "এজেন্ট ফোন",
    "Biller": "বিল প্রদানকারী",
    "Account Number": "অ্যাকাউন্ট নম্বর",
    "Savings Deposit": "সঞ্চয় জমা",
    "Request Loan": "ঋণের আবেদন",
    "Receive Remittance": "রেমিট্যান্স গ্রহণ",
    "Education Fee": "শিক্ষা ফি",
    "Deposit": "জমা দিন",
    "Request": "আবেদন করুন",
    "Receive": "গ্রহণ করুন",
    "Pay Fee": "ফি দিন",
    "Institution": "প্রতিষ্ঠান",
    "Student ID": "শিক্ষার্থী আইডি",
    "Sender Name": "প্রেরকের নাম",
    "No transactions yet": "এখনও কোনো লেনদেন নেই",
    "System": "সিস্টেম",
    "Service": "সেবা",
    "Rupanto Login": "রূপান্তর লগইন",
    "Access your demo wallet dashboard.": "আপনার ডেমো ওয়ালেট ড্যাশবোর্ডে প্রবেশ করুন।",
    "Phone": "ফোন",
    "Password": "পাসওয়ার্ড",
    "Login": "লগইন",
    "OTP Verification": "OTP যাচাই",
    "Enter OTP": "OTP লিখুন",
    "Verify OTP": "OTP যাচাই করুন",
    "Back to Login": "লগইনে ফিরে যান",
    "New user?": "নতুন ব্যবহারকারী?",
    "Create account": "অ্যাকাউন্ট তৈরি করুন",
    "Create Rupanto Account": "রূপান্তর অ্যাকাউন্ট তৈরি করুন",
    "A wallet will be created automatically.": "একটি ওয়ালেট স্বয়ংক্রিয়ভাবে তৈরি হবে।",
    "Name": "নাম",
    "Email": "ইমেইল",
    "Register": "রেজিস্টার",
    "Already registered?": "আগেই রেজিস্টার করেছেন?",
    "Users CRUD": "ব্যবহারকারী ব্যবস্থাপনা",
    "Create, read, update, and delete wallet users.": "ওয়ালেট ব্যবহারকারী তৈরি, দেখা, পরিবর্তন ও মুছে ফেলুন।",
    "Add New User": "নতুন ব্যবহারকারী যোগ করুন",
    "ID": "আইডি",
    "Balance": "ব্যালেন্স",
    "Actions": "অ্যাকশন",
    "Add User": "ব্যবহারকারী যোগ করুন",
    "Edit User": "ব্যবহারকারী সম্পাদনা",
    "Save User": "সংরক্ষণ করুন",
    "No users found": "কোনো ব্যবহারকারী পাওয়া যায়নি",
    "Transaction History": "লেনদেনের ইতিহাস",
    "Read all add-money and send-money records.": "সব টাকা যোগ ও টাকা পাঠানোর রেকর্ড দেখুন।",
    "Sender": "প্রেরক",
    "Receiver": "প্রাপক",
    "Note": "নোট",
    "Date": "তারিখ",
    "No transactions found": "কোনো লেনদেন পাওয়া যায়নি",
    "Showing your saved demo transactions": "আপনার সংরক্ষিত ডেমো লেনদেন দেখানো হচ্ছে",
    "QR Payment Support": "QR পেমেন্ট সাপোর্ট",
    "Merchant QR": "মার্চেন্ট QR",
    "Generate Payment QR": "পেমেন্ট QR তৈরি করুন",
    "Create a Rupanto payment QR code. A customer can scan it and pay from their wallet.": "রূপান্তর পেমেন্ট QR কোড তৈরি করুন। গ্রাহক এটি স্ক্যান করে ওয়ালেট থেকে পেমেন্ট করতে পারবেন।",
    "Merchant Phone": "মার্চেন্ট ফোন",
    "Generate QR": "QR তৈরি করুন",
    "Customer Scan Code": "গ্রাহকের স্ক্যান কোড",
    "QR code will appear here": "QR কোড এখানে দেখা যাবে",
    "QR Code Text": "QR কোড টেক্সট",
    "Copy QR Text": "QR টেক্সট কপি করুন",
    "Open Scanner": "স্ক্যানার খুলুন",
    "Scan QR": "QR স্ক্যান",
    "Scan to Pay": "স্ক্যান করে পেমেন্ট",
    "Scan a Rupanto merchant QR code, review the payment details, then confirm payment.": "রূপান্তর মার্চেন্ট QR কোড স্ক্যান করুন, পেমেন্ট তথ্য দেখুন, তারপর নিশ্চিত করুন।",
    "Start Scanner": "স্ক্যানার চালু করুন",
    "Stop": "বন্ধ করুন",
    "Payment Details": "পেমেন্ট তথ্য",
    "Pay Now": "এখন পেমেন্ট করুন",
    "Raw QR Result": "QR ফলাফল",
    "Use QR Text": "QR টেক্সট ব্যবহার করুন",
    "Security Update": "নিরাপত্তা আপডেট",
    "OTP Verification Added": "OTP যাচাই যোগ হয়েছে",
    "This update page explains the planned OTP protection for Rupanto accounts. OTP verification adds an extra step before sensitive actions so wallet activity is safer.": "এই আপডেট পেজে রূপান্তর অ্যাকাউন্টের OTP নিরাপত্তা ব্যাখ্যা করা হয়েছে। OTP যাচাই সংবেদনশীল কাজের আগে অতিরিক্ত ধাপ যোগ করে।",
    "Register": "রেজিস্টার",
    "Verify": "যাচাই",
    "Protect": "সুরক্ষা",
    "Create Account": "অ্যাকাউন্ট তৈরি করুন",
    "Back": "ফিরে যান",
    "Success": "সফল",
    "Error": "ত্রুটি",
    "Warning": "সতর্কতা",
    "Money added successfully": "টাকা সফলভাবে যোগ হয়েছে",
    "Money sent successfully": "টাকা সফলভাবে পাঠানো হয়েছে",
    "Mobile recharge successful": "মোবাইল রিচার্জ সফল হয়েছে",
    "Cash out successful": "ক্যাশ আউট সফল হয়েছে",
    "Bill payment successful": "বিল পেমেন্ট সফল হয়েছে",
    "Savings deposit successful": "সঞ্চয় জমা সফল হয়েছে",
    "Loan disbursed": "ঋণ প্রদান হয়েছে",
    "Remittance received": "রেমিট্যান্স গ্রহণ হয়েছে",
    "Education fee paid": "শিক্ষা ফি পরিশোধ হয়েছে",
    "Insufficient balance": "পর্যাপ্ত ব্যালেন্স নেই",
    "Amount must be a whole taka amount greater than 0": "পরিমাণ অবশ্যই ০-এর বেশি পূর্ণ টাকা হতে হবে",
    "Server is not running. In VS Code Terminal, run: npm.cmd start": "সার্ভার চলছে না। VS Code Terminal-এ চালান: npm.cmd start",
    "Something went wrong": "কিছু ভুল হয়েছে"
    ,
    "Digital wallet for everyday Bangladesh": "প্রতিদিনের বাংলাদেশের জন্য ডিজিটাল ওয়ালেট",
    "Fast, secure payments from one simple app": "একটি সহজ অ্যাপ থেকে দ্রুত ও নিরাপদ পেমেন্ট",
    "Send money, recharge mobile, pay bills, shop, save, and manage daily transactions with confidence.": "আত্মবিশ্বাসের সঙ্গে টাকা পাঠান, মোবাইল রিচার্জ করুন, বিল দিন, কেনাকাটা করুন, সঞ্চয় করুন এবং দৈনন্দিন লেনদেন পরিচালনা করুন।",
    "Open Dashboard": "ড্যাশবোর্ড খুলুন",
    "View Transactions": "লেনদেন দেখুন",
    "24/7 Access": "২৪/৭ অ্যাক্সেস",
    "Password Login": "পাসওয়ার্ড লগইন",
    "Available Balance": "উপলব্ধ ব্যালেন্স",
    "Send": "পাঠান",
    "Pay": "পেমেন্ট",
    "Recent Activity": "সাম্প্রতিক কার্যক্রম",
    "Electricity bill paid": "বিদ্যুৎ বিল পরিশোধ হয়েছে",
    "Mobile recharge complete": "মোবাইল রিচার্জ সম্পন্ন",
    "Welcome offer": "স্বাগতম অফার",
    "Today's bonus": "আজকের বোনাস",
    "Check today's Rupanto bonus": "আজকের রূপান্তর বোনাস দেখুন",
    "Open an account, complete activities, and check the current rewards you can unlock.": "অ্যাকাউন্ট খুলুন, কাজগুলো সম্পন্ন করুন এবং বর্তমান পুরস্কারগুলো দেখুন।",
    "Join now to unlock your welcome bonus": "স্বাগতম বোনাস পেতে এখনই যোগ দিন",
    "Open account, set your PIN, and complete simple first-month activities to unlock rewards.": "অ্যাকাউন্ট খুলুন, PIN সেট করুন এবং পুরস্কার পেতে প্রথম মাসের সহজ কাজগুলো সম্পন্ন করুন।",
    "Account Bonus": "অ্যাকাউন্ট বোনাস",
    "Recharge Cashback": "রিচার্জ ক্যাশব্যাক",
    "Pay & Bill": "পেমেন্ট ও বিল",
    "All-in-one wallet": "সব সেবার এক ওয়ালেট",
    "One app that does it all": "এক অ্যাপেই সব কাজ",
    "From daily needs to bigger plans, keep every transaction close at hand.": "দৈনন্দিন প্রয়োজন থেকে বড় পরিকল্পনা, সব লেনদেন রাখুন হাতের কাছে।",
    "What's new": "নতুন কী আছে",
    "Smarter updates for your digital wallet": "আপনার ডিজিটাল ওয়ালেটের জন্য স্মার্ট আপডেট",
    "Stay informed about new features, security improvements, and exclusive Rupanto offers.": "নতুন ফিচার, নিরাপত্তা উন্নয়ন এবং রূপান্তরের বিশেষ অফার সম্পর্কে জানুন।",
    "New Feature": "নতুন ফিচার",
    "Pay merchants instantly using QR scanning.": "QR স্ক্যান করে মার্চেন্টকে তাৎক্ষণিক পেমেন্ট করুন।",
    "Try Now": "এখন চেষ্টা করুন",
    "Extra account protection for safer transactions.": "নিরাপদ লেনদেনের জন্য অতিরিক্ত অ্যাকাউন্ট সুরক্ষা।",
    "Learn More": "আরও জানুন",
    "Limited Offer": "সীমিত অফার",
    "Zero Transfer Fee Week": "জিরো ট্রান্সফার ফি সপ্তাহ",
    "Enjoy free wallet transfers for a limited time.": "সীমিত সময়ের জন্য বিনামূল্যে ওয়ালেট ট্রান্সফার উপভোগ করুন।",
    "View Offer": "অফার দেখুন",
    "Join now": "এখনই যোগ দিন",
    "Open your account right now": "এখনই আপনার অ্যাকাউন্ট খুলুন",
    "Download app": "অ্যাপ ডাউনলোড",
    "Available on Play Store and App Store": "Play Store এবং App Store-এ পাওয়া যায়",
    "Generate QR": "QR তৈরি করুন",
    "FAQ": "সাধারণ প্রশ্ন",
    "Want to know more?": "আরও জানতে চান?",
    "Where can I see offer details?": "অফারের বিস্তারিত কোথায় দেখব?",
    "How do I open an account?": "আমি কীভাবে অ্যাকাউন্ট খুলব?",
    "Transfer instantly to any Rupanto user.": "যেকোনো রূপান্তর ব্যবহারকারীকে তাৎক্ষণিক টাকা পাঠান।",
    "Recharge prepaid and postpaid numbers in seconds.": "কয়েক সেকেন্ডে প্রিপেইড ও পোস্টপেইড নম্বর রিচার্জ করুন।",
    "Withdraw money from nearby agents whenever needed.": "প্রয়োজনে কাছের এজেন্ট থেকে টাকা তুলুন।",
    "Pay merchants without carrying cash.": "নগদ টাকা ছাড়াই মার্চেন্টকে পেমেন্ট করুন।",
    "Top up your wallet from bank or card.": "ব্যাংক বা কার্ড থেকে ওয়ালেটে টাকা যোগ করুন।",
    "Pay utility bills and keep digital receipts.": "ইউটিলিটি বিল দিন এবং ডিজিটাল রসিদ রাখুন।",
    "Build savings plans directly from the app.": "অ্যাপ থেকেই সঞ্চয় পরিকল্পনা তৈরি করুন।",
    "Request eligible loans without branch visits.": "শাখায় না গিয়েই যোগ্য ঋণের আবেদন করুন।",
    "Receive money from abroad instantly.": "বিদেশ থেকে টাকা তাৎক্ষণিক গ্রহণ করুন।",
    "Pay school, college, and university fees online.": "স্কুল, কলেজ ও বিশ্ববিদ্যালয়ের ফি অনলাইনে দিন।",
    "Edit": "সম্পাদনা",
    "Delete": "মুছুন",
    "Delete this user?": "এই ব্যবহারকারী মুছে ফেলবেন?",
    "User deleted": "ব্যবহারকারী মুছে ফেলা হয়েছে",
    "User updated": "ব্যবহারকারী আপডেট হয়েছে",
    "User created": "ব্যবহারকারী তৈরি হয়েছে"
  }
};

const originalTextNodes = new WeakMap();

// The checked-in Bangla dictionary is currently mojibake. Keep the language
// control available, but avoid replacing good English copy with corrupted text.
translations.bn = {};

function currentLanguage() {
  return localStorage.getItem("rupantoLanguage") || "en";
}

function translateText(value, language = currentLanguage()) {
  if (language === "en") return value;
  const dictionary = translations[language] || {};
  let translated = dictionary[value] || value;
  Object.entries(dictionary).forEach(([english, translatedValue]) => {
    translated = translated.replaceAll(english, translatedValue);
  });
  return translated;
}

function translatePage(language = currentLanguage()) {
  document.documentElement.lang = language === "bn" ? "bn" : "en";

  document.querySelectorAll("[placeholder]").forEach((element) => {
    if (!element.dataset.i18nPlaceholder) {
      element.dataset.i18nPlaceholder = element.getAttribute("placeholder") || "";
    }
    element.setAttribute("placeholder", translateText(element.dataset.i18nPlaceholder, language));
  });

  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      const parent = node.parentElement;
      if (!parent || ["SCRIPT", "STYLE", "TEXTAREA"].includes(parent.tagName)) {
        return NodeFilter.FILTER_REJECT;
      }
      return node.nodeValue.trim() ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
    }
  });

  const nodes = [];
  while (walker.nextNode()) {
    nodes.push(walker.currentNode);
  }

  nodes.forEach((node) => {
    if (!originalTextNodes.has(node)) {
      originalTextNodes.set(node, node.nodeValue);
    }
    const original = originalTextNodes.get(node);
    const leading = original.match(/^\s*/)[0];
    const trailing = original.match(/\s*$/)[0];
    node.nodeValue = `${leading}${translateText(original.trim(), language)}${trailing}`;
  });

  document.querySelectorAll(".language-toggle").forEach((button) => {
    button.textContent = language === "bn" ? "English" : "বাংলা";
    button.setAttribute("aria-label", language === "bn" ? "Switch to English" : "বাংলায় দেখুন");
  });
}

function setLanguage(language) {
  localStorage.setItem("rupantoLanguage", language);
  localStorage.setItem("rupantoLanguagePromptSeen", "true");
  translatePage(language);
  document.querySelectorAll("[data-language-option]").forEach((button) => {
    button.classList.toggle("active", button.dataset.languageOption === language);
  });
}

function addLanguageMenu() {
  if (document.querySelector(".language-control")) return;

  const existingMorePanel = document.querySelector(".more-panel");
  if (existingMorePanel) {
    const control = document.createElement("div");
    control.className = "language-control language-control-panel";
    control.innerHTML = `
      <span>Language</span>
      <button type="button" data-language-option="en">English</button>
      <button type="button" data-language-option="bn">Bangla</button>
    `;
    existingMorePanel.appendChild(control);
    bindLanguageOptions(control);
    updateLanguageOptions();
    return;
  }

  const menu = document.createElement("div");
  menu.className = "language-control language-control-inline";
  menu.innerHTML = `
    <button type="button" data-language-option="en">English</button>
    <button type="button" data-language-option="bn">Bangla</button>
  `;

  const host = document.querySelector(".navbar .container") || document.querySelector(".site-header") || document.body;
  host.appendChild(menu);
  bindLanguageOptions(menu);
  updateLanguageOptions();
}

function bindLanguageOptions(root = document) {
  root.querySelectorAll("[data-language-option]").forEach((button) => {
    button.addEventListener("click", () => {
      setLanguage(button.dataset.languageOption);
      const panel = button.closest(".more-panel");
      if (panel) {
        panel.classList.remove("open");
        document.querySelector(".more-button")?.setAttribute("aria-expanded", "false");
      }
    });
  });
}

function updateLanguageOptions() {
  document.querySelectorAll("[data-language-option]").forEach((button) => {
    button.classList.toggle("active", button.dataset.languageOption === currentLanguage());
  });
}

function showLanguagePrompt() {
  if (localStorage.getItem("rupantoLanguagePromptSeen")) return;

  const prompt = document.createElement("div");
  prompt.className = "language-prompt";
  prompt.innerHTML = `
    <div class="language-prompt-card" role="dialog" aria-modal="true" aria-labelledby="languagePromptTitle">
      <h2 id="languagePromptTitle">Choose language</h2>
      <p>Select your preferred language for Rupanto.</p>
      <div class="language-prompt-actions">
        <button type="button" data-prompt-language="en">English</button>
        <button type="button" data-prompt-language="bn">Bangla</button>
      </div>
    </div>
  `;
  document.body.appendChild(prompt);

  prompt.querySelectorAll("[data-prompt-language]").forEach((button) => {
    button.addEventListener("click", () => {
      setLanguage(button.dataset.promptLanguage);
      prompt.remove();
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  addLanguageMenu();
  translatePage();
  showLanguagePrompt();
});

function showAlert(message, type = "success") {
  const alertBox = document.querySelector("#alertBox");
  if (!alertBox) return;

  alertBox.innerHTML = `
    <div class="alert alert-${type} alert-dismissible fade show" role="alert">
      ${translateText(message)}
      <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
    </div>
  `;
}

async function logout() {
  await api.post("/logout", {});
  window.location.href = "/login.html";
}

function money(value) {
  const symbol = currentLanguage() === "bn" ? "৳" : "Tk";
  return `${symbol} ${Number(value || 0).toFixed(2)}`;
}

window.translatePage = translatePage;
window.translateText = translateText;
window.setLanguage = setLanguage;
