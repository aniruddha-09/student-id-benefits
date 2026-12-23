import type { City, Level } from "./profile";

export type Category = "software" | "listen" | "travel" | "flights" | "devices" | "life";
export type Art =
  | "code" | "chip" | "cloud" | "note" | "pen" | "sheet" | "cube" | "spark" | "brush" | "music" | "play"
  | "plane" | "train" | "metro" | "bus" | "laptop" | "phone" | "museum" | "bank";

/** What the student has to show. "either" means a college email or a student ID both work. */
export type Proof = "email" | "id" | "either";

export type Benefit = {
  id: string;
  name: string;
  /** The big text on the sheet: a price, a percentage or "Free". */
  get: string;
  line: string;
  category: Category;
  art: Art;
  levels?: Level[];
  minAge?: number;
  maxAge?: number;
  cities?: City[];
  proof: Proof;
  bring: string[];
  steps: string[];
  /** Conditions the site cannot check for the student. */
  catches: string[];
  /** Last day to claim, as YYYY-MM-DD. */
  ends?: string;
  /** Rupees saved a year against the normal price. Only set where both prices are known. */
  saves?: number;
  /** For flat percentages: the saving depends on what the student spends. */
  rate?: { off: number; per: "month" | "year"; ask: string };
  claim: string;
  source: { by: "official" | "news"; name: string; url: string };
};

export const CHECKED_ON = "23 December 2026";

export const CATEGORIES: Record<Category, string> = {
  software: "Software",
  travel: "Buses, metros and trains",
  listen: "Music and video",
  devices: "Laptops and phones",
  flights: "Flights",
  life: "Museums and banking",
};

const HIGHER: Level[] = ["college", "pg"];
const MAHARASHTRA: City[] = ["mumbai", "pune", "nagpur", "maharashtra"];

export const BENEFITS: Benefit[] = [
  {
    id: "github-student-pack", name: "GitHub Student Pack", get: "Free", line: "a bundle of paid developer tools",
    category: "software", art: "code", levels: HIGHER, minAge: 13, proof: "either",
    bring: ["College email", "Student ID or enrolment letter with a date on it"],
    steps: ["Sign in to GitHub and add your college email if you have one.", "Open the Student Pack page and apply.", "Upload a clear photo of your dated student ID or enrolment letter."],
    catches: ["You need to be in a degree or diploma course.", "Blurry or undated documents are a common reason for rejection."],
    claim: "https://education.github.com/pack",
    source: { by: "official", name: "GitHub Education", url: "https://github.com/education/students" },
  },
  {
    id: "github-copilot", name: "GitHub Copilot Student", get: "Free", line: "AI help while you code",
    category: "software", art: "chip", levels: HIGHER, minAge: 13, proof: "either",
    bring: ["An approved GitHub Education account"],
    steps: ["Get approved for the GitHub Student Pack first.", "Turn on Copilot Student from your GitHub Education benefits page.", "If you only see paid plans, stop and check your Education status. Don't pay."],
    catches: ["It has a monthly usage limit, so it is smaller than the paid plan.", "GitHub checks every month that you are still a student."],
    claim: "https://docs.github.com/en/copilot/how-tos/copilot-on-github/set-up-copilot/enable-copilot/set-up-for-students",
    source: { by: "official", name: "GitHub Docs", url: "https://docs.github.com/en/copilot/how-tos/copilot-on-github/set-up-copilot/enable-copilot/set-up-for-students" },
  },
  {
    id: "jetbrains", name: "JetBrains coding apps", get: "Free", line: "for a year, then renew",
    category: "software", art: "code", proof: "either", levels: HIGHER,
    bring: ["College email, GitHub Student Pack account or ISIC card"],
    steps: ["Open the JetBrains student page and apply.", "Choose how to prove you are a student.", "Accept the licence from the email they send you."],
    catches: ["A plain student ID may not be accepted. The GitHub Student Pack is the easy way in without a college email.", "For study only, not for paid work."],
    claim: "https://www.jetbrains.com/student",
    source: { by: "official", name: "JetBrains", url: "https://www.jetbrains.com/student" },
  },
  {
    id: "azure", name: "Azure for Students", get: "$100", line: "of cloud credit, no credit card",
    category: "software", art: "cloud", levels: HIGHER, minAge: 18, proof: "email",
    bring: ["College email"],
    steps: ["Open the Azure for Students page and choose to start free.", "Sign in with a Microsoft account.", "Confirm the code sent to your college email."],
    catches: ["Full-time students only.", "The credit lasts 12 months. You can renew each year while you study."],
    claim: "https://azure.microsoft.com/en-in/free/students/",
    source: { by: "official", name: "Microsoft Azure", url: "https://learn.microsoft.com/en-us/azure/education-hub/about-azure-for-students" },
  },
  {
    id: "notion", name: "Notion Plus", get: "Free", line: "the paid plan, for one person",
    category: "software", art: "note", levels: HIGHER, proof: "email",
    bring: ["College email"],
    steps: ["Make your college email the main email on your Notion account.", "Open Settings and look for the education plan.", "Switch your workspace to it."],
    catches: ["Notion does not accept student ID cards.", "Only one person per workspace, and you confirm your email again each year."],
    claim: "https://www.notion.com/product/notion-for-education",
    source: { by: "official", name: "Notion Help", url: "https://www.notion.com/help/notion-for-education" },
  },
  {
    id: "figma", name: "Figma Professional", get: "Free", line: "design and prototype for a year",
    category: "software", art: "pen", levels: HIGHER, proof: "email",
    bring: ["College email"],
    steps: ["Log in to Figma with your college email.", "Open the Figma for Education page and verify.", "Move your files into the education team."],
    catches: ["Other email addresses are rejected automatically.", "You verify again each year."],
    claim: "https://www.figma.com/education/students/",
    source: { by: "official", name: "Figma Help", url: "https://help.figma.com/hc/en-us/articles/360041061214" },
  },
  {
    id: "microsoft-365", name: "Word, Excel and PowerPoint", get: "Free", line: "on the web, with Office 365 A1",
    category: "software", art: "sheet", proof: "email",
    bring: ["School or college email"],
    steps: ["Open Microsoft's education page.", "Enter your school or college email.", "Sign up if your institution is recognised."],
    catches: ["It works only if your school or college is registered with Microsoft.", "This is the web version, not the desktop apps."],
    claim: "https://www.microsoft.com/en-in/education/products/office",
    source: { by: "official", name: "Microsoft Education", url: "https://www.microsoft.com/en-in/education/products/office" },
  },
  {
    id: "autodesk", name: "AutoCAD, Fusion and Maya", get: "Free", line: "for a year, then renew",
    category: "software", art: "cube", proof: "id",
    bring: ["Student ID, fee receipt or marksheet"],
    steps: ["Create an Autodesk account as a student.", "Upload proof that you are enrolled.", "Pick the software you need and install it."],
    catches: ["A college email alone is not enough here.", "Autodesk has a minimum age, and it is for study only."],
    claim: "https://www.autodesk.com/in/support/account/education/students-educators/overview",
    source: { by: "official", name: "Autodesk", url: "https://www.autodesk.com/in/support/account/education/students-educators/overview" },
  },
  {
    id: "google-ai-plus", name: "Google AI Plus", get: "Free", line: "for a year, with 400 GB storage",
    category: "software", art: "spark", levels: HIGHER, minAge: 18, proof: "either", ends: "2026-12-31", saves: 4000,
    bring: ["Proof that you are enrolled", "A payment method for sign-up"],
    steps: ["Open Google's student page while signed in to your own Google account.", "Verify that you are a student.", "Set a reminder to cancel before the free year ends."],
    catches: ["It can start charging you after the free year unless you cancel.", "Your college has to be on Google's list."],
    claim: "https://one.google.com/ai-student",
    source: { by: "official", name: "Google India blog", url: "https://blog.google/intl/en-in/company-news/technology/students-in-india-just-got-a-gemini-upgrade/" },
  },
  {
    id: "adobe", name: "Adobe Creative Cloud Pro", get: "₹199", line: "a month for the first year",
    category: "software", art: "brush", levels: HIGHER, minAge: 18, proof: "either",
    bring: ["College email or student ID"],
    steps: ["Ask your college first. Some Indian colleges give it to students for free.", "If not, open Adobe's student page and choose the student plan.", "Verify that you are a student at checkout."],
    catches: ["It goes up to about ₹699 a month after the first year.", "This is a 12-month plan for first-time subscribers, so leaving early can cost you."],
    claim: "https://www.adobe.com/in/education/students/creativecloud",
    source: { by: "official", name: "Adobe India", url: "https://www.adobe.com/in/creativecloud/buy/students/features.html" },
  },
  {
    id: "spotify", name: "Spotify Premium Student", get: "₹69", line: "a month instead of ₹139",
    category: "listen", art: "music", levels: HIGHER, proof: "either", saves: 840,
    bring: ["College login or proof of enrolment"],
    steps: ["Open Spotify's student page and log in.", "Find your college and verify.", "Upload proof of enrolment if it asks."],
    catches: ["Your college has to be on the list.", "When you stop being a student, it moves to the normal price."],
    claim: "https://www.spotify.com/in-en/student/",
    source: { by: "official", name: "Spotify", url: "https://www.spotify.com/in-en/student/" },
  },
  {
    id: "youtube-premium", name: "YouTube Premium Student", get: "₹89", line: "a month instead of ₹149",
    category: "listen", art: "play", levels: HIGHER, proof: "either", saves: 720,
    bring: ["College login or proof of enrolment"],
    steps: ["Open the YouTube Premium student page.", "Find your college and verify.", "Start the student plan."],
    catches: ["Full-time students only.", "It already includes YouTube Music, so you may not need another music app."],
    claim: "https://www.youtube.com/premium/student",
    source: { by: "news", name: "Business Standard", url: "https://www.business-standard.com/technology/tech-news/youtube-premium-lite-subscription-price-features-background-play-and-downloads-in-india-details-126022500521_1.html" },
  },
  {
    id: "apple-music", name: "Apple Music Student", get: "₹69", line: "a month instead of ₹139",
    category: "listen", art: "music", levels: HIGHER, proof: "either", saves: 840,
    bring: ["College email or student ID, checked through UNiDAYS"],
    steps: ["Open Apple Music and choose the student plan.", "Verify with UNiDAYS.", "Go back to Apple Music and subscribe."],
    catches: ["You can keep the student price for up to 4 years."],
    claim: "https://www.apple.com/in/apple-music/",
    source: { by: "news", name: "Business Today", url: "https://www.businesstoday.in/technology/news/story/apple-one-apple-music-gets-costlier-in-india-individual-plan-now-starts-at-543864-2026-07-20" },
  },
  {
    id: "train-home", name: "Train ticket home", get: "50% off", line: "sleeper and second class",
    category: "travel", art: "train", maxAge: 27, proof: "id", rate: { off: 0.5, per: "year", ask: "Normal sleeper fares home in a year" },
    bring: ["Railway concession form signed by your college", "Student ID"],
    steps: ["Ask your college office for the railway concession form.", "Get it signed and stamped.", "Book at a station counter with the form."],
    catches: ["Not available online. You have to book at the counter.", "Only for trips to your home town or on educational tours.", "The age limit is 25, or 27 for SC and ST students, who get 75% off."],
    claim: "https://indianrailways.gov.in/railwayboard/uploads/directorate/traffic_comm/Comm_Cir_2025/ANNEXURE%204%20%20%20%20%20%20%20General%20Rules%20for%20Concession.pdf",
    source: { by: "news", name: "StaffNews, with the railway concession list", url: "https://www.staffnews.in/2025/06/concession-on-indian-railways-in-rail-fares.html" },
  },
  {
    id: "train-pass", name: "Local train pass", get: "Half price", line: "or free for many students",
    category: "travel", art: "train", maxAge: 27, proof: "id",
    bring: ["Railway concession form signed by your college", "Student ID", "Aadhaar or other age proof"],
    steps: ["Ask your college office for the season ticket concession form.", "Get it signed and stamped.", "Buy the monthly or quarterly pass at your station counter."],
    catches: ["Second class is free between home and college for girls up to graduation and boys up to class 12, for up to 150 km.", "The age limit is 25, or 27 for SC and ST students."],
    claim: "https://indianrailways.gov.in/railwayboard/uploads/directorate/traffic_comm/Comm_Cir_2025/ANNEXURE%204%20%20%20%20%20%20%20General%20Rules%20for%20Concession.pdf",
    source: { by: "news", name: "StaffNews, with the railway concession list", url: "https://www.staffnews.in/2025/06/concession-on-indian-railways-in-rail-fares.html" },
  },
  {
    id: "best-bus", name: "BEST bus pass", get: "₹200", line: "for 60 trips in 30 days",
    category: "travel", art: "bus", cities: ["mumbai"], maxAge: 25, proof: "id",
    bring: ["Student ID", "Age proof"],
    steps: ["Open the Chalo app and go to Bus Pass.", "Choose the student pass and upload your ID.", "Pay and show the pass on the bus."],
    catches: ["For students under 26."],
    claim: "https://www.bestundertaking.com/",
    source: { by: "news", name: "The Print", url: "https://theprint.in/india/best-revises-bus-pass-rates-from-march-1-students-benefits-remain-unchanged/1984107" },
  },
  {
    id: "mumbai-metro-3", name: "Mumbai Metro Aqua Line", get: "25% off", line: "on 45 and 60 trip passes",
    category: "travel", art: "metro", cities: ["mumbai"], levels: ["school", "college"], proof: "id", rate: { off: 0.25, per: "month", ask: "Normal Aqua Line fares in a month" },
    bring: ["Student ID"],
    steps: ["Go to an Aqua Line station counter with your student ID.", "Ask for the student pass on an NCMC travel card.", "Tap the card at the gates."],
    catches: ["For students up to graduation.", "This is Line 3 only."],
    claim: "https://www.mmrcl.com/",
    source: { by: "news", name: "Free Press Journal", url: "https://www.freepressjournal.in/mumbai/mumbai-metro-3-mmrc-extends-25-per-cent-student-fare-concession-to-graduation-level-students-on-aqua-line" },
  },
  {
    id: "msrtc", name: "MSRTC monthly bus pass", get: "66% off", line: "between home and college",
    category: "travel", art: "bus", cities: MAHARASHTRA, proof: "id", rate: { off: 2 / 3, per: "month", ask: "Normal MSRTC fares in a month" },
    bring: ["Student ID", "Certificate from your school or college"],
    steps: ["Ask your school or college if they hand out the passes themselves.", "If not, take a signed certificate to the bus depot.", "Pay your third of the fare and collect the pass."],
    catches: ["It covers only the route between home and college.", "Girls in classes 5 to 12 in rural areas travel free."],
    claim: "https://msrtc.maharashtra.gov.in/",
    source: { by: "news", name: "Free Press Journal", url: "https://www.freepressjournal.in/education/msrtc-operates-over-30000-daily-school-bus-trips-strengthens-student-safety-travel-concessions" },
  },
  {
    id: "pune-metro", name: "Pune Metro student card", get: "30% off", line: "every trip, every day",
    category: "travel", art: "metro", cities: ["pune"], proof: "id", rate: { off: 0.3, per: "month", ask: "Normal metro fares in a month" },
    bring: ["Student ID", "Aadhaar"],
    steps: ["Go to a Pune Metro station counter.", "Ask for the One Pune Vidyarthi card.", "Load money and tap at the gates."],
    catches: ["The card costs about ₹118 and lasts 3 years.", "Nobody else can use your card."],
    claim: "https://www.punemetrorail.org/",
    source: { by: "news", name: "Free Press Journal", url: "https://www.freepressjournal.in/pune/pune-metro-introduces-one-pune-vidyarthi-pass-for-students-heres-everything-you-need-to-know-about-it" },
  },
  {
    id: "pmpml", name: "PMPML bus pass", get: "Half price", line: "on student passes",
    category: "travel", art: "bus", cities: ["pune"], proof: "id",
    bring: ["Student ID", "Certificate from your college", "Photo"],
    steps: ["Take your papers to a PMPML pass centre.", "Ask for the student pass.", "Carry it with your student ID."],
    catches: ["Reports put it at ₹750 a month. Ask the pass centre for today's price."],
    claim: "https://www.pmpml.org/",
    source: { by: "news", name: "Punekar News", url: "https://www.punekarnews.in/pune-pmpml-fare-hike-comes-into-effect-from-today-daily-and-monthly-passes-get-costlier/" },
  },
  {
    id: "nagpur-metro", name: "Nagpur Metro Maha Card", get: "30% off", line: "every trip",
    category: "travel", art: "metro", cities: ["nagpur"], levels: ["school", "college"], proof: "id", rate: { off: 0.3, per: "month", ask: "Normal metro fares in a month" },
    bring: ["Original school or college ID"],
    steps: ["Get a Maha Card at any Nagpur Metro station.", "Show your ID so they can set it up as a student card.", "Load money and tap at the gates."],
    catches: ["For students up to graduation, including ITI and diploma."],
    claim: "https://metrorailnagpur.com/about-maha-card",
    source: { by: "official", name: "Nagpur Metro", url: "https://metrorailnagpur.com/FandQ.aspx" },
  },
  {
    id: "dtc-bus", name: "DTC bus pass", get: "₹100", line: "a month on all non-AC routes",
    category: "travel", art: "bus", cities: ["delhi"], proof: "id",
    bring: ["Student ID", "Pass form signed by your college", "Photo"],
    steps: ["Get the pass form signed by your school or college.", "Apply on the DTC pass website or at a pass centre.", "Pay for the months you need."],
    catches: ["Your school or college must be recognised by the government.", "DTC's own pages show ₹100 and ₹150 for different student passes, so check before paying."],
    claim: "https://dtcpass.delhi.gov.in/",
    source: { by: "official", name: "Delhi Transport Corporation", url: "https://dtc.delhi.gov.in/dtc/get-dtc-pass" },
  },
  {
    id: "karnataka-bus", name: "Karnataka student bus pass", get: "Free", line: "on BMTC and KSRTC buses",
    category: "travel", art: "bus", cities: ["bengaluru", "karnataka"], proof: "id",
    bring: ["Aadhaar", "Student ID", "Fee receipt", "Photo"],
    steps: ["Apply on the Seva Sindhu website.", "Wait for your school or college to approve it.", "Collect the pass from the counter you chose."],
    catches: ["Applying yourself online is free. Karnataka One and Grama One centres charge ₹30."],
    claim: "https://ksrtc.karnataka.gov.in/50/student-bus-pass/en",
    source: { by: "official", name: "KSRTC", url: "https://ksrtc.karnataka.gov.in/50/student-bus-pass/en" },
  },
  {
    id: "hyderabad-bus", name: "TGSRTC student bus pass", get: "₹600", line: "a month in Hyderabad",
    category: "travel", art: "bus", cities: ["hyderabad"], proof: "id",
    bring: ["Student ID", "Certificate from your college", "Aadhaar"],
    steps: ["Apply on the TGSRTC bus pass website.", "Get your college to confirm you are a student.", "Collect the pass from a counter."],
    catches: ["This is the price set in June 2025. It also covers Metro Express buses."],
    claim: "https://www.tgsrtc.telangana.gov.in/",
    source: { by: "news", name: "Siasat Daily", url: "https://www.siasat.com/telangana-tgsrtc-hikes-bus-fare-by-20-percent-3230740" },
  },
  {
    id: "chennai-bus", name: "MTC bus pass", get: "Free", line: "or half price at private colleges",
    category: "travel", art: "bus", cities: ["chennai"], proof: "id",
    bring: ["Student ID", "Form from your college"],
    steps: ["Ask your college office for the MTC concession form.", "Government college students get the free pass through the college.", "Private college students buy the half-price ticket from the 1st to the 13th of each month."],
    catches: ["Some government colleges, such as law colleges, have had trouble getting the free pass."],
    claim: "https://mtcbus.tn.gov.in/Home/students/14",
    source: { by: "official", name: "MTC Chennai", url: "https://mtcbus.tn.gov.in/Home/students/14" },
  },
  {
    id: "kochi-metro", name: "Kochi Metro student pass", get: "₹1,100", line: "for 50 trips, any distance",
    category: "travel", art: "metro", cities: ["kochi"], proof: "id",
    bring: ["Student ID", "Application form signed by your college"],
    steps: ["Download the student pass form from Kochi Metro.", "Get it signed by your college.", "Hand it in at a metro station."],
    catches: ["For full-time students at recognised places in Ernakulam district.", "The pass lasts 30 days. A 3-month pass costs ₹3,000."],
    claim: "https://kochimetro.org/",
    source: { by: "news", name: "Onmanorama", url: "https://www.onmanorama.com/travel/travel-news/2025/06/25/kochi-metro-relaunches-student-passes-details.html" },
  },
  {
    id: "kolkata-metro", name: "Kolkata Metro student card", get: "60% off", line: "up to class 12",
    category: "travel", art: "metro", cities: ["kolkata"], levels: ["school"], proof: "id", rate: { off: 0.6, per: "month", ask: "Normal metro fares in a month" },
    bring: ["Concession form signed by your school", "School ID"],
    steps: ["Ask if your school is registered with Metro Railway.", "Get the concession form signed.", "Buy the student card at one of the selected stations."],
    catches: ["Your school has to register first.", "You can take two rides a day."],
    claim: "https://mtp.indianrailways.gov.in/",
    source: { by: "official", name: "Metro Railway, Kolkata", url: "https://mtp.indianrailways.gov.in/uploads/files/1716366760888-Concessions.doc" },
  },
  {
    id: "indigo", name: "IndiGo student fare", get: "10 kg", line: "extra bags, and up to 6% off",
    category: "flights", art: "plane", minAge: 12, proof: "id",
    bring: ["Student ID at check-in"],
    steps: ["Book on IndiGo's own website or app, at least 7 days early.", "Choose Student under special fares.", "Carry your student ID to the airport."],
    catches: ["Without your ID at check-in, you pay the full fare.", "The discount is on the base fare, on flights within India."],
    claim: "https://www.goindigo.in/add-on-services/student-discount.html",
    source: { by: "official", name: "IndiGo", url: "https://www.goindigo.in/add-on-services/student-discount.html" },
  },
  {
    id: "air-india", name: "Air India student fare", get: "10% off", line: "plus 10 kg extra bags",
    category: "flights", art: "plane", minAge: 12, maxAge: 30, proof: "id",
    bring: ["Student ID or APAAR ID"],
    steps: ["Book on Air India's own website or app.", "Choose Student under special fares.", "Carry your student ID to the airport."],
    catches: ["The discount is on the base fare only.", "You get one free date change, but you pay any fare difference."],
    claim: "https://www.airindia.com/in/en/book/exclusive-deals/student-flight-offer.html",
    source: { by: "official", name: "Air India", url: "https://www.airindia.com/in/en/book/exclusive-deals/student-flight-offer.html" },
  },
  {
    id: "akasa", name: "Akasa Air student fare", get: "7% off", line: "plus 10 kg extra bags",
    category: "flights", art: "plane", minAge: 12, proof: "id",
    bring: ["Student ID at check-in"],
    steps: ["Book on Akasa's own website or app.", "Choose Student under special fares.", "Carry your student ID to the airport."],
    catches: ["The discount is on the base fare, on flights within India."],
    claim: "https://www.akasaair.com/special-fares/student-discount",
    source: { by: "official", name: "Akasa Air", url: "https://www.akasaair.com/special-fares/student-discount" },
  },
  {
    id: "spicejet", name: "SpiceJet student fare", get: "10% off", line: "or less, on the base fare",
    category: "flights", art: "plane", minAge: 12, proof: "id",
    bring: ["Student ID at check-in"],
    steps: ["Book on SpiceJet's own website or app.", "Choose Student under special fares.", "Carry your student ID to the airport."],
    catches: ["For direct flights within India."],
    claim: "https://corporate.spicejet.com/StudentDiscountLanding.aspx",
    source: { by: "official", name: "SpiceJet", url: "https://corporate.spicejet.com/StudentDiscountLanding.aspx" },
  },
  {
    id: "apple-store", name: "Apple education store", get: "Lower price", line: "on Mac, iPad and more",
    category: "devices", art: "laptop", levels: HIGHER, proof: "either",
    bring: ["Student ID or admission letter in a store", "UNiDAYS account online"],
    steps: ["Open Apple's education store to see the student price.", "Verify with UNiDAYS online, or show your ID in an Apple store.", "Compare with sale prices elsewhere before you buy."],
    catches: ["The discount is different for each product.", "The best time is the back to school sale, which ran from July to August in 2026."],
    claim: "https://www.apple.com/in-edu/shop",
    source: { by: "official", name: "Apple India", url: "https://www.apple.com/legal/sales-support/sales-policies/education_in.html" },
  },
  {
    id: "samsung", name: "Samsung Student+", get: "10% off", line: "or less, on phones and laptops",
    category: "devices", art: "phone", levels: HIGHER, proof: "either",
    bring: ["College email, or student ID through UNiDAYS"],
    steps: ["Open Samsung's student page.", "Enter your college email and the code they send, or verify with UNiDAYS.", "Shop with the student price showing."],
    catches: ["The discount depends on the product."],
    claim: "https://www.samsung.com/in/offer/student-discount/",
    source: { by: "official", name: "Samsung India", url: "https://www.samsung.com/in/offer/student-discount/" },
  },
  {
    id: "dell", name: "Dell student store", get: "Student price", line: "on laptops at Dell.com",
    category: "devices", art: "laptop", proof: "either",
    bring: ["Proof of enrolment"],
    steps: ["Open Dell's student page and verify.", "Copy the coupon you get.", "Use it at checkout on Dell.com."],
    catches: ["It works only on Dell.com, not in shops.", "You can use up to 5 student coupons a year."],
    claim: "https://www.dell.com/en-in/lp/students",
    source: { by: "official", name: "Dell India", url: "https://www.dell.com/en-in/lp/students" },
  },
  {
    id: "lenovo", name: "Lenovo student store", get: "10% off", line: "or less, on Lenovo.com",
    category: "devices", art: "laptop", proof: "either",
    bring: ["Proof of enrolment"],
    steps: ["Create an account on Lenovo India.", "Verify as a student.", "Check the price drops before you pay."],
    catches: ["It works only on Lenovo.com."],
    claim: "https://www.lenovo.com/in/en/d/deals/students",
    source: { by: "official", name: "Lenovo India", url: "https://www.lenovo.com/in/en/lenovo-offer-details/" },
  },
  {
    id: "csmvs", name: "CSMVS museum, Mumbai", get: "₹100", line: "college student ticket",
    category: "life", art: "museum", cities: ["mumbai"], levels: HIGHER, proof: "id",
    bring: ["Student ID"],
    steps: ["Go to the ticket counter with your student ID.", "Ask for the college student ticket."],
    catches: ["Check the museum's website for the price before you go."],
    claim: "https://csmvs.in/visit-us",
    source: { by: "official", name: "CSMVS", url: "https://csmvs.in/visit-us" },
  },
  {
    id: "national-museum", name: "National Museum, Delhi", get: "Free", line: "up to class 12, ₹50 after that",
    category: "life", art: "museum", cities: ["delhi"], proof: "id",
    bring: ["Student ID"],
    steps: ["Go to the ticket counter with your student ID.", "Ask for the student ticket."],
    catches: ["Reports say every student may be charged ₹50 until March 2027 because of a special exhibition."],
    claim: "https://nationalmuseumindia.gov.in/en/visiting",
    source: { by: "official", name: "National Museum", url: "https://nationalmuseumindia.gov.in/en/visiting" },
  },
  {
    id: "bob-bro", name: "bob BRO bank account", get: "₹0", line: "minimum balance",
    category: "life", art: "bank", minAge: 16, maxAge: 25, proof: "id",
    bring: ["Student ID", "Aadhaar and PAN", "Photo"],
    steps: ["Apply on the Bank of Baroda website or at a branch.", "Show your student ID and KYC papers.", "Collect your free RuPay Platinum debit card."],
    catches: ["Ask what happens to the account once you turn 26."],
    claim: "https://bankofbaroda.bank.in/accounts/saving-accounts/bob-bro-savings-account",
    source: { by: "official", name: "Bank of Baroda", url: "https://bankofbaroda.bank.in/accounts/saving-accounts/bob-bro-savings-account" },
  },
];

export const byId = (id: string) => BENEFITS.find((b) => b.id === id);
