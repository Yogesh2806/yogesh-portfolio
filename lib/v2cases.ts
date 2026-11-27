// Content for the V2 case study pages. Strings may hold small bits of HTML (<i>, <span class="it">).
type Pair = [string, string];
type Img = { src: string; alt: string; cap?: string; note?: string; h?: number; pos?: string };
export type Block =
  | { k: "cards"; name: string; title: string; intro?: string; items: Pair[]; cols?: number; numbered?: "num" | "abc"; small?: boolean; img?: Img }
  | { k: "research"; title: string; intro?: string; methods: Pair[]; personas?: Pair[]; plabel?: string }
  | { k: "insight"; quote: string; sub: string; name?: string; label?: string; title?: string; intro?: string }
  | { k: "start"; name: string; title: string; intro: string; items: Pair[]; problem: string; extra?: [string, string, string][] }
  | { k: "evidence"; name: string; title: string; intro: string; items: Pair[]; bet: string; check: string }
  | { k: "features"; name?: string; title: string; intro: string; feats: [string, string, string, Img][]; after?: string }
  | { k: "image"; name: string; title: string; img: Img }
  | { k: "pair"; name: string; title: string; a: Img; b: Img; cols?: string }
  | { k: "tradeoffs"; name?: string; title: string; rows: [string, string, string, string][] }
  | { k: "impact"; name?: string; title: string; items: Pair[]; note: string; cols?: number; extra?: Pair[] }
  | { k: "reflection"; name?: string; title: string; a: string; b: string; note: string }
  | { k: "foundations" } | { k: "tokens" } | { k: "workflow" } | { k: "gallery"; title: string; items: Img[]; wide: [Img, Img] } | { k: "links" };

export type Case = {
  slug: string; name: string; c: string; idx: string; kicker: string; title: string; sub: string; meta: Pair[];
  cover: Img & { bg: string; h: number }; coverNote: string;
  tldr: string; mets: Pair[]; metsSrc: string; live?: [string, string];
  blocks: Block[]; next: { href: string; dot: string; kicker: string; title: string; cover: string };
};

const C = "/img/cases/";
export const CASES: Case[] = [
  {
    "slug": "doctiq",
    "name": "Doctiq",
    "c": "var(--ind)",
    "idx": "01",
    "kicker": "HealthTech · Clinic SaaS",
    "title": "Redesigning an AI clinic workspace in <span class=\"it ind\">two weeks</span>.",
    "sub": "Doctiq’s beta worked, but we were adding features faster than I could design them. A medical expo was three weeks out, so I asked the founder to let me redesign it in two and use the third for the expo itself.",
    "meta": [
      [
        "Role",
        "Founding product designer"
      ],
      [
        "Team",
        "Solo designer. The founder is our main engineer, with one more engineer helping on code"
      ],
      [
        "Platform",
        "Responsive web app"
      ],
      [
        "Timeline",
        "Product since 2025 · Revamp from 1 July 2026: 2 weeks of product design, then a week of expo pamphlets, ads and shoots"
      ]
    ],
    "cover": {
      "src": "/img/cases/doctiq-doctiq-cover.webp",
      "alt": "Doctiq: the ultimate workspace for modern clinics",
      "bg": "#EEF1FA",
      "h": 640
    },
    "coverNote": "PRD to shipped in 2 weeks ;)",
    "tldr": "The AI features got doctors talking at the expo. The redesign made the product easy to say yes to.",
    "mets": [
      [
        "~5 → <2 min",
        "consult documentation time, as doctors told us"
      ],
      [
        "300+",
        "leads I collected at the expo booth"
      ],
      [
        "10–15",
        "leads who then saw a demo"
      ],
      [
        "3 + 1",
        "clinics and a hospital live today"
      ]
    ],
    "metsSrc": "Verbal feedback from pilot clinics and my own expo notes. Nothing here is formal analytics, and lead conversion is not tracked yet.",
    "live": [
      "Live product ↗",
      "https://doctiq.in/"
    ],
    "blocks": [
      {
        "k": "start",
        "name": "The starting point",
        "title": "A beta that worked, designed in a <span class=\"it ind\">hurry</span>.",
        "intro": "Doctiq started in 2025. The beta was okay, but the team was still debating features and building fast, and I couldn’t fit every feature into the design as the founding designer. The interface stayed basic.",
        "items": [
          [
            "Who asked",
            "Me. I told the founder we should revamp the product."
          ],
          [
            "Who decided",
            "The founder gave the green light. I set the scope."
          ],
          [
            "Why then",
            "A regional medical expo, three weeks away."
          ]
        ],
        "problem": "Doctors fill in rigid forms in the middle of a consult, and patient inquiries pile up on WhatsApp and social DMs at all hours.",
        "extra": [
          [
            "For the doctor",
            "Typing instead of treating",
            "Symptoms, vitals and medicines go into forms while the patient is waiting."
          ],
          [
            "For the front desk",
            "Inquiries that pile up",
            "Slots go empty and revenue leaks while messages wait for someone to answer."
          ]
        ]
      },
      {
        "k": "evidence",
        "name": "What I had to go on",
        "title": "Conversations, and one <span class=\"it ind\">bet</span>.",
        "intro": "There was no formal research and no documentation. The founder had done the heavy lifting before I joined and passed it on to me by talking. Everything below came from conversations and use, so read it as direction, not proof.",
        "items": [
          [
            "Talked to people",
            "The founder and I sat with 3 to 4 doctors in semi-formal meetings and gathered their feedback."
          ],
          [
            "Talked to people",
            "Doctors we know sent feature requests, and we shipped new features every week."
          ],
          [
            "Talked to people",
            "A few doctors worried about Practo using their data. They also said Practo, DocOn and Eka Care are not flexible enough: lots of features, but not the ones they wanted, for a lower subscription."
          ],
          [
            "Saw in use",
            "Two clinics were already using the beta."
          ]
        ],
        "bet": "Senior doctors give up on software that needs training, so the redesign had to work with little or none.",
        "check": "This came from the founder’s conversations. The check is how many expo demos turn into clients, which we don’t track yet."
      },
      {
        "k": "features",
        "name": "What I designed",
        "title": "One workspace, with the <span class=\"it ind\">receptionist</span> up front.",
        "intro": "The main focus for the expo was the AI receptionist. It handles every social DM from patients, even at odd hours, and turns inquiries into appointments. That was a big leap for us. Voice-to-Prescription was the other new feature. Both came from what doctors asked for.",
        "feats": [
          [
            "A · 24/7 AI receptionist",
            "Patients message at any hour. The inbox books them in.",
            "A two-pane inbox automates booking, with an instant AI / Human switch when staff need to step in.",
            {
              "src": "/img/cases/doctiq-doctiq-dash.webp",
              "alt": "Doctiq AI inbox with WhatsApp conversations"
            }
          ],
          [
            "B · Voice-to-Prescription",
            "The doctor talks. The pad fills itself.",
            "A button at the top of the prescription pad, Start AI listening, turns the consult into pad fields through natural language processing at the backend. A panel shows a live transcript and a short summary, so a doctor can check what was said, and it can be shown or hidden. Auto detect handles the language and supports the regional Indian languages.",
            {
              "src": "/img/cases/doctiq-pad.webp",
              "alt": "Doctiq prescription pad with Start AI listening, Auto detect and the patient history panel",
              "cap": "The prescription pad, with Start AI listening and Auto detect at the top."
            }
          ],
          [
            "C · Broadcasts",
            "Campaigns with a live phone preview",
            "Pick a patient cohort, see the exact WhatsApp message, send in the background so the clinic never slows.",
            {
              "src": "/img/cases/doctiq-doctiq-whatsapp-campaign.webp",
              "alt": "WhatsApp campaign composer with live preview"
            }
          ],
          [
            "D · Milestones",
            "Adoption, made a little bit fun",
            "Quest cards and streaks reward staff for daily use, so a new tool becomes a habit.",
            {
              "src": "/img/cases/doctiq-doctiq-milestone.webp",
              "alt": "Milestones quest board and reward feed"
            }
          ],
          [
            "E · Patient profile",
            "Everything about a patient, one glance",
            "History, guardians and visits up top, so the doctor finds what matters without scrolling.",
            {
              "src": "/img/cases/doctiq-doctiq-patient-profile.webp",
              "alt": "Patient profile with history and guardian contacts"
            }
          ]
        ],
        "after": "The product already had the everyday modules: patient records, inventory, appointment booking, admin and reception access. All of them were redesigned on the same mini design system."
      },
      {
        "k": "image",
        "name": "Before &amp; after",
        "title": "Same data, half the <span class=\"it ind\">noise</span>.",
        "img": {
          "src": "/img/cases/doctiq-compare-doctiq-2.webp",
          "alt": "Before and after: the Doctiq dashboard",
          "cap": "Left: the legacy dashboard. Right: the redesign."
        }
      },
      {
        "k": "tradeoffs",
        "name": "What I left out",
        "title": "Three things I left out on <span class=\"it ind\">purpose</span>.",
        "rows": [
          [
            "Make the transcript the main screen",
            "Fields first",
            "Spoken words fill the prescription pad fields first. The live transcript and summary sit in a panel the doctor can show or hide.",
            "A transcript always on screen. Doctors see decisions first, and open the transcript only when they want to check."
          ],
          [
            "Build a full design system",
            "A mini design system",
            "Just enough that every redesigned feature shares the same components.",
            "A full-blown system. That is the next step."
          ],
          [
            "Go deep on customisation",
            "The basics",
            "Hospitals and clinics get the basics of template customisation.",
            "Deep, per-client customisation."
          ]
        ]
      },
      {
        "k": "insight",
        "name": "At the expo",
        "label": "The anchor",
        "title": "The <span class=\"it ind\">AI</span> got doctors talking.",
        "intro": "We redesigned Doctiq to win more clients. The challenge was to make the interface and experience good enough that doctors, clinics and hospitals feel welcome, adopt the tool and book a demo session with us after the expo. That was the whole goal.",
        "quote": "The conventional features, every other tool has. The <i>AI features</i> gave doctors a reason to stop and talk to us.",
        "sub": "It was both: the AI receptionist and Voice-to-Prescription. Doctors liked how well the AI was integrated, and that is what made them show interest. I worked the booth myself, pitching visitors and noting down their contacts. After the expo we ran demo sessions for about 10 to 15 of those leads."
      },
      {
        "k": "impact",
        "name": "What changed",
        "title": "What changed, and how I <span class=\"it ind\">know</span>.",
        "cols": 4,
        "items": [
          [
            "~5 → <2 min",
            "consult documentation time. Source: pilot clinics, told to me verbally"
          ],
          [
            "~65%",
            "less admin documentation. Source: pilot clinics, told to me verbally"
          ],
          [
            "~70%",
            "fewer unhandled inquiries. Source: pilot clinics, told to me verbally"
          ],
          [
            "~40%",
            "more after-hours bookings via the AI receptionist. Source: pilot clinics, told to me verbally"
          ],
          [
            "24 hrs",
            "for clinic staff to get proficient. Source: pilot clinics, told to me verbally"
          ],
          [
            "300+",
            "leads I collected at the expo booth. Source: my own expo notes"
          ],
          [
            "10–15",
            "leads who then saw a demo. Source: the demo sessions we ran"
          ],
          [
            "3 + 1",
            "clinics and a hospital live today. Source: the team"
          ]
        ],
        "extra": [
          [
            "The build worked. Sales is the gap.",
            "From the engineering and design side, we got it done. The push now is getting more clinics and hospitals on board, and sales is the part we were missing. Working in sales as well taught me a lot as a startup designer: I gather more information from the people we pitch, and use it to improve the product."
          ],
          [
            "Where it stands today",
            "Three clinics and one hospital are live. Two of the clinics were already clients before the sprint. We are talking to two more hospitals and two more clinics, and the sales team is still working through the expo leads."
          ],
          [
            "What else moved these numbers",
            "Two clinics were already using the beta, and the sales team kept following up after the expo. These figures can’t be credited to the redesign alone, and I never tracked how many leads converted."
          ]
        ],
        "note": "Clinic figures are verbal feedback from pilot clinics, not formal analytics."
      },
      {
        "k": "reflection",
        "name": "Reflection",
        "title": "Healthcare design is <span class=\"it ind\">subtraction</span>.",
        "a": "The biggest wins came from taking things away: the forms, the always-on transcript, the training. AI sped up how I planned and built it, and every decision stayed mine.",
        "b": "<b>What I’d do differently.</b> Track lead conversion from the first lead. We didn’t, so I can’t say how many expo leads became clients. And grow the mini design system into a full one.",
        "note": "what I’d do next: a proper DS ↗"
      }
    ],
    "next": {
      "href": "/work/speak-plus/",
      "dot": "var(--pink)",
      "kicker": "EdTech · Wall Street English",
      "title": "Reviving a dead app: from 5 to 2,000+ paid subscriptions",
      "cover": "/img/cases/speakp-speak-cover.webp"
    }
  },
  {
    "slug": "speak-plus",
    "name": "Speak+",
    "c": "var(--pink)",
    "idx": "02",
    "kicker": "EdTech · Wall Street English",
    "title": "Reviving a dead app: from 5 to <span class=\"it pink\">2,000+</span> paid subscriptions.",
    "sub": "Teachers recommended Speak+, but students didn’t practise there. Leadership decided to bring it into Wall Street English’s Core Course, and I designed how students meet it there.",
    "meta": [
      [
        "Role",
        "Product designer (sole designer)"
      ],
      [
        "Team",
        "1 PM, 3 developers and me"
      ],
      [
        "Platform",
        "Web and mobile"
      ],
      [
        "Timeline",
        "2 months build, 5 months rollout"
      ]
    ],
    "cover": {
      "src": "/img/cases/speakp-speak-cover.webp",
      "alt": "Speak+ inside the Core product",
      "bg": "#F4F6FB",
      "h": 600
    },
    "coverNote": "5 paid subs. then 2,000+ :)",
    "tldr": "Don’t sell a new app. Move the feature to where learners already are.",
    "mets": [
      [
        "5 → 2,000+",
        "paid subscriptions in six months"
      ],
      [
        "100+",
        "survey and feedback responses I gathered"
      ],
      [
        "2 + 5 months",
        "build, then rollout"
      ]
    ],
    "metsSrc": "Subscription figures from Wall Street English internal reporting; survey figures from surveys I ran. Price, marketing and the franchise rollout moved the number too, so it isn’t the design alone.",
    "blocks": [
      {
        "k": "start",
        "name": "The starting point",
        "title": "A great idea in the <span class=\"it pink\">wrong container</span>.",
        "intro": "Speak+ was a standalone app for speaking practice. Teachers told students about it, but students didn’t go and practise there, and existing users were declining day by day. Paid subscriptions had stopped at 5, and the product was coming to a full stop.",
        "items": [
          [
            "Who decided",
            "Leadership and the PM decided to take Speak+ into the Core Course."
          ],
          [
            "How I was involved",
            "The PM briefed me and the team. Engineers and I then worked out how."
          ],
          [
            "Why then",
            "A standalone app on the way down, with a strong idea inside it."
          ]
        ],
        "problem": "Students heard about Speak+ from their teachers, but didn’t practise there: the subscription felt high, the free trial didn’t improve userbase, and it meant logging in to another platform."
      },
      {
        "k": "evidence",
        "name": "What I had to go on",
        "title": "Surveys, usage and one <span class=\"it pink\">bet</span>.",
        "intro": "I ran satisfaction surveys with over 100 students across two rounds, once before I designed anything and once after launch. I also looked at in-app behaviour and gathered teacher feedback.",
        "items": [
          [
            "Talked to people",
            "Teachers told students about the standalone app, and students still didn’t practise there. This came from conversations with my PM and colleagues."
          ],
          [
            "Saw in data",
            "Existing users were declining day by day, and paid subscriptions had stopped at 5."
          ],
          [
            "Asked in surveys",
            "I surveyed 100+ students across two rounds. The feedback after launch was positive."
          ]
        ],
        "bet": "The paywall, the thin free trial and the separate login kept students away, so practice inside the Core Course would remove most of that friction.",
        "check": "We can’t separate its effect from the price, the bundle, the marketing and the franchise rollout, which all changed together."
      },
      {
        "k": "insight",
        "name": "The turn",
        "label": "The insight",
        "title": "Great practice, wrong <span class=\"it pink\">container</span>.",
        "quote": "The practice idea was great. It sat in a container students hesitated to enter.",
        "sub": "The subscription was high, the free trial didn’t show enough, and students had to log in to a different platform and find their own way to practise. Put the same practice inside the course they already trusted, and most of that friction goes away."
      },
      {
        "k": "cards",
        "name": "What I designed",
        "title": "Three ways students <span class=\"it pink\">meet</span> Speak+ in Core.",
        "intro": "I designed the promotion surfaces inside the Core Course. The offer itself, the bundle, the add-on and the price, was set by Wall Street English, and franchises passed it on to students.",
        "cols": 3,
        "numbered": "abc",
        "items": [
          [
            "In-product banners: Speak+ is now part of your course",
            "Banners inside the Core Course told students the feature was now part of it."
          ],
          [
            "New-feature pop-ups: announced in context",
            "A pop-up announced Speak+ to students already inside the course."
          ],
          [
            "Milestone prompts: right when its value is clearest",
            "Prompts on the dashboard, in onboarding and on level results, at the moments students had just finished something."
          ]
        ],
        "img": {
          "src": "/img/cases/speakp-speak-integeration.webp",
          "alt": "Speak+ integration into the Core app, step by step",
          "cap": "The integration, step by step.",
          "h": 560
        }
      },
      {
        "k": "pair",
        "name": "Before &amp; after",
        "title": "From a separate app to a <span class=\"it pink\">part of the course</span>.",
        "a": {
          "src": "/img/cases/speakp-old-speak.webp",
          "alt": "Before: Speak+ as a standalone app",
          "cap": "Before: a standalone app",
          "h": 480
        },
        "b": {
          "src": "/img/cases/speakp-new-speak.webp",
          "alt": "After: Speak+ inside the Core dashboard",
          "cap": "After: inside the Core dashboard",
          "note": "some details blurred",
          "h": 480
        }
      },
      {
        "k": "tradeoffs",
        "name": "What we gave up",
        "title": "Two things we <span class=\"it pink\">gave up</span>.",
        "rows": [
          [
            "Keep Speak+ as its own app",
            "Fold it into Core",
            "Speak+ became one feature inside Core: practice in a one-on-one session or a group of four, next to the course’s learning and non-verbal practice.",
            "Its own identity as a standalone app, and its separate login."
          ],
          [
            "Build new Speak+ features",
            "Integrate and promote first",
            "Integration and promotion came first.",
            "New Speak+ features. Feature work waited."
          ]
        ]
      },
      {
        "k": "impact",
        "name": "What changed",
        "title": "What changed, and how I <span class=\"it pink\">know</span>.",
        "cols": 3,
        "items": [
          [
            "5 → 2,000+",
            "paid subscriptions in six months. Source: Wall Street English internal report"
          ],
          [
            "100+",
            "survey and feedback responses, positive after launch. Source: surveys I ran, across both rounds"
          ],
          [
            "2 + 5 months",
            "build, then rollout. Source: my project timeline"
          ]
        ],
        "extra": [
          [
            "What else moved this number",
            "The bundle: new students got Speak+ free with the course for 3 months, and could then renew. The add-on: existing students got a free first month, then a price about 5% below the standalone app, which franchisees passed on to students. Heavy promotion inside the course: banners, pop-ups and emails. Teachers recommending it to their students. The launch with franchises, many of which put students into the bundle. My design work is one of several pushes. I can’t separate its share."
          ]
        ],
        "note": "Price, marketing and the franchise rollout moved this number too, so it isn’t the design alone."
      },
      {
        "k": "reflection",
        "name": "Reflection",
        "title": "Stalling products rarely need <span class=\"it pink\">more</span>.",
        "a": "Speak+ didn’t fail because the practice was weak. It sat in the wrong container: a separate login, a paywall, and a long way from where students already learn.",
        "b": "<b>What I’d do differently.</b> Track every promotion surface from day one. We pushed banners, pop-ups, emails and teachers at once, so I can’t tell which one drove upgrades.",
        "note": "next time: measure every prompt ↗"
      }
    ],
    "next": {
      "href": "/work/swimingo/",
      "dot": "var(--teal)",
      "kicker": "Marketplace · Sports",
      "title": "Redesigning the platform that connects swim learners and instructors",
      "cover": "/img/cases/swimingo-swimingo-cover.webp"
    }
  },
  {
    "slug": "swimingo",
    "name": "Swimingo",
    "c": "var(--teal)",
    "idx": "03",
    "kicker": "Marketplace · Sports",
    "title": "Redesigning the platform that connects swim learners and <span class=\"it teal\">instructors</span>.",
    "sub": "Swimingo lets swim instructors enroll themselves and learners sign up to learn, alone or with their family. I was hired as a freelance designer to redesign the whole platform, and I made trust the thread through it.",
    "meta": [
      [
        "Role",
        "Freelance product and brand designer"
      ],
      [
        "Team",
        "CEO, COO, 2 developers and me"
      ],
      [
        "Platform",
        "Web and mobile responsive"
      ],
      [
        "Timeline",
        "2 months, 2024"
      ]
    ],
    "cover": {
      "src": "/img/cases/swimingo-swimingo-cover.webp",
      "alt": "Swimingo: learning how to swim, made easy",
      "bg": "#0E2A3A",
      "h": 600
    },
    "coverNote": "trust first. everything else second.",
    "tldr": "Learners and instructors both needed to feel safe before they’d commit. A UI and UX revamp built around that.",
    "mets": [
      [
        "~90%",
        "retention by month 3, as told to me by the founder"
      ],
      [
        "+15%",
        "daily active users, as told to me by the founder"
      ],
      [
        "2 months",
        "from start to launch"
      ]
    ],
    "metsSrc": "The founder shared these verbally after the revamp. Tracking before it was limited, so there is no baseline. Treat them as directional, not measured.",
    "live": [
      "Live site ↗",
      "https://www.swimingo.com/"
    ],
    "blocks": [
      {
        "k": "start",
        "name": "The starting point",
        "title": "A bridge that was <span class=\"it teal\">hard to cross</span>.",
        "intro": "Swimingo is a platform where instructors enroll themselves and customers sign up to learn swimming, on their own or with their family, and track their classes and progress. The founder was also talking to house pools and hotel pools about bringing their pools onto the platform, so instructors could go straight to the swimmer. The early product, though, was little more than a listings page.",
        "items": [
          [
            "Who decided",
            "The CEO and COO. Me, as a freelancer, to redesign the whole platform."
          ],
          [
            "How I was involved",
            "A UI revamp with good UX for instructors and learners. I also shaped the trust-first direction and led the rebrand."
          ],
          [
            "Why then",
            "A listings page with little visibility for instructors and nothing that brought either side back."
          ]
        ],
        "problem": "Instructors struggled to be seen and to manage their availability. Learners struggled to find a verified instructor on a schedule that fit. Neither side had a reason to come back."
      },
      {
        "k": "evidence",
        "name": "What I had to go on",
        "title": "Desk research and one <span class=\"it teal\">bet</span>.",
        "intro": "I looked at competitors and secondary research on each side. I did not interview instructors or learners, so the personas I drew are working hypotheses, not real users.",
        "items": [
          [
            "Read and compared",
            "Competitors and secondary research on both instructors and learners."
          ],
          [
            "Saw in the product",
            "The product was a listings page with little visibility for instructors."
          ],
          [
            "Talked to people",
            "The founder’s view of the market, and his conversations with house pools and hotel pools about bringing their pools onto the platform."
          ]
        ],
        "bet": "Trust, more than price or features, is what each side needs first. Learners need to know an instructor is verified. Instructors need visibility and a way to run their schedule.",
        "check": "No interviews were run, so this is a bet from reading, and we had no baseline to test it against. Later numbers are founder-reported."
      },
      {
        "k": "insight",
        "name": "The turn",
        "label": "The insight",
        "title": "Both sides were missing the same <span class=\"it teal\">thing</span>.",
        "quote": "Trust was the missing reason for both sides to stay.",
        "sub": "Parents needed to know an instructor was verified before they booked. Instructors needed visibility and a way to run their schedule before they would commit to the platform. One thing fixed both: make credibility visible and make booking simple."
      },
      {
        "k": "features",
        "name": "What I designed",
        "title": "Four places where trust <span class=\"it teal\">shows up</span>.",
        "intro": "I redesigned the platform as one structured system for instructors and learners, and led the rebrand from SwimNGo to Swimingo.",
        "feats": [
          [
            "A · Safe onboarding",
            "Trust from the first screen",
            "Separate flows for customers and instructors, with verification built in.",
            {
              "src": "/img/cases/swimingo-onboarding.webp",
              "alt": "Onboarding for customers and instructors"
            }
          ],
          [
            "B · Booking",
            "From finding an instructor to a confirmed lesson",
            "Discovery, flexible slots and small classes, in as few steps as possible.",
            {
              "src": "/img/cases/swimingo-book-flow.webp",
              "alt": "Booking flow"
            }
          ],
          [
            "C · Customer dashboard",
            "Progress you can see",
            "Upcoming lessons, instructors and progress tracking in one place.",
            {
              "src": "/img/cases/swimingo-cusotmer.webp",
              "alt": "Customer dashboard"
            }
          ],
          [
            "D · Instructor dashboard",
            "A business, not just a listing",
            "Schedules, bookings and students in one place.",
            {
              "src": "/img/cases/swimingo-instructor.webp",
              "alt": "Instructor dashboard"
            }
          ]
        ]
      },
      {
        "k": "pair",
        "name": "Brand",
        "title": "SwimNGo became <span class=\"it teal\">Swimingo</span>.",
        "cols": "minmax(0, 4fr) minmax(0, 6fr)",
        "a": {
          "src": "/img/cases/swimingo-swim-1.webp",
          "alt": "Swimingo landing page",
          "cap": "The new landing page",
          "h": 620
        },
        "b": {
          "src": "/img/cases/swimingo-style-guide.webp",
          "alt": "Swimingo V2 style guide",
          "cap": "Style guide: Noto Sans, Heroicons, a calm blue palette",
          "h": 620,
          "pos": "center"
        }
      },
      {
        "k": "tradeoffs",
        "name": "What we left out",
        "title": "What we <span class=\"it teal\">didn’t</span> do first.",
        "rows": [
          [
            "A full design system up front",
            "Prototype first",
            "I prototyped the product first and aligned components with stakeholder feedback as I went.",
            "Early consistency. The design system came later."
          ],
          [
            "Two separate products",
            "One shared system",
            "One shared system, with the moments that mattered most to each side prioritised.",
            "Some polish that was specific to each side."
          ]
        ]
      },
      {
        "k": "impact",
        "name": "What changed",
        "title": "What changed, and how I <span class=\"it teal\">know</span>.",
        "cols": 2,
        "items": [
          [
            "~90%",
            "retention lift by month 3. Source: told to me verbally by the founder; no baseline"
          ],
          [
            "+15%",
            "daily active users. Source: told to me verbally by the founder"
          ],
          [
            "+40%",
            "instructor satisfaction. Source: reported by the founder"
          ],
          [
            "+90%",
            "social engagement around the rebrand launch. Source: social media, launch period"
          ],
          [
            "2 months",
            "from start to launch. Source: my engagement timeline"
          ]
        ],
        "extra": [
          [
            "What else moved these numbers",
            "The rebrand launch and the social push around it. Marketing, offers and discounts that ran in the same period. There was no baseline and no way to split design from launch and offers. Read these as the direction things moved, not as what the design alone did."
          ]
        ],
        "note": "Pre-revamp tracking was limited, so treat these as directional."
      },
      {
        "k": "reflection",
        "name": "Reflection",
        "title": "Marketplaces are about <span class=\"it teal\">balance</span>.",
        "a": "The hardest part wasn’t the interface. Every decision had to serve instructors and parents without tipping toward either. Treating trust as the core problem gave both sides one reason to stay.",
        "b": "<b>What I’d do differently.</b> Set the design system up on day one, and agree baselines before launch. Then the numbers could be checked, and not just reported.",
        "note": "next time: baselines + a DS on day one ↗"
      }
    ],
    "next": {
      "href": "/design-system/",
      "dot": "var(--ac)",
      "kicker": "Design systems · Open source",
      "title": "An open-source design system, with Claude as my build partner",
      "cover": "/img/ds/ds-figma-thumbnail.webp"
    }
  }
];

const D = "/img/ds/";
export const DS_CASE: Case = {
  slug: "design-system", name: "Aa NAD Design System", c: "var(--ac)", idx: "04", kicker: "Design systems · Open source",
  title: 'An open-source design system, with <span class="it">Claude</span> as my build partner.',
  sub: "Aa NAD is a monochrome, accessibility-first system for web and mobile. I designed and shipped it end to end: code, docs and a Figma library anyone can use.",
  meta: [["Type", "Self-initiated, open source"], ["Role", "Designer and system owner"], ["Build partner", "Claude (Cowork + Claude Code)"], ["Status", "v1.2.1 · updated weekly"]],
  cover: { src: D + "ds-figma-thumbnail.webp", alt: "Aa NAD Design System Figma library cover", bg: "#F4F0FA", h: 675 }, coverNote: "swap 11 tokens, get your brand ;)",
  tldr: "One source of truth, written for designers, developers and AI agents alike.",
  mets: [["249", "design tokens"], ["45", "React components"], ["3 themes", "incl. AAA high contrast"], ["11", "tokens to rebrand"]],
  metsSrc: "Counted from the repo and the Figma file at v1.2.1.", live: ["Live docs ↗", "https://yogesh2806.github.io/Aa-NAD-Design-System/"],
  blocks: [
    { k: "cards", name: "The problem", title: 'Two sources of truth, and <span class="it">nobody</span> wrote for agents.', intro: "Most systems are a Figma file or a code library, rarely both, and almost never written for the AI agents that now write a lot of UI.", cols: 2, numbered: "num",
      items: [["Two sources of truth", "Figma and code drift apart the week after handoff."], ["Accessibility as an afterthought", "Contrast checked by eye, states and keyboard paths left to guess."], ["Locked to someone&#8217;s brand", "Re-theming free kits means detaching and repainting by hand."], ["Not written for agents", "An AI coding agent needs rules it can follow without guessing."]] },
    { k: "research", title: 'Three readers, <span class="it">one</span> of them a machine.', plabel: "Method",
      methods: [["Designers", "Use the Figma library: variables in three modes, styles, component sets."], ["Developers", "Ship with React: tokens as CSS, 45 components, every state."], ["AI coding agents", "Follow plain rules: which token, which component, which state."]],
      personas: [["Benchmark", "designsystemchecklist.com"], ["Standard", "WCAG AA, AAA for high contrast"], ["Platforms", "web, iOS, Android"]] },
    { k: "insight", quote: "If an AI agent can follow the docs <i>without guessing</i>, a new developer can too.", sub: "So every rule is written to be skimmed by people and followed exactly by machines." },
    { k: "foundations" },
    { k: "tokens" },
    { k: "workflow" },
    { k: "cards", name: "Decisions", title: 'Six decisions, all <span class="it">written down</span>.', intro: "So nobody, human or agent, has to guess.", cols: 3, numbered: "abc",
      items: [["Colour", "Monochrome base, one replaceable primary ramp."], ["Type", "Atkinson Hyperlegible Next, chosen over Roboto for legibility."], ["Space", "8px grid, 4px half-step, 4px corners."], ["Themes", "Light, Dark, High contrast at WCAG AAA (7:1), 3px focus ring."], ["Motion", "Calm and precise, and it respects reduced motion."], ["Assets", "Ionicons, 15 line illustrations, 8 avatars."]] },
    { k: "gallery", title: 'Every component, <span class="it">every state</span>.',
      items: [{ src: D + "ds-carousel-01.webp", alt: "45 React components in every state", cap: "45 components, every state" }, { src: D + "ds-carousel-02.webp", alt: "Light, Dark and High contrast themes", cap: "Three themes, checked in code" }, { src: D + "ds-carousel-03.webp", alt: "Tokens and foundations", cap: "Tokens first, then everything" }, { src: D + "ds-carousel-04.webp", alt: "Icons, illustrations and avatars", cap: "Icons, illustrations and avatars" }],
      wide: [{ src: D + "ds-docs-hero.webp", alt: "The docs site", cap: "The docs, on GitHub Pages", h: 420 }, { src: D + "ds-docs-mobile.webp", alt: "Docs on mobile", cap: "And on mobile", h: 420 }] },
    { k: "tradeoffs", title: 'The safe choice was there. I mostly <span class="it">didn&#8217;t</span> take it.',
      rows: [["Roboto", "Atkinson Hyperlegible", "Atkinson was built for legibility, the point of an accessibility-first system.", "Legibility over familiarity."], ["A branded palette", "Monochrome + one ramp", "A colourful default screenshots better, but forces everyone to repaint.", "Your brand, not mine."], ["Hand-built Figma", "Generated from code", "Slower on day one: it took a plugin and real bug fixing.", "One source of truth by week two."], ["Focus logo", "Module logo", "Module builds the letters from 8px-grid blocks, the system&#8217;s own grid.", "The logo is made of the system."]] },
    { k: "impact", title: 'What&#8217;s in <span class="it">v1.2.1</span>.', note: "Counted from the repo and the Figma file at v1.2.1. Self-initiated, so no adoption numbers yet.",
      items: [["249", "design tokens"], ["45", "React components, every state"], ["3 themes", "Light, Dark, High contrast (AAA)"], ["29 / 29", "core checklist components, plus 16 more"], ["11", "tokens to rebrand everything"], ["207", "Figma variables, generated from code"]] },
    { k: "links" },
  ],
  next: { href: "/work/doctiq/", dot: "var(--ind)", kicker: "HealthTech · Clinic SaaS", title: "Designing an AI clinic workspace, shipped in two weeks", cover: C + "doctiq-doctiq-cover.webp" },
};

export const DS_LINKS = { docs: "https://yogesh2806.github.io/Aa-NAD-Design-System/", github: "https://github.com/Yogesh2806/Aa-NAD-Design-System", figma: "https://www.figma.com/community/file/1689340280619065278/aa-nad-design-system" };
