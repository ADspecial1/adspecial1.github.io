// Page content for scripts/seo-pages.mjs. Only real work and real offers go here.
// ── Content ───────────────────────────────────────────────────────────────
export const SERVICES = [
  {
    slug: 'react-native-bug-fix',
    title: 'React Native Bug Fixing & App Rescue',
    h1: 'React Native bug fixing and app rescue',
    desc: 'App crashing, slow, or stuck on an iOS or Android build error? I find the root cause in your React Native app, fix it, and explain what went wrong.',
    intro: 'Most broken apps are not broken everywhere. One native module is missing from the Xcode target, one image is too large for the decoder, one handler fires twice on Android. I reproduce the problem, trace it to the real cause, fix it once where every screen benefits, and write up what happened so it does not come back.',
    includes: ['Crashes and out-of-memory errors on iOS and Android', 'Failing Xcode, CocoaPods and Gradle builds', 'Slow screens: re-renders, lists, images, startup time', 'Duplicate submissions, race conditions and stale state', 'REST API and WebSocket integration bugs', 'A short written report of cause and fix'],
    proof: ['Traced fullscreen crashes to 40 MB+ original images and moved screens to sized image tiers', 'Found an iOS native module missing from the Xcode target that had silently disabled force-update', 'Stopped Android double-tap duplicate records with a guard at the handler', 'Fixed iOS file uploads that read zero bytes and broke spreadsheet imports'],
    faq: [
      ['Can you work on an app someone else built?', 'Yes. Most rescue work is on code I did not write. I start by reproducing the bug on a real device or simulator, then read only the code paths involved.'],
      ['Do you need access to my repository?', 'Read access to the repo and a way to run the app (env file or test build) is enough to start. Store and server access is only needed if the fix touches them.'],
      ['How is a bug fix priced?', 'Usually as a fixed price after a short look at the code. If the cause is unclear, I suggest a small paid diagnosis first, then a fixed quote for the fix.'],
    ],
  },
  {
    slug: 'react-native-chat-calls-push',
    title: 'Chat, Calls & Push Notifications for React Native',
    h1: 'In-app chat, voice and video calls, and push notifications',
    desc: 'Add or repair real-time chat, calling and push notifications in React Native apps on iOS and Android: WebSockets, CometChat, CallKit, FCM and APNs.',
    intro: 'Real-time features fail in the edge cases: a message typed in a tunnel, a call to a phone that is locked, two notifications arriving in the same second. I have built and supported these in production apps, and I design for those cases first.',
    includes: ['One-to-one and group chat over WebSockets or CometChat', 'Offline send queue that survives app restarts', 'Delivered and read receipts, typing, reactions, attachments', 'Voice and video calls, ringing on a locked iPhone via PushKit and CallKit', 'Push notifications with FCM and APNs, routed to the right screen', 'OneSignal setup and delivery troubleshooting'],
    proof: ['Built an offline chat queue: unsent messages persist, then send in order without duplicates when the network returns', 'Wired iOS VoIP push and CallKit so calls ring on a killed or locked iPhone', 'Made read receipts update while the receiver app is closed, via a headless push handler', 'Fixed an Android notification race that dropped earlier messages when two pushes arrived together', 'Built and supported a WebSocket chat with message buffering and reconnect handling'],
    faq: [
      ['Which chat backend should I use?', 'For most apps a hosted SDK such as CometChat or Stream is faster and cheaper than building one. If you already have a backend, a WebSocket layer on your own server works well. I help you choose based on users, budget and data rules.'],
      ['Why do iPhone calls not ring when the app is closed?', 'Ringing a closed app needs a VoIP push through PushKit plus a CallKit report, with certificates matching the build environment. Regular push notifications cannot do this.'],
      ['Can you fix notifications that arrive late or not at all?', 'Yes. Typical causes are token registration order, sandbox and production certificate mismatches, and background handlers that are not awaited.'],
    ],
  },
  {
    slug: 'mobile-app-and-website-development',
    title: 'Mobile App & Website Development',
    h1: 'Mobile apps, admin dashboards and business websites',
    desc: 'New React Native apps for iOS and Android, React admin dashboards and fast business websites, built end to end from first screen to store release.',
    intro: 'I build with React Native, React and Node.js, and I take a project from the first screen to the store or the live domain. You get a working build early, regular updates, and a handover you can maintain.',
    includes: ['Cross-platform apps for iOS and Android with React Native', 'Admin dashboards with charts, tables and roles in React', 'Business websites that load fast on phones and rank locally', 'REST APIs with Node.js, auth and database setup', 'Play Store and App Store release', 'Monthly maintenance after launch'],
    proof: ['Contributed to HYNT and Origis, apps live on iOS and Android', 'Built a business website for Vyas Sweets & Dry Fruits with the owner', 'Built a Kanban and CRM dashboard with revenue analytics in React and Firebase'],
    faq: [
      ['React Native or native Swift and Kotlin?', 'For most business apps React Native ships both platforms from one codebase at a lower cost. Native code is added where a feature needs it, such as calls or custom device APIs.'],
      ['Do you handle the App Store and Play Store release?', 'Yes, including builds, signing, store listings and review issues. The developer accounts stay in your name.'],
      ['What happens after launch?', 'You can take the code and run it yourself, or keep me on a monthly plan for updates, OS and SDK changes, and small fixes.'],
    ],
  },
  {
    slug: 'ai-chatbot-and-backend-development',
    title: 'AI Chatbots, RAG & Backend Development',
    h1: 'AI chatbots that answer from your documents, plus APIs and AWS pipelines',
    desc: 'RAG chatbots that answer from your PDFs and data, private or cloud-hosted, plus FastAPI and Node.js backends and AWS data pipelines.',
    intro: 'An AI assistant is only useful if its answers come from your material. I build retrieval-augmented chatbots that look up the right passages first and answer from them, and I build the backends and data pipelines that feed them.',
    includes: ['Document chatbots over PDFs, websites or a knowledge base', 'Fully private setups with local models, or cloud LLM APIs', 'FastAPI and Node.js APIs', 'Event pipelines on AWS: API Gateway, SQS, S3, Athena', 'Infrastructure as code with CloudFormation', 'Dashboards over the collected data'],
    proof: ['Built an offline PDF chat assistant with ChromaDB, sentence-transformer embeddings and a local Mistral model', 'Built a resume scorer on FastAPI with PDF parsing and skill-gap analysis', 'Designed an analytics pipeline from app to API Gateway, SQS, S3 and Athena as one CloudFormation stack'],
    faq: [
      ['Will my documents be sent to an outside AI company?', 'Only if you choose a cloud model. A local model keeps everything on your own machine or server.'],
      ['How accurate are the answers?', 'Retrieval keeps answers tied to your documents, and each answer can show its source passages so people can check them. I test with real questions from your team before launch.'],
      ['Can it connect to my existing app?', 'Yes. The chatbot runs behind an API that your website, mobile app or internal tools can call.'],
    ],
  },
];

export const PROJECTS = [
  {
    slug: 'ai-pdf-chat-rag',
    title: 'AI PDF Chat Agent (Local RAG)',
    desc: 'Offline AI assistant that answers questions about PDF documents using retrieval-augmented generation, ChromaDB and a local Mistral model.',
    image: '/ai-agent.png',
    tags: ['Python', 'LangChain', 'Ollama', 'ChromaDB', 'HuggingFace', 'Streamlit'],
    body: ['Users ask questions about their PDFs in plain language. The text is split into passages, embedded with sentence-transformers and stored in ChromaDB. For each question the closest passages are retrieved and given to a locally hosted Mistral model through Ollama, so answers stay tied to the source.', 'Everything runs offline, which keeps documents private. It ships with a Streamlit web interface and a command-line tool.'],
    service: 'ai-chatbot-and-backend-development',
  },
  {
    slug: 'ai-resume-analyzer',
    title: 'AI Resume Analyzer & ATS Optimizer',
    desc: 'Full-stack app that scores a resume against a job description, shows skill gaps and exports an ATS-friendly PDF. FastAPI backend, React Native (Expo) app.',
    image: '/resume-analyzer-1.png',
    tags: ['FastAPI', 'Python', 'React Native', 'Expo', 'TypeScript', 'ReportLab'],
    body: ['The score is weighted across skills (40%), experience (25%), keywords (25%) and education (10%). A rule-based NLP engine on FastAPI extracts and cleans PDF text, recognises 100+ technologies by their aliases and calculates experience from date ranges.', 'The Expo app shows the score and categorised skill gaps, exports an ATS-compliant resume as PDF, and pulls live job listings through RapidAPI JSearch with a LinkedIn search fallback.'],
    service: 'ai-chatbot-and-backend-development',
  },
  {
    slug: 'kanban-crm-dashboard',
    title: 'Kanban & CRM Dashboard',
    desc: 'React dashboard with a Kanban board, CRM pipeline, revenue distribution and performance analytics, built with Refine and Firebase.',
    image: '/kanban-board.png',
    tags: ['React', 'Refine', 'Firebase', 'Tailwind CSS'],
    body: ['A working admin dashboard: tasks move across a Kanban board, deals move through a CRM pipeline, and charts show revenue distribution and team performance, all on real-time Firebase data.'],
    service: 'mobile-app-and-website-development',
  },
  {
    slug: 'netflix-recommendation-system',
    title: 'Netflix Recommendation System',
    desc: 'Content-based recommender over 8,800+ Netflix titles using TF-IDF and cosine similarity, deployed as a Streamlit app.',
    image: '/Streamlit.png',
    tags: ['Python', 'Pandas', 'Scikit-learn', 'Streamlit'],
    body: ['Genre, cast and director metadata are combined into TF-IDF vectors, and titles are ranked by cosine similarity. Exploratory analysis covers content mix, release trends and regional distribution, with missing values handled.', 'The Streamlit app returns the top five matches instantly, using caching for fast responses.'],
    service: 'ai-chatbot-and-backend-development',
  },
];

export const HIRE = {
  slug: 'hire-react-native-developer-mumbai',
  title: 'Hire a React Native Developer in Mumbai',
  h1: 'Hire a React Native developer in Mumbai',
  desc: 'Freelance React Native and full-stack developer based in Mumbai, working with startups and businesses in India, the UK, the US and Australia.',
  intro: 'I am a React Native and full-stack developer in Mumbai with production experience on live iOS and Android apps. I work with clients in Mumbai in person and with teams in other time zones remotely. India Standard Time overlaps UK mornings and US evenings.',
};


// ── More services: each answers a different search, with its own proof ──
SERVICES.push(
  {
    slug: 'react-native-expo-upgrade',
    title: 'React Native & Expo Upgrades',
    h1: 'React Native and Expo version upgrades',
    desc: 'Upgrade an old React Native or Expo app to a current version and meet the latest Google Play target SDK and App Store rules, with a working build at the end.',
    intro: 'Google Play and Apple raise their minimum SDK requirements every year, and an app that falls behind gets blocked from updates. Old React Native versions also stop building on new Xcode and Android Studio releases. I move the app forward in safe steps, keep native modules compatible, and hand back a build that installs and runs on both platforms.',
    includes: ['React Native version upgrade, step by step through each breaking change', 'Expo SDK upgrades and moving from Expo Go to development builds', 'Google Play target API level and Android Gradle Plugin updates', 'iOS deployment target, Xcode and CocoaPods updates', 'Replacing abandoned libraries with maintained ones', 'Smoke test of every main screen on a real device'],
    proof: ['Kept a production app building through Firebase, CometChat and native module updates on iOS and Android', 'Set up the Ruby and CocoaPods toolchain needed for pod install on current macOS', 'Built a force-update system that compares the installed version with the store version'],
    faq: [
      ['How long does an upgrade take?', 'It depends on how far behind the app is and how many native libraries it uses. A one or two version jump is often a few days; a multi-year jump is planned in stages with a working build after each.'],
      ['Will my app look or behave differently after the upgrade?', 'It should not. The goal is the same app on a supported foundation. Any behaviour change found during testing is reported before release.'],
      ['My app was rejected for the target SDK. Can you help quickly?', 'Yes. Target SDK rejections are a common, well-understood fix, usually the first thing I handle.'],
    ],
  },
  {
    slug: 'ios-android-build-fix',
    title: 'iOS & Android Build Error Fixing (Xcode, CocoaPods, Gradle)',
    h1: 'Fix iOS and Android build errors in React Native',
    desc: 'React Native app will not build? I fix Xcode, CocoaPods, Swift module, signing and Gradle errors so your iOS and Android builds pass again.',
    intro: 'Build errors block everything else: no test builds, no releases, no fixes for users. They usually come from version mismatches between native libraries, the toolchain, or project files that drifted. I read the full error, find the mismatch and fix it in the project, not with a workaround that breaks on the next install.',
    includes: ['Xcode build and archive failures', 'pod install errors, Ruby and CocoaPods setup', 'Swift and Objective-C module import errors, static frameworks', 'Code signing, provisioning profiles and entitlements', 'Gradle, Kotlin and Android Gradle Plugin version errors', 'Native modules missing from the Xcode target'],
    proof: ['Found a native module file that existed on disk but was not in the Xcode target, which silently broke a feature on iOS', 'Fixed CocoaPods install on current macOS by setting up Homebrew Ruby and the missing gems', 'Configured static frameworks so Swift code could import React Native native modules without a bridging header'],
    faq: [
      ['Can you fix the build without changing my app code?', 'Usually, yes. Most build errors live in project files, Podfile, Gradle files or version pins rather than in your screens.'],
      ['Do you need my Apple developer account?', 'Only for signing and App Store uploads. Build errors can be fixed with the repository alone.'],
      ['It builds on one machine but not another. Why?', 'Usually different Xcode, Ruby, Node or Java versions. I pin the versions so every machine and CI builds the same way.'],
    ],
  },
  {
    slug: 'react-native-performance-optimization',
    title: 'React Native Performance Optimization',
    h1: 'Make a slow React Native app fast',
    desc: 'Slow screens, janky lists, long startup or memory crashes in your React Native app? I profile, find the real cause and make it fast on iOS and Android.',
    intro: 'A slow app loses users before they reach the feature you built. Performance problems in React Native usually come from a few places: too many re-renders, heavy lists, oversized images and work done on startup. I measure first, fix the biggest cause, and measure again.',
    includes: ['Profiling renders and the JavaScript thread', 'Memoization and state structure that stops needless re-renders', 'FlatList and long-list tuning', 'Image sizing and caching, out-of-memory crash fixes', 'Lazy loading screens and startup work', 'Before and after numbers for every change'],
    proof: ['Cut screen load time across Android and iOS with memoization, lazy loading and normalized state', 'Stopped fullscreen crashes by serving sized image tiers instead of 40 MB originals', 'Made a 73 MB website animation 4.2 MB by re-encoding its frames, with no visible loss'],
    faq: [
      ['Is React Native too slow for my app?', 'Rarely. Most slow React Native apps are slow because of how they render, not because of React Native itself.'],
      ['Will you rewrite my app?', 'No. Performance work targets the few spots that cost the most. Rewrites are almost never needed.'],
      ['How do I know it worked?', 'You get before and after measurements on the same device for each change.'],
    ],
  },
  {
    slug: 'aws-data-pipeline-analytics',
    title: 'AWS Data Pipelines & App Analytics (SQS, S3, Athena)',
    h1: 'App analytics and data pipelines on AWS',
    desc: 'Collect app events and query them with SQL on AWS without running a database cluster: API Gateway, SQS, S3, Glue and Athena, set up as code.',
    intro: 'Product teams need numbers, but a full analytics database is expensive to run. A serverless pipeline queues events, stores them cheaply in S3 by date, and lets you query them with SQL in Athena when you need them. I set it up as infrastructure as code so it is repeatable and reviewable.',
    includes: ['Event ingestion with API Gateway and SQS', 'Workers that batch events into S3 as compressed JSON Lines', 'Glue tables with partition projection, so no crawler is needed', 'Athena workgroups with query cost limits', 'Least-privilege IAM roles and a dead-letter queue', 'CloudFormation templates for every resource'],
    proof: ['Designed an app-to-Athena analytics pipeline as one CloudFormation stack for a production app', 'Partitioned events by date with a 365-day lifecycle and capped every query at 1 GB scanned', 'Connected the admin dashboard to Athena so charts come straight from SQL'],
    faq: [
      ['Why not use Google Analytics or Firebase Analytics?', 'They are great for standard product metrics. A pipeline you own is for raw events, custom questions, and data you must keep in your own cloud account.'],
      ['What does it cost to run?', 'With low to medium traffic, mostly cents to a few dollars a month for storage and queries, because nothing runs when no one is querying.'],
      ['Can you add this to an existing app?', 'Yes. The app sends events to one endpoint; the rest lives in AWS.'],
    ],
  },
  {
    slug: 'admin-dashboard-development',
    title: 'Admin Dashboard Development (React)',
    h1: 'Admin dashboards your team will actually use',
    desc: 'Custom React admin dashboards with tables, charts, roles and real-time data, connected to your API, Firebase or AWS.',
    intro: 'Every app needs a back office: someone has to approve listings, answer users and see the numbers. I build admin dashboards in React that load fast, show the data people check every day, and keep actions safe with roles.',
    includes: ['Tables with search, filters, sorting and export', 'Charts for revenue, users and activity', 'Role-based access for admins and staff', 'Real-time updates with Firebase or WebSockets', 'Forms for managing content and users', 'Connection to your REST API, Firebase or AWS Athena'],
    proof: ['Built a Kanban, CRM pipeline and revenue analytics dashboard with React, Refine and Firebase', 'Connected a production admin dashboard to an Athena-backed analytics pipeline'],
    faq: [
      ['Can the dashboard use my existing backend?', 'Yes. It talks to your current API; if an endpoint is missing, I can add it.'],
      ['Do you use a template?', 'I use proven building blocks such as Refine and Tailwind so you get a solid dashboard faster, then shape it around your workflow.'],
      ['Will it work on a phone?', 'Yes. Layouts adapt to tablets and phones for staff on the move.'],
    ],
  },
  {
    slug: 'app-maintenance-support',
    title: 'React Native App Maintenance & Support Plans',
    h1: 'Monthly maintenance for your mobile app',
    desc: 'Monthly React Native app maintenance: OS and SDK updates, store compliance, dependency upgrades, crash monitoring and small fixes, at a fixed monthly price.',
    intro: 'Apps stop working without anyone touching them: iOS and Android release new versions, stores raise requirements, and libraries go out of date. A maintenance plan keeps your app healthy every month, so updates are small instead of an emergency rewrite.',
    includes: ['Monthly dependency and security updates', 'New iOS and Android version testing', 'Play Store and App Store compliance updates', 'Crash and analytics monitoring', 'A fixed number of small fixes or tweaks each month', 'A short monthly report'],
    proof: ['Production support for live apps: issue triage, log analysis, root cause, fix and documentation', 'Point of contact for app issues across release cycles, with clear status and ETA', 'Monitored app health with Firebase Analytics (GA4) and custom events'],
    faq: [
      ['What if something urgent breaks?', 'Plan clients get priority. Urgent production issues are acknowledged the same day.'],
      ['Can I cancel?', 'Yes. Plans are month to month.'],
      ['Do you maintain apps you did not build?', 'Yes. The first month includes a short audit so I know the codebase before anything breaks.'],
    ],
  },
);

// ── Consultation ──────────────────────────────────────────────────────────
export const CONSULT = {
  slug: 'consultation',
  title: 'Free 30-Minute App & Software Consultation',
  h1: 'Book a free 30-minute consultation',
  desc: 'Talk through your app idea, broken app or website with a React Native and full-stack developer. Free 30-minute call, no obligation, written summary after.',
  intro: 'Not sure what to build, what it should cost, or why your app keeps breaking? Book a free 30-minute call. We look at your idea or your code together, and you leave with a clear next step, whether or not you hire me.',
  forWho: [
    ['You have an app idea', 'We check feasibility, pick the right technology and outline a first version you can afford.'],
    ['Your app is broken or slow', 'Share the error or a screen recording. I tell you the likely cause and what fixing it involves.'],
    ['You need a website or dashboard', 'We map the pages, features and integrations, and I give you a realistic range and timeline.'],
    ['You want AI in your product', 'We look at where a chatbot or automation would actually save time, and what data it needs.'],
  ],
  youGet: ['A straight answer on feasibility', 'The technology I would use and why', 'A price range and timeline', 'A short written summary by email after the call'],
  steps: [['Email me', 'Use the button below. It opens an email with a few questions already filled in.'], ['Pick a time', 'I reply within 24 hours with times that suit your time zone.'], ['Talk for 30 minutes', 'Google Meet, Zoom or phone. Share your screen or your repo if you like.'], ['Get the summary', 'You get the notes and next steps in writing.']],
  emailSubject: 'Free consultation request',
  emailBody: 'Hi Aswani,\n\nI would like to book a free 30-minute consultation.\n\nAbout me / my company:\nWhat I need (new app, fix, website, AI, other):\nPlatform (iOS, Android, web):\nDeadline or launch date:\nRough budget:\nMy time zone:\nLink to app / website / repo (optional):\n\nThanks,\n',
  faq: [
    ['Is the consultation really free?', 'Yes. Thirty minutes, no obligation and no sales pitch. If we work together afterwards, that is a separate written quote.'],
    ['Will you sign an NDA?', 'Yes, happily, before you share anything confidential.'],
    ['Which time zones do you work with?', 'I am in Mumbai (IST) and regularly schedule calls for UK mornings, European afternoons and US evenings.'],
    ['What should I prepare?', 'A few lines on what you want or what is broken. Screenshots, a screen recording or a repo link help but are optional.'],
  ],
};

// ── Remote clients ────────────────────────────────────────────────────────
export const REMOTE = {
  slug: 'remote-react-native-developer',
  title: 'Remote React Native Developer for US, UK, Europe & Australia',
  h1: 'A remote React Native developer who fits your hours',
  desc: 'Hire a remote React Native and full-stack developer in India who overlaps your hours in the UK, Europe, the US and Australia, with daily written updates.',
  intro: 'Working with a developer in another country works when the hours overlap and nothing waits a day for an answer. I am in Mumbai on India Standard Time (UTC+5:30), and I plan my day around the clients I work with.',
  overlap: [
    ['United Kingdom', 'IST 2:30 pm – 9:30 pm = UK 9 am – 4 pm in winter', 80],
    ['Central Europe', 'IST 1:30 pm – 9:30 pm = CET 9 am – 5 pm', 90],
    ['Australia (Sydney)', 'IST 9 am – 1 pm = AEDT 2:30 pm – 6:30 pm', 50],
    ['US East Coast', 'IST 7:30 pm – 11:30 pm = 9 am – 1 pm EST', 45],
    ['US West Coast', 'IST 9:30 pm – 11:30 pm = 8 am – 10 am PST, plus async handover', 25],
  ],
  how: ['A written update at the end of every working day', 'Work in your GitHub, GitLab or Bitbucket with pull requests you can review', 'Slack, Teams, WhatsApp or email, whichever your team uses', 'Test builds on TestFlight and Google Play internal testing', 'Fixed-price milestones or hourly, directly or through Upwork'],
};

// ── Guides: real problems I have solved, written for people searching them ──
export const GUIDES = [
  {
    slug: 'react-native-ios-voip-call-not-ringing',
    title: 'React Native: iPhone Does Not Ring for Calls When the App Is Closed (PushKit + CallKit)',
    desc: 'Why incoming calls in a React Native app only ring while the app is open on iOS, and how to fix it with VoIP push, PushKit and CallKit.',
    service: 'react-native-chat-calls-push',
    sections: [
      ['The symptom', ['Calls ring fine while the app is open, but nothing happens when the iPhone is locked or the app has been swiped away. Android may work, which makes it more confusing.']],
      ['Why it happens', ['A regular push notification cannot wake a closed app to show a call screen. iOS only does that for VoIP pushes delivered through PushKit, and the app must immediately report the call to CallKit when one arrives. If it does not, iOS will stop delivering VoIP pushes to the app.']],
      ['The fix, step by step', ['Register for VoIP pushes with PushKit, separately from your normal message token. Register the VoIP token with your call provider only after the user logs in, and remove it on logout, otherwise the next person to log in on that phone gets the previous user\'s calls.', 'In the native push handler, read the call details from the payload and call CallKit\'s report-new-incoming-call right away, then let JavaScript take over when the user answers.'], `// AppDelegate.swift (sketch)
func pushRegistry(_ registry: PKPushRegistry,
                  didReceiveIncomingPushWith payload: PKPushPayload,
                  for type: PKPushType, completion: @escaping () -> Void) {
  let uuid = payload.dictionaryPayload["uuid"] as? String ?? UUID().uuidString
  let caller = payload.dictionaryPayload["callerName"] as? String ?? "Unknown"
  RNVoipPushNotificationManager.addCompletionHandler(uuid, completionHandler: completion)
  RNVoipPushNotificationManager.didReceiveIncomingPush(with: payload, forType: type.rawValue)
  RNCallKeep.reportNewIncomingCall(uuid, handle: caller, handleType: "generic",
    hasVideo: false, localizedCallerName: caller, supportsHolding: true,
    supportsDTMF: true, supportsGrouping: true, supportsUngrouping: true,
    fromPushKit: true, payload: nil)
}`],
      ['The certificate trap', ['A debug build uses the APNs sandbox and a release build uses production. The VoIP certificate or key registered with your provider must match the build you are testing, or pushes are rejected silently. Check the aps-environment entitlement of the build first.']],
      ['Checklist', ['VoIP token registered after login and removed on logout', 'CallKit reported on every VoIP push, with no early returns', 'Certificate environment matches the build', 'Message notifications still go through your normal FCM or APNs path']],
    ],
  },
  {
    slug: 'react-native-document-picker-upload-0-bytes-ios',
    title: 'React Native iOS File Upload Sends 0 Bytes: The DocumentPicker copyTo Fix',
    desc: 'Files picked with react-native-document-picker upload as empty on iOS. Why the original URI cannot be read and how copyTo fixes it.',
    service: 'react-native-bug-fix',
    sections: [
      ['The symptom', ['A user picks a PDF or spreadsheet, the upload succeeds, but the server receives an empty file. An import reports zero rows. It works on Android and in the simulator.']],
      ['Why it happens', ['On iOS, a picked file often lives outside your app\'s sandbox, behind a security-scoped URL. By the time your upload code reads it, access is gone, and the read returns no bytes without an error.']],
      ['The fix', ['Ask the picker to copy the file into your app\'s own cache directory and upload that copy.'], `const [file] = await DocumentPicker.pick({
  type: [DocumentPicker.types.allFiles],
  copyTo: 'cachesDirectory',
});
const uri = file.fileCopyUri ?? file.uri; // read and upload this one`],
      ['Make it stick', ['Put the copyTo option in one shared picker helper so every upload screen gets it, rather than fixing each screen. Delete the cached copy after a successful upload if files are large.']],
    ],
  },
  {
    slug: 'react-native-offline-chat-message-queue',
    title: 'Keep Unsent Chat Messages Through App Restarts in React Native',
    desc: 'Build an offline send queue for React Native chat: messages typed without signal survive restarts and send exactly once when the phone is back online.',
    service: 'react-native-chat-calls-push',
    sections: [
      ['The problem', ['A user types a message with no signal. The bubble shows a clock icon. They leave the chat, come back, and the message is gone and never sent, because the queue lived inside the screen component.']],
      ['The design', ['Store pending messages outside the component, in AsyncStorage, keyed by the logged-in user and the conversation, so two accounts on one phone never mix. Keep an in-memory copy for speed and write through to storage on every change.', 'Give every message a client-side id when it is created. That id is how you avoid sending or showing a message twice.']],
      ['Sending', ['Drain the queue in order. Stop when the device is known to be offline, and start again when the network listener reports a connection. Remove a message from storage when it sends, or when the server rejects it for a reason that retrying will not fix.'], `async function drain() {
  while (queue.length && isOnline.current !== false) {
    const msg = queue[0];
    try { await send(msg); }
    catch (e) { if (isRetryable(e)) break; }
    await removePending(msg.clientId);
    queue.shift();
  }
}`],
      ['The trap that causes a busy loop', ['If your drain function re-runs itself when it finishes, guard that re-run with the same online check. Otherwise, offline, it exits and restarts forever and pins the CPU.']],
      ['Coming back to the chat', ['After the message history loads from the server, compare it with the pending store. Anything the server already has was delivered before the app closed: drop it. Show the rest as pending bubbles and queue them again.']],
    ],
  },
  {
    slug: 'react-native-large-image-crash-out-of-memory',
    title: 'Stop React Native Crashes from Large Images (Out of Memory)',
    desc: 'Why fullscreen image viewers crash React Native apps on large photos, and how sized image tiers fix it on iOS and Android.',
    service: 'react-native-performance-optimization',
    sections: [
      ['The symptom', ['The app closes without an error when someone opens certain photos fullscreen, usually photos uploaded from good cameras or design tools. It happens more on older phones.']],
      ['Why it happens', ['The app loads the original upload. A 10,000-pixel image needs hundreds of megabytes once decoded, whatever its file size, and the operating system kills the app.']],
      ['The fix: sized tiers', ['Create smaller versions on the server when an image is uploaded, for example high, medium and low resolution, and store their URLs next to the original. Then choose by surface: fullscreen uses high, grids use medium, small thumbnails use low. The app never loads the original.'], `const pickHigh = (m) => m.highResUrl || m.medResUrl || m.lowResUrl; // never the original
const pickGrid = (m) => m.medResUrl || m.lowResUrl;`],
      ['Roll it out safely', ['Route every screen through one function that picks the tier, so changes to the data shape are fixed once. Log which tier each screen used during testing so you can confirm no screen still loads the original.']],
    ],
  },
  {
    slug: 'react-native-force-update-not-showing-ios',
    title: 'React Native Force Update Screen Never Shows on iOS? Check the Xcode Target',
    desc: 'A force-update check works on Android but never triggers on iOS. The cause: a native module file not added to the Xcode target, plus an unsafe fallback version.',
    service: 'ios-android-build-fix',
    sections: [
      ['The symptom', ['You compare the installed version with the store version and show an update screen if the app is outdated. Android works. On iOS the screen never appears, and there is no error.']],
      ['Why it happens', ['The installed version comes from a small native module. The Objective-C or Swift file existed in the folder, but was never added to the Xcode target, so it was not compiled. JavaScript received undefined and silently used a hard-coded fallback version, which happened to be higher than the store version.']],
      ['The fix', ['Add the native file to the app target in Xcode (or check it appears in the project file\'s build sources), rebuild the native app, and make the fallback safe.'], `const installed = (await getInstalledVersion()) ?? '0.0.0'; // unknown: skip the check
if (installed === '0.0.0') return false;
return compareSemver(installed, storeVersion) < 0; // numeric, so 1.3.9 < 1.3.10`],
      ['Lessons', ['A file on disk is not a file in the build. Fallbacks should fail safe. Compare versions numerically, not as strings.']],
    ],
  },
  {
    slug: 'react-native-android-double-tap-duplicate-submit',
    title: 'Fix Duplicate Records from Double Taps in React Native (Android)',
    desc: 'Why disabling a button is not enough to stop double submissions on Android, and the useRef guard that fixes it.',
    service: 'react-native-bug-fix',
    sections: [
      ['The symptom', ['Users on Android sometimes create two identical records. iOS never does. The submit button is already disabled while saving.']],
      ['Why it happens', ['The button is disabled by state, and state updates on the next render. Two fast taps can both run the handler before that render happens.']],
      ['The fix', ['Guard the handler itself with a ref, which changes immediately.'], `const busy = useRef(false);
const onSubmit = async () => {
  if (busy.current) return;
  busy.current = true;
  try { await createRecord(form); }
  finally { busy.current = false; }
};`],
      ['Keep the disabled state too', ['The ref stops the bug; the disabled style shows the user something is happening. Use both.']],
    ],
  },
  {
    slug: 'aws-serverless-app-analytics-sqs-s3-athena',
    title: 'Cheap App Analytics on AWS: API Gateway, SQS, S3 and Athena',
    desc: 'A serverless pipeline for mobile app events on AWS that costs almost nothing at rest: queue with SQS, store in S3, query with Athena using partition projection.',
    service: 'aws-data-pipeline-analytics',
    sections: [
      ['The shape', ['The app posts events to an API Gateway HTTP endpoint, which puts them on an SQS queue. A worker reads the queue in batches and writes compressed JSON Lines files to S3, one folder per day. Athena queries those files with SQL.']],
      ['Partition projection', ['Instead of running a Glue crawler to discover new days, declare the date partition in the table definition. Athena works out the folders itself, so new data is queryable immediately and nothing needs scheduling.'], `TableInput:
  PartitionKeys: [{ Name: dt, Type: string }]
  Parameters:
    projection.enabled: 'true'
    projection.dt.type: date
    projection.dt.format: yyyy-MM-dd
    projection.dt.range: '2026-01-01,NOW'
    storage.location.template: s3://my-events/events/dt=\${dt}/`],
      ['Keep costs and access tight', ['Put Athena in its own workgroup with a per-query scan limit, so one bad query cannot run up a bill. Give the worker permission only to write events, and the dashboard permission only to read them. Send events that fail repeatedly to a dead-letter queue.', 'Add lifecycle rules: keep raw events as long as you need them, and delete Athena result files after a few days.']],
      ['When to use something else', ['If you need real-time dashboards with second-level freshness, a streaming database fits better. For daily and weekly product questions, this pipeline is hard to beat on cost.']],
    ],
  },
  {
    slug: 'gsap-from-react-strictmode-invisible',
    title: 'GSAP from() Leaves Elements Invisible in React StrictMode',
    desc: 'Scroll animations with gsap.from() in React leave cards stuck at opacity 0 in development. Why StrictMode causes it and why fromTo() fixes it.',
    service: 'mobile-app-and-website-development',
    sections: [
      ['The symptom', ['A section animates its cards in with gsap.from({ opacity: 0, y: 60 }) on scroll. The heading shows, but the cards stay invisible forever.']],
      ['Why it happens', ['gsap.from() animates from the values you give to whatever the element looks like right now. React StrictMode runs effects twice in development. The first run sets the cards to opacity 0; the second run reads opacity 0 as the current state, so it animates from 0 to 0.']],
      ['The fix', ['Say both ends explicitly with fromTo(), so the end state never depends on what the DOM looks like at that moment.'], `gsap.fromTo(cards, { y: 60, opacity: 0 }, {
  y: 0, opacity: 1, stagger: 0.15, duration: 1,
  scrollTrigger: { trigger: section, start: 'top 80%' },
});`],
      ['Rule of thumb', ['In React, prefer fromTo() for anything that starts hidden. It is also safer when components remount on navigation.']],
    ],
  },
];

// ── More guides from production fixes ─────────────────────────────────────
GUIDES.push(
  {
    slug: 'cometchat-delivered-tick-not-updating-app-killed',
    title: 'CometChat React Native: Message Stays on One Tick When the Receiver\'s App Is Closed',
    desc: 'Why delivered receipts never reach the sender when the recipient app is killed, and how a headless push handler that inits, logs in and awaits fixes it.',
    service: 'react-native-chat-calls-push',
    sections: [
      ['The symptom', ['The sender sees a single grey tick until the recipient opens the app. Delivered ticks work while the recipient has the app open, or in the background.']],
      ['Why it happens', ['When the app is killed, Android starts a bare headless JavaScript context to handle the push. The chat SDK is not initialised and no user is logged in there, so the mark-as-delivered call does nothing, without an error.', 'Worse, the headless context is torn down the moment your handler\'s promise resolves. A fire-and-forget call that has not finished is cut off mid-flight.']],
      ['The fix', ['In the background handler: initialise the SDK, restore or create the login, then fetch recent conversations and mark the last incoming message of each as delivered. Await all of it before the handler returns.'], `messaging().setBackgroundMessageHandler(async () => {
  await ensureChatReady();              // init + restore session (or login)
  const convs = await new CometChat.ConversationsRequestBuilder()
    .setLimit(30).build().fetchNext();
  const me = (await CometChat.getLoggedinUser())?.getUid();
  for (const c of convs) {
    const m = c.getLastMessage();
    if (m && m.getSender().getUid() !== me && !m.getDeliveredAt())
      await CometChat.markAsDelivered(m);
  }
});`],
      ['Do not rely on the push payload', ['The chat push may be data-only and carry only a conversation id, not the sender or message. Sweeping recent conversations works whatever the payload looks like.']],
      ['Keep a safety net', ['On app open, run the same sweep. iOS limits background work for killed apps more than Android, so the on-open sweep is what catches the rest.']],
    ],
  },
  {
    slug: 'android-chat-notification-loses-messages-messagingstyle',
    title: 'Android Chat Notification Shows Only the Last Message: Fixing the MessagingStyle Race',
    desc: 'Two pushes at once wipe earlier messages from a WhatsApp-style Android notification. It is a read-modify-write race: serialize the store per chat.',
    service: 'react-native-chat-calls-push',
    sections: [
      ['The symptom', ['A WhatsApp-style grouped notification should list every unread message. When two arrive back to back, expanding it shows only one. The collapsed line looks right, so the bug hides.']],
      ['Why it happens', ['Each push reads the stored message list, adds its message and writes the list back. Two pushes handled at the same time both read an empty list and both write a list of one. The second notification replaces the first, with only its own message.']],
      ['The fix', ['Serialize writes per conversation with a promise chain, dedupe by message id inside the lock, and build the notification from what the store returns, not from a separate read.'], `const locks = new Map();
function appendMessage(key, msg) {
  const run = async () => {
    const list = JSON.parse((await AsyncStorage.getItem(key)) ?? '[]');
    if (!list.some((m) => m.id === msg.id)) list.push(msg);
    await AsyncStorage.setItem(key, JSON.stringify(list));
    return list;                      // use this to post the notification
  };
  const next = (locks.get(key) ?? Promise.resolve()).then(run, run);
  locks.set(key, next);
  return next;
}`],
      ['Why then(run, run)', ['Passing run as both handlers means the next write still runs if the previous one failed, so one bad write never blocks the chain.']],
    ],
  },
  {
    slug: 'cometchat-chat-unavailable-after-logout-login',
    title: 'React Native Chat Fails After Logout and Login Until the App Restarts (CometChat)',
    desc: 'Chat cannot connect after logging out and back in, but works after a force-quit. The cause: a cached init promise skipping re-initialisation of the native SDK.',
    service: 'react-native-bug-fix',
    sections: [
      ['The symptom', ['Log out, log back in, open chat: "Couldn\'t connect to chat." Kill the app and reopen it, and chat works. Nothing in the normal flow recovers.']],
      ['Why it happens', ['The app initialises the chat SDK once and caches that promise. Logout leaves the native SDK\'s auth state half torn down. On the next login, the cached promise says "already initialised", so the app goes straight to login against the broken state. A restart works only because it clears the JavaScript cache, so init runs again.']],
      ['The fix', ['Clear the cached init promise in the shared teardown function, before calling logout, and return the session state to idle. The next login re-runs init, which is cheap and resets the native state.'], `async function teardownSession() {
  initPromise = null;          // force a fresh init next time
  state = 'idle';
  await CometChatUIKit.logout().catch(() => {});
}`],
      ['Cover account switches too', ['Call the same teardown when a different user logs in without a logout in between, so both paths get a clean init.']],
    ],
  },
  {
    slug: 'react-native-ios-keyboard-composer-jumps',
    title: 'React Native iOS: Chat Input Jumps When the Keyboard Hides or the App Backgrounds',
    desc: 'A chat input jumps by the safe-area height when the iOS keyboard hides or during the home swipe. Let SafeAreaView own the inset; reset state on background.',
    service: 'react-native-bug-fix',
    sections: [
      ['The symptom', ['On iPhones with a home indicator, the message input jumps up about 34 points for a frame when the keyboard hides, and again while swiping home.']],
      ['Two bugs stacked', ['First, the composer switched its bottom padding between zero and the safe-area inset based on keyboard state. That switch is instant, while KeyboardAvoidingView animates over about 250 ms, so the padding wins by a frame and the input jumps.', 'Second, keyboard state was cleared on every AppState change away from active. iOS reports inactive during the home swipe animation, so the reset happened on screen.']],
      ['The fix', ['Let SafeAreaView own the bottom inset with its edges prop, and remove the padding toggle. KeyboardAvoidingView then lifts the composer by exactly the keyboard height minus the inset. Reset keyboard state only when AppState becomes background, which happens after iOS takes its snapshot.'], `<SafeAreaView edges={['top', 'bottom']} style={{ flex: 1 }}>
  <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={{ flex: 1 }}>
    {/* messages + composer, no paddingBottom toggle */}
  </KeyboardAvoidingView>
</SafeAreaView>

AppState.addEventListener('change', (s) => { if (s === 'background') resetKeyboardState(); });`],
    ],
  },
  {
    slug: 'react-navigation-unsaved-changes-back-confirm',
    title: 'React Navigation: Unsaved Changes Prompt That Works for Header, Android Back and iOS Swipe',
    desc: 'One "Discard changes?" prompt for every way of leaving a form screen in React Native, without the screen popping first and the alert showing on the next screen.',
    service: 'react-native-bug-fix',
    sections: [
      ['The symptom', ['Leaving a half-filled form sometimes pops the screen first, then shows the "Discard changes?" alert over the previous screen, where it does nothing useful.']],
      ['The rule', ['Only one place may decide whether leaving is allowed: the beforeRemove listener. The header back button and the Android hardware back button should only call goBack(). goBack() fires beforeRemove, which can stop the exit before any animation starts. iOS swipe-back goes through beforeRemove on its own.'], `useEffect(() => navigation.addListener('beforeRemove', (e) => {
  if (!hasUnsavedChanges.current || submitting.current) return;
  e.preventDefault();
  Alert.alert('Discard changes?', 'Your edits will be lost.', [
    { text: 'Keep editing', style: 'cancel' },
    { text: 'Discard', style: 'destructive', onPress: () => navigation.dispatch(e.data.action) },
  ]);
}), [navigation]);

useFocusEffect(useCallback(() => {
  const sub = BackHandler.addEventListener('hardwareBackPress', () => { navigation.goBack(); return true; });
  return () => sub.remove();
}, [navigation]));`],
      ['Multi-step forms', ['If the screen has steps, let the back handler move to the previous step first, and call goBack() only from the first step.']],
    ],
  },
  {
    slug: 'cometchat-uikit-undefined-native-peer-dependency',
    title: 'CometChat UIKit React Native: "Cannot read property CometChatUIKit of undefined"',
    desc: 'CometChat UIKit is undefined at startup because a native peer like react-native-localize is not autolinked. Make every native peer a direct dependency.',
    service: 'ios-android-build-fix',
    sections: [
      ['The symptom', ['The app crashes at startup with "Cannot read property \'CometChatUIKit\' of undefined", even though the package is installed and imported correctly.']],
      ['Why it happens', ['The UIKit\'s entry file asks for several native modules while it loads. If one is missing from the app binary, that throw happens inside the module, and every export from it comes back undefined. The error mentions the UIKit, not the missing module.', 'React Native autolinking only links packages listed directly in your package.json. A native package installed only as a peer of another package never reaches the binary.']],
      ['The fix', ['Add each native peer the UIKit needs (for example react-native-localize, react-native-svg, gesture handler, video, clipboard, safe-area-context) to your own dependencies, run pod install, and rebuild the native app. A Metro reload is not enough.'], `npm install react-native-localize
cd ios && pod install    # check "Installing RNLocalize" in the output
npx react-native run-ios`],
      ['Finding the real error', ['Temporarily replace the import with a require() inside a function and wrap it in try/catch. The caught error names the missing native module.']],
    ],
  },
  {
    slug: 'cometchat-err-too-many-requests-send-queue',
    title: 'CometChat ERR_TOO_MANY_REQUESTS When Sending Fast: A Serial Send Queue',
    desc: 'Rapid message sends fail with ERR_TOO_MANY_REQUESTS in a CometChat React Native app. Send through one queue and honour retry-after so no message is lost.',
    service: 'react-native-chat-calls-push',
    sections: [
      ['The symptom', ['A user sends many messages quickly, or pastes several in a row, and some fail with ERR_TOO_MANY_REQUESTS. A flood can also trip dashboard moderation, which shows as a "file type not allowed" style error on a text bubble.']],
      ['Why it happens', ['The chat service limits how many messages one client may send per minute. Sending in parallel hits that limit in a burst.']],
      ['The fix', ['Show every bubble immediately, but send through a single worker, one message at a time. On a rate-limit error, wait for the retry-after time and retry the same message. On any other error, mark only that message as failed and continue.'], `async function drain() {
  if (draining) return; draining = true;
  while (queue.length) {
    try { await CometChat.sendMessage(queue[0]); queue.shift(); }
    catch (e) {
      if (e.code === 'ERR_TOO_MANY_REQUESTS') { await sleep(retryAfterMs(e)); continue; }
      markFailed(queue.shift());
    }
  }
  draining = false;
}`],
      ['Moderation errors', ['Moderation is decided on the server. The client can only avoid flooding; the rule itself is changed in the dashboard.']],
    ],
  },
  {
    slug: 'react-native-chat-file-attachments-s3',
    title: 'Reliable Chat Attachments in React Native: Upload to S3 First, Then Send a Message',
    desc: 'Large chat attachments fail when the socket reconnects mid-upload. Upload to S3 first, then send a small custom message with the URL and retry safely.',
    service: 'react-native-chat-calls-push',
    sections: [
      ['The symptom', ['Sending photos, videos or PDFs in chat fails randomly, especially right after picking the file. Large files fail more.']],
      ['Why it happens', ['Opening the camera or file picker sends the app to the background, and the chat socket starts reconnecting. If the file is uploaded inside the same call that sends the message, a reconnect during the upload kills the whole send.']],
      ['The fix', ['Separate the bytes from the message. Upload the file to your own storage such as S3, then send a custom message that only carries the URL, name, type and size. The message is tiny, so retrying it is cheap.', 'Show an optimistic bubble with the local file right away. Wait for the chat connection before sending, and retry a few times on network errors.'], `const url = await uploadToS3(file);                 // bytes first
const msg = new CometChat.CustomMessage(receiverId, receiverType, 'document',
  { url, name: file.name, mime: file.type, size: file.size });
for (let i = 0; i < 5; i++) {
  await waitForChatConnected(3000);
  msg.setReceiverId(receiverId);   // some SDKs clear it after a failed send
  try { return await CometChat.sendCustomMessage(msg); }
  catch (e) { if (!isNetworkError(e)) throw e; await sleep(3000); }
}`],
      ['Render it', ['Register a bubble for each custom type (document card, media grid). Custom bubbles may skip the default reply preview and receipts, so add those yourself.']],
    ],
  },
  {
    slug: 'react-native-push-notification-routing-deep-links',
    title: 'React Native Push Notification Routing: One Registry, Correct Back Stack',
    desc: 'Route every React Native notification type to the right screen from push taps and the in-app list, with a working back stack and no blank screens.',
    service: 'react-native-chat-calls-push',
    sections: [
      ['The problems', ['Tapping a notification opens the right screen, but Back goes somewhere strange. Some taps land on a blank screen. The in-app notification list and push taps route differently.']],
      ['One routing table', ['Key routes by notification type, and resolve both push taps and in-app list taps through the same function. Each entry names the target screen, the screen to show behind it, and how to build params from the payload.'], `const ROUTES = {
  task_assigned:  { screen: 'TaskDetail',  parent: 'ProjectDetail', params: (d) => ({ projectId: d.projectId, taskId: d.taskId }) },
  invoice_sent:   { screen: 'Invoices',    parent: 'ProjectDetail', clientScreen: 'ClientPayments', params: (d) => ({ projectId: d.projectId }) },
};
navigationRef.reset({ index: 2, routes: [
  { name: 'Tabs' }, { name: r.parent, params }, { name: target, params },
]});`],
      ['Keep every payload field', ['When rebuilding the push data, spread the original data first instead of copying a whitelist of fields. Whitelists silently drop new ids, which is how taps end up opening a screen with an undefined id.']],
      ['No blank parent screens', ['A screen placed behind the target in a reset is mounted but not focused. If it only loads data in useFocusEffect, it stays empty until the user presses Back. Load on mount too, and show a visible fallback when data is missing.']],
    ],
  },
  {
    slug: 'pod-install-cannot-load-kconv-ruby-cocoapods',
    title: 'pod install Fails with "cannot load such file -- kconv" (Ruby, CocoaPods, React Native)',
    desc: 'Fix CocoaPods errors on new Ruby versions: missing kconv and tsort, Bundler version pins, and React Native Firebase packages drifting to different versions.',
    service: 'ios-android-build-fix',
    sections: [
      ['The symptom', ['bundle exec pod install fails with LoadError: cannot load such file -- kconv, or Bundler cannot resolve xcodeproj, or the shell uses the old system Ruby without Bundler.']],
      ['Why it happens', ['Newer Ruby releases moved kconv and tsort out of the standard library, and CocoaPods\' dependencies still use them. Non-interactive shells on macOS may also pick up the system Ruby instead of the Homebrew one.']],
      ['The fix', ['Put Homebrew Ruby first on the PATH, add the removed libraries to the Gemfile, then install.'], `export PATH="/opt/homebrew/opt/ruby/bin:$PATH"
# Gemfile
gem 'nkf'     # provides kconv
gem 'tsort'
bundle install && cd ios && bundle exec pod install`],
      ['If Bundler still cannot resolve', ['A version pin in the Gemfile (for example xcodeproj) may not match the installed gems. Update the pin, or run the Homebrew pod binary directly as a stopgap.']],
      ['Firebase pod conflicts', ['Pin every @react-native-firebase package to the exact same version, without a caret. If one drifts to a newer patch, it can require a newer Firebase iOS SDK than the others and pod install fails, or the app crashes saying a Firebase module is not installed natively.']],
    ],
  },
);

// ── About + HYNT: so searches for the name, the handle or HYNT find this site ──
export const ABOUT = {
  title: 'About Aswani Dubey, React Native Developer at HYNT',
  h1: 'Aswani Dubey',
  desc: 'Aswani Dubey (GitHub: ADspecial1) is a React Native and full-stack developer in Mumbai, working on the HYNT app and taking freelance projects.',
  paras: [
    'I am a React Native and full-stack developer based in Mumbai, India. I work on the HYNT mobile app at HYNT Solutions, and before that built real-time chat and event features at Sencilla and client app features at Converge Digital. I have contributed to two apps that are live on the App Store and Google Play: HYNT and Origis.',
    'Most of my work sits where apps tend to break: real-time chat and calling, push notifications, crashes, slow screens and native iOS and Android builds. I also build the parts behind the app: Node.js and FastAPI services, AWS data pipelines and admin dashboards, and AI assistants that answer from documents.',
    'Outside my job I take freelance projects for startups and businesses in India, the UK, Europe, the US and Australia, and I write guides about real production bugs and how I fixed them.',
  ],
  facts: [
    ['Based in', 'Mumbai, India (IST, UTC+5:30)'],
    ['Current work', 'React Native Developer, HYNT Solutions'],
    ['Live apps', 'HYNT, Origis'],
    ['Core stack', 'React Native, TypeScript, React, Node.js, Python, AWS'],
    ['Education', 'B.Sc. Information Technology, Thakur Ramnarayan College, Mumbai'],
    ['Find me', 'GitHub ADspecial1 · LinkedIn aswani-dubey'],
  ],
};

export const HYNT = {
  slug: 'hynt-app-react-native',
  title: 'HYNT App: React Native Development Work by Aswani Dubey',
  h1: 'My work on the HYNT app',
  desc: 'What Aswani Dubey works on in the HYNT mobile app: chat and calls, push notifications, project tool features, image performance and an AWS analytics pipeline.',
  intro: 'HYNT is a platform that connects homeowners with interior and home professionals, with a mobile app for iOS and Android. I work on the app as a React Native developer alongside the product, design and backend teams. This page describes the kinds of things I have worked on, in general terms.',
  areas: [
    ['Chat and calling', 'In-app messaging with delivered and read ticks, an offline send queue, file and photo attachments, and incoming calls that ring on a locked iPhone.'],
    ['Notifications', 'Push notifications that open the right screen with a working back stack, plus an in-app notification feed for project updates.'],
    ['Project tools', 'Mobile screens for the tools professionals use with clients, such as tasks, scopes of work, quotations, site updates and moodboards.'],
    ['Performance and stability', 'Sized image tiers that stopped out-of-memory crashes, Android double-submit guards, and fixes to the force-update check on iOS.'],
    ['Analytics', 'An event pipeline on AWS (API Gateway, SQS, S3, Athena) that feeds the admin dashboard.'],
  ],
};

// Short <title> for guides (Google shows about 60 characters); the full title stays as the h1.
const GUIDE_SEO_TITLES = {
  'android-chat-notification-loses-messages-messagingstyle': 'Android Chat Notification Loses Messages: MessagingStyle Fix',
  'aws-serverless-app-analytics-sqs-s3-athena': 'Cheap App Analytics on AWS: SQS, S3 and Athena',
  'cometchat-chat-unavailable-after-logout-login': 'CometChat Not Connecting After Logout and Login: Fix',
  'cometchat-delivered-tick-not-updating-app-killed': 'CometChat Delivered Tick Not Updating When App Is Killed',
  'cometchat-err-too-many-requests-send-queue': 'CometChat ERR_TOO_MANY_REQUESTS: A Serial Send Queue',
  'cometchat-uikit-undefined-native-peer-dependency': 'CometChatUIKit Undefined in React Native: Peer Deps Fix',
  'gsap-from-react-strictmode-invisible': 'GSAP from() Invisible in React StrictMode: Use fromTo()',
  'pod-install-cannot-load-kconv-ruby-cocoapods': 'pod install: cannot load such file -- kconv (Fix)',
  'react-native-android-double-tap-duplicate-submit': 'React Native Double Tap Creates Duplicates on Android',
  'react-native-chat-file-attachments-s3': 'React Native Chat Attachments: Upload to S3 First',
  'react-native-document-picker-upload-0-bytes-ios': 'React Native iOS Upload Sends 0 Bytes: copyTo Fix',
  'react-native-force-update-not-showing-ios': 'React Native Force Update Not Showing on iOS: Fix',
  'react-native-ios-keyboard-composer-jumps': 'React Native iOS Chat Input Jumps With Keyboard: Fix',
  'react-native-ios-voip-call-not-ringing': 'React Native iOS Calls Not Ringing When App Is Closed',
  'react-native-large-image-crash-out-of-memory': 'React Native Large Image Crash (Out of Memory): Fix',
  'react-native-offline-chat-message-queue': 'React Native Offline Chat Queue That Survives Restarts',
  'react-native-push-notification-routing-deep-links': 'React Native Push Notification Routing That Works',
  'react-navigation-unsaved-changes-back-confirm': 'React Navigation Unsaved Changes Prompt (Back + Swipe)',
};
for (const g of GUIDES) g.seoTitle = GUIDE_SEO_TITLES[g.slug] ?? g.title;
