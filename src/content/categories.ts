/**
 * Category landing pages (/sell/[slug]). SEO copy uses only facts already on the site
 * (FAQ, How It Works, sell sidebar): offers valid 24 hours, PayPal (no fee) or Venmo (3%),
 * live help 9 AM – 9 PM PT, accepted ticket sites from the sell form.
 */
export type CategoryFaq = { question: string; answer: string };

export type Category = {
  /** URL segment: /sell/{slug} */
  slug: string;
  /** Backend key: /api/events/by-category/{apiKey} */
  apiKey: "nfl" | "nba" | "nhl" | "mlb" | "concerts";
  /** Short label for titles and breadcrumbs: "NFL", "Concert" */
  label: string;
  /** Pill above the H1: "NFL", "Concerts" */
  eyebrow: string;
  /** Mid-sentence form: "NFL", "concert" */
  noun: string;
  /** Heading above the event list: "Upcoming NFL games" */
  listHeading: string;
  /** Placeholder for the "Don't see your event?" search box */
  searchPlaceholder: string;
  /** Plural event noun: "games", "concerts" */
  eventNoun: string;
  title: string;
  metaDescription: string;
  /** H1, split so the second part can be highlighted. */
  heading: [string, string];
  intro: string;
  /** Shown when the backend says the league is in its off-season. */
  offseason: string;
  /** SEO guide below the event list. */
  guide: { heading: string; lead: string; body: string };
  steps: { heading: string; items: { title: string; text: string }[] };
  compare: { heading: string; resale: string[]; us: string[]; note: { title: string; text: string } };
  timing: { heading: string; paragraphs: string[]; tip: { title: string; text: string } };
  faqs: CategoryFaq[];
};

export const categories: Category[] = [
  {
    slug: "nfl-tickets",
    apiKey: "nfl",
    label: "NFL",
    eyebrow: "NFL",
    noun: "NFL",
    listHeading: "Upcoming NFL games",
    searchPlaceholder: "Search by team, e.g. Cowboys Eagles…",
    eventNoun: "games",
    title: "Sell NFL Tickets for Cash – Instant Offers",
    metaDescription:
      "Can't make the game? Sell your NFL tickets to TicketCricket. Pick your game, get an instant cash offer and get paid via PayPal or Venmo. No listing, no waiting for buyers.",
    heading: ["Sell Your NFL Tickets", "for Cash"],
    intro:
      "Pick your game below and get an instant offer. We buy your tickets directly, so there's no listing and no waiting for a buyer.",
    offseason:
      "The NFL season is over for now, so there are no upcoming games to list. New games appear here once the schedule is out. You can still search for an event below.",
    guide: {
      heading: "The fastest way to sell NFL tickets",
      lead: "Plans change. A work trip, a sick kid or a long drive to an away game can leave you holding tickets you can't use.",
      body: "Instead of listing them on a resale site and hoping someone buys them before kickoff, sell your NFL tickets straight to TicketCricket. Pick your game, tell us your seats, and we'll send you a cash offer. Accept it, transfer the tickets, and we pay you via PayPal or Venmo.",
    },
    steps: {
      heading: "How selling your NFL tickets works",
      items: [
        {
          title: "Find your game",
          text: "Pick it from the upcoming NFL games above, or search by team name. You need a TicketCricket account to submit your tickets.",
        },
        {
          title: "Get your offer",
          text: "Tell us your section, row and how many tickets you have. Offers are based on real-time market data and stay valid for 24 hours.",
        },
        {
          title: "Transfer your tickets",
          text: "Most NFL teams sell tickets through Ticketmaster or SeatGeek, and both let you transfer mobile tickets in a few taps. We'll tell you where to send them.",
        },
        {
          title: "Get paid",
          text: "We pay via PayPal with no seller fees, or Venmo (3% surcharge). Live chat help is available 9 AM – 9 PM Pacific Time, every day.",
        },
      ],
    },
    compare: {
      heading: "Why sell to us instead of a resale site?",
      resale: [
        "List your tickets and wait for a buyer",
        "Drop your price as game day gets closer",
        "Risk being stuck with tickets nobody buys",
        "Deal with buyers you don't know",
      ],
      us: [
        "Get a firm cash offer for your game",
        "Nothing to list, nobody to wait for",
        "Paid via PayPal (no fees) or Venmo",
        "Live chat help 9 AM – 9 PM PT, every day",
      ],
      note: {
        title: "Your sale stays private",
        text: "You sell directly to TicketCricket, not to a stranger. We never share our purchases or our member list unless required by law enforcement or a court order.",
      },
    },
    timing: {
      heading: "When should I sell my NFL tickets?",
      paragraphs: [
        "NFL ticket prices move with the matchup, each team's record, the playoff race, the weather and whether it's a primetime game. A big rivalry or a game with playoff stakes can go up in value, while a late-season game between teams out of contention often goes down.",
        "Our offers follow the live market, so you get a fair price for that game at that moment, whether kickoff is tomorrow or a month away.",
      ],
      tip: {
        title: "Our advice",
        text: "If you already know you can't go, selling sooner gives you certainty. Don't wait until the last minute and risk the price dropping or running out of time to transfer.",
      },
    },
    faqs: [
      {
        question: "Can I sell Ticketmaster or SeatGeek NFL tickets to you?",
        answer:
          "Yes. We accept mobile tickets transferred from Ticketmaster, SeatGeek, AXS and other official ticket sites. After you accept our offer, we'll tell you exactly where to transfer them.",
      },
      {
        question: "How do I get paid for my NFL tickets?",
        answer:
          "We pay via PayPal or Venmo. PayPal payments have no seller fees; Venmo payouts have a 3% surcharge.",
      },
      {
        question: "How long is my offer valid?",
        answer:
          "Every offer is valid for 24 hours. If it expires, you can submit your tickets again, but the new offer may be different because ticket prices change with the market.",
      },
      {
        question: "What if the NFL game is rescheduled or cancelled?",
        answer:
          "If a game is rescheduled, the sale stays active. If it's cancelled and not rescheduled, we'll ask for the payment back.",
      },
      {
        question: "My game isn't in the list. Can I still sell my tickets?",
        answer:
          "The list shows upcoming games for roughly the next month. For a game further out, search for it by team name, or enter your event details by hand on the sell form.",
      },
      {
        question: "Do you buy PDF or paper NFL tickets?",
        answer:
          "Yes. PDF tickets must be the original file from the box office; we don't accept scans or photos. For paper tickets, we'll email you instructions after you submit them.",
      },
    ],
  },
  {
    slug: "nba-tickets",
    apiKey: "nba",
    label: "NBA",
    eyebrow: "NBA",
    noun: "NBA",
    listHeading: "Upcoming NBA games",
    searchPlaceholder: "Search by team, e.g. Lakers Celtics…",
    eventNoun: "games",
    title: "Sell NBA Tickets for Cash – Instant Offers",
    metaDescription:
      "Sell your NBA tickets to TicketCricket. Pick your game, get an instant cash offer and get paid via PayPal or Venmo. No listing, no waiting for buyers.",
    heading: ["Sell Your NBA Tickets", "for Cash"],
    intro:
      "Pick your game below and get an instant offer. We buy your tickets directly, so there's no listing and no waiting for a buyer.",
    offseason:
      "The NBA season is over for now, so there are no upcoming games to list. New games appear here once the schedule is out. You can still search for an event below.",
    guide: {
      heading: "The fastest way to sell NBA tickets",
      lead: "With 41 home games a season, NBA tickets pile up fast, and weeknight games are easy to miss.",
      body: "Whether you hold a single game or a few nights you can't make, you don't have to list them and hope they sell before tip-off. Sell your NBA tickets straight to TicketCricket: pick your game, tell us your seats, and we'll send you a cash offer. Accept it, transfer the tickets, and we pay you via PayPal or Venmo.",
    },
    steps: {
      heading: "How selling your NBA tickets works",
      items: [
        {
          title: "Find your game",
          text: "Pick it from the upcoming NBA games above, or search by team name. You need a TicketCricket account to submit your tickets.",
        },
        {
          title: "Get your offer",
          text: "Tell us your section, row and how many tickets you have. Offers are based on real-time market data and stay valid for 24 hours.",
        },
        {
          title: "Transfer your tickets",
          text: "NBA teams sell tickets through official apps such as Ticketmaster, AXS or SeatGeek, depending on the team, and each lets you transfer mobile tickets in a few taps. We'll tell you where to send them.",
        },
        {
          title: "Get paid",
          text: "We pay via PayPal with no seller fees, or Venmo (3% surcharge). Live chat help is available 9 AM – 9 PM Pacific Time, every day.",
        },
      ],
    },
    compare: {
      heading: "Why sell to us instead of a resale site?",
      resale: [
        "List your tickets and wait for a buyer",
        "Drop your price as the game gets closer",
        "Risk being stuck with tickets nobody buys",
        "Deal with buyers you don't know",
      ],
      us: [
        "Get a firm cash offer for your game",
        "Nothing to list, nobody to wait for",
        "Paid via PayPal (no fees) or Venmo",
        "Live chat help 9 AM – 9 PM PT, every day",
      ],
      note: {
        title: "Your sale stays private",
        text: "You sell directly to TicketCricket, not to a stranger. We never share our purchases or our member list unless required by law enforcement or a court order.",
      },
    },
    timing: {
      heading: "When should I sell my NBA tickets?",
      paragraphs: [
        "NBA ticket prices depend heavily on who's playing. A visit from a superstar, a rivalry game or a playoff push can raise demand, while a weeknight game against a struggling team often sells for less. Injury news and rest days can move prices quickly too.",
        "Our offers follow the live market, so you get a fair price for that game at that moment, whether tip-off is tonight or weeks away.",
      ],
      tip: {
        title: "Our advice",
        text: "If a star player is listed as out, prices for that game can drop fast. When you know you can't go, selling early locks in your price before news changes it.",
      },
    },
    faqs: [
      {
        question: "Can I sell Ticketmaster or AXS NBA tickets to you?",
        answer:
          "Yes. We accept mobile tickets transferred from Ticketmaster, AXS, SeatGeek and other official ticket sites. After you accept our offer, we'll tell you exactly where to transfer them.",
      },
      {
        question: "How do I get paid for my NBA tickets?",
        answer:
          "We pay via PayPal or Venmo. PayPal payments have no seller fees; Venmo payouts have a 3% surcharge.",
      },
      {
        question: "How long is my offer valid?",
        answer:
          "Every offer is valid for 24 hours. If it expires, you can submit your tickets again, but the new offer may be different because ticket prices change with the market.",
      },
      {
        question: "What if the game is rescheduled or cancelled?",
        answer:
          "If the game is rescheduled, the sale stays active. If it's cancelled and not rescheduled, we'll ask for the payment back.",
      },
      {
        question: "My game isn't in the list. Can I still sell my tickets?",
        answer:
          "The list shows the next NBA games coming up. For a game further out, search for it by team name, or enter your event details by hand on the sell form.",
      },
      {
        question: "Do you buy PDF or paper tickets?",
        answer:
          "Yes. PDF tickets must be the original file from the box office; we don't accept scans or photos. For paper tickets, we'll email you instructions after you submit them.",
      },
    ],
  },
  {
    slug: "nhl-tickets",
    apiKey: "nhl",
    label: "NHL",
    eyebrow: "NHL",
    noun: "NHL",
    listHeading: "Upcoming NHL games",
    searchPlaceholder: "Search by team, e.g. Kraken Oilers…",
    eventNoun: "games",
    title: "Sell NHL Tickets for Cash – Instant Offers",
    metaDescription:
      "Sell your NHL hockey tickets to TicketCricket. Pick your game, get an instant cash offer and get paid via PayPal or Venmo. No listing, no waiting for buyers.",
    heading: ["Sell Your NHL Tickets", "for Cash"],
    intro:
      "Pick your game below and get an instant offer. We buy your tickets directly, so there's no listing and no waiting for a buyer.",
    offseason:
      "The NHL season is over for now, so there are no upcoming games to list. New games appear here once the schedule is out. You can still search for an event below.",
    guide: {
      heading: "The fastest way to sell NHL tickets",
      lead: "Hockey season runs from fall into spring, with 41 home games, so it's normal to end up with a few nights you can't make.",
      body: "Instead of listing your seats on a resale site and waiting for a buyer before puck drop, sell your NHL tickets straight to TicketCricket. Pick your game, tell us your seats, and we'll send you a cash offer. Accept it, transfer the tickets, and we pay you via PayPal or Venmo.",
    },
    steps: {
      heading: "How selling your NHL tickets works",
      items: [
        {
          title: "Find your game",
          text: "Pick it from the upcoming NHL games above, or search by team name. You need a TicketCricket account to submit your tickets.",
        },
        {
          title: "Get your offer",
          text: "Tell us your section, row and how many tickets you have. Offers are based on real-time market data and stay valid for 24 hours.",
        },
        {
          title: "Transfer your tickets",
          text: "NHL teams sell tickets through official apps such as Ticketmaster, AXS or SeatGeek, depending on the team, and each lets you transfer mobile tickets in a few taps. We'll tell you where to send them.",
        },
        {
          title: "Get paid",
          text: "We pay via PayPal with no seller fees, or Venmo (3% surcharge). Live chat help is available 9 AM – 9 PM Pacific Time, every day.",
        },
      ],
    },
    compare: {
      heading: "Why sell to us instead of a resale site?",
      resale: [
        "List your tickets and wait for a buyer",
        "Drop your price as the game gets closer",
        "Risk being stuck with tickets nobody buys",
        "Deal with buyers you don't know",
      ],
      us: [
        "Get a firm cash offer for your game",
        "Nothing to list, nobody to wait for",
        "Paid via PayPal (no fees) or Venmo",
        "Live chat help 9 AM – 9 PM PT, every day",
      ],
      note: {
        title: "Your sale stays private",
        text: "You sell directly to TicketCricket, not to a stranger. We never share our purchases or our member list unless required by law enforcement or a court order.",
      },
    },
    timing: {
      heading: "When should I sell my NHL tickets?",
      paragraphs: [
        "NHL ticket prices move with the opponent, rivalries, weekend versus weeknight scheduling and each team's place in the playoff race. Original Six matchups and late-season games with playoff spots on the line usually draw the most demand.",
        "Our offers follow the live market, so you get a fair price for that game at that moment, whether puck drop is tonight or weeks away.",
      ],
      tip: {
        title: "Our advice",
        text: "Weeknight games often lose value as the date gets closer if they don't sell out. If you already know you can't go, selling sooner usually works in your favor.",
      },
    },
    faqs: [
      {
        question: "Can I sell Ticketmaster or AXS NHL tickets to you?",
        answer:
          "Yes. We accept mobile tickets transferred from Ticketmaster, AXS, SeatGeek and other official ticket sites. After you accept our offer, we'll tell you exactly where to transfer them.",
      },
      {
        question: "How do I get paid for my NHL tickets?",
        answer:
          "We pay via PayPal or Venmo. PayPal payments have no seller fees; Venmo payouts have a 3% surcharge.",
      },
      {
        question: "How long is my offer valid?",
        answer:
          "Every offer is valid for 24 hours. If it expires, you can submit your tickets again, but the new offer may be different because ticket prices change with the market.",
      },
      {
        question: "What if the game is rescheduled or cancelled?",
        answer:
          "If the game is rescheduled, the sale stays active. If it's cancelled and not rescheduled, we'll ask for the payment back.",
      },
      {
        question: "My game isn't in the list. Can I still sell my tickets?",
        answer:
          "The list shows the next NHL games coming up. For a game further out, search for it by team name, or enter your event details by hand on the sell form.",
      },
      {
        question: "Do you buy PDF or paper tickets?",
        answer:
          "Yes. PDF tickets must be the original file from the box office; we don't accept scans or photos. For paper tickets, we'll email you instructions after you submit them.",
      },
    ],
  },
  {
    slug: "mlb-tickets",
    apiKey: "mlb",
    label: "MLB",
    eyebrow: "MLB",
    noun: "MLB",
    listHeading: "Upcoming MLB games",
    searchPlaceholder: "Search by team, e.g. Mariners Yankees…",
    eventNoun: "games",
    title: "Sell MLB Tickets for Cash – Instant Offers",
    metaDescription:
      "Sell your MLB baseball tickets to TicketCricket. Pick your game, get an instant cash offer and get paid via PayPal or Venmo. No listing, no waiting for buyers.",
    heading: ["Sell Your MLB Tickets", "for Cash"],
    intro:
      "Pick your game below and get an instant offer. We buy your tickets directly, so there's no listing and no waiting for a buyer.",
    offseason:
      "It's the MLB off-season, so there are no upcoming games to list right now. Games appear here once the new season gets close. You can still search for an event below.",
    guide: {
      heading: "The fastest way to sell MLB tickets",
      lead: "With 81 home games from spring to fall, nobody makes every game, and baseball tickets are easy to end up holding.",
      body: "Rather than listing your seats and hoping they sell before first pitch, sell your MLB tickets straight to TicketCricket. Pick your game, tell us your seats, and we'll send you a cash offer. Accept it, transfer the tickets, and we pay you via PayPal or Venmo.",
    },
    steps: {
      heading: "How selling your MLB tickets works",
      items: [
        {
          title: "Find your game",
          text: "Pick it from the upcoming MLB games above, or search by team name. You need a TicketCricket account to submit your tickets.",
        },
        {
          title: "Get your offer",
          text: "Tell us your section, row and how many tickets you have. Offers are based on real-time market data and stay valid for 24 hours.",
        },
        {
          title: "Transfer your tickets",
          text: "Many MLB teams deliver tickets in the MLB Ballpark app, and others use Ticketmaster or SeatGeek. All of them let you transfer mobile tickets in a few taps. We'll tell you where to send them.",
        },
        {
          title: "Get paid",
          text: "We pay via PayPal with no seller fees, or Venmo (3% surcharge). Live chat help is available 9 AM – 9 PM Pacific Time, every day.",
        },
      ],
    },
    compare: {
      heading: "Why sell to us instead of a resale site?",
      resale: [
        "List your tickets and wait for a buyer",
        "Drop your price as the game gets closer",
        "Risk being stuck with tickets nobody buys",
        "Deal with buyers you don't know",
      ],
      us: [
        "Get a firm cash offer for your game",
        "Nothing to list, nobody to wait for",
        "Paid via PayPal (no fees) or Venmo",
        "Live chat help 9 AM – 9 PM PT, every day",
      ],
      note: {
        title: "Your sale stays private",
        text: "You sell directly to TicketCricket, not to a stranger. We never share our purchases or our member list unless required by law enforcement or a court order.",
      },
    },
    timing: {
      heading: "When should I sell my MLB tickets?",
      paragraphs: [
        "MLB ticket prices change with the opponent, the day of the week, giveaways and promotions, the weather and the pennant race. Weekend games, rivalry series and late-season games with playoff stakes tend to hold their value best, while weekday afternoon games usually sell for less.",
        "Our offers follow the live market, so you get a fair price for that game at that moment, whether first pitch is tonight or weeks away.",
      ],
      tip: {
        title: "Our advice",
        text: "Baseball has a lot of games, so prices for an ordinary weekday game can slide as the date gets closer. If you know you can't make it, sell early.",
      },
    },
    faqs: [
      {
        question: "Can I sell tickets from the MLB Ballpark app?",
        answer:
          "Yes. We accept mobile tickets transferred from the MLB Ballpark app, Ticketmaster, SeatGeek and other official ticket sites. After you accept our offer, we'll tell you exactly where to transfer them.",
      },
      {
        question: "How do I get paid for my MLB tickets?",
        answer:
          "We pay via PayPal or Venmo. PayPal payments have no seller fees; Venmo payouts have a 3% surcharge.",
      },
      {
        question: "How long is my offer valid?",
        answer:
          "Every offer is valid for 24 hours. If it expires, you can submit your tickets again, but the new offer may be different because ticket prices change with the market.",
      },
      {
        question: "What if the game is rescheduled or cancelled?",
        answer:
          "If the game is rescheduled, the sale stays active. If it's cancelled and not rescheduled, we'll ask for the payment back.",
      },
      {
        question: "Why are there no MLB games in the list?",
        answer:
          "During the off-season there are no upcoming games to show. Once the new season gets close, games appear here automatically. You can still search for a game or enter your event details by hand on the sell form.",
      },
      {
        question: "Do you buy PDF or paper tickets?",
        answer:
          "Yes. PDF tickets must be the original file from the box office; we don't accept scans or photos. For paper tickets, we'll email you instructions after you submit them.",
      },
    ],
  },
  {
    slug: "concert-tickets",
    apiKey: "concerts",
    label: "Concert",
    eyebrow: "Concerts",
    noun: "concert",
    listHeading: "Popular upcoming concerts",
    searchPlaceholder: "Search by artist, e.g. Taylor Swift…",
    eventNoun: "concerts",
    title: "Sell Concert Tickets for Cash – Instant Offers",
    metaDescription:
      "Can't make the show? Sell your concert tickets to TicketCricket. Find your concert, get an instant cash offer and get paid via PayPal or Venmo. No listing, no waiting for buyers.",
    heading: ["Sell Your Concert Tickets", "for Cash"],
    intro:
      "Find your concert below and get an instant offer. We buy your tickets directly, so there's no listing and no waiting for a buyer.",
    offseason:
      "There are no concerts to show right now. Search for your artist or event below.",
    guide: {
      heading: "The fastest way to sell concert tickets",
      lead: "Concert tickets often go on sale months before the show, and a lot can change between buying them and the big night.",
      body: "If you can't make it anymore, you don't have to list your tickets and wait for a buyer. Sell your concert tickets straight to TicketCricket: find your show, tell us your seats, and we'll send you a cash offer. Accept it, transfer the tickets, and we pay you via PayPal or Venmo.",
    },
    steps: {
      heading: "How selling your concert tickets works",
      items: [
        {
          title: "Find your event",
          text: "Pick it from the popular concerts above, or search by artist name. You need a TicketCricket account to submit your tickets.",
        },
        {
          title: "Get your offer",
          text: "Tell us your section, row and how many tickets you have. Offers are based on real-time market data and stay valid for 24 hours.",
        },
        {
          title: "Transfer your tickets",
          text: "Most concert tickets are sold through Ticketmaster, Live Nation or AXS, and all of them let you transfer mobile tickets in a few taps. We'll tell you where to send them.",
        },
        {
          title: "Get paid",
          text: "We pay via PayPal with no seller fees, or Venmo (3% surcharge). Live chat help is available 9 AM – 9 PM Pacific Time, every day.",
        },
      ],
    },
    compare: {
      heading: "Why sell to us instead of a resale site?",
      resale: [
        "List your tickets and wait for a buyer",
        "Drop your price as the show gets closer",
        "Risk being stuck with tickets nobody buys",
        "Deal with buyers you don't know",
      ],
      us: [
        "Get a firm cash offer for your show",
        "Nothing to list, nobody to wait for",
        "Paid via PayPal (no fees) or Venmo",
        "Live chat help 9 AM – 9 PM PT, every day",
      ],
      note: {
        title: "Your sale stays private",
        text: "You sell directly to TicketCricket, not to a stranger. We never share our purchases or our member list unless required by law enforcement or a court order.",
      },
    },
    timing: {
      heading: "When should I sell my concert tickets?",
      paragraphs: [
        "Concert ticket prices depend on demand for the artist, how fast the show sold out, and news like added dates, new albums or setlist buzz. Prices for a sold-out show can climb, while extra dates added to a tour often bring prices down for the original shows.",
        "Our offers follow the live market, so you get a fair price for that show at that moment, whether it's this weekend or months away.",
      ],
      tip: {
        title: "Our advice",
        text: "When an artist announces extra dates, prices for the existing shows can drop. If you already know you can't go, selling before that happens gives you certainty.",
      },
    },
    faqs: [
      {
        question: "Can I sell Ticketmaster or Live Nation concert tickets to you?",
        answer:
          "Yes. We accept mobile tickets transferred from Ticketmaster, AXS, SeatGeek and other official ticket sites. After you accept our offer, we'll tell you exactly where to transfer them.",
      },
      {
        question: "How do I get paid for my concert tickets?",
        answer:
          "We pay via PayPal or Venmo. PayPal payments have no seller fees; Venmo payouts have a 3% surcharge.",
      },
      {
        question: "How long is my offer valid?",
        answer:
          "Every offer is valid for 24 hours. If it expires, you can submit your tickets again, but the new offer may be different because ticket prices change with the market.",
      },
      {
        question: "What if the concert is rescheduled or cancelled?",
        answer:
          "If the concert is rescheduled, the sale stays active. If it's cancelled and not rescheduled, we'll ask for the payment back.",
      },
      {
        question: "My concert isn't in the list. Can I still sell my tickets?",
        answer:
          "The list shows the most popular concerts coming up soon. For any other show, search for it by artist name, or enter your event details by hand on the sell form.",
      },
      {
        question: "Do you buy PDF or paper tickets?",
        answer:
          "Yes. PDF tickets must be the original file from the box office; we don't accept scans or photos. For paper tickets, we'll email you instructions after you submit them.",
      },
    ],
  },
];

export const categoryBySlug = (slug: string) => categories.find((c) => c.slug === slug);
