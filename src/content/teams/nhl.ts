import { defineTeam, getPaidStep, payoutFaq, payoutPoints, postponedFaq, privacyNote, type Team } from "./shared";

export const nhlTeams: Team[] = [
  defineTeam({
    league: "nhl",
    teamSlug: "vegas-golden-knights",
    fullName: "Vegas Golden Knights",
    label: "Golden Knights",
    title: "Sell Golden Knights Tickets for Cash",
    searchPlaceholder: "Search a later game, e.g. Golden Knights Kings…",
    metaDescription:
      "Sell your Vegas Golden Knights tickets to TicketCricket. Pick a game at T-Mobile Arena or away, get an instant cash offer and get paid via PayPal or Venmo.",
    intro:
      "Vegas plans changed? Pick your Golden Knights game below and get an instant offer. We buy your tickets directly, whether you live in town or were flying in for the weekend.",
    guide: {
      heading: "Sell Golden Knights tickets from anywhere",
      lead: "A Golden Knights game is a home game for locals and a trip for everyone else. Both kinds of plans fall apart.",
      body: "The team reached the 2026 Stanley Cup Final, and T-Mobile Arena is one of hockey's favorite road trips for visiting fans. If you can't use your seats, you don't have to be in Las Vegas to sell them. Choose the game, tell us your section and row, and we'll send a cash offer. After you accept, you transfer the tickets online and we pay you via PayPal or Venmo.",
    },
    steps: {
      heading: "How to sell Golden Knights tickets",
      items: [
        {
          title: "Pick the game",
          text: "Find it in the list above, or filter by the visiting team. You need a TicketCricket account to submit your tickets.",
        },
        {
          title: "Get your price",
          text: "Give us your section, row and how many seats you have. We send an offer based on live market data, and you usually have 24 hours to accept.",
        },
        {
          title: "Transfer on AXS",
          text: "Golden Knights home tickets are on AXS. Sign in, press Transfer next to the game, pick your seats and enter the details we give you. AXS transfers here are free.",
        },
        getPaidStep,
      ],
    },
    compare: {
      heading: "Listing from out of town, or one quick sale",
      resale: [
        "Manage a listing while you're rebooking travel",
        "Hope another visitor wants the same night",
        "Lower the price as the weekend gets closer",
        "Tickets that don't sell are worth nothing after the game",
      ],
      us: ["One cash offer, wherever you are", "Done online in a few steps", ...payoutPoints],
      note: privacyNote,
    },
    timing: {
      heading: "What affects Golden Knights ticket prices?",
      paragraphs: [
        "In Las Vegas, the weekend counts almost as much as the opponent. Friday and Saturday games catch tourists as well as locals. A Tuesday game has to rely on people who are already in town.",
        "Opponents with big traveling fan bases, such as the Rangers and Red Wings, usually do well, and so do division games against the Kings and Oilers. Large events and conventions on the same dates can push demand either way.",
      ],
      tip: {
        title: "Our advice",
        text: "If you're cancelling a trip, sell the hockey tickets at the same time as you cancel the hotel. Visitors plan early, so there's usually more interest in a game that's still a few weeks away.",
      },
    },
    bigGames: {
      heading: "Big nights left at T-Mobile Arena",
      intro: "Golden Knights home games that should attract visitors as well as locals. Search yours to get an offer.",
      games: [
        { date: "2027-01-30", opponent: "Washington Capitals", note: "Saturday night" },
        { date: "2027-02-13", opponent: "Calgary Flames", note: "Division rival, Saturday night" },
        { date: "2027-02-15", opponent: "Detroit Red Wings", note: "Presidents' Day" },
        { date: "2027-03-13", opponent: "New York Rangers", note: "The Rangers' only visit, Saturday night" },
        { date: "2027-04-02", opponent: "Edmonton Oilers", note: "Division rival, Friday night" },
        { date: "2027-04-10", opponent: "Los Angeles Kings", note: "Last home game of the regular season" },
      ],
    },
    faqs: [
      {
        question: "Are Golden Knights tickets on AXS or Ticketmaster?",
        answer:
          "Home games at T-Mobile Arena are on AXS. You can transfer from your AXS account or through the Golden Knights app once you've linked it to AXS. For away games, it depends on the home team.",
      },
      {
        question: "Does it cost anything to transfer tickets on AXS?",
        answer:
          "No. T-Mobile Arena says there's no fee for transferring tickets and no limit on how often you can do it.",
      },
      {
        question: "I cancelled my trip to Las Vegas. Can I sell only the game tickets?",
        answer:
          "Yes. We only need the tickets, and everything happens online, so it doesn't matter where you live. Hotel and travel bookings are separate, and we don't buy those.",
      },
      {
        question: "Can I sell tickets to a Golden Knights road game?",
        answer:
          "Yes. Tap Away above the list to see their next road games. You'll transfer those tickets from whichever site the home team uses.",
      },
      payoutFaq,
      postponedFaq("Golden Knights"),
    ],
  }),
  defineTeam({
    league: "nhl",
    teamSlug: "new-york-rangers",
    sameVenue: "new-york-knicks",
    fullName: "New York Rangers",
    label: "Rangers",
    title: "Sell New York Rangers Tickets for Cash",
    heading: ["Sell Your New York Rangers Tickets", "for Cash"],
    searchPlaceholder: "Search a later game, e.g. Rangers Islanders…",
    metaDescription:
      "Can't use your New York Rangers tickets? Sell them to TicketCricket. Choose your game, get an instant cash offer and get paid via PayPal or Venmo.",
    intro:
      "Stuck at the office on a Rangers night? Choose your game below and get an instant offer. We buy hockey tickets directly from fans, so you won't need to post a listing.",
    guide: {
      heading: "Sell Rangers tickets before puck drop",
      lead: "The Rangers have played in New York for a century, and a seat for hockey at the Garden still finds plenty of takers.",
      body: "That doesn't make selling one fun. You have to pick a price, keep an eye on it and hope someone commits before the train ride home. Sell to us instead: tell us the game, your section and your row, and we'll reply with a cash offer. If it works for you, transfer the tickets through your Madison Square Garden account and get paid via PayPal or Venmo.",
    },
    steps: {
      heading: "Selling Rangers tickets in four steps",
      items: [
        {
          title: "Choose your game",
          text: "Pick a Rangers game above. If yours is more than 30 days away, use the search box under the list. You need a TicketCricket account to submit your tickets.",
        },
        {
          title: "Check the offer",
          text: "Send us your section, row and ticket count. You'll get an offer built on current market prices, usually open for 24 hours.",
        },
        {
          title: "Transfer from the MSG app",
          text: "In the Madison Square Garden app, open the Tickets tab, go to Manage Tickets, choose the game and press Transfer. Select the seats and use the details we send.",
        },
        getPaidStep,
      ],
    },
    compare: {
      heading: "Skip the listing for your Rangers seats",
      resale: [
        "Two or three home games a week can mean lots of listings",
        "Weeknight buyers often wait for last-minute drops",
        "You answer for the transfer when a stranger buys",
        "Unsold at puck drop means nothing back",
      ],
      us: ["An offer for the seats you actually have", "Sold in one go, not over several days", ...payoutPoints],
      note: privacyNote,
    },
    timing: {
      heading: "Which Rangers games are worth more?",
      paragraphs: [
        "Local rivalries come first. When the Islanders or Devils visit, both sets of fans can reach the Garden by train, and that shows in the demand. Original Six opponents such as the Bruins and Maple Leafs are close behind.",
        "A midweek game against a team from the West with few fans in New York is the other end of the scale. Lower bowl seats hold up better than the upper levels on those nights.",
      ],
      tip: {
        title: "Our advice",
        text: "The Rangers share the Garden with the Knicks, concerts and other events, so home games can bunch up around busy weeks. If you have two in the same week, get an offer for the less popular one first.",
      },
    },
    bigGames: {
      heading: "Rangers home games to look out for",
      intro: "Rivalry nights and weekend games later in the season. Search the one you have and see your offer.",
      games: [
        { date: "2027-02-12", opponent: "New York Islanders", note: "Local rival, Friday night" },
        { date: "2027-03-03", opponent: "Boston Bruins", note: "Original Six matchup" },
        { date: "2027-03-07", opponent: "Vegas Golden Knights", note: "Vegas's only visit, Sunday night" },
        { date: "2027-03-18", opponent: "Toronto Maple Leafs", note: "Original Six matchup" },
        { date: "2027-03-20", opponent: "Pittsburgh Penguins", note: "Division rival, Saturday night" },
        { date: "2027-04-10", opponent: "Toronto Maple Leafs", note: "Last home game of the regular season" },
      ],
    },
    faqs: [
      {
        question: "Can I sell Rangers Pass tickets?",
        answer:
          "No. The Rangers' terms say Rangers Pass tickets can't be resold, so please don't submit them. Regular single-game tickets that can be transferred are fine.",
      },
      {
        question: "Where do I find the transfer option for Rangers tickets?",
        answer:
          "In the Madison Square Garden app, under Tickets and then Manage Tickets. If you bought on Ticketmaster, you can link that account to your MSG account and see all your tickets together.",
      },
      {
        question: "What happens if I transfer to the wrong person?",
        answer:
          "You can take the tickets back as long as the other person hasn't accepted them. Once they're accepted, only that person can send them back, so check the details we give you before you press send.",
      },
      {
        question: "I have Rangers and Knicks tickets. Can I sell both?",
        answer:
          "Yes. Submit them with the multiple tickets option on our sell form. Each game gets its own offer.",
      },
      payoutFaq,
      postponedFaq("Rangers"),
    ],
  }),
  defineTeam({
    league: "nhl",
    teamSlug: "chicago-blackhawks",
    fullName: "Chicago Blackhawks",
    label: "Blackhawks",
    searchPlaceholder: "Search a later game, e.g. Blackhawks Blues…",
    metaDescription:
      "Sell your Chicago Blackhawks tickets for cash. Pick your United Center game, get an instant offer from TicketCricket and get paid via PayPal or Venmo.",
    intro:
      "Can't make it to the United Center? Tell us which Blackhawks game you're missing and get an instant offer. We buy the tickets from you, so an unsold listing isn't your problem.",
    guide: {
      heading: "Get cash for Blackhawks tickets you won't use",
      lead: "Chicago loves its hockey team, but not every game on the calendar sells itself.",
      body: "The Blackhawks are celebrating 100 years since their first NHL game, and Connor Bedard gives fans a reason to come out. Still, a cold weeknight can be hard to fill if you're trying to sell on your own. With us, you find the game, enter your seats and get a cash offer for them. Accept it, transfer through your Blackhawks or Ticketmaster account, and we pay you via PayPal or Venmo.",
    },
    steps: {
      heading: "How Blackhawks fans sell to us",
      items: [
        {
          title: "Find the game",
          text: "Use the list above and tap Home for games at the United Center. You need a TicketCricket account to submit your tickets.",
        },
        {
          title: "Enter your seats",
          text: "Let us know the section, row and quantity. We compare them with what similar seats are going for and make an offer that usually lasts 24 hours.",
        },
        {
          title: "Transfer your tickets",
          text: "Open the game in the Blackhawks app or Ticketmaster and tap Transfer. Select the seats, then enter the email or phone number we give you.",
        },
        getPaidStep,
      ],
    },
    compare: {
      heading: "What you avoid by selling to us",
      resale: [
        "Quiet games can sit unsold for weeks",
        "Cutting the price again and again to get noticed",
        "Watching cheaper seats sell before yours",
        "Ending up with empty seats and no money",
      ],
      us: ["A cash offer for quiet games too, not only the big ones", "No price cuts to think about", ...payoutPoints],
      note: privacyNote,
    },
    timing: {
      heading: "How much are Blackhawks tickets worth?",
      paragraphs: [
        "The opponent makes a big difference here. Division rivals such as the Blues, Wild and Predators are a short trip from Chicago and bring their own fans. The Red Wings, a rival since the 1920s, are always popular when they're in town.",
        "Weekend games do better than weeknights, and afternoon starts attract families. Late in the season, demand also depends on whether the playoffs are still possible.",
      ],
      tip: {
        title: "Our advice",
        text: "For a midweek game against a team without many fans in Chicago, time is not on your side. Those prices tend to slide as the date gets closer, so ask for an offer as soon as you know you're not going.",
      },
    },
    bigGames: {
      heading: "Blackhawks home games still ahead",
      intro: "Rivals, weekend dates and the home finale. If you have seats, you can get an offer for them now.",
      games: [
        { date: "2027-02-17", opponent: "St. Louis Blues", note: "Division rival" },
        { date: "2027-02-20", opponent: "Minnesota Wild", note: "Division rival, Saturday afternoon" },
        { date: "2027-02-28", opponent: "Colorado Avalanche", note: "Division rival, Sunday evening" },
        { date: "2027-03-01", opponent: "Edmonton Oilers", note: "Monday night" },
        { date: "2027-03-26", opponent: "Nashville Predators", note: "Division rival, Friday night" },
        { date: "2027-04-10", opponent: "Seattle Kraken", note: "Last home game of the regular season" },
      ],
    },
    faqs: [
      {
        question: "Where are my Blackhawks tickets?",
        answer:
          "Ticketmaster is the Blackhawks' official ticketing partner. You'll find your tickets in the Ticketmaster app, or in the Blackhawks app after you link your Ticketmaster or Blackhawks Account Manager login.",
      },
      {
        question: "The tickets are in a friend's account. Can I sell them?",
        answer:
          "Only the account holder can transfer tickets. Ask your friend to transfer them to you first, or to sell them to us from their own account.",
      },
      {
        question: "Do you accept printed Blackhawks tickets?",
        answer:
          "The Blackhawks only accept mobile tickets at the United Center, so printouts and screenshots won't work. Please transfer the mobile tickets instead.",
      },
      {
        question: "Can I sell only one of my two seats?",
        answer:
          "Yes. Submit one ticket and transfer only that seat after you accept the offer. The other one stays in your account.",
      },
      payoutFaq,
      postponedFaq("Blackhawks"),
    ],
  }),
  defineTeam({
    league: "nhl",
    teamSlug: "boston-bruins",
    sameVenue: "boston-celtics",
    fullName: "Boston Bruins",
    label: "Bruins",
    searchPlaceholder: "Search a later game, e.g. Bruins Canadiens…",
    metaDescription:
      "Sell your Boston Bruins tickets to TicketCricket. Pick your game, get an instant cash offer for your TD Garden seats and get paid via PayPal or Venmo.",
    intro:
      "Bruins game you can't get to? Select it below and we'll give you an instant offer. You deal with one buyer, TicketCricket, from start to finish.",
    guide: {
      heading: "The simple way to sell Bruins tickets",
      lead: "Bruins fans fill TD Garden for rivalry nights and Saturday matinees alike, but life doesn't always follow the schedule.",
      body: "When something comes up, you can sell your seats without learning how a resale marketplace works. Choose the game, give us your section and row, and wait for one clear cash offer. There's no seller profile and no price to set. If you accept, transfer the tickets through Ticketmaster and we'll pay you via PayPal or Venmo.",
    },
    steps: {
      heading: "Your Bruins tickets, sold in four steps",
      items: [
        {
          title: "Pick your matchup",
          text: "Browse the Bruins games above or filter by opponent. You need a TicketCricket account to submit your tickets.",
        },
        {
          title: "Receive an offer",
          text: "Fill in your section, row and number of tickets. Our offer reflects what that game is worth right now and usually stays open for 24 hours.",
        },
        {
          title: "Send your tickets",
          text: "Log in to the Bruins + TD Garden app, Account Manager or Ticketmaster, open the game and transfer your seats to the name and email we provide.",
        },
        getPaidStep,
      ],
    },
    compare: {
      heading: "Resale site or TicketCricket?",
      resale: [
        "Create a listing for every game you skip",
        "Compare your seats with dozens of others",
        "Change plans and you have to take it down in time",
        "Wait to be paid by the marketplace",
      ],
      us: ["Decide once, then you're done", "A clear offer with no marketplace to learn", ...payoutPoints],
      note: privacyNote,
    },
    timing: {
      heading: "When do Bruins tickets sell best?",
      paragraphs: [
        "Nothing gets Boston going like a visit from Montreal. The Canadiens and Maple Leafs are the classic Original Six rivals, both are in the Bruins' division, and their fans travel.",
        "The Bruins also play a number of Saturday afternoon games. Those are popular with families and people coming in from around New England. Monday and Tuesday nights usually need a strong opponent to do as well.",
      ],
      tip: {
        title: "Our advice",
        text: "For a rivalry game, you have time on your side. For an ordinary weeknight, don't hold out for a better number. Get an offer while the game is still a week or two away.",
      },
    },
    bigGames: {
      heading: "Bruins rivalry games and matinees ahead",
      intro: "Later dates at TD Garden that fans will be looking for. Search your game to get an offer.",
      games: [
        { date: "2027-01-30", opponent: "Toronto Maple Leafs", note: "Original Six rival, Saturday night" },
        { date: "2027-02-27", opponent: "Detroit Red Wings", note: "Original Six rival, Saturday matinee" },
        { date: "2027-03-06", opponent: "Pittsburgh Penguins", note: "Saturday matinee" },
        { date: "2027-03-23", opponent: "Buffalo Sabres", note: "Division rival" },
        { date: "2027-03-30", opponent: "Montreal Canadiens", note: "Original Six rival" },
        { date: "2027-04-03", opponent: "Tampa Bay Lightning", note: "Last home game of the regular season" },
      ],
    },
    faqs: [
      {
        question: "How do I transfer Bruins tickets?",
        answer:
          "Open the Bruins + TD Garden app, Account Manager or Ticketmaster, choose the game, select your seats and enter the name and email we give you. The login is your Ticketmaster account.",
      },
      {
        question: "Can I just send you a picture of the barcode?",
        answer:
          "No. Bruins tickets use a barcode that refreshes every 15 seconds, so a photo or screenshot can't be scanned. The ticket has to be transferred.",
      },
      {
        question: "I have Bruins and Celtics tickets at TD Garden. Is it the same process?",
        answer:
          "Yes, on our side it's the same: pick the game, get an offer, transfer the seats. The tickets can be in different apps, so check the Bruins + TD Garden app for hockey and the Celtics app for basketball.",
      },
      {
        question: "Do you buy tickets for Bruins games in other cities?",
        answer:
          "Yes. Tap Away above the list for the next road games. Trips to Montreal, Toronto or New York are included.",
      },
      payoutFaq,
      postponedFaq("Bruins"),
    ],
  }),
  defineTeam({
    league: "nhl",
    teamSlug: "detroit-red-wings",
    fullName: "Detroit Red Wings",
    label: "Red Wings",
    searchPlaceholder: "Search a later game, e.g. Red Wings Maple Leafs…",
    metaDescription:
      "Sell your Detroit Red Wings tickets to TicketCricket. Choose a game at Little Caesars Arena or away, get an instant cash offer, paid via PayPal or Venmo.",
    intro:
      "Extra Red Wings tickets? Choose the game below and get an instant offer. We buy them from you outright, so you don't have to find another fan to take your seats.",
    guide: {
      heading: "Sell Red Wings tickets in Hockeytown and beyond",
      lead: "This is the Red Wings' centennial season, and some nights at Little Caesars Arena are far bigger than others.",
      body: "An Original Six game can cost many times what an ordinary weeknight does. That makes it hard to know what to ask for your seats. We do that part for you. Choose the game, tell us your section and row, and we'll send you a cash offer based on the current market. Accept it, transfer your tickets, and we pay you via PayPal or Venmo.",
    },
    steps: {
      heading: "How to sell your Red Wings tickets",
      items: [
        {
          title: "Choose a game",
          text: "Select a Red Wings game from the list, at home or on the road. You need a TicketCricket account to submit your tickets.",
        },
        {
          title: "Get an offer",
          text: "Add your section, row and how many tickets you're selling. The offer is based on live market data and is usually valid for 24 hours.",
        },
        {
          title: "Transfer the tickets",
          text: "In the Ticketmaster or 313 Presents app, select your tickets, tap Transfer Tickets and enter the details we send you. You can't transfer from Apple or Google Wallet.",
        },
        getPaidStep,
      ],
    },
    compare: {
      heading: "Why let us price your Red Wings seats",
      resale: [
        "Prices vary widely from one game to the next",
        "Ask too much and nobody buys",
        "Ask too little and you lose out",
        "Low-demand games may not sell at all",
      ],
      us: ["We work out the market price for you", "The same process for big and small games", ...payoutPoints],
      note: privacyNote,
    },
    timing: {
      heading: "Red Wings ticket prices: what to expect",
      paragraphs: [
        "Look for the words Original Six. Games against the Canadiens, Maple Leafs, Bruins, Blackhawks and Rangers are the ones fans plan around, and their resale prices are often the highest of the season.",
        "Outside those, weekends beat weeknights, and theme nights and giveaways can help a quieter game. The team's form matters as well, because interest grows quickly when a playoff place is within reach.",
      ],
      tip: {
        title: "Our advice",
        text: "If you're choosing which of your games to give up, compare offers first. One Original Six ticket can bring in more than several ordinary games, so selling that one may cover the rest of your season's nights out.",
      },
    },
    bigGames: {
      heading: "Red Wings home games fans will want",
      intro: "Original Six nights and weekend dates still to come at Little Caesars Arena. Search yours for an offer.",
      games: [
        { date: "2027-01-29", opponent: "Florida Panthers", note: "Division rival, Friday night" },
        { date: "2027-02-18", opponent: "Montreal Canadiens", note: "Original Six matchup" },
        { date: "2027-03-06", opponent: "Dallas Stars", note: "Saturday night" },
        { date: "2027-03-20", opponent: "Montreal Canadiens", note: "Original Six, Saturday afternoon" },
        { date: "2027-04-02", opponent: "Carolina Hurricanes", note: "The Stanley Cup champions, Friday night" },
        { date: "2027-04-09", opponent: "Pittsburgh Penguins", note: "Last home game of the regular season" },
      ],
    },
    faqs: [
      {
        question: "Why aren't my Red Wings tickets in the Ticketmaster app?",
        answer:
          "Season tickets, group tickets and tickets bought at the box office are only in the 313 Presents app or your account on 313Presents.com. Tickets bought on Ticketmaster.com are in the Ticketmaster app.",
      },
      {
        question: "My ticket is in Apple Wallet. Can I transfer it from there?",
        answer:
          "No. Go back to the Ticketmaster app, the 313 Presents app or 313Presents.com and transfer it from there. Once we've accepted it, the copy in your wallet stops working.",
      },
      {
        question: "How late can I sell tickets for a Red Wings game?",
        answer:
          "Red Wings tickets can be transferred until they're scanned at the gate, but our team needs time to complete the sale. Try to submit them at least a day before the game. On game day, ask us on live chat first.",
      },
      {
        question: "Do you buy tickets for Red Wings road games?",
        answer:
          "Yes. Use the Away filter above the list, or search by opponent for later dates.",
      },
      payoutFaq,
      postponedFaq("Red Wings"),
    ],
  }),
];
