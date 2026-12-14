import type { Example } from '@/components/hub/WhatsAppMock'
import { translator, type Locale } from './i18n'
import type { NoraPlan } from './nora-pricing'
import type { PricingFaqItem } from './pricing-faq'

/**
 * One page per type of business at /nora/[business], written around what owners search for.
 * Every feature here must exist in the Nora repo and name its package when it is not in all of them.
 * Keep in step with CONTENT_CLAIMS.md.
 */
export const NORA_BUSINESS_SLUGS = ['barbershops', 'beauty-clinics', 'studios'] as const
export type NoraBusinessSlug = (typeof NORA_BUSINESS_SLUGS)[number]

export const isNoraBusiness = (slug: string): slug is NoraBusinessSlug => (NORA_BUSINESS_SLUGS as readonly string[]).includes(slug)

export interface NoraBusiness {
  /** Short name for menus. */
  name: string
  metaTitle: string
  metaDescription: string
  headline: string
  /** The direct answer: what this is, for whom, from how much. Stands on its own when quoted. */
  answer: string
  example: Example
  featuresTitle: string
  features: ReadonlyArray<{ title: string; body: string }>
  plans: ReadonlyArray<{ id: NoraPlan['id']; why: string }>
  faqTitle: string
  faq: PricingFaqItem[]
}

export function noraBusinesses(locale: Locale): Record<NoraBusinessSlug, NoraBusiness> {
  const t = translator(locale)
  const ownNumber: PricingFaqItem = {
    question: t('Can I keep my current WhatsApp number?', 'אפשר להישאר עם מספר הוואטסאפ הנוכחי?'),
    answer: t(
      "Not yet. mykka.ai connects a dedicated WhatsApp number for your business. Using an existing number depends on Meta's approval.",
      'עדיין לא. mykka.ai מחברת מספר וואטסאפ ייעודי לעסק. שימוש במספר קיים תלוי באישור של Meta.',
    ),
  }
  return {
    barbershops: {
      name: t('Barbershops', 'מספרות'),
      metaTitle: t('Barbershop booking system on WhatsApp | Nora by mykka.ai', 'מערכת לניהול תורים למספרה בוואטסאפ | נורה'),
      metaDescription: t(
        'Nora books haircuts on WhatsApp and puts them in Google Calendar. Reminders, waitlist and staff calendars. From ₪99/mo pilot (₪149 standard) + VAT.',
        'נורה קובעת תורים למספרה בוואטסאפ ומכניסה אותם ליומן Google. תזכורות, רשימת המתנה ויומן לכל ספר. מ-₪99 בפיילוט (₪149 רגיל) + מע״מ.',
      ),
      headline: t('Barbershop bookings on WhatsApp, while you cut.', 'תורים למספרה בוואטסאפ, בזמן שאתם מספרים.'),
      answer: t(
        'Nora is a booking system for barbershops that works inside WhatsApp. Customers write as they would to you, Nora offers the times that are free in your Google Calendar, and books. From ₪99 a month during launch pilot (₪149 standard) plus VAT, with a 14-day free trial and no setup fee.',
        'נורה היא מערכת לניהול תורים למספרות שעובדת בתוך וואטסאפ. הלקוח כותב כמו שהיה כותב לכם, נורה מציעה שעות שפנויות ביומן Google שלכם וקובעת. החל מ-₪99 לחודש בפיילוט ההשקה (₪149 מחיר רגיל) בתוספת מע״מ, כולל 14 יום חינם ובלי דמי הקמה.',
      ),
      example: {
        business: t('Shalom Barbershop', 'מספרת שלום'),
        label: t('Example: Nora books a haircut appointment for a customer on WhatsApp', 'דוגמה: נורה קובעת ללקוח תור לתספורת בוואטסאפ'),
        note: t('Nora added a booking to the calendar', 'נורה הוסיפה תור ליומן'),
      },
      featuresTitle: t('What Nora does in a barbershop', 'מה נורה עושה במספרה'),
      features: [
        {
          title: t('Books by service length', 'קובעת לפי משך השירות'),
          body: t('A haircut and a haircut with beard take different times. You set the length of each service and Nora offers only times that fit.', 'תספורת ותספורת עם זקן לא לוקחות אותו זמן. אתם קובעים את המשך של כל שירות, ונורה מציעה רק שעות שמתאימות.'),
        },
        {
          title: t('Keeps a calendar for each barber', 'יומן נפרד לכל ספר'),
          body: t("Customers say who they want, and Nora checks that barber's calendar. In the Clinic & Team package.", 'הלקוח אומר אצל מי הוא רוצה, ונורה בודקת את היומן של אותו ספר. בחבילת צוות וקליניקה.'),
        },
        {
          title: t('Fills cancelled times', 'ממלאת תורים שהתבטלו'),
          body: t('When someone cancels, the time is offered to customers on the waitlist. In the Growth and Clinic & Team packages.', 'כשמישהו מבטל, התור מוצע ללקוחות שברשימת ההמתנה. בחבילות צמיחה וצוות וקליניקה.'),
        },
        {
          title: t('Reminds and brings back', 'מזכירה ומחזירה לקוחות'),
          body: t('A reminder with confirm or cancel buttons goes out the day before. In Growth and Clinic & Team, Nora also writes to customers who have not been in for a while.', 'תזכורת עם כפתורי אישור או ביטול יוצאת יום לפני. בחבילות צמיחה וצוות וקליניקה נורה גם כותבת ללקוחות שלא הגיעו זמן מה.'),
        },
      ],
      plans: [
        { id: 'starter', why: t('One barber who wants bookings, voice notes and reminders off the phone.', 'לספר אחד שרוצה תורים, הודעות קוליות ותזכורות בלי טלפונים.') },
        { id: 'growth', why: t('One barber who also wants a waitlist, returning customers and deposit links.', 'לספר אחד שרוצה גם רשימת המתנה, החזרת לקוחות ובקשת מקדמה.') },
        { id: 'team', why: t('Up to 3 barbers, each with a calendar, plus priority support.', 'לעד 3 ספרים, יומן לכל אחד, ותמיכה אישית.') },
      ],
      faqTitle: t('Questions barbers ask', 'שאלות נפוצות של ספרים'),
      faq: [
        {
          question: t('How much does a barbershop booking system on WhatsApp cost?', 'כמה עולה מערכת תורים למספרה בוואטסאפ?'),
          answer: t('Nora starts at ₪149 a month for Starter (₪99 in the launch pilot), ₪229 for Growth (₪149 pilot) and ₪349 for Clinic & Team (₪229 pilot), which covers up to 3 barbers. VAT is added, with a 14-day free trial and no setup fee.', 'נורה מתחילה ב-₪149 לחודש לבסיס חכם (₪99 בפיילוט ההשקה), ₪229 לצמיחה (₪149 בפיילוט) ו-₪349 לצוות וקליניקה (₪229 בפיילוט), שכוללת עד 3 ספרים. למחיר מתווסף מע״מ, עם 14 יום חינם ובלי דמי הקמה.'),
        },
        {
          question: t('Do customers need an app?', 'הלקוחות צריכים להוריד אפליקציה?'),
          answer: t('No. They write to the barbershop on WhatsApp and get an answer in the same chat.', 'לא. הם כותבים למספרה בוואטסאפ ומקבלים תשובה באותו צ׳אט.'),
        },
        {
          question: t('Can I approve each booking myself?', 'אפשר לאשר כל תור בעצמי?'),
          answer: t('Yes. Nora can send you each request, and you approve or reject it with one tap.', 'כן. נורה יכולה לשלוח לכם כל בקשה, ואתם מאשרים או דוחים בלחיצה אחת.'),
        },
        ownNumber,
      ],
    },
    'beauty-clinics': {
      name: t('Beauty clinics', 'קוסמטיקה וקליניקות'),
      metaTitle: t('WhatsApp booking for beauty clinics | Nora by mykka.ai', 'ניהול תורים לקוסמטיקאיות וקליניקות בוואטסאפ | נורה'),
      metaDescription: t(
        'Nora books treatments on WhatsApp, answers price and policy questions, and syncs with Google Calendar. From ₪99/mo pilot (₪149 standard) + VAT.',
        'נורה קובעת תורים לטיפולים בוואטסאפ, עונה על מחירים ומדיניות ומסתנכרנת עם יומן Google. מ-₪99 בפיילוט (₪149 רגיל) + מע״מ.',
      ),
      headline: t("Clients book on WhatsApp, even when you're mid-treatment.", 'הלקוחות קובעות תור בוואטסאפ, גם כשאתן באמצע טיפול.'),
      answer: t(
        'Nora is an appointment system for beauticians, nail artists and beauty clinics that works inside WhatsApp. It answers questions about prices and policies from the answers you wrote, offers free times from Google Calendar, and books the treatment. From ₪99 a month in the launch pilot (₪149 standard) plus VAT, with a 14-day free trial and no setup fee.',
        'נורה היא מערכת לניהול תורים לקוסמטיקאיות, בונות ציפורניים וקליניקות יופי שעובדת בתוך וואטסאפ. היא עונה על שאלות על מחירים ומדיניות לפי התשובות שכתבתן, מציעה שעות פנויות מיומן Google וקובעת את הטיפול. החל מ-₪99 לחודש בפיילוט ההשקה (₪149 רגיל) בתוספת מע״מ, עם 14 יום חינם ובלי דמי הקמה.',
      ),
      example: {
        business: t('Maya Beauty Clinic', 'הקליניקה של מאיה'),
        label: t('Example: Nora answers a price question and books a facial on WhatsApp', 'דוגמה: נורה עונה על שאלה על מחיר וקובעת טיפול פנים בוואטסאפ'),
        note: t('Nora added a booking to the calendar', 'נורה הוסיפה תור ליומן'),
        messages: [
          { from: 'customer', text: t('Hi, how much is a facial? Anything on Thursday?', 'היי, כמה עולה טיפול פנים? יש משהו ביום חמישי?') },
          {
            from: 'nora',
            text: t(
              "🤖 Hi! I'm Nora, the automated assistant of Maya Beauty Clinic. You can ask to talk to Maya at any time.\n\nA facial is ₪280 and takes an hour. On Thursday I have 10:00 or 16:30.",
              '🤖 היי! אני נורה, העוזרת האוטומטית של הקליניקה של מאיה. אפשר לבקש לדבר עם מאיה בכל שלב.\n\nטיפול פנים עולה 280 ₪ ונמשך שעה. ביום חמישי יש 10:00 או 16:30.',
            ),
          },
          { from: 'customer', text: '16:30' },
          { from: 'nora', text: t('Booked: facial, Thursday at 16:30.', 'נקבע: טיפול פנים, יום חמישי ב-16:30.') },
        ],
      },
      featuresTitle: t('What Nora does in a clinic', 'מה נורה עושה בקליניקה'),
      features: [
        {
          title: t('Answers before booking', 'עונה לפני שקובעים'),
          body: t('Prices, hours and policies, from the answers you wrote.', 'מחירים, שעות ומדיניות, לפי התשובות שכתבתן.'),
        },
        {
          title: t('Leaves time between treatments', 'משאירה זמן בין טיפולים'),
          body: t('Set the length of each treatment and a break between appointments, and Nora offers times that respect both.', 'מגדירים את המשך של כל טיפול והפסקה בין תורים, ונורה מציעה שעות שמתחשבות בשניהם.'),
        },
        {
          title: t('Keeps your cancellation rule', 'שומרת על כללי הביטול'),
          body: t('Decide how many hours ahead clients can cancel on their own. After that, Nora explains the rule.', 'קובעים עד כמה שעות לפני התור אפשר לבטל לבד. אחרי זה נורה מסבירה את הכלל.'),
        },
        {
          title: t('Reminds, and asks who is coming', 'מזכירה ושואלת מי מגיעה'),
          body: t('A reminder goes out the day before, and clients confirm or cancel with one tap right from the reminder.', 'תזכורת יוצאת יום לפני, והלקוחות מאשרות או מבטלות בלחיצה אחת ישר מהתזכורת.'),
        },
      ],
      plans: [
        { id: 'starter', why: t('Bookings, voice notes, FAQ answers and confirmable reminders.', 'קביעת תורים, הודעות קוליות, מענה על שאלות ותזכורות אישור הגעה.') },
        { id: 'growth', why: t('Also automatic waitlist fill, deposit links, Google reviews and invitations to returning clients.', 'גם מילוי ביטולים מרשימת המתנה, בקשת מקדמה, ביקורות גוגל והחזרת לקוחות.') },
        { id: 'team', why: t('Multi-room clinic with up to 3 practitioners, each with a separate calendar.', 'לקליניקה עם עד 3 מטפלות, יומן נפרד לכל אחת ותמיכה אישית.') },
      ],
      faqTitle: t('Questions clinics ask', 'שאלות נפוצות של קליניקות'),
      faq: [
        {
          question: t('Does Nora work with Google Calendar?', 'נורה עובדת עם יומן Google?'),
          answer: t('Yes. Nora offers only times that are free in your Google Calendar, and adds each booking to it.', 'כן. נורה מציעה רק שעות שפנויות ביומן Google שלכן, ומוסיפה אליו כל תור שנקבע.'),
        },
        {
          question: t('What if a client wants to talk to a person?', 'מה קורה כשלקוחה רוצה לדבר עם בן אדם?'),
          answer: t('She can ask at any point. Nora then alerts you and steps back, so you can take over.', 'אפשר לבקש את זה בכל שלב. נורה מעדכנת אתכן ומפנה את מקומה, ואתן ממשיכות משם.'),
        },
        {
          question: t('Is Nora clinic management software with medical records?', 'נורה היא תוכנה לניהול קליניקה עם תיקים רפואיים?'),
          answer: t('No. Nora manages appointments, reminders and answers on WhatsApp. It is not a place for medical records or treatment files.', 'לא. נורה מנהלת תורים, תזכורות ותשובות בוואטסאפ. היא לא מערכת לתיקים רפואיים או לתיקי טיפול.'),
        },
        ownNumber,
      ],
    },
    studios: {
      name: t('Pilates, yoga and fitness studios', 'סטודיו לפילאטיס, יוגה וכושר'),
      metaTitle: t('Class sign-up on WhatsApp for studios | Nora by mykka.ai', 'מערכת ניהול סטודיו: הרשמה לשיעורים בוואטסאפ | נורה'),
      metaDescription: t(
        'Trainees sign up for Pilates, yoga and fitness classes on WhatsApp. Places, waitlist and reminders. ₪229/mo pilot (₪349 standard) + VAT.',
        'המתאמנים נרשמים לשיעורי פילאטיס, יוגה וכושר בוואטסאפ. מקומות, רשימת המתנה ותזכורות. ₪229 בפיילוט (₪349 רגיל) + מע״מ.',
      ),
      headline: t('Class sign-up in a WhatsApp message.', 'הרשמה לשיעורים בהודעת וואטסאפ.'),
      answer: t(
        'Nora is a class sign-up system for Pilates, yoga and fitness studios that works inside WhatsApp. Trainees ask what is open, sign up and cancel in the chat. Nora keeps the limit on places, runs a waitlist for full classes and sends reminders. Included in Clinic & Team at ₪229 a month in the launch pilot (₪349 standard) plus VAT.',
        'נורה היא מערכת הרשמה לשיעורים לסטודיו לפילאטיס, יוגה וכושר שעובדת בתוך וואטסאפ. המתאמנים שואלים מה פתוח, נרשמים ומבטלים בצ׳אט. נורה שומרת על הגבלת המקומות, מנהלת רשימת המתנה לשיעור מלא ושולחת תזכורות. כלול בחבילת צוות וקליניקה ב-₪229 לחודש בפיילוט ההשקה (₪349 רגיל) בתוספת מע״מ.',
      ),
      example: {
        business: t('Balance Studio', 'סטודיו איזון'),
        label: t('Example: Nora signs a trainee up for a Pilates class on WhatsApp', 'דוגמה: נורה רושמת מתאמנת לשיעור פילאטיס בוואטסאפ'),
        note: t('Nora added a trainee to the class', 'נורה הוסיפה מתאמנת לשיעור'),
        messages: [
          { from: 'customer', text: t('Is there room in Pilates tomorrow evening?', 'יש מקום בפילאטיס מחר בערב?') },
          {
            from: 'nora',
            text: t(
              "🤖 Hi! I'm Nora, the automated assistant of Balance Studio. You can ask to talk to the studio at any time.\n\nThe 18:00 class is full. The 19:00 class is open. Shall I sign you up?",
              '🤖 היי! אני נורה, העוזרת האוטומטית של סטודיו איזון. אפשר לבקש לדבר עם הסטודיו בכל שלב.\n\nהשיעור של 18:00 מלא. בשיעור של 19:00 יש מקום. לרשום אותך?',
            ),
          },
          { from: 'customer', text: t('Yes, 19:00', 'כן, 19:00') },
          { from: 'nora', text: t("You're in: Pilates, tomorrow at 19:00.", 'נרשמת: פילאטיס, מחר ב-19:00.') },
        ],
      },
      featuresTitle: t('What Nora does in a studio', 'מה נורה עושה בסטודיו'),
      features: [
        {
          title: t('Signs trainees up', 'רושמת מתאמנים'),
          body: t('Trainees ask what is open, sign up and cancel, all in the chat.', 'המתאמנים שואלים מה פתוח, נרשמים ומבטלים, הכול בצ׳אט.'),
        },
        {
          title: t('Keeps the limit on places', 'שומרת על מספר המקומות'),
          body: t('Each class has its own limit. When it is full, trainees can join the waitlist and are offered a place that opens up.', 'לכל שיעור יש הגבלה משלו. כשהוא מלא אפשר להיכנס לרשימת המתנה, ומקום שמתפנה מוצע למי שמחכה.'),
        },
        {
          title: t('Handles fixed weekly places', 'מנהלת מקומות קבועים'),
          body: t('A trainee can ask for the same class every week, and you approve it.', 'אפשר לבקש את אותו שיעור בכל שבוע, ואתם מאשרים.'),
        },
        {
          title: t('Tells everyone when a class is cancelled', 'מודיעה כששיעור מתבטל'),
          body: t('Cancel a class with a message, and Nora writes to the people who signed up.', 'מבטלים שיעור בהודעה, ונורה כותבת למי שנרשמו.'),
        },
      ],
      plans: [
        { id: 'team', why: t('Class sign-up, reminders, waitlist, fixed weekly places and up to 3 instructors.', 'הרשמה לשיעורים, תזכורות, רשימת המתנה, מקומות קבועים ועד 3 מדריכים.') },
      ],
      faqTitle: t('Questions studios ask', 'שאלות נפוצות של סטודיו'),
      faq: [
        {
          question: t('What happens when a class is full?', 'מה קורה כששיעור מלא?'),
          answer: t('Nora says the class is full and can add the trainee to the waitlist. When a place opens up, Nora offers it to people who are waiting.', 'נורה אומרת שהשיעור מלא ויכולה להוסיף לרשימת ההמתנה. כשמתפנה מקום, היא מציעה אותו למי שמחכה.'),
        },
        {
          question: t('How much does it cost for a studio?', 'כמה זה עולה לסטודיו?'),
          answer: t('Group classes are included in the Clinic & Team package: ₪229 a month in the launch pilot (₪349 standard) plus VAT, with a 14-day free trial and no setup fee. Includes up to 3 instructors.', 'שיעורים קבוצתיים כלולים בחבילת צוות וקליניקה: ₪229 לחודש בפיילוט ההשקה (₪349 מחיר רגיל) בתוספת מע״מ, עם 14 יום חינם ובלי דמי הקמה. כוללת עד 3 מדריכים.'),
        },
        {
          question: t('Does Nora manage memberships and payments?', 'נורה מנהלת מנויים ותשלומים?'),
          answer: t('No. Nora manages sign-up, places, waitlists and reminders. Memberships and payments stay where you handle them today.', 'לא. נורה מנהלת הרשמה, מקומות, רשימת המתנה ותזכורות. מנויים ותשלומים נשארים איפה שאתם מנהלים אותם היום.'),
        },
        ownNumber,
      ],
    },
  }
}

/** Answers for /nora, including who Nora is: other companies also have products with this name. */
export function noraFaq(locale: Locale): PricingFaqItem[] {
  const t = translator(locale)
  return [
    {
      question: t('What is Nora?', 'מה זאת נורה?'),
      answer: t(
        'Nora is an AI assistant by mykka.ai that manages appointments on WhatsApp for service businesses. Customers book, move and cancel in the chat, and the business owner gets a calendar that stays up to date.',
        'נורה היא עוזרת AI מבית mykka.ai שמנהלת תורים בוואטסאפ לעסקים נותני שירות. הלקוחות קובעים, מזיזים ומבטלים בצ׳אט, ולבעל העסק נשאר יומן מעודכן.',
      ),
    },
    {
      question: t('How does booking on WhatsApp work?', 'איך עובדת קביעת תורים בוואטסאפ?'),
      answer: t(
        'The customer writes to the business on WhatsApp. Nora checks Google Calendar, offers free times, books the one the customer picks and sends a reminder the day before.',
        'הלקוח כותב לעסק בוואטסאפ. נורה בודקת את יומן Google, מציעה שעות פנויות, קובעת את השעה שהלקוח בחר ושולחת תזכורת יום לפני.',
      ),
    },
    {
      question: t('How much does Nora cost?', 'כמה עולה נורה?'),
      answer: t(
        'Starter is ₪149 a month (₪99 in the launch pilot), Growth is ₪229 (₪149 pilot), and Clinic & Team is ₪349 (₪229 pilot). VAT is added, with a 14-day free trial and no setup fee.',
        'בסיס חכם עולה ₪149 לחודש (₪99 בפיילוט ההשקה), צמיחה עולה ₪229 (₪149 בפיילוט) וצוות וקליניקה עולה ₪349 (₪229 בפיילוט). למחיר מתווסף מע״מ, כולל 14 יום ניסיון חינם ובלי דמי הקמה.',
      ),
    },
    {
      question: t('Do customers know they are talking to a bot?', 'הלקוחות יודעים שהם מדברים עם בוט?'),
      answer: t(
        'Yes. Nora says in the first reply that it is an automated assistant, and a customer can ask for a person at any time.',
        'כן. נורה אומרת כבר בתשובה הראשונה שהיא עוזרת אוטומטית, ואפשר לבקש לדבר עם בן אדם בכל שלב.',
      ),
    },
    {
      question: t('Is this the same as other products called Nora AI?', 'זאת אותה Nora AI של חברות אחרות?'),
      answer: t(
        'No. Several companies have a product called Nora. This one is made by mykka.ai and manages appointments on WhatsApp for service businesses.',
        'לא. לכמה חברות יש מוצר בשם Nora. נורה הזאת היא של mykka.ai, והיא מנהלת תורים בוואטסאפ לעסקים נותני שירות.',
      ),
    },
  ]
}
