import type { BlogRewrite } from "@/lib/types";
import { SRC } from "./sources";

/** Rewritten articles about platforms, tools, avatars, gear and layouts. */
export const PLATFORM_REWRITES: Record<string, BlogRewrite> = {
  "streamlabs-vs-streamelements-alerts": {
    title: "Streamlabs vs StreamElements: Which One Should You Use?",
    metaTitle: "Streamlabs vs StreamElements (2026): Which Is Better?",
    excerpt:
      "StreamElements is free and works inside OBS. Streamlabs has its own app and an Ultra plan at $27 a month. Alerts, chat bot and price compared.",
    keywords: ["streamlabs vs streamelements", "streamelements vs streamlabs", "streamelements alternative", "is streamelements safe", "twitch alerts"],
    answer:
      "Choose **StreamElements** if you already use OBS and want free alerts, widgets and a chat bot in the browser. Choose **Streamlabs** if you want one app that does everything and don't mind that many themes need the Ultra plan (**$27 a month or $189 a year**). For alerts alone, both do the same job for free.",
    body: [
      {
        heading: "Streamlabs vs StreamElements at a glance",
        paragraphs: [],
        table: {
          columns: ["", "StreamElements", "Streamlabs"],
          rows: [
            ["Price", "Free", "Free, or Ultra at $27 a month"],
            ["Where it runs", "In the browser, added to OBS", "Its own desktop app, or browser sources in OBS"],
            ["Alerts", "Yes, free editor", "Yes, free. More themes with Ultra"],
            ["Chat bot", "Included, online", "Included (Cloudbot)"],
            ["Load on your PC", "Only the browser sources", "Higher if you use the desktop app"],
            ["Horizontal and vertical stream", "Through OBS", "Built into the desktop app"],
            ["Best for", "OBS users who like to customize", "Beginners who want one app"],
          ],
        },
        after: ["Prices were checked on December 29, 2026."],
      },
      {
        heading: "What changed: Razer bought StreamElements",
        paragraphs: [
          "On July 31, 2026, Razer announced that it had acquired the assets of StreamElements. The company said the tools and tipping keep working as before. Existing overlays and alert links still work, so there is no reason to move in a hurry. Keep a copy of your alert images and sounds on your own PC either way.",
        ],
      },
      {
        heading: "Which one is better for alerts?",
        paragraphs: [
          "They are equal for a small channel. Both show follows, subs, Bits and tips, both let you upload your own picture and sound, and both work in OBS as a browser source. Pick the editor you like and stay with it.",
          "What viewers notice is the alert itself. The default graphic looks the same on thousands of channels. Upload the alerts from your [overlay pack](/shop) and either service will match your stream.",
        ],
      },
      {
        heading: "Alternatives to both",
        paragraphs: [],
        list: [
          "**Twitch's own Alerts:** built into the Creator Dashboard, no extra account, added to OBS as a browser source. A good choice if you only stream on Twitch.",
          "**Ko-fi alerts:** enough if you only want an alert for tips.",
          "**OBS plus Nightbot:** for a chat bot without an alert service.",
        ],
      },
      {
        heading: "How to switch without double alerts",
        paragraphs: [],
        steps: [
          "Build the alerts in the new service and upload your own images and sounds.",
          "Copy the new browser source link.",
          "In OBS, open the old alert source and replace the link.",
          "Send a test alert.",
          "Turn off the old chat bot, so commands are not answered twice.",
        ],
        after: ["The full setup is in [how to add alerts to OBS](/blog/how-to-add-alerts-to-obs)."],
      },
    ],
    faq: [
      { question: "What is StreamElements?", answer: "StreamElements is an online service for streamers. It gives you alerts, on-screen widgets, a chat bot and a tip page, and you add them to OBS with a link." },
      { question: "Is StreamElements safe?", answer: "It is a well-known service and you sign in through Twitch, so it never sees your password. Only use the real site, and never show your overlay link on stream, because anyone who has it can open your overlay." },
      { question: "Can I use Streamlabs and StreamElements together?", answer: "You can, but every follow then shows twice. Use one for alerts." },
      { question: "Is Streamlabs the same as OBS?", answer: "No. Streamlabs Desktop is a separate app built on OBS code. See [OBS vs Streamlabs](/blog/obs-vs-streamlabs-which-to-use)." },
    ],
    sources: [SRC.razer, SRC.alerts],
  },

  "obs-vs-streamlabs-which-to-use": {
    title: "OBS vs Streamlabs: Key Differences and Which to Use",
    metaTitle: "OBS vs Streamlabs (2026): Key Differences Compared",
    excerpt:
      "OBS Studio is free, lighter and open source. Streamlabs Desktop is easier to start with, but heavier, with extras behind Ultra. Key differences in a table.",
    keywords: ["obs vs streamlabs", "streamlabs vs obs", "obs vs streamlabs key differences", "obs or streamlabs"],
    answer:
      "Use **OBS Studio** if your PC is average or old, or if you want full control: it is free, open source and light. Use **Streamlabs Desktop** if you want alerts, themes and setup in one app and have power to spare. Overlays work the same in both.",
    body: [
      {
        heading: "Key differences",
        paragraphs: [],
        table: {
          columns: ["", "OBS Studio", "Streamlabs Desktop"],
          rows: [
            ["Price", "Free, no paid version", "Free, Ultra is $27 a month or $189 a year"],
            ["Load on the PC", "Lower", "Higher, more runs in the background"],
            ["Alerts", "Add a browser source", "Built in"],
            ["Themes", "Add your own files", "Library, much of it with Ultra"],
            ["Plugins", "Very large choice", "Limited"],
            ["Horizontal and vertical at once", "With a plugin, or Twitch Dual Format", "Built in: one of each for free"],
            ["Systems", "Windows, macOS, Linux", "Windows, macOS"],
          ],
        },
      },
      {
        heading: "Choose in one minute",
        paragraphs: [],
        steps: [
          "Start your main game and open Task Manager.",
          "If the processor or memory is above 80%, choose OBS.",
          "If you have room and want everything ready quickly, choose Streamlabs.",
          "If you plan to use plugins or special scenes later, choose OBS now. You save yourself the move.",
        ],
      },
      {
        heading: "Do overlays work in both?",
        paragraphs: [
          "Yes. An overlay is a WEBM or PNG file, and both programs open those as a Media Source or an Image Source. If the Streamlabs theme importer refuses a pack, add the files by hand. The steps are the same as in [this OBS overlay guide](/blog/set-up-stream-overlay-obs-5-minutes).",
        ],
      },
      {
        heading: "Moving from Streamlabs to OBS",
        paragraphs: [
          "OBS can't open a Streamlabs scene file directly in every case, so plan to rebuild four or five scenes by hand. It takes about half an hour if your files are in one folder. Your alerts can stay on Streamlabs: copy the Alert Box link and add it to OBS as a browser source.",
        ],
      },
    ],
    faq: [
      { question: "Is OBS better quality than Streamlabs?", answer: "No. With the same encoder, bitrate and resolution the picture is the same. The difference is how much of your PC each one uses." },
      { question: "Is OBS hard for beginners?", answer: "The first hour is slower. After that you use the same three boxes all the time: Scenes, Sources and the Audio Mixer." },
    ],
  },

  "pngtuber-vs-vtuber-difference": {
    title: "PNGTuber vs VTuber: What's the Difference?",
    metaTitle: "PNGTuber vs VTuber: Difference, Cost and How to Start",
    excerpt:
      "A PNGTuber uses still images that react to the mic. A VTuber uses a rigged 2D or 3D model that follows the face. Cost, software and which to start with.",
    keywords: ["pngtuber vs vtuber", "vtuber vs pngtuber", "what is a pngtuber", "pngtuber meaning", "are pngtubers vtubers", "vtuber model"],
    answer:
      "A **PNGTuber** is a streamer shown as a few still images that change when they talk. A **VTuber** uses a rigged Live2D or 3D model that copies their face and head through a camera. A PNGTuber can start free in an afternoon. A custom VTuber model usually costs hundreds of dollars and takes weeks.",
    body: [
      {
        heading: "PNGTuber vs VTuber compared",
        paragraphs: [],
        table: {
          columns: ["", "PNGTuber", "VTuber"],
          rows: [
            ["What viewers see", "2 to 10 still images", "A moving 2D or 3D model"],
            ["What controls it", "Your microphone", "A webcam or phone that tracks your face"],
            ["Typical cost", "Free if you draw it, or a small commission", "Hundreds of dollars, sometimes thousands"],
            ["Time to start", "One afternoon", "Weeks for a custom model"],
            ["Software", "veadotube mini, PNGTuber Plus", "VTube Studio, VSeeFace, Warudo"],
            ["Load on the PC", "Almost none", "Medium, more in 3D"],
            ["Best for", "Trying it out, shy starters, old PCs", "People who want to act and move"],
          ],
        },
      },
      {
        heading: "What is a PNGTuber?",
        paragraphs: [
          "PNGTuber means a streamer who uses PNG pictures as an avatar. The simplest version has two: mouth closed and mouth open. A small app listens to your mic and swaps them. More pictures add blinking, a happy face or a shocked one.",
          "The name comes from the file type. PNG images can have a transparent background, so the character sits cleanly on top of your stream.",
        ],
      },
      {
        heading: "Are PNGTubers VTubers?",
        paragraphs: [
          "In the wide sense, yes: both stream as a virtual character instead of showing their face, and both belong to the same community. In everyday use, people say VTuber for someone with a tracked model and PNGTuber for someone with images.",
        ],
      },
      {
        heading: "How to start as a PNGTuber",
        paragraphs: [],
        steps: [
          "Draw or commission two images of your character, mouth closed and mouth open, on a transparent background.",
          "Download veadotube mini or PNGTuber Plus. Both are free.",
          "Load the images and set the mic level, so the mouth opens when you speak and not when you type.",
          "In OBS, add the app as a **Window Capture** or **Game Capture** and remove its background.",
          "Put a room behind the character, so it stands somewhere instead of floating.",
        ],
      },
      {
        heading: "When to move up to a VTuber model",
        paragraphs: [
          "Move up when you have streamed for a few months and miss being able to move. A Live2D model needs the drawing cut into layers and then rigged, which is the expensive part. VTube Studio is free to try, and removing its watermark is a one-time purchase of about $15.",
          "Keep the character. If your PNGTuber already has a name, colors and emotes, the new model feels like an upgrade and not like a stranger.",
        ],
      },
      {
        heading: "The scene matters for both",
        paragraphs: [
          "An avatar on a plain background looks unfinished. Give it a place: a desk, a window, a forest. Our [cozy room overlays](/collections/cozy-room-overlays) and [VTuber packs](/collections/vtuber) leave space for a character, and the [VTuber overlay guide](/blog/vtuber-overlay-setup-guide) shows where to put it.",
        ],
      },
    ],
    faq: [
      { question: "Can I be a PNGTuber for free?", answer: "Yes. The apps are free, and two simple drawings are enough. A free drawing app and a phone are all you need." },
      { question: "Do PNGTubers need a webcam?", answer: "No. The images react to your microphone." },
      { question: "Can a PNGTuber move?", answer: "A little. Most apps add bouncing, shaking and extra poses you switch with a key." },
    ],
  },

  "vtuber-overlay-setup-guide": {
    title: "VTuber Overlay Setup: Place Your Model in OBS the Right Way",
    metaTitle: "VTuber Overlay Setup in OBS: Size, Layers & Position",
    excerpt:
      "Put your VTuber model between the room and the front details, leave space above the head, and use game capture with transparency. Layers and sizes for OBS.",
    keywords: ["vtuber overlay", "vtuber overlay setup", "vtuber obs setup", "vtuber stream layout", "vtube studio obs transparent"],
    answer:
      "In OBS, stack a VTuber scene in this order from back to front: **background, game, model, front details, chat and alerts**. Capture VTube Studio with **Game Capture** and tick **Allow Transparency**. Give the model about a third of the screen when you talk and a quarter when you play, with free space above the head.",
    body: [
      {
        heading: "Layer order in OBS",
        paragraphs: ["Sources at the top of the list are in front."],
        table: {
          columns: ["Position", "Layer", "Why"],
          rows: [
            ["1 (top)", "Alerts", "Never hidden"],
            ["2", "Chat box", "Readable over everything else"],
            ["3", "Front details: desk, plants, frame", "They hide the cut at the model's waist"],
            ["4", "Your model", "Stands inside the room"],
            ["5", "Game, if you play", "In its own window or full screen"],
            ["6 (bottom)", "Room or background", "Fills the canvas"],
          ],
        },
      },
      {
        heading: "Add a VTube Studio model with a transparent background",
        paragraphs: [],
        steps: [
          "In VTube Studio, choose the color picker background and turn on **Transparent in capture**.",
          "In OBS, add **Game Capture**, set Mode to **Capture specific window** and select VTube Studio.",
          "Tick **Allow Transparency**.",
          "Drag it under the front details and above the room.",
          "Hold Alt and drag the edges to crop empty space.",
        ],
        after: ["If your app can't send transparency, use a plain green background and add a **Chroma Key** filter. Choose another key color if your model has green in it."],
      },
      {
        heading: "How big should the model be?",
        paragraphs: [],
        table: {
          columns: ["Stream", "Model size", "Where"],
          rows: [
            ["Just Chatting", "A third to half of the width", "Center or one side"],
            ["Gaming", "A quarter of the width", "A bottom corner without HUD"],
            ["Karaoke or art", "A third", "Opposite the lyrics or canvas"],
          ],
        },
        after: ["Leave 10 to 15% of the height free above the head. Ears, horns and hats need it, and so does your model when you lean or jump."],
      },
      {
        heading: "Pick an overlay that suits a model",
        paragraphs: [],
        list: [
          "**A room, not a box.** A tight webcam frame cuts off hair and hands.",
          "**A floor line.** A desk or window sill in front hides where the model ends.",
          "**The same light.** A model with warm shading looks wrong in a cold blue room.",
          "**Quiet movement.** Rain or dust in the background is fine. Nothing should move next to the face.",
        ],
        after: ["See the [VTuber packs](/collections/vtuber) and the [cozy rooms](/collections/cozy-room-overlays)."],
      },
    ],
    faq: [
      { question: "What size should a VTuber overlay be?", answer: "1920×1080 pixels, like any stream overlay. For TikTok Live use 1080×1920." },
      { question: "Why does my model have a black background in OBS?", answer: "Allow Transparency is off in the Game Capture source, or the app is not sending a transparent background. Check both." },
      { question: "Does this work for PNGTubers?", answer: "Yes. The order of the layers is the same. A PNGTuber also needs less free space, because it moves less." },
    ],
  },

  "streaming-on-youtube-vs-twitch": {
    title: "YouTube vs Twitch: Which Is Better for Small Streamers?",
    metaTitle: "Twitch or YouTube for Small Streamers? (2026 Compared)",
    excerpt:
      "Twitch is easier to start earning on and better for live chat. YouTube is better at bringing new viewers later. Requirements and payouts side by side.",
    keywords: ["twitch vs youtube streaming", "is twitch or youtube better for small streamers", "youtube vs twitch", "is it better to stream on twitch or youtube"],
    answer:
      "For most small streamers, **Twitch is better for live community and earns sooner**: Affiliate needs 25 followers. **YouTube is better for being found**, because videos keep getting views after you go offline. If you make guides or clips people search for, start on YouTube. If you want a regular chat, start on Twitch.",
    body: [
      {
        heading: "Twitch and YouTube side by side",
        paragraphs: [],
        table: {
          columns: ["", "Twitch", "YouTube"],
          rows: [
            ["First step to earn", "Affiliate: 25 followers, 4 hours, 4 days, 3 average viewers in 30 days", "500 subscribers, 3 uploads in 90 days, 3,000 watch hours or 3M Shorts views"],
            ["Ad income", "With Affiliate", "1,000 subscribers and 4,000 hours or 10M Shorts views"],
            ["Your share of subs or members", "About 50%, up to 70%", "70%"],
            ["How people find you", "Browsing categories, raids", "Search and recommendations"],
            ["After the stream", "VOD for 7 to 60 days", "Video stays online"],
            ["Bitrate for 1080p60", "6,000 kbps", "6,000 minimum, 17,000 recommended"],
            ["Before your first stream", "Start at once", "Verify the channel and wait up to 24 hours"],
          ],
        },
        after: ["From February 1, 2027, new YouTube applicants need 8,000 watch hours or 20 million Shorts views for ad income. The 500-subscriber step for memberships and Super Chat stays the same."],
      },
      {
        heading: "Why Twitch suits a new streamer",
        paragraphs: [
          "People open Twitch to watch something live and to talk. Chat, emotes, raids and Channel Points are made for that. The first goal is close too: four streams in a month and 25 followers put Affiliate within reach. The [Affiliate guide](/blog/twitch-affiliate-requirements-explained) explains each number.",
          "The weak side is discovery. Twitch lists live channels by viewers, so a stream with two viewers sits at the bottom of a big category.",
        ],
      },
      {
        heading: "Why YouTube suits a new streamer",
        paragraphs: [
          "A YouTube stream becomes a video that search can show for years. Shorts bring people who have never heard of you. The price is a slower start with money and a chat that is often quieter.",
        ],
      },
      {
        heading: "Can you do both?",
        paragraphs: [
          "Yes. Twitch allows you to stream to other sites at the same time as long as the Twitch version is not worse and you don't send viewers away. The rules are in [how to stream to two platforms at once](/blog/how-to-stream-two-platforms-at-once).",
          "With little time, there is a simpler plan: go live on Twitch, then cut the best three minutes for YouTube and Shorts. Your [overlay](/shop) is the same 1920×1080 file on both.",
        ],
      },
      {
        heading: "Decide by what you make",
        paragraphs: [],
        list: [
          "**Cozy games, chatting, art:** Twitch.",
          "**Guides, news, reviews, long story games:** YouTube.",
          "**Short funny moments:** TikTok or Shorts, linked to either.",
          "**Not sure:** stream on Twitch for a month and upload clips to YouTube. Compare which one brings people back.",
        ],
      },
    ],
    faq: [
      { question: "Is it easier to grow on Twitch or YouTube?", answer: "YouTube is easier for being discovered, Twitch is easier for keeping a small group of regulars. Many channels use clips on YouTube to feed the live stream." },
      { question: "Which pays more, Twitch or YouTube?", answer: "YouTube gives creators 70% of memberships. Twitch starts at about 50% and goes to 60% or 70% with the Plus Program. For a small channel the number of supporters matters much more than the percentage." },
      { question: "Do I need a different overlay for YouTube?", answer: "No. Both use a 16:9 picture, so one 1920×1080 overlay works on both." },
    ],
    sources: [SRC.affiliate, SRC.ytPartner, SRC.ytEncoder, SRC.plus, SRC.simulcast],
  },

  "kick-vs-twitch-where-to-stream": {
    title: "Kick vs Twitch: Which Is Better for New Streamers in 2026?",
    metaTitle: "Kick vs Twitch 2026: Pay, Rules and Audience Compared",
    excerpt:
      "Kick pays 95% of subs and asks for 5 streamed hours. Twitch starts near 50% but has far more viewers and tools. Requirements and payouts compared.",
    keywords: ["kick vs twitch", "twitch vs kick", "kick or twitch", "kick 95/5 split", "kick streamer requirements"],
    answer:
      "**Kick pays more per subscriber: 95% to you**, against about 50% on Twitch at the start. It is also quick to join, with subscriptions after 5 streamed hours. **Twitch has the larger audience and better tools.** For most new streamers Twitch is the better home, with Kick as a second stream at the same time.",
    body: [
      {
        heading: "Kick vs Twitch compared",
        paragraphs: [],
        table: {
          columns: ["", "Kick", "Twitch"],
          rows: [
            ["Your share of a sub", "95%", "About 50%, 60 or 70% with Plus"],
            ["To turn on subs", "5 hours streamed in total", "Eligible streamers, or Affiliate"],
            ["Affiliate or first level", "KICK Streamer: 5 hours", "25 followers, 4 hours, 4 days, 3 average viewers"],
            ["Top level", "Partner: 75 average viewers, 30 hours, 250 followers and more", "Partner, by application"],
            ["Audience", "Smaller", "Larger"],
            ["Chat tools", "Basic, growing", "Channel Points, raids, extensions"],
          ],
        },
        after: ["Kick's numbers are from its help center, updated in October 2026."],
      },
      {
        heading: "What the split means in money",
        paragraphs: [
          "Take a $5 sub. At 95% you keep $4.75. At 50% you keep $2.50. With 10 subs that is $47.50 against $25 a month. But 95% of two subs is less than 50% of six, so the platform where your viewers are still wins.",
        ],
      },
      {
        heading: "Can you stream on Kick and Twitch at the same time?",
        paragraphs: [
          "Yes. Twitch allows simulcasting for everyone without an exclusive contract. The Twitch stream must not look worse than the other one, and you may not use Twitch to send people to your Kick stream. See [how to stream to two platforms at once](/blog/how-to-stream-two-platforms-at-once).",
        ],
      },
      {
        heading: "Who should pick which",
        paragraphs: [],
        list: [
          "**Pick Twitch** for cozy games, art, VTubing and chatting. The viewers, tags and communities are there already.",
          "**Pick Kick** if you already have an audience that will follow you and subscribe.",
          "**Pick both** if your PC and upload can carry it, and answer both chats.",
        ],
        after: ["The setup in OBS is the same. [How to stream on Kick](/blog/how-to-stream-on-kick-setup-guide) covers the key and the settings, and any [overlay pack](/shop) works on both."],
      },
    ],
    faq: [
      { question: "Is Kick easier for small streamers?", answer: "It is easier to start earning, because you only need 5 streamed hours. It is not easier to find viewers, since fewer people watch there." },
      { question: "Is Kick safe for a family-friendly channel?", answer: "You control your own chat and rules, but the site is known for looser content around you. Set moderation up before your first stream." },
    ],
    sources: [SRC.kick, SRC.affiliate, SRC.plus, SRC.simulcast],
  },

  "how-to-stream-two-platforms-at-once": {
    title: "How to Stream on Twitch and YouTube at the Same Time",
    metaTitle: "How to Stream to Twitch & YouTube at the Same Time",
    excerpt:
      "Twitch allows streaming to YouTube, Kick or TikTok at the same time, also for Affiliates. The rules, three ways to do it, and the upload speed you need.",
    keywords: ["stream to twitch and youtube at the same time", "multistreaming", "simulcast twitch rules", "restream twitch youtube", "how to stream on two platforms"],
    answer:
      "Yes, you can stream to Twitch and other platforms at the same time, **even as an Affiliate**, unless you signed an exclusive contract. Use a relay service such as Restream, a multi-output plugin for OBS, or Streamlabs dual output. Twitch's rules: its version can't be worse, and you can't send viewers away.",
    body: [
      {
        heading: "Twitch's simulcasting rules in plain words",
        paragraphs: [],
        list: [
          "**Same quality or better.** Don't give Twitch a smaller or worse picture than the other site.",
          "**Don't lead people away.** No links, QR codes, titles, chat commands or calls to watch your live stream somewhere else.",
          "**No merged chat on screen.** You can read all chats together in a private window, but not show other sites' chat in the Twitch stream.",
          "**Normal links are fine.** Your YouTube or TikTok profile can stay in your About section.",
        ],
        after: ["Twitch says it warns people before it takes action. Partners with an exclusive contract have their own terms."],
      },
      {
        heading: "Three ways to do it",
        paragraphs: [],
        table: {
          columns: ["Method", "Upload you need", "Good for"],
          rows: [
            ["Relay service (Restream and similar)", "One stream, about 6 Mbps", "Normal home internet"],
            ["OBS with a multi-output plugin", "One stream for each site", "Fast upload, no monthly fee"],
            ["Streamlabs dual output", "One horizontal and one vertical", "Twitch plus TikTok"],
          ],
        },
        after: ["Direct output adds up. Two streams at 6,000 kbps need 12 Mbps, and with a third of headroom you want about 18 Mbps of upload. A relay sends one stream from your home and copies it online."],
      },
      {
        heading: "Set it up with a relay service",
        paragraphs: [],
        steps: [
          "Create an account and connect Twitch and YouTube.",
          "In OBS, open **Settings → Stream** and choose the service, or paste its server and key.",
          "Set the bitrate to what the strictest site accepts: 6,000 kbps for Twitch.",
          "Write a separate title for each site.",
          "Do a 5-minute test and open both streams on your phone.",
        ],
      },
      {
        heading: "Horizontal and vertical together",
        paragraphs: [
          "TikTok needs a vertical picture, so one layout can't serve both. Make a second scene at 1080×1920 with its own overlay. Twitch's Dual Format can also send both shapes to Twitch itself since June 2026. See [vertical overlays for TikTok Live](/blog/vertical-overlays-for-tiktok-live).",
        ],
      },
      {
        heading: "Is it worth it for a small channel?",
        paragraphs: [
          "Try it for a month. If five people are split over three chats, each chat looks empty. If one site brings nobody after four weeks, drop it and put the time into clips.",
        ],
      },
    ],
    faq: [
      { question: "Can Twitch Affiliates stream on YouTube at the same time?", answer: "Yes. The rule against it is gone. Affiliates and most Partners can simulcast if they follow the Simulcasting Guidelines." },
      { question: "Can I show YouTube chat on my Twitch stream?", answer: "No. Combining chats is only allowed for your own private use." },
      { question: "Do I need two overlays?", answer: "Not for Twitch, YouTube and Kick. They all use 1920×1080. TikTok needs a vertical one." },
    ],
    sources: [SRC.simulcast, SRC.dual, SRC.broadcast],
  },

  "use-stream-overlays-on-tiktok-live": {
    title: "How to Add an Overlay to TikTok Live (LIVE Studio or OBS)",
    metaTitle: "How to Add an Overlay on TikTok Live (Studio or OBS)",
    excerpt:
      "Add a TikTok Live overlay in LIVE Studio with Add source, or in OBS if you have a stream key. Size 1080×1920. Requirements and steps for both.",
    keywords: ["tiktok live overlay", "tiktok overlay", "how to add overlay on tiktok live", "tiktok live studio overlay", "obs tiktok live"],
    answer:
      "You add an overlay to TikTok Live from a computer, not from the phone app. In **TikTok LIVE Studio**, click **Add source**, choose an image or video, and put it above your camera. With a TikTok **stream key** you can use OBS instead. The overlay should be **1080×1920 pixels** with a transparent background.",
    body: [
      {
        heading: "What you need",
        paragraphs: [],
        table: {
          columns: ["", "TikTok LIVE Studio", "OBS with a stream key"],
          rows: [
            ["Who can use it", "In most regions, accounts at least 30 days old with 50 followers", "Only accounts TikTok gives a key to"],
            ["Computer", "Windows or macOS", "Windows, macOS or Linux"],
            ["Overlays", "Image and video sources", "Everything OBS can do"],
            ["Gifts, goals, LIVE match", "Built in", "In the app or browser"],
            ["Best for", "Most people", "Streamers who already use OBS"],
          ],
        },
        after: ["You must be 18 or older to go live. The follower number changes by region, so check what your own app says."],
      },
      {
        heading: "Add an overlay in TikTok LIVE Studio",
        paragraphs: [],
        steps: [
          "Install LIVE Studio from TikTok's site and log in.",
          "Create a portrait scene.",
          "Click **Add source → Camera** and choose your camera at 1080p and 30 FPS.",
          "Click **Add source** again and add your overlay as an image (PNG) or a video.",
          "Stretch it to fill the frame, then move it above the camera in the source list.",
          "Check the preview, then go live.",
        ],
        after: ["Animated overlays depend on what your version of LIVE Studio accepts. If a WEBM file is refused or shows a black background, use the PNG version."],
      },
      {
        heading: "Add an overlay with OBS",
        paragraphs: [],
        steps: [
          "In OBS, open **Settings → Video** and set both resolutions to 1080×1920.",
          "In **Settings → Stream**, choose Custom and paste TikTok's server address and your stream key.",
          "Add your camera or game, then the overlay as a **Media Source** with Loop on.",
          "Start the stream in OBS and confirm it on TikTok.",
        ],
        after: ["Keep a separate OBS profile and scene collection for TikTok, so your Twitch layout is not touched."],
      },
      {
        heading: "Keep important things out of the way",
        paragraphs: [
          "TikTok puts its own buttons and the chat over your picture, mostly at the bottom and on the right side. Keep your face, titles and goals in the upper middle. [Vertical overlays for TikTok Live](/blog/vertical-overlays-for-tiktok-live) has a map of the safe area.",
        ],
      },
      {
        heading: "Ready-made TikTok overlays",
        paragraphs: [
          "Our [TikTok bundles](/collections/tiktok-bundles) are drawn at 1080×1920, with room for the camera and the chat. A 16:9 Twitch overlay does not fit without cropping.",
        ],
      },
    ],
    faq: [
      { question: "Can I add an overlay on TikTok Live from my phone?", answer: "Not a custom one. The phone app offers effects and stickers. For your own overlay you need LIVE Studio or OBS on a computer." },
      { question: "Why can't I find my TikTok stream key?", answer: "TikTok doesn't give one to every account. If you don't see it, use LIVE Studio." },
      { question: "Is TikTok LIVE Studio free?", answer: "Yes. It is TikTok's own app and costs nothing." },
    ],
    sources: [SRC.tiktok],
  },

  "vertical-overlays-for-tiktok-live": {
    title: "TikTok Live Overlay Size and Safe Zone (1080×1920)",
    metaTitle: "TikTok Live Overlay Size: 1080×1920 and the Safe Zone",
    excerpt:
      "A TikTok Live overlay is 1080×1920 pixels. Keep text and faces out of the bottom third and the right edge, where TikTok shows chat and buttons.",
    keywords: ["tiktok live overlay size", "tiktok live safe zone", "vertical overlay", "tiktok overlay size", "vertical stream overlay"],
    answer:
      "The size of a TikTok Live overlay is **1080×1920 pixels** (9:16). TikTok covers part of it with its own chat, gifts and buttons, so keep faces and text out of the **bottom third**, the **right edge** and the **very top**. The upper middle of the frame is the safe place.",
    body: [
      {
        heading: "Safe zone for a 1080×1920 frame",
        paragraphs: ["TikTok doesn't publish exact numbers for live streams and the app changes, so we use generous margins:"],
        table: {
          columns: ["Area", "Pixels to keep free", "What covers it"],
          rows: [
            ["Top", "About 200", "Your name, viewer count, close button"],
            ["Bottom", "About 640 (a third)", "Chat, comment box, gifts"],
            ["Right side", "About 150", "Buttons and gift effects"],
            ["Left side", "About 60", "Rounded phone corners"],
          ],
        },
        after: ["That leaves an area of about 870×1080 pixels for your face, the game and any text. Decoration can go anywhere, since it doesn't matter if chat covers it."],
      },
      {
        heading: "A vertical layout that works",
        paragraphs: [],
        list: [
          "**Just talking:** camera over the full frame, a thin border, your name under the top bar.",
          "**Gaming:** camera in the top third, game in the middle, art behind the chat.",
          "**Drawing:** canvas in the middle, small camera at the top left.",
          "**VTuber:** the room fills the frame, model in the middle, head at about a quarter from the top.",
        ],
      },
      {
        heading: "Why you can't reuse a Twitch overlay",
        paragraphs: [
          "A 1920×1080 overlay put into a 1080×1920 frame shrinks to 1080×608, less than a third of the height. If you enlarge it to fill the frame, about two thirds of the art is cut away. A vertical overlay has to be drawn vertical.",
        ],
      },
      {
        heading: "Set up a vertical canvas in OBS",
        paragraphs: [],
        steps: [
          "Create a new profile, so your normal stream keeps its settings.",
          "In **Settings → Video**, set Base and Output resolution to 1080×1920.",
          "Create a new scene collection and add the camera, the game and the overlay.",
          "Add a temporary image with the safe zone on top, place everything, then delete it.",
          "Watch a test on your own phone.",
        ],
        after: ["No stream key? Do the same in TikTok LIVE Studio. [How to add an overlay to TikTok Live](/blog/use-stream-overlays-on-tiktok-live) has both ways."],
      },
      {
        heading: "Vertical is not only TikTok",
        paragraphs: [
          "The same 9:16 overlay works for YouTube vertical streams and for the vertical half of Twitch Dual Format, open to all Twitch streamers since June 2026. You can find ready ones in our [TikTok bundles](/collections/tiktok-bundles).",
        ],
      },
    ],
    faq: [
      { question: "Is 720×1280 good enough for TikTok Live?", answer: "It works and has the right shape. 1080×1920 is sharper, and it is easy to scale down." },
      { question: "What format should a TikTok overlay be?", answer: "PNG with transparency for still art. In OBS you can also use an animated WEBM." },
    ],
    sources: [SRC.tiktok, SRC.dual],
  },

  "stream-overlay-for-minecraft": {
    title: "Minecraft Stream Overlay: Layout and Ideas That Keep the HUD Clear",
    metaTitle: "Minecraft Stream Overlay: Best Layout, Size & Ideas",
    excerpt:
      "A Minecraft stream overlay should keep the bottom middle, bottom left and top left free. A map of the HUD, camera spots and five themes that fit.",
    keywords: ["minecraft stream overlay", "minecraft twitch overlay", "stream overlay for minecraft", "minecraft overlay ideas"],
    answer:
      "The best Minecraft stream overlay is a thin 1920×1080 frame with the camera at the **left or right edge, in the middle of the height**. Keep the bottom middle free for the hotbar, hearts and hunger, the bottom left for game chat, and the top left for F3 coordinates.",
    body: [
      {
        heading: "Where Minecraft puts its own information",
        paragraphs: ["This is for Java Edition with the default interface."],
        table: {
          columns: ["Area", "What the game shows", "Cover it?"],
          rows: [
            ["Bottom middle", "Hotbar, hearts, hunger, armor, experience", "Never"],
            ["Center", "Crosshair", "Never"],
            ["Bottom left", "Chat messages", "Only in single player"],
            ["Top left", "F3 coordinates and debug text", "Only if you don't use F3"],
            ["Top middle", "Boss health bars", "Small alerts are fine"],
            ["Top right", "Potion effects, advancement pop-ups", "Small camera is possible"],
            ["Right edge, middle", "Scoreboard on many servers", "Good spot in single player"],
            ["Bottom right", "Subtitles, if turned on", "Good spot for a camera"],
          ],
        },
        after: ["Bedrock Edition is close, but the position and paper doll can appear at the top left. If you change the GUI Scale, check your layout again."],
      },
      {
        heading: "Three layouts to copy",
        paragraphs: [],
        list: [
          "**Survival or cozy building:** camera at the bottom right, thin wooden border, alerts at the top middle.",
          "**Server or multiplayer:** camera at the left edge above the chat, nothing on the right where the scoreboard is.",
          "**Building with much talking:** a second scene with a large camera and the game in a smaller window.",
        ],
        after: ["A camera of about 400×225 pixels is large enough on a 1080p canvas. It covers around 4% of the picture."],
      },
      {
        heading: "Themes that fit Minecraft",
        paragraphs: [],
        list: [
          "**Forest:** greens and wood, a natural match for the Overworld. See [forest overlays](/collections/forest-overlays).",
          "**Pixel art:** the same square style as the game.",
          "**Cottage and cozy room:** for farms, villages and slow building. See [cozy rooms](/collections/cozy-room-overlays).",
          "**Witchy:** purple and candlelight for the Nether, the End and potion days. See [witchy overlays](/collections/witchy-gothic-overlays).",
          "**Cute animals:** [foxes](/collections/fox-overlays), [cats](/collections/cat-overlays), [frogs](/collections/frog-overlays) and [wolves](/collections/wolf-overlays) all live in the game too.",
        ],
      },
      {
        heading: "Readability tips",
        paragraphs: [
          "Minecraft is bright by day and nearly black at night and in caves. Give the camera a solid border of 4 to 6 pixels so you stand out in both. Keep animation slow. The game already has plenty of small movement: water, leaves, mobs.",
        ],
      },
    ],
    faq: [
      { question: "What size is a Minecraft stream overlay?", answer: "1920×1080 pixels, like every 16:9 overlay. The game itself can run at any resolution, OBS scales it to the canvas." },
      { question: "How do I hide the coordinates from viewers?", answer: "Don't open F3 on stream, or cover that corner with your overlay. On servers this helps against stream snipers." },
    ],
  },

  "best-overlays-for-just-chatting": {
    title: "Just Chatting Overlay: Best Layout, Size and Ideas",
    metaTitle: "Just Chatting Overlay: Best Layout, Size & 10 Ideas",
    excerpt:
      "A Just Chatting overlay needs a large camera, visible chat and a calm background. Sizes for a 1920×1080 scene, three layouts and 10 stream ideas.",
    keywords: ["just chatting overlay", "just chatting stream ideas", "just chatting layout", "overlay for just chatting"],
    answer:
      "A good Just Chatting overlay gives your camera **half to two thirds of the screen**, puts the chat next to it, and fills the rest with a calm scene such as a room or a window. On a 1920×1080 canvas, that is a camera of about 1200×675 and a chat box of about 450×800 pixels.",
    body: [
      {
        heading: "Three layouts that work",
        paragraphs: [],
        table: {
          columns: ["Layout", "Camera", "Chat", "Good for"],
          rows: [
            ["Side by side", "1200×675, left", "450×800, right", "Most streams"],
            ["Full camera", "1920×1080", "400 wide, over a dark edge", "A nice real room behind you"],
            ["Scene with a character", "PNGTuber or VTuber, a third of the width", "450×800, opposite side", "No webcam"],
          ],
        },
        after: ["The position of each part in detail is in [the layout guide for chatting streams](/blog/stream-overlay-for-chatting-streams)."],
      },
      {
        heading: "What to look for in the overlay",
        paragraphs: [],
        list: [
          "**Warm light.** It makes skin look better and the stream feel friendly.",
          "**One slow movement:** rain, steam, a sleeping cat. Without a game it is the only motion apart from you.",
          "**A readable chat box** with a dark or solid back.",
          "**Space for a topic line,** so people who join late know what you are talking about.",
        ],
        after: ["Styles that suit it: [cozy rooms](/collections/cozy-room-overlays), [cats](/collections/cat-overlays), [lofi](/collections/lofi-overlays) and [night sky](/collections/night-sky-overlays)."],
      },
      {
        heading: "10 Just Chatting stream ideas",
        paragraphs: [],
        list: [
          "Rate your viewers' setups or pets.",
          "Tier list of snacks, games or cartoons.",
          "Two truths and a lie, with a poll.",
          "Plan your week together.",
          "React to your own first stream.",
          "Slow craft or drawing while you talk.",
          "Unpack mail or tidy your desk.",
          "Ask chat for advice on one real choice.",
          "Quiz made by viewers with Channel Points.",
          "Sunday recap: best clip, best book, best meal.",
        ],
      },
    ],
    faq: [
      { question: "Should chat be visible on a Just Chatting stream?", answer: "Yes. The talk is the content, and people watching a clip or on a TV can't follow it without seeing the messages." },
      { question: "Do I need a webcam for Just Chatting?", answer: "No. A [PNGTuber](/blog/pngtuber-vs-vtuber-difference) in a cozy room works well and needs only a microphone." },
    ],
  },

  "starting-soon-screen-that-keeps-viewers": {
    title: "Starting Soon Screen: Size, Ideas and How to Make One",
    metaTitle: "Starting Soon Screen: Size, Ideas & OBS Setup (2026)",
    excerpt:
      "A Starting Soon screen should be 1920×1080, run 5 to 10 minutes, and show a countdown, music and today's topic. How to make one in OBS, with ideas.",
    keywords: ["starting soon screen", "stream starting soon", "twitch starting soon screen", "starting soon overlay", "starting soon countdown obs"],
    answer:
      "A Starting Soon screen is the scene viewers see before a stream begins. Make it **1920×1080 pixels**, keep it on for **5 to 10 minutes**, and show three things: a countdown, music, and one line about today's stream. Slow movement helps, because a still picture looks like a frozen stream.",
    body: [
      {
        heading: "Make a Starting Soon screen in OBS",
        paragraphs: [],
        steps: [
          "Create a new scene called Starting Soon.",
          "Add your screen: **Media Source** with Loop for a video, or **Image** for a picture.",
          "Add a countdown. In OBS, open **Tools → Scripts**, click **+** and choose **countdown.lua**, then link it to a Text source. Or add a timer from StreamElements as a Browser source.",
          "Add music as its own source, so you can turn it down without touching the rest.",
          "Turn your microphone off in this scene.",
          "Give the scene a key in **Settings → Hotkeys**, and use a soft Fade to your main scene.",
        ],
      },
      {
        heading: "What to do in each minute",
        paragraphs: [],
        table: {
          columns: ["Time", "On screen", "You"],
          rows: [
            ["0 to 2 min", "Screen, music, countdown", "Post your link, check that sound works"],
            ["2 to 5 min", "Add today's topic", "Greet people in chat"],
            ["5 to 8 min", "Show a question for chat", "Answer by typing"],
            ["Last minute", "Music fades", "Mic on, camera check, go"],
          ],
        },
        after: ["Longer than ten minutes costs you viewers. New people can't know if anything will happen, and this scene is also your picture in the Twitch directory."],
      },
      {
        heading: "Starting Soon screen ideas",
        paragraphs: [],
        list: [
          "A window with rain and a lamp that switches on.",
          "Your mascot asleep, waking up in the last minute.",
          "A train ride at sunset with lofi music.",
          "A tea shop with a sign: opening soon.",
          "A forest with fireflies for horror or fantasy nights.",
        ],
        after: ["You can get finished ones in our [Starting Soon screens](/collections/starting-soon-screens). Every full [overlay pack](/shop) has one as well, with matching BRB and Ending screens."],
      },
      {
        heading: "Which music is safe?",
        paragraphs: [
          "Use music that is licensed for streaming. Songs from your normal playlist can get your VOD muted. [Music for your Starting Soon screen](/blog/starting-soon-screen-music-ideas) lists where to find it.",
        ],
      },
    ],
    faq: [
      { question: "How long should a Starting Soon screen be?", answer: "Five minutes for a small channel, ten at most. That is enough for notifications to arrive and for you to check the sound." },
      { question: "Do small streamers need a Starting Soon screen?", answer: "It helps. It gives you time to test sound and gives early viewers something better than an empty desktop." },
      { question: "What size is a Starting Soon screen?", answer: "1920×1080 pixels for Twitch, YouTube and Kick. 1080×1920 for TikTok Live." },
    ],
  },

  "how-much-do-stream-overlays-cost": {
    title: "How Much Does a Twitch Overlay Cost? (2026 Prices)",
    metaTitle: "How Much Does a Twitch Overlay Cost? 2026 Prices",
    excerpt:
      "A ready-made Twitch overlay pack costs about $10, a custom one from $25 to $400. Real prices from 216 packs, and when a custom overlay is worth it.",
    keywords: ["how much does a twitch overlay cost", "twitch overlay price", "custom twitch overlay cost", "how much do stream overlays cost"],
    answer:
      "A ready-made Twitch overlay pack costs **about $10**. We counted the 216 overlay packs in our own shop, and the middle price is **$9.84**. Other shops can charge more. A custom Twitch overlay costs more, from about **$25 to $150** on Fiverr and **$99.87 to $399.50** from our studio. Free overlays exist but are shared by many channels.",
    body: [
      {
        heading: "Overlay prices by type",
        paragraphs: [],
        table: {
          columns: ["Type", "Price", "What you get"],
          rows: [
            ["Free overlay", "$0", "One or a few screens that many others use"],
            ["Ready-made pack (our shop)", "About $9 to $10", "Screens, alerts, panels and often emotes in one style"],
            ["Badges, emotes or panels alone (our shop)", "About $3 to $7", "One part of the set"],
            ["Custom, freelance designer", "About $25 to $150", "Depends on screens, animation and revisions"],
            ["Custom, our studio", "$99.87 to $399.50", "A theme drawn for you"],
            ["Subscription library", "Paid every month", "Access that can end with the plan"],
          ],
        },
        after: ["Our own numbers are from December 29, 2026: 216 packs with half of them between $8.96 and $10.24, and 79 smaller sets with half of them between $2.60 and $6.80. The freelance range comes from Fiverr offers we looked at in the same month."],
      },
      {
        heading: "What makes an overlay more expensive?",
        paragraphs: [],
        list: [
          "**Animation.** Moving screens take far longer to make than still ones.",
          "**The number of parts.** Four screens, alerts, panels, emotes and a transition are days of work.",
          "**A character drawn for you.** This is where most of a custom price goes.",
          "**Revisions and rights.** Ask how many changes are included and what you may do with the art.",
        ],
      },
      {
        heading: "When is a custom overlay worth it?",
        paragraphs: [
          "When people already know your channel and you have a mascot, a story or a style nobody sells. Before that, a ready-made pack for about $10 does the job, and you can replace it later without regret.",
          "If you do order one, a clear brief saves money. The free [overlay brief tool](/free-tools/overlay-brief) writes it with you, and [custom overlays](/custom) shows what our studio offers.",
        ],
      },
      {
        heading: "A sensible first budget",
        paragraphs: [],
        steps: [
          "Start with the [free starter pack](/free-pack) for your first streams.",
          "After a month, buy one [animated pack](/shop) in a theme you will keep for a year.",
          "Add badges and emotes when you can offer subs.",
          "Think about custom work once the channel earns enough to pay for it.",
        ],
      },
    ],
    faq: [
      { question: "Do I pay for an overlay once or every month?", answer: "Packs sold as downloads are paid once. Subscription sites charge every month, and you may lose access when you stop." },
      { question: "Can I use one pack on Twitch, YouTube and Kick?", answer: "With our packs, yes. The license covers your own channels on every platform. Check this with other sellers." },
      { question: "Are cheap overlays bad?", answer: "No. The price is low because the same pack is sold many times. Look at the preview, the list of files and the reviews." },
    ],
  },

  "best-budget-streaming-gear": {
    title: "Budget Streaming Setup: What to Buy First With $0 to $200",
    metaTitle: "Budget Streaming Setup: What to Buy First ($0 to $200)",
    excerpt:
      "A budget streaming setup starts with a microphone, then a light, then a webcam. What to do with $0, $50, $100 and $200, and what to skip at first.",
    keywords: ["budget streaming setup", "cheap streaming setup", "streaming equipment for beginners", "budget streaming gear"],
    answer:
      "For a budget streaming setup, buy in this order: **microphone, light, webcam**. About $50 covers a basic USB mic, $100 adds a light and a cheap overlay, and $200 adds a 1080p webcam and headphones. You can also start with $0: a headset, free OBS and a free overlay are enough for a first stream.",
    body: [
      {
        heading: "What to do with each budget",
        paragraphs: ["This is a plan, not a price list. Prices differ by country and shop, and used gear is often half."],
        table: {
          columns: ["Budget", "Buy", "Use for free"],
          rows: [
            ["$0", "Nothing", "Phone or gaming headset as mic, OBS, [free overlay pack](/free-pack)"],
            ["About $50", "USB microphone", "Window light, PNGTuber instead of a camera"],
            ["About $100", "Add a small LED light and an [overlay pack](/shop)", "OBS filters for the mic"],
            ["About $200", "Add a 1080p webcam and closed headphones", "Free chat bot and alerts"],
          ],
        },
      },
      {
        heading: "Why the microphone comes first",
        paragraphs: [
          "People watch a dark picture for hours if the voice is pleasant. They leave a sharp picture with echo in seconds. A simple mic close to your mouth, with the [right OBS filters](/blog/best-microphone-settings-for-streaming), sounds better than an expensive one on the other side of the desk.",
        ],
      },
      {
        heading: "Why a light beats a better camera",
        paragraphs: [
          "Small camera sensors need light. In a dark room even a good webcam gives a grainy, soft picture. Put a lamp in front of you, a little above your eyes, with paper or a white wall to soften it. More free tricks are in [how to improve webcam quality](/blog/how-to-improve-webcam-quality).",
        ],
      },
      {
        heading: "What to skip at first",
        paragraphs: [],
        list: [
          "**Stream deck:** hotkeys on your keyboard do the same.",
          "**Capture card:** only for consoles or a second PC.",
          "**Green screen:** a tidy corner looks better than a bad cut-out.",
          "**Second PC:** a graphics card with a hardware encoder has made it unnecessary for most people.",
          "**Audio interface:** only when you change to an XLR microphone.",
        ],
      },
      {
        heading: "What about the PC?",
        paragraphs: [
          "If it runs your game, try streaming at 720p before you buy anything. [What PC you need to stream](/blog/streaming-pc-requirements) shows which part limits you.",
        ],
      },
    ],
    faq: [
      { question: "Can I start streaming with only a laptop?", answer: "Yes. Use the headset you own, stream at 720p and choose light games. Upgrade when you know you enjoy it." },
      { question: "Is a phone good as a webcam?", answer: "Often better than a cheap webcam. Recent phones can work as a camera over USB, on some systems without an extra app." },
    ],
  },
};
