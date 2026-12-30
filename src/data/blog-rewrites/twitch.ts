import type { BlogRewrite } from "@/lib/types";
import { SRC } from "./sources";

/** Rewritten articles about Twitch: sizes, rules, money and channel tools. */
export const TWITCH_REWRITES: Record<string, BlogRewrite> = {
  "twitch-panels-not-showing-fix": {
    title: "Twitch Panels Not Showing? 6 Fixes That Work",
    metaTitle: "Twitch Panels Not Showing? 6 Fixes That Work (2026)",
    excerpt:
      "Twitch panels only show in the About section of your channel page, not over the live player. Turn on Edit Panels, add an image and save. Six fixes.",
    keywords: ["twitch panels not showing", "twitch panels not working", "twitch panels disappeared", "edit panels twitch"],
    answer:
      "Twitch panels appear only in the **About** section of your channel page. While you are live, viewers have to scroll below the player or open the About tab to see them. If they are missing there too, turn on **Edit Panels**, add a panel with an image or text, and click **Submit**.",
    body: [
      {
        heading: "Find your problem",
        paragraphs: [],
        table: {
          columns: ["What you see", "Likely cause", "Fix"],
          rows: [
            ["No panels at all", "They were never saved, or you are not on the About section", "1 and 2"],
            ["Panels show for you, not for others", "Browser cache", "4"],
            ["The image does not upload", "File too big or wrong format", "3"],
            ["Panels missing on a phone", "The app shows them under About", "5"],
            ["An extension panel is blank", "The extension is off or blocked", "6"],
          ],
        },
      },
      {
        heading: "The 6 fixes",
        paragraphs: [],
        steps: [
          "**Open the right place.** Go to your channel page, click your name, then **About**. Panels are not shown over the video.",
          "**Turn on Edit Panels** at the top of the About section, click the **+** box, choose **Add a Text or Image Panel**, fill it in and click **Submit**.",
          "**Make the image smaller.** Use a PNG or JPG that is 320 pixels wide and under 1 MB.",
          "**Refresh without the cache:** Ctrl+F5 on Windows, Cmd+Shift+R on Mac. Then look at your channel in a private window.",
          "**On a phone,** open your channel in the Twitch app and tap **About**. You add and edit panels from a computer.",
          "**For extension panels,** open **Creator Dashboard → Extensions → My Extensions** and check that the panel is activated. Ad blockers can hide them too.",
        ],
      },
      {
        heading: "Can viewers see panels while you are live?",
        paragraphs: [
          "Yes, but only if they scroll down to About. When you are offline, the About section is much easier to reach. That is why panels matter most between streams, and why the schedule should be one of the first two.",
        ],
      },
      {
        heading: "Panels that are worth adding",
        paragraphs: [
          "Start with four: About Me, Schedule, Rules and Socials. Add Support once people ask how to tip. Sizes and order are in the [panel size guide](/blog/twitch-panel-size-guide), and our [panel packs](/collections/panel-packs) come ready at 320 pixels wide.",
        ],
      },
    ],
    faq: [
      { question: "Why did my Twitch panels disappear?", answer: "Most often the page is cached or you are looking at the Home tab instead of About. Refresh with Ctrl+F5 and open About before you add them again." },
      { question: "Do I need to be an Affiliate to have panels?", answer: "No. Every Twitch account can add panels to its channel page." },
      { question: "How do I put a link in a panel?", answer: "Paste the full address, starting with https://, in the Image Links To field. The description also accepts Markdown links." },
    ],
    sources: [SRC.panels],
  },

  "twitch-panel-size-guide": {
    title: "Twitch Panel Size: 320 Pixels Wide, and What Else to Know",
    metaTitle: "Twitch Panel Size 2026: Width, Height & File Limit",
    excerpt:
      "Twitch panels are 320 pixels wide. Keep the height between 60 and 300 pixels and the file under 1 MB. Sizes, order and text for a tidy channel page.",
    keywords: ["twitch panel size", "twitch panels size", "twitch panel dimensions", "twitch panels"],
    answer:
      "Twitch panels are **320 pixels wide**. The height is up to you: 60 to 100 pixels works for a title bar and up to 300 for a picture. Save them as PNG or JPG and keep each file **under 1 MB**, because Twitch's own help pages give different limits and 1 MB is safe for both.",
    body: [
      {
        heading: "Which height for which panel?",
        paragraphs: ["The width never changes. The height decides how much of the page one panel takes."],
        table: {
          columns: ["Panel type", "Size", "Use it for"],
          rows: [
            ["Title bar", "320×60 to 320×100", "A heading above normal text"],
            ["Button", "320×100 to 320×160", "Links: Discord, socials, tips"],
            ["Picture", "320×200 to 320×300", "A schedule or an About Me card"],
          ],
        },
      },
      {
        heading: "Should you upload at double size?",
        paragraphs: [
          "Designing at 640 pixels and exporting at 320 is a good habit, because the art stays clean. Uploading the 640 version gains little, since Twitch shows it at 320, and the bigger file is more likely to hit the limit.",
        ],
      },
      {
        heading: "The order that works",
        paragraphs: [],
        steps: [
          "**About Me:** two lines on who you are and what you stream.",
          "**Schedule:** days, hours and your time zone.",
          "**Rules:** short, so your mods have something to point to.",
          "**Socials or Discord:** one link each.",
          "**Support:** tips or a wishlist, if you want them.",
        ],
        after: ["Panels fill the page from left to right, so the first two or three are the ones most people see."],
      },
      {
        heading: "How to add a panel",
        paragraphs: [
          "Open your channel page, click **About**, switch on **Edit Panels** and click the **+** box. Upload the image, paste a full https:// link if it should be clickable, write the description and click **Submit**. If nothing shows up, go through [the fixes for missing panels](/blog/twitch-panels-not-showing-fix).",
        ],
      },
      {
        heading: "Ready-made panels",
        paragraphs: [
          "Matching panels are in every [overlay pack](/shop), and the [free Cozy Starter Pack](/free-pack) includes 28 of them. If you only need panels, look at the [panel packs](/collections/panel-packs).",
        ],
      },
    ],
    faq: [
      { question: "Can Twitch panels be animated?", answer: "Twitch's panel upload is made for still images. Keep movement for your overlay and alerts." },
      { question: "How many panels can I add?", answer: "More than you need. Five or six is plenty. Beyond that, visitors stop reading." },
    ],
    sources: [SRC.panels, SRC.channelPage],
  },

  "twitch-emote-sizes-explained": {
    title: "Twitch Emote Size: 112, 56 and 28 Pixels Explained",
    metaTitle: "Twitch Emote Size 2026: 112, 56, 28 px and File Limits",
    excerpt:
      "Twitch emotes are square PNGs at 112×112, 56×56 and 28×28 pixels, up to 1 MB. Or upload one image and let Twitch resize it. Animated limits included.",
    keywords: ["twitch emote size", "twitch emotes", "twitch emote dimensions", "animated emote size twitch"],
    answer:
      "Twitch emotes are square PNG files with a transparent background at **112×112, 56×56 and 28×28 pixels**, up to 1 MB each. You can also upload one square image between 112 and 4096 pixels and let Twitch make the three sizes. In chat, most people see the **28-pixel** version.",
    body: [
      {
        heading: "Emote requirements",
        paragraphs: [],
        table: {
          columns: ["", "Static emote", "Animated emote"],
          rows: [
            ["Format", "PNG", "GIF"],
            ["Auto-resize", "One square file, 112 to 4096 px", "One square file, 112 to 4096 px"],
            ["Manual", "28, 56 and 112 px", "28, 56 and 112 px"],
            ["File size", "Up to 1 MB", "1 MB, or 512 KB per file in manual mode"],
            ["Extra rules", "Transparent background", "60 frames at most, no strong flashing"],
          ],
        },
        after: ["An older Twitch page still says 100 KB per file for manual uploads. If you stay under that, you meet both rules."],
      },
      {
        heading: "Auto-resize or manual?",
        paragraphs: [
          "Auto-resize is fine for simple, bold art. Use manual when the small version looks muddy, because you can then draw a simpler 28-pixel version: a thicker outline, fewer details, a larger face.",
        ],
      },
      {
        heading: "Design for 28 pixels first",
        paragraphs: ["At 28 pixels an emote has only 784 pixels in total, one sixteenth of the big version. What survives:"],
        list: [
          "One face or one object that fills the square.",
          "An outline of 6 to 8 pixels on a 112-pixel canvas, so it is still about 2 pixels wide in chat.",
          "Strong contrast on both dark and light chat backgrounds.",
          "One word at most, in thick letters.",
        ],
        after: ["Test it in the free [emote previewer](/free-tools/emote-previewer). It shows your art in a chat at real size."],
      },
      {
        heading: "Who can upload emotes?",
        paragraphs: [
          "Since May 2026 Twitch has been opening subscriptions, Bits and emotes to eligible streamers worldwide, not only to Affiliates and Partners. New uploads may be reviewed before they go live. Check **Creator Dashboard → Viewer Rewards → Emotes** to see your slots.",
        ],
      },
      {
        heading: "Make all sizes at once",
        paragraphs: [
          "Drop one picture into the free [emote resizer](/free-tools/emote-resizer) and download every emote and badge size as a zip. Nothing is uploaded: it runs in your browser. Prefer ready-made art? See our [emote packs](/collections/emote-packs).",
        ],
      },
    ],
    faq: [
      { question: "Why does my emote look blurry in chat?", answer: "The art has too much detail for 28 pixels, or it was enlarged from a small file. See [how to fix blurry emotes](/blog/why-are-my-twitch-emotes-blurry)." },
      { question: "Can I use a JPG?", answer: "No. Emotes must be PNG, or GIF when animated. JPG has no transparent background." },
    ],
    sources: [SRC.emotes, SRC.emoteGuide, SRC.monetization],
  },

  "why-are-my-twitch-emotes-blurry": {
    title: "Why Are My Twitch Emotes Blurry? 4 Causes and Fixes",
    metaTitle: "Why Are My Twitch Emotes Blurry? 4 Causes & Fixes",
    excerpt:
      "Twitch emotes look blurry when the art has too much detail for 28 pixels or was enlarged from a small file. Four causes, and how to export them sharp.",
    keywords: ["twitch emotes blurry", "blurry emotes twitch", "emote looks blurry", "how to make emotes not blurry"],
    answer:
      "Twitch emotes look blurry for two main reasons: the picture was **enlarged** from a small file, or it has **too much detail for 28×28 pixels**, the size most viewers see in chat. Start from a master of at least 1000 pixels, thicken the lines, scale down, and upload your own 28-pixel version.",
    body: [
      {
        heading: "Find the cause",
        paragraphs: [],
        table: {
          columns: ["What it looks like", "Cause", "Fix"],
          rows: [
            ["Soft at every size", "The master was smaller than 112 px and got enlarged", "Redraw or export it bigger, then scale down"],
            ["Sharp when big, muddy in chat", "Too much detail for 28 px", "Upload a simpler 28 px version"],
            ["Dirty dots around the edges", "The file was a JPG once", "Export a PNG from the original art"],
            ["A white or gray halo", "Soft edges cut from a white background", "Remove the background again, or add an outline"],
          ],
        },
      },
      {
        heading: "How to export a sharp emote",
        paragraphs: [],
        steps: [
          "Work on a square canvas of 1000 pixels or more, with a transparent background.",
          "Crop close. The subject should touch at least two sides of the square.",
          "Make the outline thick: about 6% of the width, or 60 pixels on a 1000-pixel canvas.",
          "Scale down in one step from the master to 112, to 56 and to 28. Don't make the small one from the medium one.",
          "Look at the 28-pixel file at 100% zoom. If you can't tell what it is, remove details and export again.",
          "In Twitch, choose manual upload so your own 28-pixel file is used.",
        ],
      },
      {
        heading: "Pixel art is different",
        paragraphs: [
          "For pixel art, scale with **Nearest Neighbor**, not Bicubic. Draw at 28×28 and enlarge by exactly 2 and 4 to get 56 and 112. Any other factor breaks the pixel grid.",
        ],
      },
      {
        heading: "Do it in one step",
        paragraphs: [
          "The free [emote resizer](/free-tools/emote-resizer) makes all three sizes from one master, and the [previewer](/free-tools/emote-previewer) shows them in a chat window. File limits are in the [emote size guide](/blog/twitch-emote-sizes-explained).",
        ],
      },
    ],
    faq: [
      { question: "Are emotes blurry only on my screen?", answer: "Possibly. If your browser is zoomed to 110% or 125%, every emote is scaled and looks softer. Press Ctrl+0 and check again." },
      { question: "Can I replace an emote without losing the slot?", answer: "Yes. Delete the old one in the Emotes page and upload the new version. It may be reviewed again." },
    ],
    sources: [SRC.emotes],
  },

  "twitch-sub-badge-sizes-guide": {
    title: "Twitch Sub Badge Size: 72, 36 and 18 Pixels",
    metaTitle: "Twitch Sub Badge Size 2026: 72, 36 and 18 Pixels",
    excerpt:
      "Twitch sub badges are PNG files at 72×72, 36×36 and 18×18 pixels, best kept under 25 KB each. Sizes, loyalty months and design tips that survive 18 px.",
    keywords: ["twitch sub badge size", "sub badges twitch", "twitch badge size", "bit badge size"],
    answer:
      "Twitch sub badges are square PNG files at **72×72, 36×36 and 18×18 pixels** with a transparent background. Keep each file under **25 KB**. The 18-pixel version is the one next to names in chat, so design that one first.",
    body: [
      {
        heading: "Badge sizes and where they appear",
        paragraphs: [],
        table: {
          columns: ["Size", "Where it is used", "What fits"],
          rows: [
            ["18×18", "Chat, on normal screens", "One shape, two colors"],
            ["36×36", "Chat, on sharper screens", "A shape with one detail"],
            ["72×72", "Larger views and very sharp screens", "Shading and small extras"],
          ],
        },
        after: ["Bit badges use the same three sizes. Badge flair, the small extra for Tier 2 and Tier 3 subscribers, has its own upload and a limit of 25 KB per file."],
      },
      {
        heading: "Plan the loyalty steps",
        paragraphs: ["Badges change as someone stays subscribed. A set works when a viewer can see the progress without reading anything. One simple plan:"],
        table: {
          columns: ["Months", "Change", "Example: a jar"],
          rows: [
            ["1", "The plain shape", "Empty jar"],
            ["3", "Add a color", "A green leaf inside"],
            ["6", "Add an object", "A small frog"],
            ["12", "Add light", "The jar glows"],
            ["24 and more", "Add a frame or crown", "Gold lid"],
          ],
        },
      },
      {
        heading: "Make them readable at 18 pixels",
        paragraphs: [],
        list: [
          "Use the same outline shape for the whole set, so it looks like one family.",
          "Change the color or the fill between steps, not tiny details.",
          "Leave no empty border. Every pixel counts at this size.",
          "Check them on dark and light chat with the free [previewer](/free-tools/emote-previewer).",
        ],
      },
      {
        heading: "Upload them",
        paragraphs: [
          "Go to **Creator Dashboard → Viewer Rewards** and open the subscriber badges section. Upload the three sizes for each month. The [free resizer](/free-tools/emote-resizer) makes them from one picture, or pick a finished set from our [badges and bits](/collections/badges-bits-icons).",
        ],
      },
    ],
    faq: [
      { question: "Can sub badges be animated?", answer: "No. Sub badges are still PNG images. Only emotes can be animated." },
      { question: "How many badges do I need to start?", answer: "Three is enough: 1, 3 and 6 months. Add 12 months before your first subscriber gets there." },
    ],
    sources: [SRC.badges],
  },

  "how-to-make-a-twitch-offline-banner": {
    title: "Twitch Offline Banner: Size, Ideas and How to Upload It",
    metaTitle: "Twitch Offline Banner Size, Ideas & How to Upload (2026)",
    excerpt:
      "A Twitch offline banner works best at 1920×1080 pixels, as a still PNG or JPG. What to write on it, four ideas, and where to upload it.",
    keywords: ["twitch offline banner", "twitch offline banner size", "twitch banner", "video player banner twitch", "twitch offline screen"],
    answer:
      "Make a Twitch offline banner at **1920×1080 pixels**, the shape of the video player, and save it as PNG or JPG. Twitch calls it the **Video Player Banner**. Upload it under **Creator Dashboard → Settings → Channel → Brand**. It fills the player whenever you are not live.",
    body: [
      {
        heading: "Offline banner or profile banner?",
        paragraphs: ["Twitch has two banners and people mix them up."],
        table: {
          columns: ["", "Offline banner", "Profile banner"],
          rows: [
            ["Twitch's name for it", "Video Player Banner", "Profile Banner"],
            ["Size", "1920×1080", "1200×480"],
            ["Where it shows", "In the player when you are offline", "Behind your channel name"],
            ["Best content", "Name, schedule, one link", "Art only, main part on the left"],
          ],
        },
        after: ["Twitch doesn't support animated player banners, so export a still image. It publishes no exact size for this one. 1920×1080 is what fits the 16:9 player."],
      },
      {
        heading: "How to upload it",
        paragraphs: [],
        steps: [
          "Open **Creator Dashboard → Settings → Channel** and choose the **Brand** tab.",
          "Scroll to **Video Player Banner** and click **Update**.",
          "Select your PNG or JPG and save.",
          "Open your channel in a private window. It can take a few minutes to change.",
        ],
      },
      {
        heading: "What to put on it",
        paragraphs: ["Someone who lands on an offline channel has two questions: who is this, and when are they back? Answer both and stop."],
        list: [
          "Your channel name, large.",
          "Your days and hours, with the time zone.",
          "One place to follow you: Discord, TikTok or YouTube.",
        ],
        after: ["Keep the text in the middle. Small players and phone screens cover or cut the edges, and text under about 48 pixels high can't be read on a phone."],
      },
      {
        heading: "Offline banner ideas",
        paragraphs: [],
        list: [
          "**Sleeping mascot:** your character in bed with a Back Soon sign.",
          "**Closed shop:** a cozy window with the opening hours on the door.",
          "**Night version of your overlay:** the same room with the lights off.",
          "**Week planner:** seven small boxes with the stream days marked.",
        ],
        after: ["Our [overlay packs](/shop) come with an offline screen in the same style as the overlay, and the [free pack](/free-pack) has one too."],
      },
    ],
    faq: [
      { question: "Why is my offline banner not showing?", answer: "Refresh with Ctrl+F5 first. If a past video plays in the player instead, the banner stays hidden behind it." },
      { question: "Can I use a GIF?", answer: "Don't count on it. Twitch says animated player banners are not supported." },
    ],
    sources: [SRC.channelPage],
  },

  "how-to-make-a-twitch-thumbnail": {
    title: "Twitch Thumbnail Size and How to Set One (Live vs VOD)",
    metaTitle: "Twitch Thumbnail Size: How to Set One (Live vs VOD)",
    excerpt:
      "You can't upload a thumbnail for a live Twitch stream: Twitch takes it from your video. For VODs and highlights use 1280×720. How to look good in both.",
    keywords: ["twitch thumbnail size", "twitch thumbnail", "how to change twitch thumbnail", "twitch vod thumbnail"],
    answer:
      "Twitch makes the thumbnail of a **live stream** by itself from what is on your screen, so there is nothing to upload. For **VODs, highlights and uploads** you can add your own image: use **1280×720 pixels**, JPG or PNG, with a few large words.",
    body: [
      {
        heading: "Live preview or VOD thumbnail",
        paragraphs: [],
        table: {
          columns: ["", "Live stream", "VOD, highlight, upload"],
          rows: [
            ["Who makes it", "Twitch, from your stream", "You, or Twitch if you add nothing"],
            ["Can you upload one?", "No", "Yes, in the Video Producer"],
            ["Size to use", "Your stream picture", "1280×720"],
            ["How to improve it", "Improve the scene", "Design an image"],
          ],
        },
      },
      {
        heading: "Make your live preview look good",
        paragraphs: ["The preview is a tiny picture of your scene, so the scene itself has to work small."],
        list: [
          "Keep your camera or avatar large enough to be recognized at the size of a postage stamp.",
          "Use a clear overlay style. A distinct shape or color is easier to spot than small decoration.",
          "Don't stay on Starting Soon for half an hour. During that time it is your preview.",
          "Light your face. A dark camera box becomes a black square.",
        ],
      },
      {
        heading: "Set a thumbnail for a VOD or highlight",
        paragraphs: [],
        steps: [
          "Design a 1280×720 image with one subject and three or four words at most.",
          "Open **Creator Dashboard → Content → Video Producer**.",
          "Click the video to open the edit panel.",
          "Under the thumbnail, choose one of the frames or upload your image, then save.",
        ],
      },
      {
        heading: "Use the same look every time",
        paragraphs: [
          "Two colors and one font make your videos easy to recognize in a list. Get matching hex codes from the free [palette generator](/free-tools/palette-generator), and reuse the character from your [overlay](/shop).",
        ],
      },
    ],
    faq: [
      { question: "How often does the live thumbnail change?", answer: "Twitch refreshes it every few minutes while you are live. You can't trigger it yourself." },
      { question: "What size is a YouTube live thumbnail?", answer: "1280×720 as well, and YouTube does let you upload it before you go live." },
    ],
    sources: [SRC.vods],
  },

  "twitch-affiliate-requirements-explained": {
    title: "Twitch Affiliate Requirements in 2026, Explained Simply",
    metaTitle: "Twitch Affiliate Requirements 2026 (New, Lower Numbers)",
    excerpt:
      "Twitch Affiliate now needs 25 followers, 4 hours streamed, 4 different days and an average of 3 viewers, within 30 days. What changed and how to get there.",
    keywords: ["twitch affiliate requirements", "twitch affiliate requirements 2026", "how to become twitch affiliate", "twitch affiliate 25 followers"],
    answer:
      "To become a Twitch Affiliate you need, within the last 30 days: **25 followers, 4 hours streamed, streams on 4 different days, and an average of 3 viewers on 4 days**. You also need two-factor authentication, and streamers under 18 need a parent or guardian. Older guides that say 50 followers are out of date.",
    body: [
      {
        heading: "Old and new requirements",
        paragraphs: [],
        table: {
          columns: ["Requirement", "Before", "Now"],
          rows: [
            ["Followers", "50", "25"],
            ["Time streamed", "500 minutes", "4 hours"],
            ["Different days", "7", "4"],
            ["Average viewers", "3", "3, on 4 different days"],
            ["Period", "30 days", "30 days"],
          ],
        },
        after: ["Follow your progress in **Creator Dashboard → Insights → Achievements**. The invitation comes by email and as a notification once every goal is met."],
      },
      {
        heading: "Do you still need Affiliate to earn?",
        paragraphs: [
          "Less than before. In May 2026 Twitch opened subscriptions, Bits, emotes, badges and Channel Points to eligible streamers around the world, before they reach Affiliate. To be **paid out**, you still need to be an Affiliate or Partner, and you need at least $50 in your balance.",
        ],
      },
      {
        heading: "How to reach an average of 3 viewers",
        paragraphs: ["Followers and hours come with time. The average is the hard part, because every empty hour pulls it down."],
        list: [
          "**Stream shorter.** Ninety minutes with four people beats five hours with one.",
          "**Repeat the same days and hours,** so the same people can come back.",
          "**Tell people first.** Post in your Discord or on TikTok 30 minutes before you start.",
          "**Pick a smaller category.** In a huge game you are at the bottom of a long list.",
          "**Talk even when chat is quiet.** See [what to say when nobody is watching](/blog/what-to-say-when-nobody-is-watching).",
        ],
      },
      {
        heading: "A plan for four streams",
        paragraphs: [
          "Four streams of 90 minutes in two weeks give you six hours on four days, so two requirements are done. That leaves the 25 followers and the average, which depend on people rather than time. A clear schedule panel and a [finished-looking channel](/blog/how-to-make-your-twitch-channel-look-professional) help new visitors decide to follow.",
        ],
      },
    ],
    faq: [
      { question: "Do my own views count?", answer: "Don't rely on it. Watching your own stream on extra devices is not a real audience, and artificial viewers break Twitch's rules." },
      { question: "How long does it take to become an Affiliate?", answer: "The minimum is four streaming days. Most of the time goes into finding three regular viewers." },
      { question: "Can I stream on Kick or YouTube as an Affiliate?", answer: "Yes. Twitch allows streaming to several sites at once if you follow its [simulcasting rules](/blog/how-to-stream-two-platforms-at-once)." },
    ],
    sources: [SRC.affiliate, SRC.monetization],
  },

  "how-much-money-do-small-streamers-make": {
    title: "How Much Do Small Twitch Streamers Make?",
    metaTitle: "How Much Do Small Twitch Streamers Make? (2026 Numbers)",
    excerpt:
      "Ten Tier 1 subs earn a small Twitch streamer about $30 a month before tax. What subs, Bits and tips really pay, with examples and the $50 payout rule.",
    keywords: ["how much do small streamers make", "how much do twitch streamers make", "twitch sub money", "twitch payout threshold"],
    answer:
      "A small Twitch streamer keeps about **half of each subscription**, so roughly **$3 from a $5.99 Tier 1 sub** in the US, plus **1 cent per Bit**. Ten subs and 1,000 Bits come to about $40 a month before tax. Twitch pays out once you reach **$50**.",
    body: [
      {
        heading: "What each thing pays",
        paragraphs: [],
        table: {
          columns: ["Source", "What you get", "Good to know"],
          rows: [
            ["Tier 1 sub ($5.99 in the US)", "About $3", "Less in countries with lower prices"],
            ["Bits", "$0.01 each", "1,000 Bits is $10"],
            ["Direct tips", "Nearly all of it", "The payment service takes a fee"],
            ["Ads", "Small and unpredictable", "Depends on viewers and country"],
            ["Kick sub", "95% of the price", "After 5 hours streamed on Kick"],
          ],
        },
      },
      {
        heading: "Three example months",
        paragraphs: ["These are simple sums with the numbers above, not averages of real channels."],
        table: {
          columns: ["Channel", "Subs", "Bits", "Tips", "Total before tax"],
          rows: [
            ["Just started", "2 (about $6)", "200 ($2)", "$5", "About $13"],
            ["Small and steady", "10 (about $30)", "1,000 ($10)", "$20", "About $60"],
            ["Growing", "40 (about $120)", "4,000 ($40)", "$60", "About $220"],
          ],
        },
        after: ["Only subs and Bits go through Twitch. At $8 a month it takes about six months to reach the $50 payout. That is normal, and nothing is lost: the balance waits."],
      },
      {
        heading: "When does Twitch pay more than 50%?",
        paragraphs: [
          "The Plus Program raises your share of subs to **60%** at 100 Plus Points and to **70%** at 300, held for three months in a row. A recurring Tier 1 sub is 1 point, Tier 2 is 2 and Tier 3 is 6. Gifted and Prime subs don't count toward the points.",
        ],
      },
      {
        heading: "What helps a small channel earn",
        paragraphs: [],
        list: [
          "Put a tip link in a panel and in a chat command. See [how to set up donations](/blog/how-to-set-up-donations-on-twitch).",
          "Offer something of your own: art, commissions, a small shop.",
          "Make emotes people want to use. They are the main thing a sub gets every day.",
          "Keep costs low. A microphone first, then the [look of the channel](/shop), then the rest.",
        ],
      },
    ],
    faq: [
      { question: "Do I need to be an Affiliate to earn on Twitch?", answer: "Since May 2026 eligible streamers can turn on subs and Bits earlier. To withdraw the money you need to be an Affiliate or Partner." },
      { question: "Do I pay tax on streaming income?", answer: "In most countries yes. Twitch asks for tax details before the first payout. Ask a local tax adviser what applies to you." },
    ],
    sources: [SRC.monetization, SRC.plus, SRC.kick],
  },

  "how-to-set-up-a-sub-goal": {
    title: "How to Set Up a Sub Goal or Follower Goal on Twitch",
    metaTitle: "How to Set Up a Sub Goal on Twitch (and in OBS)",
    excerpt:
      "Twitch has its own goals: add Manage Goals in Stream Manager, or type /goal in chat, then paste the 370×40 browser source into OBS. Step by step.",
    keywords: ["sub goal twitch", "how to set up a sub goal", "follower goal twitch", "sub goal obs", "twitch goal overlay"],
    answer:
      "To set up a sub goal on Twitch, open **Stream Manager**, click **+** under Quick Actions, add **Manage Goals** and create the goal. You can also type **/goal** in chat. To show it on stream, copy the goal's browser source link into OBS as a **Browser** source, 370×40 pixels.",
    body: [
      {
        heading: "Set up the goal on Twitch",
        paragraphs: [],
        steps: [
          "Open **Creator Dashboard → Stream Manager**.",
          "Click the **+** under Quick Actions, find **Manage Goals** and click **Add**.",
          "Click **Manage Goals** and choose the type: followers, subs, sub points, Bits.",
          "Set the number, write a short description and start the goal. It appears on your channel page.",
        ],
        after: ["Everyone can create a follower goal. Sub and Bits goals are for Affiliates and Partners. You can run one follower goal and one other goal at a time."],
      },
      {
        heading: "Show the goal in OBS",
        paragraphs: [],
        steps: [
          "In Manage Goals, copy the browser source link.",
          "In OBS, click **+ → Browser** and paste the link.",
          "Set the size to 370×40, or 740×80 if you want it larger without blur.",
          "Place it in a free corner and lock it.",
        ],
        after: ["Twitch's browser source shows only the goal you created last. To show two bars at once, use a goal widget from StreamElements or Streamlabs for the second."],
      },
      {
        heading: "Twitch goal or widget?",
        paragraphs: [],
        table: {
          columns: ["", "Twitch goal", "StreamElements or Streamlabs widget"],
          rows: [
            ["Shows on your channel page", "Yes", "No"],
            ["Custom fonts and colors", "Limited", "Yes"],
            ["Tip goals", "No", "Yes"],
            ["Extra account", "No", "Yes, free"],
          ],
        },
      },
      {
        heading: "Pick a number people want to finish",
        paragraphs: [
          "Set the goal a little above where you are now. If you have 11 sub points, aim for 20, not 100. Twitch suggests its targets the same way. When you reach it, celebrate, then set the next one.",
          "Say what happens at the end: a new emote, a silly hat, a game chat picks. Colors that match your overlay help the bar look like part of the scene. The free [palette generator](/free-tools/palette-generator) gives you the codes.",
        ],
      },
    ],
    faq: [
      { question: "Can I set a sub goal without being an Affiliate?", answer: "No. Non-monetized creators can set a follower goal only." },
      { question: "What are sub points?", answer: "They count bigger subs more. A Tier 1 sub is 1 point and higher tiers are worth more, so the bar moves faster with Tier 2 and Tier 3." },
    ],
    sources: [SRC.goals],
  },

  "how-to-set-up-channel-point-rewards": {
    title: "Twitch Channel Point Rewards: Setup, Prices and Ideas",
    metaTitle: "Twitch Channel Point Rewards: Setup, Prices & 20 Ideas",
    excerpt:
      "A viewer earns about 320 Channel Points an hour on Twitch. Use that to price your rewards. Setup steps, a price table and 20 reward ideas.",
    keywords: ["twitch channel points", "channel point rewards", "channel point ideas", "how to set up channel points", "channel point reward prices"],
    answer:
      "Set up rewards in **Creator Dashboard → Viewer Rewards → Channel Points → Manage Rewards & Challenges**. A viewer without a sub earns about **320 points an hour** if they click every bonus, so a 500-point reward takes about an hour and a half. Price rewards by watch time, not by feeling.",
    body: [
      {
        heading: "How many points viewers earn",
        paragraphs: ["Twitch gives 10 points for every 5 minutes watched and a 50-point bonus to click every 15 minutes. That is 120 + 200 = 320 points an hour. Subscribers earn 1.2, 1.4 or 2 times more for watching, depending on the tier."],
        table: {
          columns: ["Price", "Watch time", "Good for"],
          rows: [
            ["100 to 300", "Under an hour", "Hydrate, posture check, say hi to my cat"],
            ["500 to 1,000", "2 to 3 hours", "Pick the next song, name a character"],
            ["3,000 to 5,000", "1 to 2 weeks for a regular", "Choose the next game, change my outfit"],
            ["10,000 and up", "A month or more", "Play a round with me, design an emote idea"],
          ],
        },
      },
      {
        heading: "Create a reward",
        paragraphs: [],
        steps: [
          "Open **Creator Dashboard → Viewer Rewards → Channel Points**.",
          "Click **Manage Rewards & Challenges → Add New Custom Reward**.",
          "Write a short name, a description and the cost.",
          "Tick **Require Viewer to Enter Text** if you need an answer, for example a name.",
          "Set a cooldown, from 1 minute to 7 days, and a limit per stream for anything that interrupts you.",
          "Upload an icon in your own style and click **Create**.",
        ],
        after: ["You can have up to 50 rewards. Your mods can handle the request queue, and rejecting a request gives the points back."],
      },
      {
        heading: "20 reward ideas",
        paragraphs: [],
        list: [
          "**Cheap and quick:** hydrate, stretch, fix your posture, show the pet, tell a joke.",
          "**Changes the game:** choose my weapon, name the next animal, no map for 10 minutes, pick my outfit, play left-handed for one round.",
          "**Changes the stream:** next song, lights to a color, funny voice for 5 minutes, turn the camera to my desk, draw a doodle.",
          "**Big ones:** pick next week's game, join a match, choose an emote idea, watch party vote, name on the wall.",
        ],
        after: ["Watch which ones get used in the first month and replace the rest."],
      },
      {
        heading: "Icons that fit your channel",
        paragraphs: [
          "Reward icons are square PNGs at 28, 56 and 112 pixels, like emotes. Ready-made sets are in our [channel point packs](/collections/channel-points).",
        ],
      },
    ],
    faq: [
      { question: "Do I need to be an Affiliate for Channel Points?", answer: "Channel Points are for monetized streamers. Since May 2026 that includes eligible streamers who are not Affiliates yet." },
      { question: "How many rewards should I start with?", answer: "Five to eight: three cheap, three medium, one big. Remove the ones nobody uses after a month." },
    ],
    sources: [SRC.points, SRC.pointsViewer, SRC.monetization],
  },

  "twitch-chat-commands-for-beginners": {
    title: "Twitch Chat Commands: How to Make Them (With 12 Examples)",
    metaTitle: "How to Make Twitch Chat Commands (12 to Copy)",
    excerpt:
      "Make a Twitch chat command with a free bot: in Nightbot, type !commands add !discord and your text. 12 commands to copy, plus Twitch's built-in ones.",
    keywords: ["twitch chat commands", "how to make commands on twitch", "nightbot commands", "twitch commands for streamers"],
    answer:
      "To make a command on Twitch, add a free chat bot such as Nightbot or StreamElements to your channel and make it a moderator. With Nightbot, type **!commands add !discord Join us: (your link)** in your chat. From then on, anyone who types **!discord** gets that reply.",
    body: [
      {
        heading: "Set up a command with Nightbot",
        paragraphs: [],
        steps: [
          "Sign in at nightbot.tv with your Twitch account and click **Join Channel**.",
          "In your Twitch chat, type **/mod nightbot**.",
          "Type **!commands add !schedule Tue, Thu and Sun at 8 pm CET**.",
          "Test it by typing **!schedule**.",
          "Change it with **!commands edit** or remove it with **!commands delete**.",
        ],
        after: ["Add **-cd=30** before the name to wait 30 seconds between uses, so chat can't spam it."],
      },
      {
        heading: "12 commands to copy",
        paragraphs: [],
        table: {
          columns: ["Command", "What it should answer"],
          rows: [
            ["!schedule", "Your days and hours with time zone"],
            ["!discord", "Your invite link"],
            ["!socials", "TikTok, YouTube, Instagram"],
            ["!game", "What you are playing and why"],
            ["!pc", "Your PC, mic and camera"],
            ["!overlay", "Where your overlay comes from"],
            ["!music", "The playlist or source"],
            ["!rules", "Three short rules"],
            ["!lurk", "A kind goodbye for people who watch quietly"],
            ["!tip", "Your tip link"],
            ["!mods", "The mods or add-ons in your game"],
            ["!commands", "The full list. Nightbot has this one already"],
          ],
        },
      },
      {
        heading: "Commands Twitch already has",
        paragraphs: ["These start with a slash and need no bot:"],
        list: [
          "**/raid channelname** sends your viewers to another stream.",
          "**/slow 10** makes people wait 10 seconds between messages.",
          "**/followers 10m** lets only people who followed at least 10 minutes ago write.",
          "**/timeout name 600** mutes someone for 10 minutes.",
          "**/goal** opens your goals. See [how to set up a sub goal](/blog/how-to-set-up-a-sub-goal).",
        ],
      },
      {
        heading: "Keep the list short",
        paragraphs: [
          "Eight commands people use are better than thirty nobody remembers. Put the most useful answers in your [panels](/blog/twitch-panel-size-guide) as well, for visitors who come while you are offline.",
        ],
      },
    ],
    faq: [
      { question: "Which bot is best for beginners?", answer: "Nightbot is the simplest. StreamElements makes sense if you already use its alerts, because the bot is in the same account." },
      { question: "Why does my command not work?", answer: "The bot is not in your channel or is not a moderator. Type /mod and the bot's name, then try again." },
    ],
    sources: [SRC.nightbot, SRC.goals],
  },

  "twitch-vod-and-highlights-guide": {
    title: "How Long Do Twitch VODs Last? VODs and Highlights Explained",
    metaTitle: "How Long Do Twitch VODs Last? 7, 14 or 60 Days",
    excerpt:
      "Twitch keeps VODs for 7 days, 14 for Affiliates and 60 for Partners, Prime and Turbo. Highlights stay, up to 100 hours. How to save your streams.",
    keywords: ["how long do twitch vods last", "twitch vods", "twitch highlights", "twitch vod expired", "save twitch vod"],
    answer:
      "Twitch keeps past broadcasts (VODs) for **7 days** on normal accounts, **14 days** for Affiliates and **60 days** for Partners, Prime and Turbo users. Highlights don't expire, but all your Highlights and uploads together are limited to **100 hours**.",
    body: [
      {
        heading: "How long each type stays",
        paragraphs: [],
        table: {
          columns: ["Type", "How long", "Limit"],
          rows: [
            ["VOD, normal account", "7 days", "None"],
            ["VOD, Affiliate", "14 days", "None"],
            ["VOD, Partner, Prime or Turbo", "60 days", "None"],
            ["Vertical or 2K version of a VOD", "7 days", "The normal version stays longer"],
            ["Highlights and uploads", "Until you delete them", "100 hours in total"],
          ],
        },
        after: ["Unpublished highlights count toward the 100 hours too. Only deleting frees the space."],
      },
      {
        heading: "Turn on VODs first",
        paragraphs: [
          "Twitch saves nothing if the switch is off. Open **Creator Dashboard → Settings → Stream** in a browser and turn on **Store Past Broadcasts** before your next stream. It doesn't work for streams that already ended.",
        ],
      },
      {
        heading: "How to save a stream before it goes",
        paragraphs: [],
        steps: [
          "Open **Creator Dashboard → Content → Video Producer**.",
          "Find the stream. Click the three dots and choose **Download** to keep the whole file, or **Highlight** to keep the best part on Twitch.",
          "For a highlight, drag the yellow handles around the moment, add a title and publish.",
          "Put a weekly reminder in your calendar. Seven days pass quickly.",
        ],
        after: ["The best copy is one you record yourself. A local recording has no expiry date and better quality: see [OBS recording settings](/blog/obs-recording-vs-streaming-settings)."],
      },
      {
        heading: "What to keep",
        paragraphs: [],
        list: [
          "One highlight that explains your channel in two minutes, for new visitors.",
          "Big moments: a first win, a raid, a community event.",
          "Raw footage for TikTok or YouTube, on your own drive.",
        ],
        after: ["Sections with copyrighted music may be muted, so use [stream-safe music](/blog/starting-soon-screen-music-ideas)."],
      },
    ],
    faq: [
      { question: "Can I get a deleted VOD back?", answer: "No. Once the period is over, Twitch deletes it. Only a download, a highlight or your own recording survives." },
      { question: "What is the difference between a clip and a highlight?", answer: "A clip is up to 60 seconds and any viewer can make one. A highlight can be much longer and is made by you or your editors from a VOD." },
    ],
    sources: [SRC.vods],
  },
};
