import type { BlogPost } from "@/lib/types";

/**
 * Batch 4 of SEO articles - VTubing, monetization, community and seasonal
 * searches. Same rules as the other batches: answer the query in the opening
 * paragraph, use concrete specifics, interlink tools + shop.
 */

const SHOP = "/shop";
const ETSY = "https://cozyjsstudio.etsy.com";
const TOOLS = "/free-tools";
const RESIZER = "/free-tools/emote-resizer";
const PREVIEWER = "/free-tools/emote-previewer";
const PALETTE = "/free-tools/palette-generator";
const BRIEF = "/free-tools/overlay-brief";
const BITRATE = "/free-tools/bitrate-calculator";
const CUSTOM = "/custom";
const FREEPACK = "/free-pack";

const IMG_CAT =
  "https://i.etsystatic.com/61635066/r/il/316113/7805031188/il_fullxfull.7805031188_mn58.jpg";
const IMG_ROOM =
  "https://i.etsystatic.com/61635066/r/il/530e06/8066184471/il_fullxfull.8066184471_7k0e.jpg";
const IMG_WITCHY =
  "https://i.etsystatic.com/61635066/r/il/9008fb/8204512208/il_fullxfull.8204512208_8fbm.jpg";
const IMG_WOLF =
  "https://i.etsystatic.com/61635066/r/il/a6b6d6/7535689210/il_fullxfull.7535689210_jqdo.jpg";

const shopCta = (heading: string, text: string) => ({
  heading,
  text,
  href: SHOP,
  label: "Browse the packs",
});

const toolCta = (heading: string, text: string, href: string, label: string) => ({
  heading,
  text,
  href,
  label,
});

const baseResources = [
  { label: "Browse all overlay packs", href: SHOP },
  { label: "Free streamer tools", href: TOOLS },
  { label: "Grab the free Cozy Starter Pack", href: FREEPACK },
];

export const EXTRA_POSTS_4: BlogPost[] = [
  {
    slug: "pngtuber-vs-vtuber-difference",
    title: "PNGTuber vs VTuber: The Difference (and Which to Start With)",
    excerpt:
      "One costs nothing and takes an afternoon; the other needs a rig and tracking. Here's how to choose.",
    date: "Aug 21, 2026",
    isoDate: "2026-08-21",
    readingTime: "5 min read",
    tag: "VTuber",
    keywords: ["pngtuber vs vtuber", "what is a pngtuber", "start vtubing", "pngtuber setup"],
    heroImage: IMG_CAT,
    body: [],
    cta: shopCta("Give your avatar a room", "Cozy animated scenes that frame a PNGTuber or VTuber instead of leaving them floating."),
    resources: baseResources,
  },
  {
    slug: "vtuber-overlay-setup-guide",
    title: "VTuber Overlay Setup: Framing a Model Without Covering It",
    excerpt:
      "VTuber layouts have one rule most packs get wrong. Here's how to build a scene around a model.",
    date: "Aug 23, 2026",
    isoDate: "2026-08-23",
    readingTime: "5 min read",
    tag: "VTuber",
    keywords: ["vtuber overlay setup", "vtuber scene obs", "vtuber stream layout", "vtuber background"],
    heroImage: IMG_ROOM,
    body: [],
    cta: shopCta("Scenes built for models", "Open cozy environments with room to move - ideal for VTuber and PNGTuber setups."),
    resources: baseResources,
  },
  {
    slug: "how-much-money-do-small-streamers-make",
    title: "How Much Do Small Streamers Actually Make?",
    excerpt:
      "Honest numbers for affiliate-level channels, where the money really comes from, and what to build first.",
    date: "Aug 25, 2026",
    isoDate: "2026-08-25",
    readingTime: "6 min read",
    tag: "Growth",
    keywords: ["how much do small streamers make", "twitch affiliate earnings", "streaming income", "twitch sub payout"],
    heroImage: IMG_CAT,
    body: [],
    cta: shopCta("Look established on any budget", "Complete cozy overlay sets, instant download - the cheapest upgrade that viewers actually notice."),
    resources: baseResources,
  },
  {
    slug: "how-to-set-up-donations-on-twitch",
    title: "How to Set Up Donations on Twitch (Beyond Bits)",
    excerpt:
      "Bits are convenient but Twitch takes a cut. Here's how to add direct tipping and where to put the link.",
    date: "Aug 27, 2026",
    isoDate: "2026-08-27",
    readingTime: "5 min read",
    tag: "Growth",
    keywords: ["twitch donations setup", "streamlabs donation", "ko-fi twitch", "how to accept tips streaming"],
    heroImage: IMG_ROOM,
    body: [
      { paragraphs: ["Direct tipping through Ko-fi, StreamElements or Streamlabs keeps more of each donation than bits do, and works whether or not you're an affiliate. Set one up, then make the link impossible to miss."] },
      { heading: "Pick one platform", paragraphs: ["Ko-fi is the simplest and takes no cut on one-off tips with a free account. StreamElements and Streamlabs integrate alerts more tightly. Choose one - multiple tip jars confuse people."] },
      { heading: "Connect the alert", paragraphs: ["Link the donation service to your alert box so tips trigger on-screen. A tip that nobody acknowledges is a tip nobody repeats."] },
      { heading: "Put the link in three places", paragraphs: ["A Support panel on your channel page, a chat command like !tip, and your Ending screen. Most people who want to support you are looking for the link, not being persuaded."] },
      { heading: "Say thanks properly", paragraphs: ["Read the name out, react to it, and let the animated alert do its job. Themed alerts that match your overlay make the moment feel like part of your channel rather than a generic popup - every [pack](" + SHOP + ") includes donation alerts."] },
    ],
    cta: shopCta("Alerts worth donating for", "Animated donation, sub, follow and gift alerts in one cozy style."),
    resources: baseResources,
  },
  {
    slug: "twitch-chat-commands-for-beginners",
    title: "Twitch Chat Commands Every New Streamer Should Set Up",
    excerpt:
      "A dozen commands that answer the questions you'd otherwise retype every stream.",
    date: "Aug 29, 2026",
    isoDate: "2026-08-29",
    readingTime: "5 min read",
    tag: "Growth",
    keywords: ["twitch chat commands", "nightbot commands", "streamer commands list", "twitch bot setup"],
    heroImage: IMG_CAT,
    body: [],
    cta: shopCta("Panels for everything chat asks", "About, schedule, socials and rules panels in one matching style."),
    resources: baseResources,
  },
  {
    slug: "how-to-clip-and-share-stream-highlights",
    title: "How to Clip and Share Stream Highlights (Without Spending Hours)",
    excerpt:
      "Clips are the cheapest growth channel you have. Here's a workflow that takes minutes, not evenings.",
    date: "Aug 31, 2026",
    isoDate: "2026-08-31",
    readingTime: "5 min read",
    tag: "Growth",
    keywords: ["twitch clips", "stream highlights tiktok", "how to clip on twitch", "repurpose stream content"],
    heroImage: IMG_WOLF,
    body: [
      { paragraphs: ["Clips are how people discover you when you're not live. The workflow that survives contact with reality: let chat clip, batch-review weekly, post the best two or three vertically."] },
      { heading: "Let chat do the finding", paragraphs: ["Tell viewers to hit the clip button - they catch moments you miss because you're playing. Your clips page becomes a shortlist someone else curated."] },
      { heading: "Batch it once a week", paragraphs: ["Set aside twenty minutes rather than editing after every stream. Download the two or three best, crop to 9:16, add captions, post."] },
      { heading: "Captions are non-negotiable", paragraphs: ["Most short-form is watched muted. No captions, no context, no watch time."] },
      { heading: "Make clips look like your channel", paragraphs: ["When your overlay is visible in the clip, viewers who find you on TikTok recognise the same look when they land on Twitch. That consistency is quietly doing recruitment work - one reason a distinctive [themed pack](" + SHOP + ") beats a generic one."] },
    ],
    cta: shopCta("A look people recognise", "Distinctive cozy themes that carry from your clips back to your channel."),
    resources: baseResources,
  },
  {
    slug: "christmas-stream-setup-ideas",
    title: "Christmas Stream Setup Ideas (Overlay, Alerts and Chat)",
    excerpt:
      "Seasonal streams get a discovery bump. Here's how to decorate without rebuilding your whole channel.",
    date: "Sep 2, 2026",
    isoDate: "2026-09-02",
    readingTime: "5 min read",
    tag: "Seasonal",
    keywords: ["christmas stream overlay", "holiday twitch setup", "winter stream theme", "festive stream ideas"],
    heroImage: IMG_ROOM,
    body: [
      { paragraphs: ["In December people look for festive streams. You don't need a full rebrand; swapping three things reads as fully decorated."] },
      { heading: "The three things worth swapping", paragraphs: ["Your Starting Soon screen, your alerts, and your panels' header images. That's what viewers actually see, and it's an hour of work at most."] },
      { heading: "Add a seasonal channel-point reward", paragraphs: ["Something like 'pick the next festive drink' or 'add an ornament to the tree' gives regulars a reason to engage with the theme."] },
      { heading: "Keep your identity underneath", paragraphs: ["Add snow and warm lights to your existing palette instead of replacing it with red and green. People should still recognise your channel."] },
      { heading: "Plan the un-decorating", paragraphs: ["Keep your normal files in a separate folder so switching back in January takes two minutes. Seasonal packs live in the [seasonal category](/collections/seasonal/)."] },
    ],
    cta: shopCta("Deck the stream", "Christmas and winter overlay packs - screens, alerts and panels, instant download."),
    resources: baseResources,
  },
  {
    slug: "halloween-stream-setup-checklist",
    title: "Halloween Stream Setup: A One-Evening Checklist",
    excerpt:
      "Spooky season is the biggest theme month for small channels. Here's the fast version.",
    date: "Sep 4, 2026",
    isoDate: "2026-09-04",
    readingTime: "5 min read",
    tag: "Seasonal",
    keywords: ["halloween stream overlay", "spooky twitch setup", "halloween stream ideas", "gothic overlay"],
    heroImage: IMG_WITCHY,
    body: [
      { paragraphs: ["October is when cozy channels get to be witchy, and the audience is actively looking for it. An evening's work covers the whole thing."] },
      { heading: "Swap the screens first", paragraphs: ["Starting Soon, BRB and Offline carry the theme. Candlelit rooms, ravens, pumpkins and potion shelves all read instantly as spooky without going full horror."] },
      { heading: "Spooky doesn't have to mean scary", paragraphs: ["Cozy-gothic - a black cat on a spellbook, drifting embers, purple candlelight - keeps the warmth of your channel while fitting the season. That's the whole [witchy category](/collections/witchy-gothic-overlays/)."] },
      { heading: "Themed badges are the easy win", paragraphs: ["Seasonal sub badges and channel-point icons make regulars notice you bothered. Bats, potions, ghosts in jars - small, cheap, memorable."] },
      { heading: "Plan one event stream", paragraphs: ["A horror game night, a costume reveal, or a spooky art stream gives the decoration a reason to exist and something to promote."] },
    ],
    cta: shopCta("Spooky season, sorted", "Halloween and witchy packs plus themed badge sets - instant download."),
    resources: baseResources,
  },
  {
    slug: "how-to-get-a-custom-overlay-made",
    title: "How to Commission a Custom Stream Overlay (What to Send the Designer)",
    excerpt:
      "Good commissions come from good briefs. Here's exactly what to include so you get what you pictured.",
    date: "Sep 6, 2026",
    isoDate: "2026-09-06",
    readingTime: "6 min read",
    tag: "Guide",
    keywords: ["custom stream overlay", "commission overlay artist", "overlay commission brief", "custom twitch overlay"],
    heroImage: IMG_WITCHY,
    body: [
      { paragraphs: ["Most disappointing commissions trace back to a vague brief. A designer can't read your mind - but give them these six things and you'll usually get something close on the first pass."] },
      { heading: "1. Your channel, in two lines", paragraphs: ["What you stream, who watches, and the feeling you want. 'Cozy late-night Stardew for a small chatty community' tells a designer more than a list of adjectives."] },
      { heading: "2. Reference images", paragraphs: ["Three to five examples of what you like - and one of what you don't. The negative example is often the most useful thing in the brief."] },
      { heading: "3. An exact asset list", paragraphs: ["Screens, alerts, panels, webcam frame, emotes, badges, transition - say which you need. Scope creep mid-project is where commissions go wrong."] },
      { heading: "4. Palette and platform", paragraphs: ["Two or three colors, plus whether you need 16:9, vertical 9:16, or both."] },
      { heading: "5. Deadline and revisions", paragraphs: ["Agree the timeline and how many rounds of changes are included, in writing, before work starts."] },
      { heading: "Write it in two minutes", paragraphs: ["Our free [overlay brief generator](" + BRIEF + ") turns a few answers into a complete brief with the right specs already filled in. Then send it - or bring it to a [custom commission](" + CUSTOM + ")."] },
    ],
    cta: toolCta("Generate your brief free", "Answer a few questions and get a ready-to-send commission brief with the right sizes and specs.", BRIEF, "Open the generator"),
    resources: baseResources,
  },
  {
    slug: "stream-overlay-copyright-and-licensing",
    title: "Stream Overlay Licensing: What You're Actually Allowed to Do",
    excerpt:
      "Personal use, commercial use, resale, DMCA. What the terms usually mean for overlays you buy.",
    date: "Sep 8, 2026",
    isoDate: "2026-09-08",
    readingTime: "5 min read",
    tag: "Guide",
    keywords: ["stream overlay license", "can i use overlay commercially", "overlay copyright", "twitch overlay rules"],
    heroImage: IMG_ROOM,
    body: [
      { paragraphs: ["Most overlay packs - including ours - are licensed for **personal use on your own channels**. You can stream with them, monetise your channel, and use them on multiple platforms. You can't resell, redistribute or repackage the files."] },
      { heading: "What 'personal use' includes", paragraphs: ["Using the pack on Twitch, Kick, YouTube and TikTok at once is fine. Being partnered or monetised is fine - earning from your stream is not the same as reselling the artwork."] },
      { heading: "What's not allowed", paragraphs: ["Selling the files, giving them away, putting them in your own pack, or using them as a base for something you sell. That's true of essentially every overlay shop."] },
      { heading: "Sharing with a team", paragraphs: ["A pack is licensed to one creator. If your co-streamers want the same look, they need their own copy - ask about a team arrangement rather than passing files around."] },
      { heading: "Music is the real DMCA risk", paragraphs: ["Overlay art doesn't get you struck; background music does. Use a licensed or royalty-free source for anything playing on your Starting Soon screen. Full terms for our packs are on the [refund and license page](/refund-policy)."] },
    ],
    cta: shopCta("Clearly licensed, instantly yours", "Personal-use license across all your platforms, delivered instantly."),
    resources: baseResources,
  },
  {
    slug: "how-to-organize-stream-files",
    title: "How to Organize Your Stream Files (So Nothing Breaks Later)",
    excerpt:
      "OBS sources break when files move. Five minutes of structure now saves an hour of red text later.",
    date: "Sep 10, 2026",
    isoDate: "2026-09-10",
    readingTime: "4 min read",
    tag: "Setup",
    keywords: ["organize stream files", "obs missing files", "obs source missing", "stream folder structure"],
    heroImage: IMG_ROOM,
    body: [
      { paragraphs: ["OBS stores the **file path**, not the file. Move or rename anything after adding it and the source goes red with 'missing file'. A stable folder structure prevents the whole category of problem."] },
      { heading: "One folder, four subfolders", paragraphs: ["Make a Stream folder with Screens, Alerts, Panels and Emotes inside. Unzip every pack into it rather than leaving files in Downloads - Downloads is where files go to get deleted."] },
      { heading: "Never work from Downloads or Desktop", paragraphs: ["Both get cleaned out, synced, or tidied. That's the number one cause of overlays vanishing between streams."] },
      { heading: "Back up your scene collection", paragraphs: ["**Scene Collection → Export** saves your entire layout as one file. Do it after any big setup change - recovering from a corrupted profile takes seconds instead of an evening."] },
      { heading: "Keep the originals", paragraphs: ["Hold on to the original download. If you ever need to re-add a source or move PCs, you'll want the untouched files rather than whatever survived."] },
    ],
    cta: shopCta("One tidy download per pack", "Everything organised by type - screens, alerts, panels - ready to drop into your Stream folder."),
    resources: baseResources,
  },
  {
    slug: "best-microphone-settings-for-streaming",
    title: "Best Microphone Settings for Streaming (Filters That Actually Help)",
    excerpt:
      "Audio loses more viewers than video. Three OBS filters, in the right order, fix most of it.",
    date: "Sep 12, 2026",
    isoDate: "2026-09-12",
    readingTime: "5 min read",
    tag: "Setup",
    keywords: ["obs mic filters", "streaming audio settings", "noise suppression obs", "best mic settings twitch"],
    heroImage: IMG_WOLF,
    body: [],
    cta: shopCta("Sound good, look good", "Once the audio's right, a cohesive overlay is the fastest visual upgrade left."),
    resources: baseResources,
  },
  {
    slug: "how-to-handle-trolls-and-mod-your-chat",
    title: "How to Handle Trolls and Moderate Your Chat",
    excerpt:
      "Set the tools up before you need them. AutoMod, mods, and the one rule that matters most.",
    date: "Sep 14, 2026",
    isoDate: "2026-09-14",
    readingTime: "5 min read",
    tag: "Community",
    keywords: ["twitch moderation", "how to deal with trolls twitch", "automod settings", "twitch chat rules"],
    heroImage: IMG_CAT,
    body: [
      { paragraphs: ["The best moderation is set up before you need it. Turn on AutoMod, write your rules down, and appoint one trusted mod early - trying to configure this mid-incident never goes well."] },
      { heading: "Turn AutoMod up", paragraphs: ["Creator Dashboard → Moderation. Level 2 or 3 catches most of it for a small cozy channel. You can always loosen it later; you can't un-see what slips through."] },
      { heading: "Add followers-only mode", paragraphs: ["Requiring a short follow age before chatting stops most drive-by trolling with almost no cost to real viewers."] },
      { heading: "Don't engage", paragraphs: ["Ban, don't debate. Arguing gives them exactly what they came for and drags your regulars through it. One click, move on, keep the tone."] },
      { heading: "Write your rules in a panel", paragraphs: ["A short rules panel sets the tone before anyone types - and gives your mods something to point at. Every [pack](" + SHOP + ") includes a rules panel in the same style as the rest."] },
    ],
    cta: shopCta("Set the tone visually too", "Matching panels - rules, about, schedule - that make your channel feel considered."),
    resources: baseResources,
  },
  {
    slug: "how-to-build-a-discord-for-your-stream",
    title: "How to Build a Discord for Your Stream (Small Channel Version)",
    excerpt:
      "Twenty channels for six people kills a server. Here's the minimal setup that actually stays alive.",
    date: "Sep 16, 2026",
    isoDate: "2026-09-16",
    readingTime: "5 min read",
    tag: "Community",
    keywords: ["discord for streamers", "stream discord setup", "small streamer discord", "discord server ideas"],
    heroImage: IMG_CAT,
    body: [
      { paragraphs: ["The most common small-channel Discord mistake is building a twenty-channel server for six people. Empty channels make a community feel dead. Start with four."] },
      { heading: "The four channels you need", paragraphs: ["#welcome, #general, #going-live, and one channel about your niche - art, cozy games, whatever your people share. Add more only when one gets too busy."] },
      { heading: "Automate going-live posts", paragraphs: ["Connect Twitch to Discord so announcements post themselves. Manual posting is the first thing you'll forget."] },
      { heading: "Give regulars a role", paragraphs: ["A subscriber or regular role with its own channel gives people a reason to stay engaged between streams, and it's free to run."] },
      { heading: "Make it look like your channel", paragraphs: ["Server icon, banner and emotes in your stream's palette turn Discord into an extension of the channel rather than a separate place. Reuse your emote art - resize it with the free [resizer](" + RESIZER + ")."] },
    ],
    cta: toolCta("Reuse your emotes everywhere", "Resize once, get Twitch and Discord sizes together - free, in your browser.", RESIZER, "Open the resizer"),
    resources: baseResources,
  },
  {
    slug: "what-to-say-when-nobody-is-watching",
    title: "What to Say When Nobody's Watching Your Stream",
    excerpt:
      "Talking to an empty chat is the hardest skill in streaming. Here's how to make it feel natural.",
    date: "Sep 18, 2026",
    isoDate: "2026-09-18",
    readingTime: "5 min read",
    tag: "Growth",
    keywords: ["streaming to no viewers", "talking to empty chat", "zero viewers twitch", "how to talk while streaming"],
    heroImage: IMG_ROOM,
    body: [
      { paragraphs: ["Everyone streams to zero at first. The channels that grow are the ones where someone arriving at minute forty finds a stream already in progress - not a silent person waiting to be talked to."] },
      { heading: "Narrate your decisions, not your actions", paragraphs: ["'I'm going left' is boring. 'I'm going left because last time the right path nearly killed me' is a story. Explaining why gives a lurker something to disagree with."] },
      { heading: "Talk to one imaginary person", paragraphs: ["Not 'hey everyone' to an empty room - just talk the way you would to a friend on a call. It sounds natural in VODs and clips too."] },
      { heading: "Keep three topics in your pocket", paragraphs: ["A game you're excited about, a thing that happened this week, a question you'd ask chat. When you run dry, pull one out."] },
      { heading: "Look like a stream in progress", paragraphs: ["A polished, cohesive channel makes a zero-viewer stream look intentional rather than abandoned - which is exactly when first-time visitors decide whether to stay. Start with the [free pack](" + FREEPACK + ") if you need screens today."] },
    ],
    cta: shopCta("Never look empty", "Cozy animated screens and alerts that make a quiet stream still feel like a place."),
    resources: baseResources,
  },
  {
    slug: "stream-overlay-for-horror-games",
    title: "Stream Overlay Ideas for Horror Games",
    excerpt:
      "Horror needs a dark, quiet layout that doesn't spoil the jump scares. Here's what works.",
    date: "Sep 20, 2026",
    isoDate: "2026-09-20",
    readingTime: "4 min read",
    tag: "Aesthetics",
    keywords: ["horror game overlay", "spooky stream overlay", "dark twitch overlay", "horror stream setup"],
    heroImage: IMG_WITCHY,
    body: [
      { paragraphs: ["Horror games are mostly dark frames and sudden noise. A bright overlay ruins the mood and, worse, a badly timed alert can telegraph a scare before it lands."] },
      { heading: "Go dark and low-contrast", paragraphs: ["Deep purples, near-blacks and dim candlelight sit inside the game's palette. Anything neon fights the atmosphere."] },
      { heading: "Shrink the camera", paragraphs: ["Your reaction is the content in horror, but a huge facecam covers the dark corners where the scare comes from. Keep it small and in a corner viewers can glance at."] },
      { heading: "Quiet your alerts", paragraphs: ["Turn alert sounds down or off during horror sessions. A loud follow chime during a tense moment is the fastest way to break immersion for everyone."] },
      { heading: "Gothic-cozy is the sweet spot", paragraphs: ["Candles, ravens, spellbooks and dim rooms give atmosphere without going full gore - and they still look like your channel. Browse the [witchy packs](/collections/witchy-gothic-overlays/)."] },
    ],
    cta: shopCta("Dark, but still cozy", "Candlelit gothic packs that set the mood without swallowing the game."),
    resources: baseResources,
  },
  {
    slug: "how-to-stream-two-platforms-at-once",
    title: "How to Stream to Two Platforms at Once (Multistreaming Basics)",
    excerpt:
      "Restreaming to Twitch, YouTube and Kick together - how it works, what it costs, and the catch.",
    date: "Sep 22, 2026",
    isoDate: "2026-09-22",
    readingTime: "5 min read",
    tag: "Setup",
    keywords: ["multistream twitch youtube", "restream setup", "stream to multiple platforms", "multistreaming guide"],
    heroImage: IMG_WOLF,
    body: [],
    cta: shopCta("One look, every platform", "Twitch, YouTube, Kick and TikTok sizes in a single download."),
    resources: baseResources,
  },
  {
    slug: "how-to-make-emotes-that-get-used",
    title: "How to Make Twitch Emotes People Actually Use",
    excerpt:
      "Most custom emotes get spammed twice and forgotten. Here's what separates the ones that stick.",
    date: "Sep 24, 2026",
    isoDate: "2026-09-24",
    readingTime: "5 min read",
    tag: "Assets",
    keywords: ["twitch emote ideas", "make emotes that get used", "custom emote design", "emote tips"],
    heroImage: IMG_CAT,
    body: [
      { paragraphs: ["Emotes get used when they say something chat wants to say. Design for the message first - a reaction, a mood, an inside joke - and the art second."] },
      { heading: "Cover the four reactions", paragraphs: ["Every chat needs love, laugh, shock and sad. If your set covers those four, it'll get used every stream regardless of what you play."] },
      { heading: "One idea per emote", paragraphs: ["At 28 pixels there's room for one clear expression. Complex scenes read as a blob - check yours in the free [previewer](" + PREVIEWER + ") before uploading."] },
      { heading: "Make it about your channel", paragraphs: ["An emote of your mascot, your catchphrase, or a running joke is one nobody else has. Generic smileys compete with global emotes and lose."] },
      { heading: "Match your overlay's style", paragraphs: ["Emotes drawn in the same palette and line style as your overlay make the whole channel feel designed. Packs with matching emotes are in the [shop](" + SHOP + ")."] },
    ],
    cta: toolCta("Check it before you upload", "Preview your emote in a real chat mockup at 112, 56 and 28 pixels.", PREVIEWER, "Open the previewer"),
    resources: baseResources,
  },
  {
    slug: "starting-soon-screen-music-ideas",
    title: "What Music to Play on Your Starting Soon Screen",
    excerpt:
      "The safest sources for stream-legal music, and how loud it should actually be.",
    date: "Sep 26, 2026",
    isoDate: "2026-09-26",
    readingTime: "4 min read",
    tag: "Setup",
    keywords: ["starting soon music", "stream safe music", "dmca safe music twitch", "lofi stream music"],
    heroImage: IMG_ROOM,
    body: [
      { paragraphs: ["Use music explicitly licensed for streaming. Well-known sources are StreamBeats (free), Pretzel and Epidemic Sound (paid plans). Soundtrack by Twitch, which older guides mention, closed in 2023. Regular Spotify or YouTube music will get your VODs muted or struck."] },
      { heading: "Lofi is the default for a reason", paragraphs: ["It's unobtrusive, loops without fatigue, and fits cozy channels. It also doesn't fight your voice when you start talking over it."] },
      { heading: "Keep it quiet", paragraphs: ["Waiting music should sit noticeably below your voice level - around -25dB in OBS is a common starting point. If viewers reach for their volume slider, it's too loud."] },
      { heading: "Fade it when you start", paragraphs: ["Duck or stop the music when you switch to your Main scene. Music continuing under conversation is the most common audio annoyance on small streams."] },
      { heading: "Match the sound to the screen", paragraphs: ["A rainy lofi bedroom scene with soft piano is a coherent moment; the same music over a neon cyberpunk screen isn't. Pick your [Starting Soon screen](/collections/starting-soon-screens) and your playlist together."] },
    ],
    cta: shopCta("Screens worth waiting on", "Animated Starting Soon scenes that make the wait feel intentional."),
    resources: baseResources,
  },
  {
    slug: "how-long-should-you-stream",
    title: "How Long Should You Stream? (And Why Longer Isn't Better)",
    excerpt:
      "Marathon streams look productive and often hurt you. Here's how to pick a length that helps.",
    date: "Sep 28, 2026",
    isoDate: "2026-09-28",
    readingTime: "4 min read",
    tag: "Growth",
    keywords: ["how long should i stream", "stream length", "best stream duration", "marathon stream"],
    heroImage: IMG_CAT,
    body: [
      { paragraphs: ["Two to four hours is the sweet spot for most small channels. Long enough for people to find you mid-stream, short enough that you can do it again on schedule - and short enough to keep your average-viewer count healthy."] },
      { heading: "Why very long streams can hurt", paragraphs: ["Average concurrent viewers is a ratio. Six hours with an empty last three drags the average down - which matters directly for the Affiliate requirement."] },
      { heading: "Under 90 minutes is usually too short", paragraphs: ["Discovery is slow. People arrive throughout, and a short stream gives them almost no window to find you."] },
      { heading: "Consistency beats duration", paragraphs: ["Three predictable three-hour streams beat one unpredictable nine-hour one. Habits are what build regulars."] },
      { heading: "End on purpose", paragraphs: ["Use an Ending screen rather than cutting to black - it's your last chance to point people at your socials and next stream. Every [pack](" + SHOP + ") includes one."] },
    ],
    cta: shopCta("End every stream properly", "Matching Ending screens that send people to your socials and schedule."),
    resources: baseResources,
  },
  {
    slug: "stream-overlay-for-music-streams",
    title: "Stream Overlay Ideas for Music and Lofi Streams",
    excerpt:
      "Music streams are watched, not just heard. Here's how to make a mostly-static screen worth looking at.",
    date: "Sep 30, 2026",
    isoDate: "2026-09-30",
    readingTime: "4 min read",
    tag: "Aesthetics",
    keywords: ["lofi stream overlay", "music stream setup", "24/7 lofi overlay", "dj stream overlay"],
    heroImage: IMG_ROOM,
    body: [
      { paragraphs: ["On a music stream the visual *is* the product. There's no gameplay to carry it, so the scene has to be interesting enough to leave open in a tab for an hour."] },
      { heading: "Loop something alive", paragraphs: ["Rain on a window, a slowly blinking monitor, steam from a cup, a sleeping cat that breathes. One or two gentle looping details are what make people leave it on."] },
      { heading: "Show what's playing", paragraphs: ["A now-playing widget gives viewers a reason to look and a reason to ask questions in chat."] },
      { heading: "Resist adding more", paragraphs: ["Music stream scenes get worse as you add elements. One strong room, soft motion, minimal text."] },
      { heading: "Lofi bedroom is the classic", paragraphs: ["Desk, window, warm lamp, rain. It's the default for a reason - browse [cozy room packs](/collections/cozy-room-overlays/) for that look."] },
    ],
    cta: shopCta("Scenes people leave open", "Animated lofi rooms with gentle looping detail - built to be watched, not just heard."),
    resources: baseResources,
  },
  {
    slug: "how-to-take-a-break-from-streaming",
    title: "How to Take a Break From Streaming Without Losing Momentum",
    excerpt:
      "Burnout ends more channels than bad content. Here's how to step away and come back.",
    date: "Oct 2, 2026",
    isoDate: "2026-10-02",
    readingTime: "4 min read",
    tag: "Growth",
    keywords: ["streaming burnout", "take a break from streaming", "streamer mental health", "streaming hiatus"],
    heroImage: IMG_ROOM,
    body: [
      { paragraphs: ["Burnout ends far more channels than bad content does. Taking a planned break is normal and costs you much less than disappearing mid-decline and never coming back."] },
      { heading: "Announce it", paragraphs: ["A short note on stream and in Discord is all it takes. Silence is what damages trust - a stated two-week break doesn't."] },
      { heading: "Give it an end date", paragraphs: ["'Back on the 14th' gives regulars something to return for, and gives you a reason not to drift indefinitely."] },
      { heading: "Leave your channel looking alive", paragraphs: ["Update your offline banner and schedule panel before you go. People will visit while you're away, and an abandoned-looking page loses them permanently."] },
      { heading: "Come back with something small", paragraphs: ["A refreshed look or a new theme makes the return feel like an event rather than an apology - that's a good moment for a [new pack](" + SHOP + ")."] },
    ],
    cta: shopCta("Come back with a new look", "A refreshed cozy theme turns your return stream into an event."),
    resources: baseResources,
  },
  {
    slug: "twitch-tags-and-categories-guide",
    title: "Twitch Tags and Categories: How to Actually Get Found",
    excerpt:
      "Tags are one of the few discovery levers you control. Here's how to use them properly.",
    date: "Oct 4, 2026",
    isoDate: "2026-10-04",
    readingTime: "5 min read",
    tag: "Growth",
    keywords: ["twitch tags", "twitch categories", "how to get found on twitch", "twitch discovery"],
    heroImage: IMG_CAT,
    body: [
      { paragraphs: ["Twitch lets you add up to **10 tags**. They're one of the few discovery levers a small channel fully controls, and most people leave half of them empty."] },
      { heading: "Mix broad and narrow", paragraphs: ["A couple of broad ones (English, Cozy) plus several specific ones (Cottagecore, Chill, SmallStreamer, Stardew). The narrow tags are where a small channel is actually findable - you can't compete on the broad ones."] },
      { heading: "Pick the right category", paragraphs: ["Browsing happens by category. Being in an over-saturated one at 20 viewers means invisibility; a smaller, relevant category gives you an actual position on the page."] },
      { heading: "Titles are searchable too", paragraphs: ["Write what's happening, not 'come chill'. 'Cozy Stardew farm rebuild - year 3' tells someone browsing whether they want it."] },
      { heading: "Match what people see", paragraphs: ["If your tags say cozy and cottagecore, your thumbnail and overlay should look it. Mismatch loses the click you just earned - that's what a consistent [theme](" + SHOP + ") is for."] },
    ],
    cta: shopCta("Look like your tags", "Cozy, cottagecore, witchy and lofi themes so your channel matches what you promise."),
    resources: baseResources,
  },
  {
    slug: "should-you-buy-or-make-your-own-overlay",
    title: "Should You Make Your Own Overlay or Buy One?",
    excerpt:
      "An honest cost comparison in hours and money, and who should do which.",
    date: "Oct 6, 2026",
    isoDate: "2026-10-06",
    readingTime: "5 min read",
    tag: "Guide",
    keywords: ["make or buy stream overlay", "diy stream overlay", "overlay cost", "design own overlay"],
    heroImage: IMG_WITCHY,
    body: [
      { paragraphs: ["If you already design and animate, make it - nothing matches a look you built yourself. If you don't, buying is almost always the better trade, and it's not close once you count the hours."] },
      { heading: "What making one really takes", paragraphs: ["A complete set is four screens, four alerts, a frame, panels and a transition. Even for someone competent in After Effects that's a weekend. For a beginner it's weeks of learning tools you may never use again."] },
      { heading: "What buying costs", paragraphs: ["Complete cozy packs typically run a few dollars to twenty-odd. Against a weekend of your time, the math is rarely close."] },
      { heading: "The real risk of DIY", paragraphs: ["Not ugliness - inconsistency. Homemade sets tend to have a great Starting Soon screen and mismatched everything else, and mismatch is exactly what reads as 'new channel'."] },
      { heading: "The middle path", paragraphs: ["Buy a cohesive pack, then personalise it - your name, your colors in the panels, your own emotes. You get consistency plus identity. And if you want something truly one-off, a [custom commission](" + CUSTOM + ") is the upgrade path."] },
    ],
    cta: shopCta("Skip the weekend", "Complete cohesive packs from a few dollars - instant download, no design software needed."),
    resources: baseResources,
  },
  {
    slug: "first-stream-checklist",
    title: "Your First Stream: The Complete Checklist",
    excerpt:
      "Everything to set up before you hit Go Live for the first time, in order.",
    date: "Oct 8, 2026",
    isoDate: "2026-10-08",
    readingTime: "6 min read",
    tag: "Setup",
    keywords: ["first stream checklist", "how to start streaming", "beginner streaming guide", "first twitch stream"],
    heroImage: IMG_CAT,
    body: [
      { paragraphs: ["Work through this in order and your first stream will go out clean. It's about an hour end to end, most of it one-time setup you'll never touch again."] },
      { heading: "1. Software and settings", paragraphs: ["Install OBS, connect your account, set base resolution 1920×1080, and pick a bitrate your upload can hold - the free [bitrate calculator](" + BITRATE + ") gives you the number."] },
      { heading: "2. Audio before video", paragraphs: ["Set your mic as the audio source and add Noise Suppression, Noise Gate and Compressor. Record two minutes and listen back before anything else."] },
      { heading: "3. Build four scenes", paragraphs: ["Starting Soon, Main, BRB, Ending. Add your overlay files as Media Sources with Loop enabled, and hotkey the switches."] },
      { heading: "4. Channel page", paragraphs: ["Profile picture, offline banner, and at least three panels - about, schedule, socials. Most first-time visitors arrive while you're offline."] },
      { heading: "5. Chat safety", paragraphs: ["Turn on AutoMod and followers-only chat before you go live, not after something happens."] },
      { heading: "6. Test privately", paragraphs: ["Record five minutes in OBS and watch it back. Twitch has no private mode, but YouTube lets you test with an unlisted stream. You'll catch a mic level or a misplaced source in five minutes. If you need screens today, the [free Cozy Starter Pack](" + FREEPACK + ") covers all four."] },
    ],
    cta: shopCta("Start with a complete set", "Screens, alerts and panels designed together - or grab the free starter pack first."),
    resources: baseResources,
  },
];
