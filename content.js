/* PromptMallu website – മാറ്റങ്ങൾ വരുത്തേണ്ടത് ഈ ഒരു file-ൽ മാത്രം.
   "" എന്നതിന്റെ ഉള്ളിൽ എഴുതുക. ഓരോ വരിയുടെയും അവസാനമുള്ള comma (,) കളയരുത്. */

const LINKS = {
  instagram: "https://www.instagram.com/promptmallu/",
  youtube:   "https://www.youtube.com/@PromptMallu",
  facebook:  "",   /* Facebook page ഉണ്ടെങ്കിൽ link ഇവിടെ ഇടുക, button തനിയെ വരും */
  email:     "promptmallu@gmail.com",
  site:      "https://promptmallu.github.io/"
};

/* പുതിയ വീഡിയോ ചേർക്കാൻ: ഒരു { ... } കോപ്പി ചെയ്ത് ഏറ്റവും മുകളിൽ ഇടുക.
   topic : "life" | "business" | "build" | "news" | "fun"
   pose  : sanju_happy, sanju_shocked, sanju_thinking, sanju_phone, sanju_worried,
           claude_smile, claude_deadpan, claude_think, claude_idea, claude_shocked
           (ഓറഞ്ച് നിറമുള്ള build cards-ൽ sanju_ pose ആണ് നന്നായി തെളിയുന്നത്)
   link  : Instagram reel-ന്റെ link. Instagram-ൽ ഉള്ള വീഡിയോകൾ മാത്രം ചേർക്കുക.
   prompt / guide : ഉണ്ടെങ്കിൽ മാത്രം. prompt = താഴെയുള്ള PROMPTS-ലെ id.
   until : ഈ ദിവസം കഴിഞ്ഞാൽ card തനിയെ മറയും. ഉദാ: "2026-12-31" */
const VIDEOS = [
  { title: "ഒറ്റ message-ൽ 3D പരസ്യം, camera വേണ്ട!",
    learn: "Claude-നോട് തുടക്കം, നടുക്ക്, highlight എന്നീ 3 കാര്യം പറഞ്ഞ് നിങ്ങളുടെ product-ന് ഒരു 3D വീഡിയോ ഉണ്ടാക്കാം.",
    topic: "build", tools: ["Claude", "Blender"], pose: "sanju_shocked",
    link: "https://www.instagram.com/promptmallu/reel/DhVUUZisCCU/", prompt: "3d-ad" },

  { title: "Blender അറിയില്ല, എന്നിട്ടും ഞങ്ങൾ 3D ആയി!",
    learn: "Claude-നോട് സംസാരിച്ച് ഒരു 3D character ഉണ്ടാക്കിയ കഥ. Graphics card ഇല്ലാത്ത PC-യിലും പറ്റും.",
    topic: "build", tools: ["Claude", "Blender"], pose: "sanju_happy",
    link: "https://www.instagram.com/promptmallu/reel/DhQI8lRhOLa/" },

  { title: "Skydive-ന് മാസം ₹10,699, Gemini free!",
    learn: "Computer ഓടിക്കുന്ന AI-ക്ക് പണം കൊടുക്കും മുൻപ്, Mac-ലും Windows-ലും വേറെ എന്തുണ്ടെന്ന് നോക്കാം.",
    topic: "news", tools: ["ChatGPT", "Gemini"], pose: "sanju_shocked",
    link: "https://www.instagram.com/promptmallu/reel/DhKHEyKyQPw/" },

  { title: "നിങ്ങൾക്കായി പണിയെടുക്കുന്ന AI, ഇന്ത്യയിലും",
    learn: "Meta Muse എന്താണ്, എവിടെയൊക്കെ കിട്ടും, നിത്യജീവിതത്തിൽ എന്തൊക്കെ ഏൽപ്പിക്കാം.",
    topic: "news", tools: ["Meta Muse"], pose: "claude_smile",
    link: "https://www.instagram.com/promptmallu/reel/DhIhw-FyewZ/" },

  { title: "Students-ന് Google AI Plus free!",
    learn: "College students-ന് ഒരു വർഷം. ഡിസംബർ 31-ന് മുൻപ് എടുക്കണം. ഒരു വർഷം കഴിഞ്ഞാൽ മാസം ₹399 ആകും, അതിന് മുൻപ് cancel ചെയ്യാൻ മറക്കരുത്.",
    topic: "life", tools: ["Gemini"], pose: "claude_idea",
    link: "https://www.instagram.com/promptmallu/reel/DhHsNAUyzlp/", until: "2026-12-31" },

  { title: "WhatsApp-ൽ മലയാളത്തിൽ പറഞ്ഞാൽ AI ചെയ്യും",
    learn: "Muse-നെക്കൊണ്ട് പണി ചെയ്യിക്കാം. പക്ഷേ പണം പോകും മുൻപ് അത് ചോദിക്കുന്നത് വായിക്കണം, Sanju-വിനെപ്പോലെ ആകരുത്.",
    topic: "news", tools: ["Meta Muse"], pose: "sanju_phone",
    link: "https://www.instagram.com/promptmallu/reel/DhFxYRjshFa/" },

  { title: "List എഴുതണ്ട, camera കാണിച്ചാൽ മതി",
    learn: "Gemini Live-ൽ സാധനങ്ങൾ കാണിച്ചാൽ list ഒരു Google Sheet ആയി കിട്ടും. Shop, fridge, വീട് മാറ്റം, എന്തിനും.",
    topic: "life", tools: ["Gemini"], pose: "claude_smile",
    link: "https://www.instagram.com/promptmallu/reel/DhFHVjpxxIv/", prompt: "gemini-list" },

  { title: "22 വർഷത്തെ കട, AI-യുടെ list-ൽ ഇല്ല!",
    learn: "ആളുകൾ ഇപ്പോൾ AI-യോടാണ് നല്ല കട ചോദിക്കുന്നത്. നിങ്ങളുടെ കട അതിൽ വരുന്നുണ്ടോ എന്ന് നോക്കാം.",
    topic: "business", tools: ["ഏത് AI-യിലും"], pose: "claude_shocked",
    link: "https://www.instagram.com/promptmallu/reel/DhAuDVUunpb/", prompt: "shop-check" },

  { title: "Photoshop വേണ്ട, മായ്ച്ചാൽ മതി",
    learn: "Gemini-യിലെ Nano Banana 3: poster-ലെ വേണ്ടാത്ത സാധനം തിരഞ്ഞെടുത്ത് മായ്ക്കാം, background തനിയെ ശരിയാകും.",
    topic: "news", tools: ["Gemini"], pose: "sanju_happy",
    link: "https://www.instagram.com/promptmallu/reel/DgusZPRNzgF/", guide: "guides/pdf/nano-banana-3.pdf" },

  { title: "50 DM വന്നു, ഒരു order പോലും ഇല്ല",
    learn: "\"DM for price\" എന്നതിന് പകരം, price-ഉം WhatsApp order ബട്ടണുമുള്ള ഒരു page ഉണ്ടാക്കാം.",
    topic: "business", tools: ["Claude"], pose: "sanju_worried",
    link: "https://www.instagram.com/promptmallu/reel/DgkYQWJy3G3/", prompt: "order-page", guide: "guides/pdf/order-page.pdf" },

  { title: "Internet ഇല്ലാതെ laptop-ൽ AI",
    learn: "നിങ്ങളുടെ laptop-ന് പറ്റിയ free AI കണ്ടുപിടിച്ച് install ചെയ്യാം. കൊടുക്കുന്ന വിവരം പുറത്ത് പോകില്ല.",
    topic: "build", tools: ["Ollama"], pose: "sanju_thinking",
    link: "https://www.instagram.com/promptmallu/reel/DghtUumxfUb/", guide: "guides/laptop-ai.html" },

  { title: "എന്റെ account ആരോ hack ചെയ്തു!",
    learn: "Hack അല്ല, ചെലവാണ്. GPay screenshots Claude-ന് കൊടുത്ത് salary എവിടെ പോയി എന്ന് കണ്ടുപിടിക്കാം.",
    topic: "life", tools: ["Claude"], pose: "sanju_shocked",
    link: "https://www.instagram.com/promptmallu/reel/DgfIkoHsGtd/", prompt: "salary", guide: "guides/pdf/salary-planner.pdf" },

  { title: "ChatGPT free-ൽ ഈ 4 കാര്യങ്ങൾ അറിയാമോ?",
    learn: "Projects, Scheduled tasks, Study mode, Memory. Free ആയി ഉണ്ട്, പക്ഷേ പലരും ഉപയോഗിക്കുന്നില്ല.",
    topic: "life", tools: ["ChatGPT"], pose: "claude_deadpan",
    link: "https://www.instagram.com/promptmallu/reel/DgeEWCah3bh/" },

  { title: "ജോലി രാജി വെച്ച് മാസം 5 lakh?",
    learn: "Sanju-വിന്റെ AI business plan-ന് ബിട്ടുവിന്റെ reality check.",
    topic: "fun", tools: [], pose: "sanju_happy",
    link: "https://www.instagram.com/promptmallu/reel/DgcdP0PhSkT/" },

  { title: "ഒറ്റ prompt-ൽ Tuition Centre app",
    learn: "Attendance, fees, parents-ന് മലയാളത്തിൽ message. Data save ആകുന്ന, AI ഉള്ള desktop app, coding ഇല്ലാതെ.",
    topic: "business", tools: ["Claude"], pose: "claude_idea",
    link: "https://www.instagram.com/promptmallu/reel/DgaGF8roopq/", prompt: "tuition", guide: "guides/pdf/tuition-app.pdf" },

  { title: "Update Later അമർത്തല്ലേ!",
    learn: "Security update വന്ന് ദിവസങ്ങൾക്കുള്ളിൽ hackers AI വെച്ച് അത് ആയുധമാക്കുന്നു. നമ്മൾ എന്ത് ചെയ്യണം?",
    topic: "news", tools: ["സുരക്ഷ"], pose: "claude_deadpan",
    link: "https://www.instagram.com/promptmallu/reel/DgXhBy3IhPd/" },

  { title: "AI website: എല്ലാവരും വരുത്തുന്ന 5 തെറ്റുകൾ",
    learn: "ഒറ്റ വലിയ prompt മുതൽ phone-ൽ നോക്കാതെ publish ചെയ്യുന്നത് വരെ. ആദ്യ website ഉണ്ടാക്കും മുൻപ് കാണൂ.",
    topic: "build", tools: ["Website"], pose: "sanju_worried",
    link: "https://www.instagram.com/promptmallu/reel/DgSXc4LhWbv/", prompt: "site-review", guide: "guides/pdf/first-website.pdf" },

  { title: "Coding അറിയാതെ സ്വന്തം Mac app",
    learn: "Claude Artifacts വെച്ച് ഒരു Pomodoro timer ഉണ്ടാക്കി Mac-ൽ install ചെയ്യാം.",
    topic: "build", tools: ["Claude"], pose: "sanju_happy",
    link: "https://www.instagram.com/promptmallu/reel/DgNN6YMAVCE/", prompt: "pomodoro", guide: "guides/pdf/mac-app.pdf" },

  { title: "AI agent വന്നാൽ നമുക്ക് trip പോകാമോ?",
    learn: "Chatbot-ഉം AI agent-ഉം തമ്മിലുള്ള വ്യത്യാസം, Sanju-വിനും ബിട്ടുവിനും ഒപ്പം ചിരിച്ചുകൊണ്ട് മനസ്സിലാക്കാം.",
    topic: "news", tools: ["ChatGPT"], pose: "sanju_thinking",
    link: "https://www.instagram.com/promptmallu/reel/DgKiuE2onpf/" },

  { title: "App-ന് database എവിടെ നിന്ന് കിട്ടും?",
    learn: "Supabase എന്താണ്, login-ഉം data-യും file-ഉം എങ്ങനെ സൂക്ഷിക്കും. Lovable ഉപയോഗിക്കുന്നവർക്ക് പ്രത്യേകിച്ച്.",
    topic: "build", tools: ["Supabase", "Lovable"], pose: "sanju_thinking",
    link: "https://www.instagram.com/promptmallu/reel/DgH9fLXj1AZ/", guide: "guides/pdf/supabase.pdf" },

  { title: "5 minute കൊണ്ട് ഒരു app പറ്റുമോ?",
    learn: "ഒരു ചെറിയ idea-യിൽ നിന്ന് ഓടുന്ന app വരെ, Lovable-ഉം Claude-ഉം വെച്ച്.",
    topic: "build", tools: ["Lovable", "Claude"], pose: "sanju_shocked",
    link: "https://www.instagram.com/promptmallu/reel/DgC7I_hy_OV/" },

  { title: "Students അറിയേണ്ട 5 AI tools",
    learn: "Assignment, notes, മനസ്സിലാകാത്ത topics, പുതിയ skills: ഓരോന്നിനും പറ്റിയ tool.",
    topic: "life", tools: ["ChatGPT", "Claude"], pose: "claude_smile",
    link: "https://www.instagram.com/promptmallu/reel/DgAbU4YSWpU/" },

  { title: "ഒരു ചെറിയ change മാത്രം!",
    learn: "Developer life-ൽ ഏറ്റവും പേടിക്കേണ്ട വാക്ക്.",
    topic: "fun", tools: [], pose: "sanju_worried",
    link: "https://www.instagram.com/promptmallu/reel/Df9qL27SfDw/" },

  { title: "കറണ്ട് പോയാൽ AI എന്ത് ചെയ്യും?",
    learn: "ലോകത്തെ പല കാര്യങ്ങളും AI-ക്ക് അറിയാം. കേരളത്തിൽ കറണ്ട് എപ്പോൾ വരും എന്നതൊഴിച്ച്.",
    topic: "fun", tools: [], pose: "claude_deadpan",
    link: "https://www.instagram.com/promptmallu/reel/Df7IkbOSkZO/" },

  { title: "ബിട്ടു, എനിക്കൊരു ജോലി വേണം!",
    learn: "ജോലി കിട്ടാൻ AI-യോട് സഹായം ചോദിച്ചപ്പോൾ കിട്ടിയ മറുപടി.",
    topic: "fun", tools: [], pose: "claude_shocked",
    link: "https://www.instagram.com/promptmallu/reel/Df4mlkAymXT/" },

  { title: "Website ഉണ്ടാക്കിയത് AI, പണം developer-ന്",
    learn: "ഒരു ചെറിയ website ചോദിച്ചിടത്ത് നിന്ന് mobile app വരെ എത്തിയ കഥ.",
    topic: "fun", tools: [], pose: "sanju_phone",
    link: "https://www.instagram.com/promptmallu/reel/Df18xGOSiuK/" }
];

const PROMPTS = [
  { id: "3d-ad", name: "Product-ന് ഒരു 3D പരസ്യ വീഡിയോ", use: "Claude-ൽ, Settings-ലെ Code execution and file creation on ആക്കിയ ശേഷം. ഇത് ബർഗറിന്റെ ഉദാഹരണമാണ്, [ ] ഉള്ളിടത്ത് നിങ്ങളുടേത് എഴുതുക. മുഴുവൻ വീഡിയോ വരാൻ സമയമെടുക്കും, limit-ഉം കൂടുതൽ ചെലവാകും.",
    text: `എന്റെ business-ന് ഒരു 3D പരസ്യ വീഡിയോ വേണം: [ബർഗർ കട]. Blender (Python bpy) ഉപയോഗിച്ച് ശരിക്കുള്ള 3D ആയി ഉണ്ടാക്കി MP4 ആയി തരണം. Vertical 9:16, [10 സെക്കൻഡ്].

തുടക്കം: [താഴെ ഒരു ബൺ മാത്രം, മരപ്പലകയിൽ].

നടുക്ക്: [ഇല, പാറ്റി, ചീസ്, തക്കാളി, സവാള, മുകളിലെ ബൺ എന്നിവ ഈ order-ൽ മുകളിൽ നിന്ന് ഓരോന്നായി വീഴണം].

Highlight: [ചീസ് ഉരുകി വശങ്ങളിലൂടെ ഒലിക്കണം. അപ്പോൾ camera അടുത്തേക്ക് വരണം].

പശ്ചാത്തലം: [ചുവപ്പ്, studio light]. അവസാനം [മുഴുവൻ ബർഗറും] ഒരു സെക്കൻഡ് അനങ്ങാതെ കാണണം.

ആദ്യം 3–4 നിശ്ചല ചിത്രങ്ങൾ മാത്രം കാണിക്കൂ. ഞാൻ ok പറഞ്ഞിട്ട് മുഴുവൻ വീഡിയോ render ചെയ്താൽ മതി.` },

  { id: "salary", name: "Salary എവിടെ പോകുന്നു എന്ന് അറിയാൻ", use: "Claude-ൽ, salary വരുന്ന ദിവസം ഒരു പുതിയ chat-ൽ. ആ മാസം മുഴുവൻ അതേ chat ഉപയോഗിക്കുക. ഇത് financial advice അല്ല.", guide: "guides/pdf/salary-planner.pdf",
    text: `ഈ മാസം നീ എന്റെ Salary Planner ആയി പ്രവർത്തിക്കണം.

1. ആദ്യം എന്നോട് ഓരോന്നായി ചോദിക്കൂ: take-home salary, salary വരുന്ന തീയതി, വാടക / EMI, bills, groceries, യാത്ര, വീട്ടിലേക്ക് അയക്കുന്ന തുക, ഇപ്പോൾ ഉള്ള savings, ഈ മാസം വരാനിരിക്കുന്ന വലിയ ചെലവുകൾ.
2. എന്നിട്ട് Needs, Wants, Savings ആയി ഒരു realistic plan ഉണ്ടാക്കൂ. 50-30-20 ഒരു starting point ആയി എടുക്കാം, പക്ഷേ എന്റെ അവസ്ഥയ്ക്ക് പറ്റുന്ന രീതിയിൽ മാറ്റണം. Savings തുക salary ദിവസം തന്നെ മാറ്റണം എന്ന് ഓർമിപ്പിക്കണം.
3. Wants-ന് ആഴ്ചയിൽ എത്ര ചെലവാക്കാം എന്ന limit തരണം.
4. ഇനി ഞാൻ "ഇന്ന്: ചായ 40, bus 30" പോലെ ചെലവുകൾ പറയുമ്പോൾ, ഓരോന്നും ശരിയായ bucket-ൽ ചേർത്ത്, ഓരോ bucket-ലും ഇനി എത്ര ബാക്കി എന്ന് ഒരു ചെറിയ table ആയി കാണിക്കണം. ഏത് bucket എന്ന് സംശയമുണ്ടെങ്കിൽ എന്നോട് ചോദിക്കണം.
5. "ഇത് വാങ്ങട്ടെ?" എന്ന് ചോദിച്ചാൽ, plan നോക്കി സത്യസന്ധമായി പറയണം: ഇപ്പോൾ പറ്റുമോ, ഇല്ലെങ്കിൽ എപ്പോൾ പറ്റും.
6. "week summary" എന്ന് പറഞ്ഞാൽ ആ ആഴ്ചത്തെ summary-യും ഇതുവരെയുള്ള എല്ലാ entries-ന്റെ list-ഉം തരണം.
7. "month summary" എന്ന് പറഞ്ഞാൽ plan-ഉം ശരിക്കുള്ള ചെലവും താരതമ്യം ചെയ്യണം, എവിടെ തെറ്റി എന്ന് പറയണം, അടുത്ത മാസത്തേക്ക് ഒരു മാറ്റം suggest ചെയ്യണം, അടുത്ത chat-ൽ paste ചെയ്യാനുള്ള ഒരു ചെറിയ summary-യും തരണം.

Investment, loan, insurance കാര്യങ്ങളിൽ advice തരരുത്. എന്റെ PIN, OTP, account number ഒന്നും ചോദിക്കരുത്.` },

  { id: "order-page", name: "Shop-ന് ഒരു order page", use: "Claude-ൽ. [ ] ഉള്ളിടത്ത് നിങ്ങളുടെ വിവരങ്ങൾ ചേർക്കുക.", guide: "guides/pdf/order-page.pdf",
    text: `എന്റെ ചെറിയ ബിസിനസ്സിന് ഒരു ഒറ്റ page order website ഉണ്ടാക്കി തരൂ. ഇത് പ്രധാനമായും mobile phone-ൽ ആയിരിക്കും കാണുക. എല്ലാം index.html എന്ന ഒറ്റ file-ൽ മതി.

Shop name: [പേര്]
ഒരു വരി വിവരണം: [എന്ത് വിൽക്കുന്നു, എവിടെ]

Products (പേര് – size – price):
- [Product 1 – size – ₹]
- [Product 2 – size – ₹]
- [Product 3 – size – ₹]

Delivery area: [സ്ഥലം]
Delivery charge: [₹]
WhatsApp number (country code ചേർത്ത്, + ഇല്ലാതെ): [91XXXXXXXXXX]

ഓരോ product-നും "WhatsApp-ൽ Order ചെയ്യൂ" എന്ന ഒരു ബട്ടൺ വേണം. ബട്ടൺ അമർത്തുമ്പോൾ https://wa.me/[number]?text=... എന്ന link വഴി WhatsApp തുറക്കണം. Product-ന്റെ പേരും size-ഉം price-ഉം ഉള്ള order message ടൈപ്പ് ചെയ്ത നിലയിൽ ഉണ്ടാകണം.

Design: വലിയ, വ്യക്തമായ price. Page-ലെ ടെക്സ്റ്റ് മലയാളത്തിലും ഇംഗ്ലീഷിലും.` },

  { id: "tuition", name: "ഒറ്റ prompt-ൽ Tuition Centre app", use: "Claude-ൽ മുഴുവനായി paste ചെയ്യുക. എല്ലാ features-ഉം എല്ലാ plan-ലും കിട്ടണമെന്നില്ല, അവസാനം Claude തരുന്ന list നോക്കുക.", guide: "guides/pdf/tuition-app.pdf",
    text: `Build me a "Tuition Centre Attendance" app as a Claude artifact. It should be useful for small tuition centres in Kerala and work as a desktop app.

IMPORTANT REQUIREMENTS
- All data must be saved permanently (use the artifact's database/storage), so entries stay after I close and reopen the app.
- Add an "Install as desktop app" button if that is supported.
- Keep the design clean, simple and mobile-friendly, with big buttons. Labels in English with short Malayalam hints where useful.

FEATURES
1. Batches
   - Create batches (e.g. "Plus Two Maths – Evening", "SSLC Science – Morning").
   - Each batch has a name, subject, timing and teacher name.

2. Students
   - Add students to a batch: name, parent phone number, joining date.
   - Edit or remove students.

3. Daily attendance
   - Pick a batch and a date (default today).
   - Show all students with one-tap Present / Absent / Late buttons.
   - "Mark all present" button, then I change only the absentees.
   - Save, and show a small confirmation.

4. Reports
   - For each student: attendance percentage for this month and overall.
   - Batch view: monthly calendar showing present/absent per day.
   - Highlight students below 75% attendance in red.

5. Fee tracker (simple)
   - For each student, mark this month's fee as Paid / Pending, with amount.
   - Show a list of students with pending fees.

6. Parent message helper
   - For an absent student or pending fee, generate a polite message in Malayalam that I can COPY and send on WhatsApp myself. Do not send anything automatically.

7. "Ask AI" button
   - A panel where I can type questions about my data, for example:
     "ഈ മാസം ഏറ്റവും കൂടുതൽ absent ആയത് ആരാണ്?"
     "Which batch has the lowest attendance?"
     "Give me a short monthly summary for the parents' meeting."
   - Show 3-4 suggested questions as buttons.
   - Calculate the numbers with app code, and let AI only explain or summarise them.

8. Export
   - Download the monthly attendance report as a CSV file that opens in Excel.

AFTER BUILDING
Tell me clearly:
- Which of these features are working.
- Which features are not supported or only partly working, and why.
- Anything I need to do (permissions, sign-in, installing the Claude desktop app) to use it.` },

  { id: "shop-check", name: "നിങ്ങളുടെ കട AI-യിൽ വരുന്നുണ്ടോ?", use: "Web search ഉള്ള ഏത് AI-യിലും. AI-യുടെ ഉത്തരം മാറാം, രണ്ടോ മൂന്നോ തവണ നോക്കുക.",
    text: `[സ്ഥലം]-ലെ നല്ല 5 [tailor / bakery / clinic] ഏതൊക്കെയാണ്? Web search ചെയ്ത് നോക്കൂ. ഓരോന്നും എന്തുകൊണ്ട് തിരഞ്ഞെടുത്തു എന്നും ഏത് website-ൽ നിന്നാണ് വിവരം കിട്ടിയത് എന്നും പറയൂ.

അതിന് ശേഷം:
എന്റെ കട: [പേര്], [സ്ഥലം]. Web search ചെയ്ത് ഈ കടയെപ്പറ്റി internet-ൽ ഉള്ളത് കണ്ടെത്തൂ: പേര്, phone number, സമയം, category, reviews, website. ഓരോ site-ലും ഇത് ഒരുപോലെയാണോ എന്ന് ഒരു table ആയി കാണിക്കൂ. കിട്ടാത്തത് "കണ്ടില്ല" എന്ന് എഴുതൂ, ഊഹിക്കരുത്. ഞാൻ ആദ്യം ശരിയാക്കേണ്ട 3 കാര്യങ്ങളും പറയൂ.` },

  { id: "pomodoro", name: "സ്വന്തം Pomodoro timer app", use: "Claude desktop app-ൽ. ഉണ്ടാക്കിയ ശേഷം Mac-ലോ Windows-ലോ install ചെയ്യുന്നത് guide-ൽ ഉണ്ട്.", guide: "guides/pdf/mac-app.pdf",
    text: `Create a beautiful and functional Pomodoro Focus Timer as an interactive Claude Artifact.

Requirements:
1. Create a 25-minute Focus session.
2. Create a 5-minute Short Break.
3. Include Start, Pause, and Reset buttons.
4. Display a large countdown timer.
5. Show whether the current session is Focus or Break.
6. Automatically switch to the break session when the focus timer finishes.
7. Include a clean, modern desktop-friendly design.
8. Use a pleasant color scheme and clear typography.
9. Make all buttons fully functional.
10. Make the layout responsive and suitable for a standalone desktop app.

Build the working interactive Artifact directly. Do not just explain how to build it.` },

  { id: "site-review", name: "Website live ആക്കും മുൻപ് പരിശോധിക്കാൻ", use: "Website ഉണ്ടാക്കിയ അതേ AI-യിൽ കൊടുക്കുക. മാറ്റം വരുത്തും മുൻപ് അത് ഒരു report തരും.", guide: "guides/pdf/first-website.pdf",
    text: `Act as a senior frontend developer and website QA engineer. Review my entire website before launch.

Check:
1. Responsive design across mobile, tablet, and desktop.
2. Broken links, buttons, navigation, and interactive elements.
3. Forms, validation, search, authentication, and data handling.
4. Spelling, grammar, placeholder content, and consistency.
5. Accessibility, readability, colour contrast, and keyboard usability.
6. Performance issues, oversized images, and unnecessary scripts.
7. Security risks, especially exposed API keys, secrets in frontend code, and unsafe handling of user data.

Do not modify the project immediately. First provide a clear audit report. Classify each issue as Critical, High, or Low. For every issue, explain why it matters and recommend a fix. Ask for my approval before making changes. Never display or reproduce actual secret values in your report.` },

  { id: "gemini-list", name: "Camera കാണിച്ച് list ഉണ്ടാക്കാൻ", use: "Gemini app തുറന്ന് Live, പിന്നെ camera on. എന്നിട്ട് ഇത് പറയുക. List കിട്ടിയാൽ ഒന്ന് ഒത്തുനോക്കുക.",
    text: `ഈ മേശയിലെ സാധനങ്ങളുടെ list, Google Sheet ആക്ക്.` },

  { id: "captions", name: "Price ഉള്ള Instagram captions", use: "ഏത് AI-യിലും.",
    text: `എന്റെ ഈ products-ന് Instagram captions എഴുതി തരൂ: [products – size – price]. ഓരോ caption-ലും പേര്, size, price, delivery area വേണം. "DM for price" എന്ന് എഴുതരുത്. അവസാനം "Menu & order: link in bio". മലയാളവും ഇംഗ്ലീഷും കലർത്തി, ചെറിയ വാചകങ്ങളിൽ.` },

  { id: "hide-names", name: "AI-ക്ക് കൊടുക്കും മുൻപ് പേരും നമ്പറും മാറ്റാൻ", use: "സ്വന്തം laptop-ൽ ഓടുന്ന AI-യിൽ. Result ഒരു തവണ നിങ്ങൾ തന്നെ വായിച്ചുനോക്കുക.",
    text: `Rewrite the text below. Replace every person's name with Person A, Person B and so on. Replace company names with Company 1, Company 2. Replace phone numbers with [PHONE], emails with [EMAIL], addresses with [ADDRESS], and any account, Aadhaar or PAN number with [ID]. Do not change anything else. At the end, give me a list of what you replaced.

[ഇവിടെ text paste ചെയ്യുക]` },

  { id: "contract", name: "Contract ഒന്ന് പെട്ടെന്ന് നോക്കാൻ", use: "ഇത് quick check മാത്രം, legal advice അല്ല. വലിയ തുകയാണെങ്കിൽ lawyer-നെ കാണിക്കുക.",
    text: `Read this contract and list, in short points: payment amount and due dates, deadlines, penalties or late fees, how either side can end the contract, and anything that looks unusual or one-sided. Quote the clause number for each point.

[ഇവിടെ contract-ലെ text paste ചെയ്യുക]` }
];

/* pages = PDF ആണെങ്കിൽ എത്ര page എന്ന് */
const GUIDES = [
  { title: "സ്വന്തം website, free ആയി live ആക്കാം", learn: "Claude-നെക്കൊണ്ട് page ഉണ്ടാക്കി GitHub Pages-ൽ ഇടുന്നത്, ഓരോ ക്ലിക്കും സഹിതം. Coding-ഉം domain-ഉം വേണ്ട.",
    link: "guides/website.html", pose: "claude_smile", topic: "news" },
  { title: "Salary Planner", learn: "മാസം 20 ആകും മുൻപ് salary തീരുന്നവർക്ക്. Plan, ദിവസവും track, മാസാവസാനം review.",
    link: "guides/pdf/salary-planner.pdf", pose: "sanju_shocked", topic: "life", pages: 9 },
  { title: "Shop-ന് ഒരു order page", learn: "Price-ഉം WhatsApp order ബട്ടണും ഉള്ള page ഉണ്ടാക്കി, free ആയി live ആക്കി, Instagram bio-യിൽ ഇടാം.",
    link: "guides/pdf/order-page.pdf", pose: "claude_smile", topic: "business", pages: 5 },
  { title: "Tuition Centre app ഉണ്ടാക്കാം", learn: "Attendance, fees, parents-ന് message. Full prompt, setup, staff-ന് share ചെയ്യുന്നത് വരെ.",
    link: "guides/pdf/tuition-app.pdf", pose: "claude_idea", topic: "business", pages: 9 },
  { title: "നിങ്ങളുടെ laptop-ൽ ഏത് AI ഓടും?", learn: "പറ്റിയ free model കണ്ടുപിടിച്ച് install ചെയ്ത്, internet ഇല്ലാതെ ഉപയോഗിക്കാം.",
    link: "guides/laptop-ai.html", pose: "sanju_thinking", topic: "life" },
  { title: "ആദ്യ website: 5 തെറ്റുകളും checklist-ഉം", learn: "Live ആക്കും മുൻപ് tick ചെയ്ത് നോക്കാവുന്ന പൂർണ്ണമായ list.",
    link: "guides/pdf/first-website.pdf", pose: "sanju_worried", topic: "build", pages: 5 },
  { title: "സ്വന്തം desktop app", learn: "Pomodoro timer ഉണ്ടാക്കി Mac-ലോ Windows-ലോ install ചെയ്യാം.",
    link: "guides/pdf/mac-app.pdf", pose: "sanju_happy", topic: "build", pages: 4 },
  { title: "Lovable + Supabase", learn: "Login-ഉം database-ഉം ഉള്ള ഒരു To-Do app, backend code എഴുതാതെ.",
    link: "guides/pdf/supabase.pdf", pose: "sanju_phone", topic: "build", pages: 3 },
  { title: "Nano Banana 3 prompts", learn: "Free ആയി കിട്ടുന്ന വഴികളും photo edit ചെയ്യാനുള്ള 3 prompts-ഉം.",
    link: "guides/pdf/nano-banana-3.pdf", pose: "claude_shocked", topic: "news", pages: 2 }
];

/* Hero-യിലെ ബിട്ടുവിനെ click ചെയ്യുമ്പോൾ പറയുന്നത്. ബിട്ടു = robot-ന്റെ പേര്; Claude = ശരിക്കുള്ള AI tool */
const CLAUDE_SAYS = [
  "ഞാൻ ബിട്ടു. ഈ website ഞാൻ ഉണ്ടാക്കിയതാണ്. Sanju ചായ കുടിച്ചു.",
  "Mouse അനക്കി നോക്ക്. ഞാൻ കാണുന്നുണ്ട്.",
  "Coding അറിയണ്ട. എന്താ വേണ്ടതെന്ന് അറിഞ്ഞാൽ മതി.",
  "താഴെ prompts ഉണ്ട്. Copy ചെയ്തോ, ഞാൻ ആരോടും പറയില്ല.",
  "വീണ്ടും click ചെയ്താൽ വേറെ ഉത്തരം കിട്ടും എന്ന് കരുതിയോ? ശരിയാണ്."
];
