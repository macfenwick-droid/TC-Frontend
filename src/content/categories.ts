import { getPaidStep, payoutFaq, payoutPoints, postponedFaq, privacyNote } from "@/content/teams/shared";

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
      "Can't make kickoff? Sell your NFL tickets to TicketCricket. Pick your game, get an instant cash offer and get paid via PayPal or Venmo. No listing.",
    heading: ["Sell Your NFL Tickets", "for Cash"],
    intro:
      "Got NFL tickets you can't use? Pick your game below, tell us your seats and get an instant offer. We're the buyer, so you don't have to find one.",
    offseason:
      "The NFL season is over for now, so there are no upcoming games to list. New games appear here once the schedule is out. You can still search for an event below.",
    guide: {
      heading: "Sell NFL tickets before kickoff",
      lead: "An NFL team plays only eight or nine regular-season games at home, so every ticket you can't use counts.",
      body: "With so few dates, there's no easy swap for next week. If work, family or a long drive gets in the way, you can sell that one game to TicketCricket. Find it in the list, tell us your section and row, and we'll send you a cash offer. Once you accept and transfer the tickets, we pay you via PayPal or Venmo.",
    },
    steps: {
      heading: "How to sell your NFL tickets",
      items: [
        {
          title: "Find your game",
          text: "Choose it from the list above, which covers roughly the next month. For anything later, search by team. You need a TicketCricket account to submit your tickets.",
        },
        {
          title: "Get your offer",
          text: "Enter your section, row and number of tickets. We price that exact game with real-time market data, and you have 24 hours to decide.",
        },
        {
          title: "Transfer the tickets",
          text: "Most NFL teams use Ticketmaster or SeatGeek. Open the tickets in that app, choose transfer and enter the details we give you.",
        },
        getPaidStep,
      ],
    },
    compare: {
      heading: "Why sell NFL tickets to us instead of listing them?",
      resale: [
        "Set a price and watch it all week",
        "Cut it again as Sunday gets closer",
        "Hope the weather and the standings stay on your side",
        "Risk an empty seat you already paid for",
      ],
      us: ["One cash offer for your exact seats", "No listing and no waiting for a buyer", ...payoutPoints],
      note: privacyNote,
    },
    timing: {
      heading: "When is the best time to sell NFL tickets?",
      paragraphs: [
        "Start with the matchup. Division rivals, primetime games and games with playoff places at stake bring the most demand. Late in the season, a game between two teams that are out of the race is usually the hardest to sell, and a bad forecast for an open-air stadium doesn't help.",
        "The schedule can move too. As the season goes on, the NFL can switch some games to a night slot, and Week 18 days and times are only set after Week 17. A new kickoff time can put off fans who planned to travel, so don't assume today's demand will still be there on game day.",
      ],
      tip: {
        title: "Our advice",
        text: "Early Sunday games start at 1 PM Eastern, which is 10 AM Pacific. Our live team starts at 9 AM Pacific, so for a Sunday game, try to finish your sale by Saturday.",
      },
    },
    faqs: [
      {
        question: "Which NFL ticket apps can I sell from?",
        answer:
          "Ticketmaster, SeatGeek, AXS and other official ticket sites, as long as the tickets can be transferred. After you accept our offer, we'll tell you exactly where to send them.",
      },
      {
        question: "What if the NFL changes the day or time of my game?",
        answer:
          "The sale stays active. The NFL moves some games during the season, and a new date or kickoff time doesn't cancel your sale. If a game is cancelled and not rescheduled, we'll ask for the payment back.",
      },
      {
        question: "Can I sell NFL playoff tickets?",
        answer:
          "Yes, once the game is confirmed. Home teams for each round are only known when the round before is over. After that, look for the game in the list above, search by team, or enter it by hand on the sell form.",
      },
      {
        question: "Do you buy tickets for NFL away games?",
        answer:
          "Yes, we buy tickets for home and away games. It doesn't matter where you live, because everything happens online and the tickets are transferred to us.",
      },
      {
        question: "My NFL game isn't in the list. Can I still sell my tickets?",
        answer:
          "Yes. The list shows upcoming games for roughly the next month. For a game further out, search for it by team name, or enter your event details by hand on the sell form.",
      },
      payoutFaq,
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
      "Sell your NBA tickets for cash. Choose your game, get an instant offer based on the live market and get paid via PayPal or Venmo. No listing needed.",
    heading: ["Sell Your NBA Tickets", "for Cash"],
    intro:
      "Can't make tip-off? Choose your game below and get an instant offer for your seats. We buy NBA tickets directly from fans, so there's nothing to list.",
    offseason:
      "The NBA season is over for now, so there are no upcoming games to list. New games appear here once the schedule is out. You can still search for an event below.",
    guide: {
      heading: "A faster way to sell NBA tickets",
      lead: "Forty-one home games is a lot of evenings, and almost nobody makes it to all of them.",
      body: "Sometimes it's work, sometimes it's a school night, and sometimes it's the third game in a week. Instead of putting each one on a resale site, tell us which game you're missing and where the seats are. We'll send you a cash offer. If you accept, transfer the tickets from your phone and we pay you via PayPal or Venmo.",
    },
    steps: {
      heading: "Selling NBA tickets in four steps",
      items: [
        {
          title: "Choose your game",
          text: "Browse the games above or filter them by team, venue or city. For a date later in the season, search by team name. You need a TicketCricket account to submit your tickets.",
        },
        {
          title: "See your offer",
          text: "Tell us the section, the row and how many seats you have. The offer follows current prices for that game and is good for 24 hours.",
        },
        {
          title: "Send the tickets",
          text: "Depending on the team, your tickets are on Ticketmaster, AXS or SeatGeek. All three have a transfer option, and we'll tell you where to send them.",
        },
        getPaidStep,
      ],
    },
    compare: {
      heading: "What you skip when you sell to us",
      resale: [
        "Compete with other sellers for the same weeknight game",
        "Follow the injury news and keep changing your price",
        "Wait until tip-off to find out if anyone bought",
        "End up with nothing if nobody did",
      ],
      us: ["A firm offer before you give up your seats", "One buyer from start to finish", ...payoutPoints],
      note: privacyNote,
    },
    timing: {
      heading: "What are my NBA tickets worth?",
      paragraphs: [
        "The visiting team matters as much as your own. A team from the other conference usually comes to town only once a season, so fans get one chance to see its stars. Those games, along with rivalries, weekends and holidays, tend to sell for more. A midweek game against a team near the bottom of the standings tends to sell for less.",
        "Player news can change that in a day. NBA teams update their injury reports on game day, and when a star is ruled out, demand drops. Your seats count as well, because the lower level and the upper level at the same game are very different tickets.",
      ],
      tip: {
        title: "Our advice",
        text: "If you already know you can't go, ask for an offer before game day. Once a star is ruled out, a new offer is likely to be lower.",
      },
    },
    faqs: [
      {
        question: "Where do I transfer my NBA tickets from?",
        answer:
          "From the app or site that holds them. Many NBA teams use Ticketmaster, and others use AXS or SeatGeek. After you accept our offer, we'll give you the details to enter in the transfer screen.",
      },
      {
        question: "Does a player's injury change my offer?",
        answer:
          "It can change the price of a new offer, because our offers follow the live market. An offer you've already received is valid for 24 hours.",
      },
      {
        question: "Can I sell NBA playoff tickets?",
        answer:
          "Yes. Wait until the matchup and date are set, then find the game above or search by team. Some games late in a series are only played if they're needed, so ask us on live chat before you submit tickets for one of those.",
      },
      {
        question: "Can I sell tickets for more than one NBA game?",
        answer:
          "Yes. Use the option for selling multiple tickets on the sell form and add each game. Every game gets its own price, because demand depends so much on the opponent.",
      },
      postponedFaq("NBA"),
      payoutFaq,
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
      "Sell your NHL hockey tickets to TicketCricket. Pick a game, get an instant cash offer and get paid via PayPal or Venmo. No waiting for a buyer.",
    heading: ["Sell Your NHL Tickets", "for Cash"],
    intro:
      "Not going to the game? Find it below and get an instant offer for your seats. We buy hockey tickets ourselves, so you never have to wait for a buyer.",
    offseason:
      "The NHL season is over for now, so there are no upcoming games to list. New games appear here once the schedule is out. You can still search for an event below.",
    guide: {
      heading: "Sell hockey tickets without the wait",
      lead: "In 2026-27 the NHL went from 82 games to 84, which gives every team 42 home dates.",
      body: "That's more hockey, and more nights that clash with everything else. If you can't use your seats, sell them to TicketCricket without setting up a listing. Pick the game, give us your section and row, and we'll reply with a cash offer. When you accept, you transfer the tickets online and we pay you via PayPal or Venmo.",
    },
    steps: {
      heading: "How to sell NHL tickets to us",
      items: [
        {
          title: "Find the game",
          text: "If it's coming up soon, it's in the list above. For later dates, search by team. You'll need a TicketCricket account to send us your tickets.",
        },
        {
          title: "Check your offer",
          text: "Share your section, row and how many tickets you have. We look at the live market for that game, and the offer is valid for 24 hours.",
        },
        {
          title: "Transfer before puck drop",
          text: "Your tickets are on Ticketmaster, AXS or SeatGeek, depending on the home team. Use the transfer option there with the details we give you.",
        },
        getPaidStep,
      ],
    },
    compare: {
      heading: "A hockey night you can't use: list it or sell it?",
      resale: [
        "Work out what a Tuesday night game is worth",
        "Share the market with every other seller in your section",
        "Keep lowering the price until puck drop",
        "Get nothing if it doesn't sell",
      ],
      us: ["We price your seats for you", "You know the amount before you transfer", ...payoutPoints],
      note: privacyNote,
    },
    timing: {
      heading: "Which NHL tickets sell for the most?",
      paragraphs: [
        "Rivalries come first. Games between Original Six teams (the Bruins, Blackhawks, Canadiens, Maple Leafs, Rangers and Red Wings) and games between neighbors bring out fans of both sides.",
        "How often a team visits counts too. Opponents from the other conference come once a season, while division opponents come twice. Weekend games usually do better than weeknights, and in the spring a tight playoff race can lift games that looked ordinary in October.",
      ],
      tip: {
        title: "Our advice",
        text: "A weeknight game against a team that's coming back later in the season is often the hardest to sell. If that's the one you're missing, ask for an offer early instead of in game week.",
      },
    },
    faqs: [
      {
        question: "Are NHL tickets on Ticketmaster or AXS?",
        answer:
          "It depends on the home team. Many use Ticketmaster, while some, such as the Vegas Golden Knights, use AXS. We accept transfers from both, and from other official ticket sites.",
      },
      {
        question: "Can I send you a screenshot or PDF of my NHL tickets?",
        answer:
          "We don't accept screenshots, scans or photos. Mobile tickets have to be transferred from the app that holds them. A PDF is fine only if it's the original file from the box office.",
      },
      {
        question: "Can I sell Stanley Cup Playoffs tickets?",
        answer:
          "Yes. Submit your tickets when your team's opponent and the game date are confirmed. Each playoff game is priced separately, because demand can change after every result in a series.",
      },
      {
        question: "Do you buy single hockey tickets, or only pairs?",
        answer:
          "Both. Enter the number of tickets you have when you submit them. If you want to keep one of your seats, submit only the ones you're selling.",
      },
      postponedFaq("NHL"),
      payoutFaq,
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
      "Sell your MLB baseball tickets for cash. Pick a game, get an instant offer and get paid via PayPal or Venmo. MLB Ballpark app tickets accepted.",
    heading: ["Sell Your MLB Tickets", "for Cash"],
    intro:
      "More baseball tickets than free evenings? Find your game and get an instant offer. We buy the tickets from you, so there's no listing to look after.",
    offseason:
      "It's the MLB off-season, so there are no upcoming games to list right now. Games appear here once the new season gets close. You can still search for an event below.",
    guide: {
      heading: "Sell MLB tickets for the games you'll miss",
      lead: "An MLB team is scheduled for 81 home games, usually with several in a row against the same opponent.",
      body: "That makes it easy to end up with a ticket for a Wednesday when you can't get away. You don't need to post it on a resale site and compete with the rest of the series. Tell us the game, your section and your row, and we'll send you a cash offer. Accept it, forward the tickets, and we pay you via PayPal or Venmo.",
    },
    steps: {
      heading: "How to sell baseball tickets to us",
      items: [
        {
          title: "Pick the date",
          text: "During the season, upcoming games are listed above. You can also search by team. Check the date, because a series has several games. You need a TicketCricket account to submit your tickets.",
        },
        {
          title: "Get a price for that game",
          text: "Give us the section, row and number of tickets. A Saturday and a Monday in the same series can be worth different amounts. Offers are valid for 24 hours.",
        },
        {
          title: "Forward the tickets",
          text: "In the MLB Ballpark app, open the game under Tickets, choose Forward Tickets and enter the details we give you. You can transfer from Ticketmaster and SeatGeek too.",
        },
        getPaidStep,
      ],
    },
    compare: {
      heading: "Selling one game out of 81",
      resale: [
        "Compete with sellers for every game in the series",
        "Wait to see what the weather does",
        "Drop the price when a weekday game doesn't move",
        "Keep the ticket if nobody wants it",
      ],
      us: ["An offer for the exact date you have", "No listing and no price to manage", ...payoutPoints],
      note: privacyNote,
    },
    timing: {
      heading: "When do MLB tickets sell best?",
      paragraphs: [
        "In baseball, the calendar does a lot of the work. Opening Day, summer weekends, rivalry series and giveaway days bring people in. A cold weekday in April, with school still on, is much harder to fill.",
        "By September it comes down to the standings. Games between teams in the race hold up well, while games between teams that are out of it are often among the cheapest of the year.",
      ],
      tip: {
        title: "Our advice",
        text: "There's nearly always another home game soon, so buyers can afford to wait and prices for ordinary games often slide. Get your offer while the game is still a week or two away.",
      },
    },
    faqs: [
      {
        question: "Can I sell tickets from the MLB Ballpark app?",
        answer:
          "Yes. Open the game in the app, choose Forward Tickets and enter the details we give you after you accept the offer. Some tickets can't be forwarded. If you don't see the option, ask us on live chat before you accept.",
      },
      {
        question: "What happens to my sale if the game is rained out?",
        answer:
          "If the game gets a new date, the sale stays active. If it's cancelled and not rescheduled, we'll ask for the payment back.",
      },
      {
        question: "Will the MLB lockout affect my 2027 tickets?",
        answer:
          "It could. MLB locked out its players in December 2026, and a long lockout may delay or shorten the 2027 season. If your game moves to a new date, the sale stays active. If it's cancelled and not rescheduled, we'll ask for the payment back.",
      },
      {
        question: "Why are there no MLB games in the list?",
        answer:
          "There are no games to show in the off-season. They appear here automatically once the new season gets close. Until then, you can search for a game or enter your event details by hand on the sell form.",
      },
      {
        question: "Can I sell more than one game from a series?",
        answer:
          "Yes. Choose the option for selling multiple tickets on the sell form and add each date. We price every game separately.",
      },
      payoutFaq,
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
      "Can't make the show? Sell your concert tickets for cash. Find your concert, get an instant offer and get paid via PayPal or Venmo. No listing needed.",
    heading: ["Sell Your Concert Tickets", "for Cash"],
    intro:
      "Holding tickets for a show you can't get to? Find your concert below and get an instant offer. We buy concert tickets straight from fans.",
    offseason:
      "There are no concerts to show right now. Search for your artist or event below.",
    guide: {
      heading: "Sell concert tickets you can't use",
      lead: "Concert tickets often go on sale months ahead, and a lot can change before the tour reaches your city.",
      body: "A friend drops out, a trip comes up, or you bought two nights and can only make one. You don't have to resell the tickets yourself. Find the show, tell us where your seats are, and we'll send you a cash offer. If you like it, transfer the tickets and we pay you via PayPal or Venmo.",
    },
    steps: {
      heading: "How selling concert tickets works",
      items: [
        {
          title: "Find your show",
          text: "Popular concerts are listed above, and you can search for any artist. Check the city and date, because big tours often play several nights. You need a TicketCricket account to submit your tickets.",
        },
        {
          title: "Get your offer",
          text: "Enter your section, row and number of tickets as they appear on your order. We check the live market for that night, and your offer is valid for 24 hours.",
        },
        {
          title: "Transfer the tickets",
          text: "Most concert tickets are on Ticketmaster or AXS. The event organizer decides when transfer opens, so check that you can see the Transfer button first.",
        },
        getPaidStep,
      ],
    },
    compare: {
      heading: "Why not resell your concert tickets yourself?",
      resale: [
        "Find out if and when the tour allows resale",
        "Watch other sellers undercut your price",
        "Lose out when extra dates are added",
        "Risk an unsold ticket on the night of the show",
      ],
      us: ["One cash offer for the night you have", "No seller profile and no listing", ...payoutPoints],
      note: privacyNote,
    },
    timing: {
      heading: "How concert ticket prices change",
      paragraphs: [
        "The artist and the city matter most. A sold-out show at the only stop in your area is usually worth more than one night of a long run at the same arena, and weekend dates tend to beat weeknights.",
        "Announcements move prices as well. When a tour adds another night, buyers suddenly have more seats to choose from, and prices for the first night can fall. The same thing can happen in the last few days, when more people decide they can't go.",
      ],
      tip: {
        title: "Our advice",
        text: "If you already know you can't go, don't wait for the tour news. Get an offer now, and check your order so you know when the transfer opens.",
      },
    },
    faqs: [
      {
        question: "My concert tickets don't have a Transfer button. Can I still sell them?",
        answer:
          "Often yes, but maybe not yet. The event organizer decides when transfer opens, and some tours wait until a few days before the show. Our offers are valid for 24 hours, so if the button is missing or greyed out, ask us on live chat before you accept one.",
      },
      {
        question: "My tickets are already listed on Ticketmaster. Can I sell them to you instead?",
        answer:
          "Yes, if they haven't sold. Remove the listing first, because Ticketmaster doesn't let you transfer tickets while they're listed for resale.",
      },
      {
        question: "Can I sell VIP package tickets?",
        answer:
          "Check the terms of your package first. On Ticketmaster, VIP extras, merchandise and fan club memberships can't be transferred, and some packages can't be transferred at all. If you're not sure, ask us on live chat before you submit.",
      },
      {
        question: "What if the concert is postponed or cancelled?",
        answer:
          "If the concert is rescheduled, the sale stays active. If it's cancelled and not rescheduled, we'll ask for the payment back.",
      },
      {
        question: "My concert isn't in the list. Can I still sell my tickets?",
        answer:
          "Yes. The list shows only the most popular concerts coming up soon. For any other show, search by artist name or enter your event details by hand on the sell form.",
      },
      payoutFaq,
    ],
  },
];

export const categoryBySlug = (slug: string) => categories.find((c) => c.slug === slug);
