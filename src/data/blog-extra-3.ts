import type { BlogPost } from "@/lib/types";

/**
 * Batch 3 of SEO articles - long-tail streamer searches around OBS problems,
 * platform setup and asset specs. Each answers the query high up (snippet /
 * AI-Overview friendly), links to the free tools, and funnels to the shop.
 * Concatenated into BLOG_POSTS in blog.ts.
 */

const SHOP = "/shop";
const ETSY = "https://cozyjsstudio.etsy.com";
const OBS = "https://obsproject.com/";
const TOOLS = "/free-tools";
const RESIZER = "/free-tools/emote-resizer";
const PREVIEWER = "/free-tools/emote-previewer";
const PALETTE = "/free-tools/palette-generator";
const BITRATE = "/free-tools/bitrate-calculator";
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

export const EXTRA_POSTS_3: BlogPost[] = [
  {
    slug: "obs-webm-not-playing-fix",
    title: "OBS Won't Play My .WEBM Overlay - Here's the Fix",
    excerpt:
      "A transparent .WEBM that shows up black, frozen, or not at all is almost always one of four settings. Work through them in order.",
    date: "Jul 2, 2026",
    isoDate: "2026-07-02",
    readingTime: "5 min read",
    tag: "Troubleshooting",
    keywords: ["obs webm not playing", "webm transparent obs", "obs media source webm", "animated overlay not showing obs"],
    heroImage: IMG_ROOM,
    body: [],
    cta: shopCta("Overlays that just work in OBS", "Every pack ships transparent, loop-ready .WEBM plus .PNG fallbacks - drop them in and go live."),
    resources: baseResources,
  },
  {
    slug: "twitch-emote-sizes-explained",
    title: "Twitch Emote Sizes Explained (112, 56, 28 - and Why All Three Matter)",
    excerpt:
      "Twitch asks for three sizes of every emote. Here's what each one is used for, and how to make the smallest one still readable.",
    date: "Jul 4, 2026",
    isoDate: "2026-07-04",
    readingTime: "5 min read",
    tag: "Assets",
    keywords: ["twitch emote sizes", "112x112 emote", "emote size requirements", "twitch emote dimensions"],
    heroImage: IMG_CAT,
    body: [],
    cta: toolCta("Resize every emote in one drop", "Free browser tool: upload one image, download all Twitch sizes as a tidy zip. Nothing leaves your device.", RESIZER, "Open the resizer"),
    resources: baseResources,
  },
  {
    slug: "twitch-sub-badge-sizes-guide",
    title: "Twitch Sub Badge Sizes: 72, 36 and 18 Pixels",
    excerpt:
      "Sub badges are tiny - 18px in chat. Here's how to design a set that still reads, and what tier progression should look like.",
    date: "Jul 6, 2026",
    isoDate: "2026-07-06",
    readingTime: "5 min read",
    tag: "Assets",
    keywords: ["twitch sub badge size", "18x18 badge", "sub badge dimensions", "twitch loyalty badges"],
    heroImage: IMG_CAT,
    body: [],
    cta: shopCta("Badge sets your chat will collect", "Themed sub, bit and channel-point icons - instant download, sized and ready to upload."),
    resources: baseResources,
  },
  {
    slug: "twitch-panel-size-guide",
    title: "Twitch Panel Size: What Actually Works (and Why 320px)",
    excerpt:
      "Panels render at 320 pixels wide. Here's how to size, order and write them so your channel page doesn't look abandoned.",
    date: "Jul 8, 2026",
    isoDate: "2026-07-08",
    readingTime: "5 min read",
    tag: "Assets",
    keywords: ["twitch panel size", "320px panel", "twitch panel dimensions", "channel panels"],
    heroImage: IMG_ROOM,
    body: [],
    cta: shopCta("Panels that match your stream", "Every cozy pack ships with matching panels, sized for Twitch and ready to upload."),
    resources: baseResources,
  },
  {
    slug: "obs-vs-streamlabs-which-to-use",
    title: "OBS Studio vs Streamlabs: Which Should You Actually Use?",
    excerpt:
      "One is lighter and free forever; the other is friendlier but heavier. Here's how to pick based on your PC, not the marketing.",
    date: "Jul 10, 2026",
    isoDate: "2026-07-10",
    readingTime: "6 min read",
    tag: "Setup",
    keywords: ["obs vs streamlabs", "best streaming software", "streamlabs or obs", "obs studio comparison"],
    heroImage: IMG_WOLF,
    body: [],
    cta: toolCta("Get your settings right first", "Find the bitrate your connection can actually sustain before you go live.", BITRATE, "Open the calculator"),
    resources: baseResources,
  },
  {
    slug: "how-to-add-alerts-to-obs",
    title: "How to Add Alerts to OBS (Follow, Sub, Donation)",
    excerpt:
      "Alerts run through a browser source. Here's the exact setup, plus why yours might be invisible or silent.",
    date: "Jul 12, 2026",
    isoDate: "2026-07-12",
    readingTime: "5 min read",
    tag: "Setup",
    keywords: ["how to add alerts obs", "obs browser source alerts", "streamlabs alert box obs", "twitch alerts setup"],
    heroImage: IMG_CAT,
    body: [
      { paragraphs: ["Alerts come from an alert service (Streamlabs, StreamElements, or similar), and you add them to OBS as a **Browser Source** using the alert box URL - not as an image or media file."] },
      { heading: "The setup, step by step", paragraphs: ["Copy your alert box URL from your alert service dashboard. In OBS: **Sources → + → Browser**, paste the URL, set width 1920 and height 1080, and tick **Refresh browser when scene becomes active**. Position it where you want alerts to appear."] },
      { heading: "Why your alert is invisible", paragraphs: ["Most often the browser source is below another source in the list - drag it to the top. Failing that, hit **Refresh cache of current page** in the source properties; alert boxes go stale after long sessions."] },
      { heading: "Why you can't hear it", paragraphs: ["Browser source audio needs **Control audio via OBS** enabled, and the source's volume must be up in the Audio Mixer. Also check the alert's own volume slider in your alert service - it defaults low."] },
      { heading: "Make alerts match your overlay", paragraphs: ["Most services let you upload a custom image and sound per alert. Using the animated alerts from your pack - instead of the default blue notification - is the fastest way to make a channel feel designed. Packs in the [shop](" + SHOP + ") include follow, sub, gift and donation variants."] },
    ],
    cta: shopCta("Alerts that match everything else", "Animated follow, sub, gift and donation alerts in the same cozy style as your screens and panels."),
    resources: baseResources,
  },
  {
    slug: "stream-overlay-file-formats",
    title: "WEBM, GIF, PNG or MP4? The Right File Format for Stream Overlays",
    metaTitle: "WEBM, GIF, PNG or MP4? File Formats for Stream Overlays",
    excerpt:
      "Only some formats keep transparency. Here's which to use for screens, alerts, emotes and panels - and what to avoid.",
    date: "Jul 14, 2026",
    isoDate: "2026-07-14",
    readingTime: "5 min read",
    tag: "Assets",
    keywords: ["overlay file format", "webm vs gif overlay", "transparent overlay format", "obs overlay format"],
    heroImage: IMG_ROOM,
    body: [
      { paragraphs: ["Quick answer: **.WEBM (VP9 with alpha)** for anything animated and transparent, **.PNG** for stills, **.GIF** only when a platform refuses WEBM, and **.MP4** only for full-screen scenes where you don't need transparency."] },
      { heading: "Why WEBM wins for overlays", paragraphs: ["It's the only widely supported format that combines smooth animation with a real alpha channel, so your webcam frame or alert can sit over gameplay without a box around it. That's why every animated file in our packs ships as WEBM."] },
      { heading: "Why GIF is a last resort", paragraphs: ["GIF caps at 256 colors and only supports on/off transparency, so soft edges get a jagged halo. Gradients band badly. Use it only where WEBM isn't accepted."] },
      { heading: "PNG for anything still", paragraphs: ["Panels, emotes, badges and static frames should all be PNG - lossless, transparent, universally supported. JPEG has no transparency at all, so never use it for an overlay element."] },
      { heading: "MP4 for backgrounds only", paragraphs: ["MP4/H.264 has no alpha channel. It's fine for a full-screen Starting Soon background where nothing needs to show through, and the graphics card can play it - but it can't float over gameplay."] },
    ],
    cta: shopCta("Files that work everywhere", "Every pack ships transparent WEBM for animation plus PNG stills - OBS, Streamlabs and StreamElements ready."),
    resources: baseResources,
  },
  {
    slug: "how-to-make-your-twitch-channel-look-professional",
    title: "How to Make Your Twitch Channel Look Professional (Without a Designer)",
    excerpt:
      "Professional isn't expensive - it's consistent. Five changes that do most of the work.",
    date: "Jul 16, 2026",
    isoDate: "2026-07-16",
    readingTime: "6 min read",
    tag: "Branding",
    keywords: ["professional twitch channel", "make twitch look professional", "twitch channel design", "stream branding tips"],
    heroImage: IMG_ROOM,
    body: [
      { paragraphs: ["Channels read as 'professional' when everything matches. Not when they're flashy - when the overlay, panels, alerts and offline screen clearly come from the same world. Here's the shortest path there."] },
      { heading: "1. Pick two or three colors and stop", paragraphs: ["Mismatched bright colors are the fastest tell of a new channel. Choose a small palette and apply it everywhere. If you're stuck, generate one with the free [palette generator](" + PALETTE + ")."] },
      { heading: "2. Use one font family", paragraphs: ["One typeface across panels, screens and alerts, in two weights, beats five fonts every time."] },
      { heading: "3. Fill the empty states", paragraphs: ["Starting Soon, BRB, Ending and Offline are the screens people stare at longest. An empty or default screen is where channels look unfinished - a cohesive set fixes it instantly."] },
      { heading: "4. Match your alerts", paragraphs: ["Default alert graphics undo a good overlay in one notification. Swap them for ones in your theme."] },
      { heading: "5. Make the offline page count", paragraphs: ["Most people visit while you're offline. Panels and an offline banner in the same style tell them what your channel is before you ever go live."] },
      { paragraphs: ["A single cohesive [overlay pack](" + SHOP + ") does items 3 to 5 in one download - that's why it's usually the highest-leverage purchase a small channel makes."] },
    ],
    cta: shopCta("One pack, one cohesive channel", "Screens, alerts, panels and frames designed together - instant download from Etsy."),
    resources: baseResources,
  },
  {
    slug: "what-is-a-stinger-transition",
    title: "What Is a Stinger Transition (and Do You Need One)?",
    excerpt:
      "The animated wipe between scenes. Here's how to set one up in OBS, and when it helps versus when it's just noise.",
    date: "Jul 18, 2026",
    isoDate: "2026-07-18",
    readingTime: "5 min read",
    tag: "Setup",
    keywords: ["stinger transition obs", "what is a stinger transition", "stream transition", "obs scene transition"],
    heroImage: IMG_WITCHY,
    body: [],
    cta: shopCta("Transitions in your theme", "Cozy stinger transitions that match the rest of your pack - no jarring cuts."),
    resources: baseResources,
  },
  {
    slug: "best-stream-overlay-for-cozy-games",
    title: "The Best Stream Overlay Style for Cozy Games",
    excerpt:
      "Stardew, Animal Crossing, Palia, Spiritfarer - cozy games ask for a specific kind of overlay. Here's what works.",
    date: "Jul 20, 2026",
    isoDate: "2026-07-20",
    readingTime: "5 min read",
    tag: "Aesthetics",
    keywords: ["cozy game stream overlay", "stardew valley overlay", "animal crossing stream overlay", "cottagecore overlay"],
    heroImage: IMG_CAT,
    body: [
      { paragraphs: ["Cozy games have soft palettes, rounded art and slow pacing. An overlay with hard neon edges and fast motion fights the game instead of framing it. The goal is to feel like part of the same world."] },
      { heading: "Borrow the game's palette", paragraphs: ["Farming and life sims lean warm: greens, creams, dusty pinks, wood browns. Matching those makes your camera frame look like it belongs on screen rather than pasted over it."] },
      { heading: "Slow, small motion only", paragraphs: ["Drifting petals, a candle flicker, a sleeping pet that breathes. Subtle looping movement reads as alive; fast motion pulls attention off the game."] },
      { heading: "Leave the play area alone", paragraphs: ["Cozy games hide information in corners - inventory, time of day, energy. Keep your frame and alerts to the edges so viewers can still read the screen."] },
      { heading: "Themes that fit", paragraphs: ["Cottagecore forest scenes, lofi bedrooms, sakura and garden themes all sit naturally alongside cozy games. Browse the [cozy room packs](/collections/cozy-room-overlays/) or the [cat packs](/collections/cat-overlays/) for the usual starting points."] },
    ],
    cta: shopCta("Overlays built for cozy games", "Soft palettes and gentle motion that frame the game instead of fighting it."),
    resources: baseResources,
  },
  {
    slug: "how-to-stream-on-kick-setup-guide",
    title: "How to Stream on Kick: A Setup Guide for Beginners",
    excerpt:
      "Kick's setup is close to Twitch's with a few differences. Here's the whole flow, including where your overlay goes.",
    date: "Jul 22, 2026",
    isoDate: "2026-07-22",
    readingTime: "6 min read",
    tag: "Setup",
    keywords: ["how to stream on kick", "kick streaming setup", "kick obs setup", "kick stream key"],
    heroImage: IMG_WOLF,
    body: [
      { paragraphs: ["Kick uses the same RTMP flow as Twitch, so if you've streamed anywhere before this takes about ten minutes: get your stream key, paste it into OBS, set your bitrate, add your overlay, go live."] },
      { heading: "Get your stream key", paragraphs: ["In Kick: **Creator Dashboard → Settings → Stream Key**. You'll get a stream URL and a key. Treat the key like a password - anyone with it can stream to your channel."] },
      { heading: "Point OBS at Kick", paragraphs: ["In OBS: **Settings → Stream → Service: Custom**, paste the stream URL as the server and your key below it. Under **Output**, set your video bitrate - check what your connection can hold with the free [bitrate calculator](" + BITRATE + ")."] },
      { heading: "Add your overlay", paragraphs: ["Identical to Twitch: animated screens as Media Sources with Loop on, stills as Image Sources. Overlay packs aren't platform-specific - a 1920×1080 pack works on Kick, Twitch and YouTube alike."] },
      { heading: "Fill in the channel page", paragraphs: ["Set your title, category and thumbnail before going live, and add an offline banner so the page isn't blank between streams. The [same pack](" + SHOP + ") that covers your Twitch look covers Kick too."] },
    ],
    cta: shopCta("One pack, every platform", "Twitch, Kick, YouTube and TikTok - sized and exported for all of them."),
    resources: baseResources,
  },
  {
    slug: "vertical-overlays-for-tiktok-live",
    title: "Vertical Overlays for TikTok Live: What's Different",
    excerpt:
      "A 16:9 overlay squashed into 9:16 looks broken. Here's how vertical layouts actually work.",
    date: "Jul 24, 2026",
    isoDate: "2026-07-24",
    readingTime: "5 min read",
    tag: "Setup",
    keywords: ["tiktok live overlay", "vertical stream overlay", "9:16 overlay", "tiktok live obs"],
    heroImage: IMG_ROOM,
    body: [],
    cta: shopCta("Made for vertical", "TikTok packs designed at 1080×1920 - nothing cropped, nothing hidden behind the UI."),
    resources: baseResources,
  },
  {
    slug: "how-to-choose-stream-colors",
    title: "How to Choose Colors for Your Stream (That Still Read on Camera)",
    excerpt:
      "A palette that looks lovely in Photoshop can disappear over gameplay. Here's how to pick colors that survive compression.",
    date: "Jul 26, 2026",
    isoDate: "2026-07-26",
    readingTime: "5 min read",
    tag: "Branding",
    keywords: ["stream color palette", "twitch brand colors", "overlay colors", "stream aesthetic colors"],
    heroImage: IMG_WITCHY,
    body: [
      { paragraphs: ["Pick **two main colors and one accent**, then use them everywhere. The constraint is what makes a channel look designed - and a small palette is far easier to keep consistent across overlay, panels, alerts and thumbnails."] },
      { heading: "Contrast beats prettiness", paragraphs: ["Your text and frame sit over moving gameplay. Low-contrast pastel-on-pastel vanishes the moment a bright scene appears. Keep one clearly light and one clearly dark value in the palette."] },
      { heading: "Watch out for compression", paragraphs: ["Streaming compresses hard, and saturated reds and deep blues smear worst. Slightly desaturated colors hold up better at typical bitrates than neon."] },
      { heading: "Match the mood, not the game", paragraphs: ["Your palette should be recognizable across every game you play. Tie it to your channel's feeling - lofi dusk, cottagecore green, witchy purple - rather than whatever you're playing this month."] },
      { heading: "Generate one in a minute", paragraphs: ["The free [palette generator](" + PALETTE + ") builds cottagecore, kawaii, witchy and lofi palettes with hex codes you can paste straight into your graphics."] },
    ],
    cta: toolCta("Build your palette free", "Cozy palettes with copyable hex codes - cottagecore, kawaii, witchy and lofi.", PALETTE, "Open the generator"),
    resources: baseResources,
  },
  {
    slug: "obs-dropped-frames-fix",
    title: "OBS Dropped Frames: How to Actually Fix Them",
    excerpt:
      "Dropped frames mean your connection, not your PC. Here's how to tell the difference and fix each one.",
    date: "Jul 28, 2026",
    isoDate: "2026-07-28",
    readingTime: "6 min read",
    tag: "Troubleshooting",
    keywords: ["obs dropped frames", "fix dropped frames streaming", "obs lagging stream", "stream buffering fix"],
    heroImage: IMG_WOLF,
    body: [
      { paragraphs: ["OBS reports three different problems and people confuse them constantly. **Dropped frames (network)** means your upload can't keep up. **Skipped frames (encoding)** means your CPU/GPU can't. **Missed frames (rendering)** means your GPU is busy with the game."] },
      { heading: "Fixing dropped frames - lower the bitrate", paragraphs: ["This is a connection problem. Cut your video bitrate until it fits inside your upload with headroom; a good rule is bitrate no higher than about two-thirds of your real upload speed. The free [bitrate calculator](" + BITRATE + ") does the math and gives a verdict."] },
      { heading: "Use ethernet, not Wi-Fi", paragraphs: ["Wi-Fi is the single most common cause of intermittent drops. A cable removes an entire category of problems and costs nothing if you already have one."] },
      { heading: "Fixing skipped frames - change encoder", paragraphs: ["Switch from x264 to a hardware encoder (NVENC on Nvidia, AMF on AMD, Apple VT on Mac). It shifts encoding off the CPU and usually solves it outright. If you must use x264, set the preset to veryfast."] },
      { heading: "Fixing missed frames - cap your game", paragraphs: ["If the GPU is pinned by the game, OBS can't render. Cap the game's framerate or drop its settings a notch, and consider lowering your output resolution to 900p or 720p."] },
    ],
    cta: toolCta("Find your safe bitrate", "Enter your upload speed and resolution for a straight answer on what your connection can hold.", BITRATE, "Open the calculator"),
    resources: baseResources,
  },
  {
    slug: "stream-schedule-that-people-follow",
    title: "How to Make a Stream Schedule People Actually Follow",
    excerpt:
      "Consistency beats frequency. Here's how to build a schedule you can keep - and make it visible.",
    date: "Jul 30, 2026",
    isoDate: "2026-07-30",
    readingTime: "5 min read",
    tag: "Growth",
    keywords: ["stream schedule", "twitch schedule ideas", "streaming consistency", "how often to stream"],
    heroImage: IMG_CAT,
    body: [
      { paragraphs: ["Three predictable streams a week beats seven unpredictable ones. Viewers build habits around times they can trust, and a schedule you can actually sustain is the only one that compounds."] },
      { heading: "Start smaller than you think", paragraphs: ["Pick the fewest days you're confident about, even if it's two. It's far easier to add a day later than to quietly drop one - dropping days teaches your regulars not to rely on you."] },
      { heading: "Same days, same time", paragraphs: ["Anchor to fixed slots rather than 'evenings-ish'. If your audience spans time zones, put the time zone in your panel so nobody has to guess."] },
      { heading: "Put it where people look", paragraphs: ["Your schedule belongs in a panel near the top of your channel page, in your Discord, and in your Starting Soon screen. Most people find it on your offline page - which is why panels matter more than streamers assume."] },
      { heading: "Announce breaks", paragraphs: ["Taking a week off is fine; vanishing isn't. A quick post or an updated schedule panel keeps trust intact."] },
    ],
    cta: shopCta("Schedule panels included", "Every pack ships matching panels - schedule, about, socials - in one consistent style."),
    resources: baseResources,
  },
  {
    slug: "how-to-set-up-channel-point-rewards",
    title: "How to Set Up Twitch Channel Point Rewards (That People Redeem)",
    excerpt:
      "Channel points are free engagement if the rewards are actually fun. Setup plus reward ideas that work for small channels.",
    date: "Aug 1, 2026",
    isoDate: "2026-08-01",
    readingTime: "5 min read",
    tag: "Growth",
    keywords: ["twitch channel points", "channel point rewards ideas", "custom channel point", "channel point icons"],
    heroImage: IMG_CAT,
    body: [],
    cta: shopCta("Channel point icons in your theme", "Themed icon sets that match your badges and overlay - instant download."),
    resources: baseResources,
  },
  {
    slug: "why-your-stream-looks-blurry",
    title: "Why Your Stream Looks Blurry (and How to Sharpen It)",
    excerpt:
      "Blurry usually isn't your camera - it's bitrate, resolution scaling, or downscale filtering. Check these four.",
    date: "Aug 3, 2026",
    isoDate: "2026-08-03",
    readingTime: "5 min read",
    tag: "Troubleshooting",
    keywords: ["stream looks blurry", "blurry twitch stream fix", "obs quality settings", "stream quality bad"],
    heroImage: IMG_WOLF,
    body: [],
    cta: toolCta("Get your settings right", "Resolution, framerate and upload speed in - recommended bitrate and a plain verdict out.", BITRATE, "Open the calculator"),
    resources: baseResources,
  },
  {
    slug: "streaming-with-a-slow-internet-connection",
    title: "Streaming With a Slow Internet Connection: What Actually Works",
    metaTitle: "Streaming With Slow Internet: What Actually Works",
    excerpt:
      "You don't need fibre to stream. Here's how to get a stable stream out of a modest upload.",
    date: "Aug 5, 2026",
    isoDate: "2026-08-05",
    readingTime: "5 min read",
    tag: "Setup",
    keywords: ["stream slow internet", "low upload speed streaming", "minimum internet for streaming", "stream without lag"],
    heroImage: IMG_ROOM,
    body: [
      { paragraphs: ["You can stream watchably on about **3–4 Mbps upload**. The trick is choosing settings that fit inside it rather than fighting for 1080p60 you can't sustain - a stable 720p30 looks far better than a stuttering 1080p."] },
      { heading: "Drop framerate before resolution for slow games", paragraphs: ["For chatting, card games and cozy sims, 30fps is fine and halves your data need. Save 60fps for fast action where motion matters."] },
      { heading: "Leave headroom", paragraphs: ["Never set bitrate to your full upload. Aim for roughly two-thirds so audio, overhead and other devices on the network have room. The [bitrate calculator](" + BITRATE + ") gives you the safe number."] },
      { heading: "Get off Wi-Fi and off the shared line", paragraphs: ["An ethernet cable fixes most instability. Also pause cloud backups and big downloads, and ask housemates not to start a 4K stream while you're live."] },
      { heading: "Keep the look, lose the load", paragraphs: ["Graphics don't cost bandwidth - resolution and motion do. A cozy static-leaning scene with a few gentle animated elements streams beautifully at low bitrate, which is exactly what [these packs](" + SHOP + ") are built around."] },
    ],
    cta: toolCta("Find what your line can hold", "A straight verdict on whether your upload supports the settings you want.", BITRATE, "Open the calculator"),
    resources: baseResources,
  },
  {
    slug: "how-to-make-a-twitch-offline-banner",
    title: "How to Make a Twitch Offline Banner (Sizes and Ideas)",
    excerpt:
      "Your offline banner is on screen more than your stream is. Here's the size, what to put on it, and how to upload it.",
    date: "Aug 7, 2026",
    isoDate: "2026-08-07",
    readingTime: "5 min read",
    tag: "Assets",
    keywords: ["twitch offline banner size", "offline screen twitch", "1920x1080 offline banner", "twitch video player banner"],
    heroImage: IMG_ROOM,
    body: [],
    cta: shopCta("Offline screens included", "Every cozy pack ships Starting Soon, BRB, Ending and Offline in one matching set."),
    resources: baseResources,
  },
  {
    slug: "stream-overlay-ideas-for-art-streams",
    title: "Stream Overlay Ideas for Art and Creative Streams",
    excerpt:
      "Art streams have different needs: the canvas is the show. Here's how to frame it without covering it.",
    date: "Aug 9, 2026",
    isoDate: "2026-08-09",
    readingTime: "5 min read",
    tag: "Aesthetics",
    keywords: ["art stream overlay", "drawing stream setup", "creative stream overlay", "art twitch overlay"],
    heroImage: IMG_WITCHY,
    body: [
      { paragraphs: ["On an art stream the canvas is the content, so your overlay's job is to frame the edges and stay out of the middle. That's the opposite of a gaming layout, where the HUD already owns the corners."] },
      { heading: "Thin frame, wide canvas", paragraphs: ["Use a slim border rather than a heavy decorative frame, and keep your webcam small in a corner. Viewers came to watch the drawing, not the furniture around it."] },
      { heading: "Show your tools and commission info", paragraphs: ["Art viewers ask the same questions constantly: what software, what brush, are commissions open. Put those in panels and a small on-screen tag so you're not retyping them every stream."] },
      { heading: "Soft palettes, low motion", paragraphs: ["Busy animation next to a canvas is distracting and competes with your colors. Gentle ambient motion at the edges is plenty."] },
      { heading: "Themes that suit art streams", paragraphs: ["Cozy desk and bedroom scenes, cottagecore studios and sakura themes all frame a canvas well without shouting. Browse the [room packs](/collections/cozy-room-overlays/) for that style."] },
    ],
    cta: shopCta("Frames that stay out of the way", "Cozy overlays with slim frames and gentle motion - perfect for art and creative streams."),
    resources: baseResources,
  },
  {
    slug: "do-you-need-a-webcam-to-stream",
    title: "Do You Need a Webcam to Stream? (No - Here's What to Do Instead)",
    excerpt:
      "Plenty of channels grow facecam-free. Here's how to keep a no-cam stream feeling personal.",
    date: "Aug 11, 2026",
    isoDate: "2026-08-11",
    readingTime: "5 min read",
    tag: "Setup",
    keywords: ["stream without webcam", "no facecam streaming", "faceless streaming", "stream without camera"],
    heroImage: IMG_CAT,
    body: [
      { paragraphs: ["No, you don't need a webcam. What you do need is *something* that gives viewers a sense of a person being there - voice, personality, and a visual anchor where a camera would normally sit."] },
      { heading: "Fill the camera slot", paragraphs: ["An empty corner reads as unfinished. Put something in it: a PNGTuber avatar that reacts to your mic, a mascot, an animated scene element, or a now-playing card."] },
      { heading: "PNGTuber is the easy middle ground", paragraphs: ["A simple two-state avatar (mouth open/closed) costs nothing and gives viewers something that responds to you. It's the most common step before a full VTuber rig."] },
      { heading: "Lean harder on audio", paragraphs: ["Without a face, your mic carries everything. A decent microphone matters far more than a camera for a faceless channel - bad audio loses viewers faster than no video."] },
      { heading: "Make the overlay do the work", paragraphs: ["Cozy scene-based overlays suit no-cam streams especially well: the animated room *is* the visual. Browse [cozy room packs](/collections/cozy-room-overlays/) or grab the [free starter pack](" + FREEPACK + ") to try the style."] },
    ],
    cta: shopCta("Overlays that carry a no-cam stream", "Animated cozy scenes that give viewers something to watch - no webcam required."),
    resources: baseResources,
  },
  {
    slug: "how-to-use-scenes-in-obs",
    title: "How to Use Scenes in OBS (The Setup Most Streamers Should Copy)",
    excerpt:
      "Four scenes cover almost every stream. Here's what goes in each and how to switch cleanly.",
    date: "Aug 13, 2026",
    isoDate: "2026-08-13",
    readingTime: "5 min read",
    tag: "Setup",
    keywords: ["obs scenes setup", "how to use scenes obs", "obs scene collection", "stream scene ideas"],
    heroImage: IMG_ROOM,
    body: [
      { paragraphs: ["Most streams need exactly four scenes: **Starting Soon, Main, BRB and Ending**. Build those, hotkey them, and you've covered 95% of what happens on a stream."] },
      { heading: "What goes in each", paragraphs: ["Starting Soon: the animated screen plus music, nothing else. Main: game capture, camera frame, alerts. BRB: the BRB screen and music, camera off. Ending: the ending screen and your socials."] },
      { heading: "Hotkey the switches", paragraphs: ["**Settings → Hotkeys** lets you bind each scene. Being able to hit BRB without alt-tabbing is the difference between a smooth break and a minute of dead air on camera."] },
      { heading: "Reuse sources instead of duplicating", paragraphs: ["Copy a source and **Paste (Reference)** so one edit updates every scene. Duplicating instead means changing your camera frame four times."] },
      { heading: "Add a Just Chatting scene if you talk a lot", paragraphs: ["A fifth scene with a bigger camera and a cozy background is worth it if you open with chat. Packs in the [shop](" + SHOP + ") include the screens for all of these in one style."] },
    ],
    cta: shopCta("Screens for every scene", "Starting Soon, BRB, Ending and Offline - designed together, ready for OBS."),
    resources: baseResources,
  },
  {
    slug: "twitch-affiliate-requirements-explained",
    title: "Twitch Affiliate Requirements, Explained Simply",
    excerpt:
      "50 followers, 500 minutes, 7 days, 3 average viewers. Here's what each one really means and how to hit them.",
    date: "Aug 15, 2026",
    isoDate: "2026-08-15",
    readingTime: "6 min read",
    tag: "Growth",
    keywords: ["twitch affiliate requirements", "how to become twitch affiliate", "affiliate 3 average viewers", "twitch affiliate checklist"],
    heroImage: IMG_CAT,
    body: [],
    cta: shopCta("Don't lose the viewers you get", "A cohesive look makes new arrivals stay long enough to count."),
    resources: baseResources,
  },
  {
    slug: "best-free-tools-for-streamers",
    title: "The Best Free Tools for Streamers (No Sign-Up Needed)",
    excerpt:
      "A short list of genuinely free tools for emotes, badges, palettes and settings - most run in your browser.",
    date: "Aug 17, 2026",
    isoDate: "2026-08-17",
    readingTime: "5 min read",
    tag: "Tools",
    keywords: ["free streamer tools", "free twitch tools", "emote resizer free", "streaming tools no signup"],
    heroImage: IMG_CAT,
    body: [
      { paragraphs: ["Most 'free' streaming tools want an account and an upload before they do anything. These don't - they run in your browser, and your files never leave your machine."] },
      { heading: "Emote and badge resizer", paragraphs: ["Drop one image, get every Twitch size (112/56/28 for emotes, 72/36/18 for badges) as a zip. Saves the tedious export-scale-export loop: [emote resizer](" + RESIZER + ")."] },
      { heading: "Emote previewer", paragraphs: ["See your emote in a mock chat at real size, light and dark, before you upload. This is the one that catches unreadable designs: [emote previewer](" + PREVIEWER + ")."] },
      { heading: "Color palette generator", paragraphs: ["Cottagecore, kawaii, witchy and lofi palettes with copyable hex codes: [palette generator](" + PALETTE + ")."] },
      { heading: "Bitrate calculator", paragraphs: ["Resolution, framerate and upload speed in; recommended OBS bitrate and a plain verdict out: [bitrate calculator](" + BITRATE + ")."] },
      { heading: "And a free overlay pack", paragraphs: ["If you need screens and panels to start with, the [free Cozy Starter Pack](" + FREEPACK + ") includes Starting Soon, BRB, Ending and Offline plus 28 panels."] },
    ],
    cta: toolCta("All the free tools in one place", "Resizer, previewer, palette generator and bitrate calculator - no signup, nothing uploaded.", TOOLS, "Open free tools"),
    resources: baseResources,
  },
  {
    slug: "how-to-rebrand-your-stream",
    title: "How to Rebrand Your Stream Without Losing Your Regulars",
    excerpt:
      "Changing your look is good for a channel. Doing it silently isn't. Here's the sequence that works.",
    date: "Aug 19, 2026",
    isoDate: "2026-08-19",
    readingTime: "5 min read",
    tag: "Branding",
    keywords: ["rebrand twitch channel", "change stream look", "channel rebrand", "new stream overlay"],
    heroImage: IMG_WITCHY,
    body: [
      { paragraphs: ["A rebrand fails when regulars land on a channel they don't recognise with no explanation. Bring them along and the same change reads as growth instead of a stranger's channel."] },
      { heading: "Tease it before you flip it", paragraphs: ["Post a corner of the new art a few days out. Regulars get invested in the reveal instead of confused by it - and it gives you something to talk about on stream."] },
      { heading: "Change everything at once", paragraphs: ["A new overlay with old panels and old alerts looks unfinished, and unfinished looks worse than outdated. Swap the whole set in one go - this is exactly what a matched [pack](" + SHOP + ") is for."] },
      { heading: "Keep one anchor", paragraphs: ["Hold on to something recognisable - your name, your mascot, your main color. That thread is what stops long-time viewers feeling like they're in the wrong place."] },
      { heading: "Do the reveal live", paragraphs: ["Switch on stream and let chat react. It turns a housekeeping task into an event, and the clip is genuinely good social content."] },
    ],
    cta: shopCta("Rebrand in one download", "A complete matched set - screens, alerts, panels, frames - so nothing looks half-updated."),
    resources: baseResources,
  },
];
