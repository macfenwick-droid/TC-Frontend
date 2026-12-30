import { defineTeam, getPaidStep, payoutFaq, payoutPoints, postponedFaq, privacyNote, type Team } from "./shared";

export const nbaTeams: Team[] = [
  {
    slug: "new-york-knicks-tickets",
    league: "nba",
    teamSlug: "new-york-knicks",
    sameVenue: "new-york-rangers",
    fullName: "New York Knicks",
    parent: "nba-tickets",
    label: "Knicks",
    eyebrow: "New York Knicks",
    noun: "Knicks",
    listHeading: "Upcoming Knicks games",
    searchPlaceholder: "Search a later game, e.g. Knicks Lakers…",
    eventNoun: "games",
    title: "Sell Knicks Tickets for Cash – Instant Offers",
    metaDescription:
      "Can't make it to the Garden? Sell your New York Knicks tickets to TicketCricket. Pick your game, get an instant cash offer and get paid via PayPal or Venmo.",
    heading: ["Sell Your Knicks Tickets", "for Cash"],
    intro:
      "Got New York Knicks tickets you can't use? Pick your game below and get an instant offer. We buy them from you directly, so there's nothing to list.",
    offseason:
      "The Knicks have no games coming up right now. New games appear here once the schedule is out. You can still search for an event below.",
    guide: {
      heading: "The fastest way to sell Knicks tickets",
      lead: "A home game at Madison Square Garden is one of the toughest tickets in the NBA. That's good news if you're holding one you can't use.",
      body: "The Knicks raised a championship banner this season after winning the 2026 NBA title, their first in 53 years, and fans want to be in the building. You don't need to list your seats and watch the price until tip-off to benefit from that. Pick your game, tell us your section and row, and we'll send you a cash offer. Accept it, transfer the tickets, and we pay you via PayPal or Venmo.",
    },
    steps: {
      heading: "How selling your Knicks tickets works",
      items: [
        {
          title: "Find your game",
          text: "Pick it from the Knicks games above, home or away. For a later date, search by opponent. You need a TicketCricket account to submit your tickets.",
        },
        {
          title: "Get your offer",
          text: "Tell us your section, row and how many tickets you have. Offers are based on real-time market data for that exact game and are usually valid for 24 hours.",
        },
        {
          title: "Transfer from Ticketmaster",
          text: "Open the game in My Tickets, tap Transfer, choose your seats and enter the details we give you. Transferring is free on Ticketmaster.",
        },
        {
          title: "Get paid",
          text: "We pay via PayPal with no seller fees, or Venmo (3% surcharge). Live chat help is available 9 AM – 9 PM Pacific Time, every day.",
        },
      ],
    },
    compare: {
      heading: "Why not just list your Knicks tickets?",
      resale: [
        "Compete with other sellers in your section",
        "Keep changing your price until tip-off",
        "Risk an unsold seat on a quiet weeknight",
        "Wait for a buyer before you know what you'll get",
      ],
      us: [
        "One firm cash offer for your exact seats",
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
      heading: "What are my Knicks tickets worth?",
      paragraphs: [
        "It depends most on where the game is. Knicks home games usually sell for far more than their road games, so a seat at the Garden and a seat in Memphis are very different tickets, even in the same week.",
        "After that, it's the opponent and the day. Rivals such as the Celtics, 76ers and Nets, star visitors, and weekend or holiday games bring the most demand. A Tuesday night against a team near the bottom of the standings brings less. Your section and row matter too.",
      ],
      tip: {
        title: "Our advice",
        text: "The Knicks often play several home games close together, and that puts more seats on the market at once. If you know you'll miss one, get an offer early instead of waiting for game day.",
      },
    },
    bigGames: {
      heading: "Big Knicks home games still to come",
      intro: "Holding tickets for one of these? You don't have to wait until it's close. Search the game and get your offer now.",
      games: [
        { date: "2027-01-30", opponent: "Los Angeles Lakers", note: "NBA Rivals Week, Saturday night" },
        { date: "2027-02-13", opponent: "Golden State Warriors", note: "Saturday night" },
        { date: "2027-02-25", opponent: "Oklahoma City Thunder", note: "The last two NBA champions" },
        { date: "2027-02-27", opponent: "Philadelphia 76ers", note: "Division rival, Saturday night" },
        { date: "2027-03-14", opponent: "Boston Celtics", note: "Division rival, Sunday afternoon" },
        { date: "2027-04-04", opponent: "Boston Celtics", note: "Last Celtics visit of the regular season" },
      ],
    },
    faqs: [
      {
        question: "Can I sell Knicks tickets that are in my Ticketmaster account?",
        answer:
          "Yes. After you accept our offer, we'll tell you where to send them. In Ticketmaster, open your order in My Tickets, select Transfer, pick the seats and enter the details we gave you. We also accept tickets from other official ticket sites.",
      },
      {
        question: "I don't see a Transfer button on my tickets. What now?",
        answer:
          "Not every order can be transferred, and only the account holder can do it. Check that you're signed in to the account that bought the tickets, then ask us on live chat, 9 AM – 9 PM PT, before you accept an offer.",
      },
      {
        question: "Do you buy tickets for Knicks away games?",
        answer:
          "Yes. The list above includes home and away games. Use the Away filter to see road games, or search for the game by opponent.",
      },
      {
        question: "Can I sell tickets for more than one Knicks game?",
        answer:
          "Yes. The sell form has an option for selling multiple tickets, so you can enter details for more than one game. Each game is priced on its own, because demand changes a lot from one opponent to the next.",
      },
      {
        question: "How and when do I get paid?",
        answer:
          "We pay via PayPal (no seller fees) or Venmo (3% surcharge). You accept the offer, transfer the tickets, and we do our best to complete everything the same day. A team member helps you on live chat between 9 AM and 9 PM PT.",
      },
      {
        question: "What if my Knicks game is postponed?",
        answer:
          "If the game is rescheduled, the sale stays active. If it's cancelled and not rescheduled, we'll ask for the payment back.",
      },
    ],
  },
  defineTeam({
    league: "nba",
    teamSlug: "philadelphia-76ers",
    fullName: "Philadelphia 76ers",
    label: "76ers",
    searchPlaceholder: "Search a later game, e.g. 76ers Celtics…",
    metaDescription:
      "Can't make the Sixers game? Sell your Philadelphia 76ers tickets to TicketCricket, home or away. Get an instant cash offer, paid via PayPal or Venmo.",
    intro:
      "Sixers plans fell through? Pick your game below, home or away, and get an instant offer. We buy your 76ers tickets directly, so you never have to find a buyer.",
    guide: {
      heading: "Sell 76ers tickets without the wait",
      lead: "LeBron James's move to Philadelphia turned the 76ers into one of the most wanted tickets in the league, in every city they visit.",
      body: "That helps you if you're holding seats you can't use, whether they're for Xfinity Mobile Arena or a road game. Instead of posting them and checking your phone all week, choose your game, tell us where you're sitting, and we'll come back with a cash offer. If you like it, send us the tickets through Ticketmaster and we pay you via PayPal or Venmo.",
    },
    steps: {
      heading: "How to sell your 76ers tickets",
      items: [
        {
          title: "Choose the game",
          text: "Pick a 76ers game from the list above. Use Home for games in Philadelphia and Away for road games. You need a TicketCricket account to submit your tickets.",
        },
        {
          title: "See your offer",
          text: "Enter your section, row and number of seats. We check live market prices for that game and send an offer that's usually good for 24 hours.",
        },
        {
          title: "Transfer the seats",
          text: "Log in to 76ers Account Manager or Ticketmaster, open the event and choose Transfer tickets. Then enter the details we give you.",
        },
        getPaidStep,
      ],
    },
    compare: {
      heading: "Selling to us or listing your Sixers seats",
      resale: [
        "Your price depends on who's healthy that night",
        "You keep watching the listing after work",
        "No money until a buyer shows up",
        "Seats can still be there when the game starts",
      ],
      us: ["A set price before you hand over anything", "No listing to write or update", ...payoutPoints],
      note: privacyNote,
    },
    timing: {
      heading: "What are 76ers tickets worth this season?",
      paragraphs: [
        "The 76ers are unusual. For most teams, home games cost more. Before this season started, resale prices for 76ers road games were well above their home games, because fans in other cities want to see LeBron James in person. If you have a ticket for a Sixers away game, don't assume it's worth less.",
        "At home, the Celtics and Knicks are the big division games, and the Lakers' visit in March stands out. Midweek games against teams outside the playoff race are usually the cheapest.",
      ],
      tip: {
        title: "Our advice",
        text: "Star players sometimes sit out one half of a back-to-back, and prices fall as soon as that news is out. If you already know you can't go, don't wait for the injury report.",
      },
    },
    bigGames: {
      heading: "Big 76ers home games still to come",
      intro: "These are likely to be the busiest nights at Xfinity Mobile Arena. If you can't be there, search the game and get your offer early.",
      games: [
        { date: "2027-02-07", opponent: "Boston Celtics", note: "Division rival, Sunday night" },
        { date: "2027-02-11", opponent: "New York Knicks", note: "Division rival and defending champions" },
        { date: "2027-03-04", opponent: "Los Angeles Lakers", note: "LeBron James's former team" },
        { date: "2027-03-21", opponent: "San Antonio Spurs", note: "The Spurs' only visit, Sunday night" },
        { date: "2027-03-31", opponent: "Golden State Warriors", note: "The Warriors' only visit" },
        { date: "2027-04-11", opponent: "Charlotte Hornets", note: "Last home game of the regular season" },
      ],
    },
    faqs: [
      {
        question: "Where do I transfer my 76ers tickets from?",
        answer:
          "76ers tickets are on Ticketmaster. Season ticket members use 76ers Account Manager, which is also run by Ticketmaster. In both, open the event, choose Transfer, select your seats and enter the details we send you after you accept the offer.",
      },
      {
        question: "Do you buy tickets for 76ers road games?",
        answer:
          "Yes, and this season many of them are in high demand. Tap Away above the game list to see the next road games, or search by opponent for a later date.",
      },
      {
        question: "I sent the transfer to the wrong address. Can I undo it?",
        answer:
          "Yes, if nobody has claimed it yet. Open the transfer in your account and choose Cancel Transfer. The tickets come back to you and you can send them again.",
      },
      {
        question: "Can I sell tickets for several 76ers games at once?",
        answer:
          "Yes. Choose the option for selling multiple tickets on our sell form and add each game. Account Manager also lets you transfer tickets for more than one event in one go.",
      },
      payoutFaq,
      postponedFaq("76ers"),
    ],
  }),
  defineTeam({
    league: "nba",
    teamSlug: "los-angeles-lakers",
    fullName: "Los Angeles Lakers",
    label: "Lakers",
    searchPlaceholder: "Search a later game, e.g. Lakers Warriors…",
    metaDescription:
      "Sell your Los Angeles Lakers tickets to TicketCricket. Choose your game, get an instant cash offer and get paid via PayPal or Venmo. No listing needed.",
    intro:
      "Not going to the Lakers game after all? Choose it below and get an instant offer. We're the buyer, so you don't have to list your seats or wait for someone to want them.",
    guide: {
      heading: "A quicker way to sell Lakers tickets",
      lead: "Lakers seats are some of the most expensive in basketball. Leaving one empty is an expensive way to spend a night at home.",
      body: "One resale ranking before this season put the Lakers third in the whole NBA for ticket prices. If traffic, work or a change of plans keeps you away from Crypto.com Arena, you can turn those seats into cash in a few steps: pick the game, give us your section and row, and review our offer. Once you accept and transfer the tickets, we pay you via PayPal or Venmo.",
    },
    steps: {
      heading: "Selling your Lakers tickets, step by step",
      items: [
        {
          title: "Pick a Lakers game",
          text: "Choose from the upcoming games above or search for one later in the season. You need a TicketCricket account to submit your tickets.",
        },
        {
          title: "Tell us your seats",
          text: "Section, row and quantity are enough. Your offer follows the current market for that game, and you usually have 24 hours to accept it.",
        },
        {
          title: "Send the tickets",
          text: "Open the game in the Lakers app or Lakers Account Manager, select your seats and transfer them. It uses the same login as Ticketmaster.",
        },
        getPaidStep,
      ],
    },
    compare: {
      heading: "Why Lakers fans sell to us",
      resale: [
        "Plenty of other Lakers listings to compete with",
        "Late price cuts to get the seats sold",
        "Transfers close around tip-off, so late buyers are a risk",
        "You find out what you earn only after a sale",
      ],
      us: ["You know your price before you transfer", "One buyer, no back and forth", ...payoutPoints],
      note: privacyNote,
    },
    timing: {
      heading: "When is the best time to sell Lakers tickets?",
      paragraphs: [
        "Start with the opponent. Teams that visit Los Angeles only once a season, such as the Knicks, Celtics and 76ers, bring fans who may not get another chance. The Warriors are the big rival from up the coast, and Friday to Sunday games beat most weeknights.",
        "Then look at the calendar. The Lakers have a run of home games in the middle of March, and when several games fall in one week, buyers have more seats to choose from.",
      ],
      tip: {
        title: "Our advice",
        text: "Don't leave it until the drive home from work. The Lakers switch ticket transfers off around tip-off, and any transfer that isn't accepted by then goes back to your account. Aim to sell at least a day ahead.",
      },
    },
    bigGames: {
      heading: "Lakers home games to watch",
      intro: "The biggest names still on the Lakers' home schedule. You can get an offer for any of them today.",
      games: [
        { date: "2027-02-12", opponent: "Denver Nuggets", note: "Friday night" },
        { date: "2027-02-18", opponent: "Houston Rockets", note: "Thursday night" },
        { date: "2027-03-06", opponent: "Oklahoma City Thunder", note: "Saturday evening" },
        { date: "2027-03-11", opponent: "New York Knicks", note: "The defending champions' only visit" },
        { date: "2027-03-14", opponent: "Golden State Warriors", note: "Division rival, Sunday night" },
        { date: "2027-04-04", opponent: "San Antonio Spurs", note: "Sunday night" },
      ],
    },
    faqs: [
      {
        question: "My Lakers barcode isn't showing yet. Can I still sell?",
        answer:
          "Yes. The Lakers show barcodes only a few days before each game, but you don't need one to sell. You send us the ticket itself through the transfer option in your account.",
      },
      {
        question: "Can I send you a screenshot of my Lakers tickets?",
        answer:
          "No. Screenshots and printouts aren't valid for entry at Lakers games, so tickets have to be transferred from the Lakers app, Account Manager or the site you bought them on.",
      },
      {
        question: "I bought my Lakers tickets on AXS. Do you take those?",
        answer:
          "Yes. We accept tickets transferred from AXS as well as Ticketmaster and other official ticket sites. We'll tell you where to send them after you accept the offer.",
      },
      {
        question: "What about Lakers games at the Clippers?",
        answer:
          "Those are Clippers home games, played at Intuit Dome in Inglewood, and we buy tickets for them too. When one is coming up, you'll find it under Away in the list above.",
      },
      payoutFaq,
      postponedFaq("Lakers"),
    ],
  }),
  defineTeam({
    league: "nba",
    teamSlug: "golden-state-warriors",
    fullName: "Golden State Warriors",
    label: "Warriors",
    searchPlaceholder: "Search a later game, e.g. Warriors 76ers…",
    metaDescription:
      "Can't get to Chase Center? Sell your Golden State Warriors tickets to TicketCricket for an instant cash offer. Paid via PayPal or Venmo, no listing.",
    intro:
      "Too many Warriors games and not enough free nights? Select the one you can't make and get an instant offer. We buy the tickets ourselves, with no listing and no buyer to chase.",
    guide: {
      heading: "Turn Warriors tickets you can't use into cash",
      lead: "Getting across the Bay for a 7 PM tip-off on a work night isn't always realistic.",
      body: "Warriors tickets still rank among the most expensive in the NBA, so an empty seat at Chase Center is money left behind. Tell us which game you're missing and where your seats are. We'll look at what the market is doing for that game and send you a cash offer. Accept, transfer the tickets from your phone, and get paid via PayPal or Venmo.",
    },
    steps: {
      heading: "How it works for Warriors tickets",
      items: [
        {
          title: "Select your game",
          text: "Scroll the Warriors schedule above, or type an opponent into the filter. You need a TicketCricket account to submit your tickets.",
        },
        {
          title: "Review the offer",
          text: "Add your section, row and ticket count. The price we offer is based on real-time market data, and it's usually yours to accept for 24 hours.",
        },
        {
          title: "Transfer in the app",
          text: "In the Golden State app, connect your Ticketmaster account, open My Tickets, tap the game and transfer your seats to the details we provide.",
        },
        getPaidStep,
      ],
    },
    compare: {
      heading: "Listing Warriors seats takes work",
      resale: [
        "Set a price and guess if it's right",
        "Compete with sellers from the same homestand",
        "Check again before every game you can't attend",
        "Lose out if nobody buys by tip-off",
      ],
      us: ["We name the price, you say yes or no", "The same simple steps for every game you miss", ...payoutPoints],
      note: privacyNote,
    },
    timing: {
      heading: "How Warriors ticket prices move",
      paragraphs: [
        "The Warriors' home schedule comes in long stretches. From March 16 to March 25 they play six home games in ten days. That's a lot of tickets for the same fans, so quieter games in the middle of a stretch tend to be the hardest to sell.",
        "The Lakers and other star-heavy teams go the other way. So do teams from the East, which come to San Francisco only once a season.",
      ],
      tip: {
        title: "Our advice",
        text: "Look at your whole month, not just this week. If you have tickets for three games in a row and can only make one, sell the other two before the stretch begins.",
      },
    },
    bigGames: {
      heading: "Warriors games worth planning for",
      intro: "Popular dates later in the season at Chase Center. Search yours to see what we'd pay.",
      games: [
        { date: "2027-01-30", opponent: "San Antonio Spurs", note: "Saturday afternoon" },
        { date: "2027-02-25", opponent: "Dallas Mavericks", note: "Thursday night" },
        { date: "2027-03-07", opponent: "Houston Rockets", note: "Sunday night" },
        { date: "2027-03-24", opponent: "Philadelphia 76ers", note: "The 76ers' only visit" },
        { date: "2027-04-06", opponent: "Phoenix Suns", note: "Division rival" },
        { date: "2027-04-11", opponent: "Utah Jazz", note: "Last home game of the regular season" },
      ],
    },
    faqs: [
      {
        question: "Which app do I use to transfer Warriors tickets?",
        answer:
          "The Golden State app, connected to your Ticketmaster account. Tap My Tickets, open the game and choose transfer. You can also do it from your Ticketmaster account.",
      },
      {
        question: "Can I sell just some of the seats I have?",
        answer:
          "Yes. Tell us how many tickets you're selling when you submit them, and transfer only those seats. The rest stay in your account.",
      },
      {
        question: "I have tickets for a run of Warriors home games. Can I sell a few together?",
        answer:
          "Yes. Use the multiple tickets option on the sell form and enter each game. We price each one separately, so a big opponent isn't dragged down by a quiet weeknight.",
      },
      {
        question: "Do you also buy tickets for concerts at Chase Center?",
        answer:
          "Yes, we buy concert tickets too. Search for the event on our sell form, or see our concert tickets page.",
      },
      payoutFaq,
      postponedFaq("Warriors"),
    ],
  }),
  defineTeam({
    league: "nba",
    teamSlug: "boston-celtics",
    sameVenue: "boston-bruins",
    fullName: "Boston Celtics",
    label: "Celtics",
    searchPlaceholder: "Search a later game, e.g. Celtics Lakers…",
    metaDescription:
      "Sell your Boston Celtics tickets for cash. Pick a game at TD Garden or on the road, get an instant offer from TicketCricket and get paid via PayPal or Venmo.",
    intro:
      "Holding Celtics tickets for a night you can't make? Find the game below and get an instant offer. You sell straight to us, so there's no listing to manage.",
    guide: {
      heading: "Sell Celtics tickets straight to a buyer",
      lead: "No NBA team has won more championships than the Celtics, and TD Garden crowds show it.",
      body: "Demand is rarely the problem in Boston. The work is. Selling seats yourself means setting a price, answering to a marketplace and hoping the timing works. We make it simpler. Find your game, share your section and row, and get one cash offer from us. Say yes, transfer the tickets, and we'll pay you via PayPal or Venmo.",
    },
    steps: {
      heading: "Four steps to sell Celtics tickets",
      items: [
        {
          title: "Find your date",
          text: "The list above has the next 30 days of Celtics games. Search for anything later. You need a TicketCricket account to submit your tickets.",
        },
        {
          title: "Get a cash offer",
          text: "We price your exact section and row using live market data. You usually have 24 hours to decide.",
        },
        {
          title: "Transfer by email",
          text: "In the Celtics app, Celtics Account Manager or Ticketmaster, open the game, choose transfer, and enter the name and email we give you.",
        },
        getPaidStep,
      ],
    },
    compare: {
      heading: "The easier way to sell a Celtics game",
      resale: [
        "Work out a fair price on your own",
        "Hope a buyer likes your section",
        "Follow up if the buyer doesn't accept the transfer",
        "Start again for the next game you miss",
      ],
      us: ["A firm offer based on live prices", "We accept the transfer, so you're not chasing anyone", ...payoutPoints],
      note: privacyNote,
    },
    timing: {
      heading: "Which Celtics games sell for the most?",
      paragraphs: [
        "The Lakers come to Boston once a season, and that game is in a class of its own. After that come the Knicks and 76ers, both division rivals, and other teams with title hopes.",
        "Time of day matters in Boston too. Sunday afternoon games suit families and fans from out of town, while a cold Tuesday or Wednesday night against a lower-ranked team is much harder to fill.",
      ],
      tip: {
        title: "Our advice",
        text: "Celtics barcodes only appear about two days before the game, but you don't need one to get an offer from us. If you know you can't go, there's no reason to wait for it.",
      },
    },
    bigGames: {
      heading: "Celtics home games fans are waiting for",
      intro: "Have seats for one of these at TD Garden? Search the game and we'll make you an offer now.",
      games: [
        { date: "2027-02-02", opponent: "Los Angeles Lakers", note: "The Lakers' only visit" },
        { date: "2027-02-10", opponent: "Golden State Warriors", note: "The Warriors' only visit" },
        { date: "2027-03-07", opponent: "Philadelphia 76ers", note: "Division rival, Sunday afternoon" },
        { date: "2027-03-12", opponent: "Oklahoma City Thunder", note: "Friday night" },
        { date: "2027-03-24", opponent: "San Antonio Spurs", note: "Wednesday night" },
        { date: "2027-04-02", opponent: "Miami Heat", note: "Friday night" },
      ],
    },
    faqs: [
      {
        question: "Are my Celtics tickets in the Celtics app or in Ticketmaster?",
        answer:
          "It depends on how you got them. Tickets bought directly on Ticketmaster are in the Ticketmaster app. Season ticket member seats, and tickets transferred from a member, are only in the Celtics app or Celtics Account Manager. You can transfer them to us from either.",
      },
      {
        question: "Why can't I see a barcode on my Celtics ticket?",
        answer:
          "Celtics barcodes appear in the app 48 hours before tip-off. That doesn't stop you from selling. You can accept our offer and transfer the ticket before the barcode shows up.",
      },
      {
        question: "Can I sell Celtics tickets that a friend transferred to me?",
        answer:
          "Yes, once you've accepted them and they're in your own account. If they allow another transfer, you can send them on to us after you accept our offer.",
      },
      {
        question: "Do you buy Celtics away games?",
        answer:
          "Yes. Tap Away above the list to see the Celtics' next road games, then choose Sell Tickets on yours.",
      },
      payoutFaq,
      postponedFaq("Celtics"),
    ],
  }),
];
