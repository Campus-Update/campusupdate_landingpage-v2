// Legal page copy. DRAFTS - have a lawyer review before launch (see TODOs in README / chat).
export type Block = { p: string } | { ul: string[] };
export type Section = { id: string; title: string; body: Block[] };
export const legalUpdated = '25 December 2026';

export const privacy: Section[] = [
  { id: 'who-we-are', title: 'Who we are', body: [
    { p: 'Campus Update is an app that lets schools publish verified news, announcements, events and the academic calendar to their students and staff. It is run by Divaca Tech Digital Solutions Limited, a company based in Nigeria ("we", "us"). This policy explains what personal data we collect, why, who handles it and the choices you have. It covers the Campus Update app on Android and iOS and this website.' },
    { p: 'We handle personal data in line with the Nigeria Data Protection Act 2023.' },
  ]},
  { id: 'what-we-collect', title: 'What we collect', body: [
    { p: 'When you create an account and use the app, we collect:' },
    { ul: [
      'Your name, email address and password.',
      'Whether you are a student or a member of staff, your school, and your matric or staff number.',
      'Your faculty, department and level, so we can show you the right content.',
      'A profile photo, if you choose to add one.',
      'Your notification and feed preferences.',
      'A push notification token for each phone you sign in on, the type of phone (Android or iOS), and whether an alert was delivered and opened.',
      'Technical data needed to run the service, such as your IP address and error logs.',
    ] },
    { p: 'Posts you save stay on your phone; we do not upload them. The app does not collect your location, contacts or photos other than a profile photo you pick yourself, and it does not use advertising identifiers.' },
    { p: 'On this website, if you join the early access list, we collect your name, email address, university and whether you are a student, staff member or school admin. Our hosting provider also keeps short-lived server logs, such as your IP address and browser type.' },
  ]},
  { id: 'how-we-use-it', title: 'How we use it', body: [
    { ul: [
      'To create and manage your account and sign you in.',
      'To show you the news, events and announcements your school has published for your faculty, department and level.',
      'To send push notifications when your school publishes something for you, including urgent alerts.',
      'To answer your questions and support requests.',
      'To keep the service secure, fix problems and prevent misuse.',
      'To contact you about early access and the launch, if you joined the list on this website.',
      'To meet our legal obligations.',
    ] },
    { p: 'We do not sell your personal data, and we do not use it for advertising.' },
  ]},
  { id: 'legal-basis', title: 'Why we may process it', body: [
    { p: 'We process your data to provide the service you signed up for, with your consent (for example, for push notifications and the early access list), to meet legal obligations, and for our legitimate interests in running and securing Campus Update. You can withdraw consent at any time, for example by turning off notifications in your phone settings.' },
  ]},
  { id: 'sharing', title: 'Who we share it with', body: [
    { p: 'Your school’s administrators can see the account details needed to publish content to the right people, such as your faculty, department and level.' },
    { p: 'We use service providers who process data only on our instructions:' },
    { ul: [
      'Cloud hosting and storage providers, which run our servers and store profile photos.',
      'Google Firebase Cloud Messaging, and Apple Push Notification service on iPhone, which deliver push notifications.',
      'Vercel, which hosts this website, and FormSubmit, which delivers early access sign-ups to our inbox.',
    ] },
    { p: 'We never share your data with advertisers or data brokers. We may disclose data where the law requires it.' },
  ]},
  { id: 'retention', title: 'How long we keep it', body: [
    { p: 'We keep your account data while your account is active. When you delete your account, we delete your personal data, except records we must keep by law, such as security logs, which we keep for up to 90 days. When you sign out, we remove that phone’s push notification token.' },
    { p: 'We keep early access details until launch communications are complete, or until you ask us to remove them.' },
  ]},
  { id: 'security', title: 'Security', body: [
    { p: 'Data sent between the app and our servers is encrypted in transit. Your sign-in tokens are kept in your phone’s secure storage. Only authorised school administrators can publish content, and each school’s content is kept separate. No system is perfectly secure, so we cannot guarantee absolute security.' },
  ]},
  { id: 'your-rights', title: 'Your rights', body: [
    { p: 'You can ask us to access, correct or delete your personal data, to restrict or object to how we use it, and to give you a copy of it. You can correct most details yourself in the app under Profile.' },
    { p: 'You can delete your account in the app under Profile, Delete account, or by following the steps on our Delete your account page (campusupdate.divacatech.com/delete-account). For any other request, email us at the address at the bottom of this page. You also have the right to complain to the Nigeria Data Protection Commission.' },
  ]},
  { id: 'children', title: 'Children', body: [
    { p: 'Campus Update is built for students and staff of universities and other higher institutions. It is not directed at children under 13, and we do not knowingly collect their personal data. If you believe a child has given us personal data, contact us and we will delete it.' },
  ]},
  { id: 'changes', title: 'Changes to this policy', body: [
    { p: 'We may update this policy as the product grows. We will change the date at the top and, for significant changes, tell you in the app or by email.' },
  ]},
];

export const terms: Section[] = [
  { id: 'agreement', title: 'Agreement', body: [
    { p: 'These terms govern your use of the Campus Update website and app. By using them, you agree to these terms. If you do not agree, please do not use Campus Update. If you use Campus Update on behalf of a school, you confirm you are authorised to accept these terms for that school.' },
  ]},
  { id: 'the-service', title: 'The service', body: [
    { p: 'Campus Update lets schools publish official content to their own students and staff. We are currently running an early access pilot, so features may change, be removed or be unavailable at times.' },
  ]},
  { id: 'accounts', title: 'Accounts', body: [
    { ul: ['Give accurate information and keep your login details private.', 'You are responsible for activity on your account.', 'Only authorised school admins can publish official content. Admin access is granted and removed by the school.'] },
  ]},
  { id: 'acceptable-use', title: 'Acceptable use', body: [
    { p: 'You agree not to:' },
    { ul: ['Publish false, misleading, unlawful or abusive content, or pass off content as official when it is not.', 'Attempt to access content or accounts that are not yours, including other schools’ content.', 'Interfere with or attempt to break the security or operation of the service.', 'Use the service to send spam or to harvest other people’s data.'] },
  ]},
  { id: 'content', title: 'Content', body: [
    { p: 'Schools and admins own the content they publish and are responsible for its accuracy. They give us permission to host, display and deliver it through Campus Update. Paid content, such as promoted events, is always clearly labelled. We may remove content that breaks these terms or the law.' },
  ]},
  { id: 'ip', title: 'Our intellectual property', body: [
    { p: 'The Campus Update name, logo, design and software belong to us or our licensors. You may not copy, modify or reuse them without our written permission.' },
  ]},
  { id: 'availability', title: 'Availability and changes', body: [
    { p: 'We aim to keep Campus Update running reliably, but we do not promise it will always be available or error-free. We may change, suspend or end the service, or these terms, at any time. We will give notice of material changes.' },
  ]},
  { id: 'liability', title: 'Liability', body: [
    { p: 'The service is provided “as is”. To the fullest extent the law allows, we are not liable for indirect or consequential loss, or for decisions you make based on content published by schools. Nothing in these terms limits liability that cannot be limited by law.' },
  ]},
  { id: 'termination', title: 'Ending your use', body: [
    { p: 'You can stop using Campus Update at any time. We may suspend or end access if you break these terms or put the service or other users at risk.' },
  ]},
  { id: 'law', title: 'Governing law', body: [
    { p: 'These terms are governed by the laws of the Federal Republic of Nigeria. Any dispute will be handled by the courts of Nigeria.' },
  ]},
];

export const cookies: Section[] = [
  { id: 'overview', title: 'Your cookie choices', body: [
    { p: 'Cookies are small files a website stores on your device. This page explains which ones Campus Update uses and how you can control them.' },
  ]},
  { id: 'what-we-use', title: 'What we use today', body: [
    { p: 'At the moment this website does not use advertising or analytics cookies, and we do not track you across other sites. The site stores only a small amount of information in your browser that it needs to work properly, such as your motion preference so animations respect your device settings.' },
    { ul: ['Strictly necessary: needed for the site to load and work. These cannot be switched off.', 'Analytics: not in use. If we add them, we will ask for your consent first.', 'Advertising: not in use, and we have no plans to add them.'] },
  ]},
  { id: 'control', title: 'Controlling cookies', body: [
    { p: 'You can block or delete cookies in your browser settings. Doing so may affect parts of the site. Because we use no optional cookies today, there is nothing further for you to switch off here.' },
  ]},
  { id: 'changes', title: 'If this changes', body: [
    { p: 'If we introduce optional cookies, such as analytics, this page will list each one and you will be able to accept or decline them. We will update the date below when that happens.' },
  ]},
];

export const deleteAccount: Section[] = [
  { id: 'in-the-app', title: 'Delete it in the app', body: [
    { p: 'This is the quickest way. Your account is deleted straight away.' },
    { ul: ['Open Campus Update and sign in.', 'Go to Profile.', 'Tap Delete account, then confirm.'] },
  ]},
  { id: 'without-the-app', title: 'Delete it without the app', body: [
    { p: 'If you no longer have the app, email divacacampusupdate@gmail.com from the address you signed up with, with the subject "Delete my account". We will delete your account within 7 days and reply to confirm.' },
  ]},
  { id: 'what-is-deleted', title: 'What is deleted', body: [
    { ul: ['Your name, email address and password.', 'Your matric or staff number, faculty, department and level.', 'Your profile photo.', 'Your saved posts and notification settings.', 'The push notification token for each phone you signed in on.'] },
  ]},
  { id: 'what-is-kept', title: 'What is kept', body: [
    { p: 'News, events and announcements are published by your school, not by you, so they stay in the app after your account is deleted. We may keep records we are required to keep by law, such as security logs, for up to 90 days.' },
  ]},
];
