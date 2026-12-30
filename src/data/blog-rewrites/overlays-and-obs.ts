import type { BlogRewrite } from "@/lib/types";
import { SRC } from "./sources";

/** Rewritten articles about overlays, sizes and OBS. The slug is the key. */
export const OVERLAY_REWRITES: Record<string, BlogRewrite> = {
  "stream-overlay-dimensions-sizes-guide": {
    title: "Stream Overlay Size Guide: Twitch, YouTube, Kick and TikTok Live",
    metaTitle: "Stream Overlay Size: Twitch, YouTube, Kick & TikTok (2026)",
    excerpt:
      "A stream overlay is 1920×1080 pixels on Twitch, YouTube and Kick, and 1080×1920 on TikTok Live. Every overlay size in one table, plus the OBS steps.",
    keywords: ["stream overlay size", "twitch overlay size", "obs overlay size", "youtube stream overlay size", "tiktok live overlay size", "twitch layout dimensions"],
    answer:
      "The standard stream overlay size is **1920×1080 pixels** (16:9) on Twitch, YouTube and Kick. TikTok Live and other vertical streams use **1080×1920 pixels** (9:16). Make the overlay the same size as your OBS base canvas and save it as a transparent PNG or WEBM.",
    body: [
      {
        heading: "Stream overlay sizes in one table",
        paragraphs: ["These are the sizes to design at. Sizes are width × height, in pixels."],
        table: {
          columns: ["Item", "Size", "Good to know"],
          rows: [
            ["Overlay for Twitch, YouTube or Kick", "1920×1080", "Transparent, 16:9"],
            ["Starting Soon, BRB and Ending screens", "1920×1080", "Fills the whole canvas"],
            ["TikTok Live overlay", "1080×1920", "Vertical, 9:16"],
            ["Webcam frame", "480×270 to 640×360", "Our starting point on a 1080p canvas"],
            ["Alert box (browser source)", "800×600", "A common starting size, then resize it"],
            ["Twitch offline banner", "1920×1080", "Shows in the player when you are offline"],
            ["Twitch panels", "320 wide", "Keep each file under 1 MB"],
          ],
        },
        after: [
          "Emotes, badges and profile images have their own limits. They are in the [Twitch size chart](/blog/twitch-overlay-size-guide).",
        ],
      },
      {
        heading: "What size should a Twitch overlay be?",
        paragraphs: [
          "A Twitch overlay should be 1920×1080 pixels, because that is the shape of the Twitch player and the usual OBS canvas. Twitch lists 1080p at 60 frames per second and 6000 kbps as its top standard setting, so a 1080p overlay already has all the detail your viewers can receive.",
          "Twitch now also offers 2K streams to Affiliates and Partners, and Dual Format, which sends a horizontal and a vertical picture at the same time. For Dual Format you need two layouts: one at 16:9 and one at 9:16.",
        ],
      },
      {
        heading: "What size is a YouTube stream overlay?",
        paragraphs: [
          "Use 1920×1080 for a YouTube stream overlay too. YouTube accepts live streams up to 4K, but an overlay only needs to match the canvas you really stream at. If your canvas is 2560×1440, use an overlay made for 1440p, or accept that a 1080p one will look slightly soft when it is stretched.",
        ],
      },
      {
        heading: "What size is a TikTok Live overlay?",
        paragraphs: [
          "A TikTok Live overlay is 1080×1920 pixels. Don't squeeze a horizontal overlay into it: you get black bars or cut-off art. The app also covers part of the picture with chat and buttons, so the safe area matters as much as the size. See [vertical overlays for TikTok Live](/blog/vertical-overlays-for-tiktok-live).",
        ],
      },
      {
        heading: "How to set the overlay size in OBS",
        paragraphs: [],
        steps: [
          "Open **Settings → Video** and set **Base (Canvas) Resolution** to 1920×1080, or 1080×1920 for a vertical stream.",
          "Set **Output (Scaled) Resolution** to what you stream at, for example 1920×1080 or 1280×720.",
          "Add the overlay as an **Image Source** (PNG) or a **Media Source** (WEBM).",
          "Right-click it and choose **Transform → Fit to Screen**, or press Ctrl+F.",
          "Lock it with the padlock in the Sources list so it can't move by accident.",
        ],
        after: ["The full setup, with alerts and scenes, is in [how to add an overlay in OBS](/blog/set-up-stream-overlay-obs-5-minutes)."],
      },
      {
        heading: "Why an overlay looks blurry or cropped",
        paragraphs: [],
        list: [
          "**It was stretched.** A 1280×720 overlay on a 1080p canvas is enlarged 1.5 times and goes soft.",
          "**The shape is wrong.** 16:9 art never fits a 9:16 stream without bars or cropping.",
          "**The canvas changed later.** Set the canvas first. Changing it afterwards moves every source.",
          "**The stream is short on bitrate.** Then everything is soft, not only the overlay. See [why your stream looks blurry](/blog/why-your-stream-looks-blurry).",
        ],
        after: ["Every pack in our [shop](/shop) is exported at 1920×1080, and the [TikTok bundles](/collections/tiktok-bundles) are drawn at 1080×1920 instead of being cropped."],
      },
    ],
    faq: [
      { question: "Is a 1920×1080 overlay fine for a 720p stream?", answer: "Yes. OBS scales the whole canvas down to 1280×720, so a 1080p overlay stays sharp. Scaling down is safe. Scaling up is what causes blur." },
      { question: "What format should an overlay be?", answer: "PNG for a still overlay and WEBM (VP9 with transparency) for an animated one. JPG and normal MP4 files have no transparency, so they hide the game behind them." },
      { question: "Does an overlay use more bitrate?", answer: "Not directly. The bitrate is the number you set in OBS. Fast full-screen motion does take a bigger share of it, so gentle motion looks cleaner at the same bitrate." },
    ],
    sources: [SRC.broadcast, SRC.dual, SRC.ytEncoder, SRC.panels],
  },

  "twitch-overlay-size-guide": {
    title: "Twitch Size Chart: Emotes, Badges, Panels, Banners and Profile Picture",
    metaTitle: "Twitch Size Chart 2026: Emotes, Badges, Panels, Banners",
    excerpt:
      "Twitch emotes are 112×112, 56×56 and 28×28 pixels, sub badges 72, 36 and 18, panels 320 wide. Every Twitch image size and file limit in one chart.",
    keywords: ["twitch size chart", "twitch emote size", "twitch badge size", "twitch panel size", "twitch banner size", "twitch profile picture size"],
    answer:
      "Twitch emotes are **112×112, 56×56 and 28×28 pixels**, sub badges **72×72, 36×36 and 18×18**, panels **320 pixels wide**, the profile banner **1200×480**, and the overlay and offline banner **1920×1080**.",
    body: [
      {
        heading: "Every Twitch image size",
        paragraphs: ["The limits come from Twitch's help pages where Twitch gives one. The rest are the sizes that work in practice."],
        table: {
          columns: ["Image", "Size in pixels", "Format and file size"],
          rows: [
            ["Emotes", "112, 56 and 28 square", "PNG with transparent background, up to 1 MB"],
            ["Emotes (auto-resize)", "One square image, 112 to 4096", "PNG, up to 1 MB"],
            ["Animated emotes", "Same sizes as emotes", "GIF, up to 60 frames, 1 MB (512 KB each in manual mode)"],
            ["Sub badges", "72, 36 and 18 square", "PNG, keep each under 25 KB"],
            ["Panels", "320 wide", "Keep under 1 MB and 600 high"],
            ["Profile picture", "256×256 or larger square", "JPEG, PNG or GIF, up to 10 MB"],
            ["Profile banner", "1200×480", "Keep the art on the left side"],
            ["Offline banner", "1920×1080", "JPEG or PNG, not animated"],
            ["Overlay and screens", "1920×1080", "PNG or WEBM, added in OBS"],
          ],
        },
      },
      {
        heading: "Emote and badge sizes",
        paragraphs: [
          "Twitch has two ways to upload an emote. Auto-resize takes one square PNG between 112×112 and 4096×4096 pixels and makes the small versions for you. Manual mode takes three files, so you control how the 28-pixel version looks.",
          "One older Twitch page asks for less than 100 KB per file in manual mode, while the current one says 1 MB. Files under 100 KB pass both rules, and a 112-pixel emote is normally far smaller than that anyway.",
          "The free [emote resizer](/free-tools/emote-resizer) makes all emote and badge sizes from one picture, in your browser.",
        ],
      },
      {
        heading: "Panel and banner sizes",
        paragraphs: [
          "Panels never show wider than 320 pixels, so a wider file only adds weight. Twitch's own pages don't agree on the maximum height or file size, which is why 320×300 or less, under 1 MB, is the safe choice.",
          "The profile banner sits behind your name and is cropped on narrow screens. Put the important part on the left and leave the rest as background. More detail: [offline banner guide](/blog/how-to-make-a-twitch-offline-banner) and [panel size guide](/blog/twitch-panel-size-guide).",
        ],
      },
      {
        heading: "Overlay size",
        paragraphs: [
          "Overlays are not uploaded to Twitch. They live in OBS, at the size of your canvas: 1920×1080 for a normal stream. The [stream overlay size guide](/blog/stream-overlay-dimensions-sizes-guide) also covers YouTube, Kick and TikTok.",
        ],
      },
    ],
    faq: [
      { question: "Do I need all three emote sizes?", answer: "Only in manual mode. With auto-resize you upload one square PNG and Twitch makes the 56 and 28 pixel versions." },
      { question: "Why does Twitch refuse my image?", answer: "Usually because it isn't perfectly square, is over the file limit, or is a JPG renamed to PNG. The [emote rejection checklist](/blog/twitch-emote-upload-rejected) covers each case." },
    ],
    sources: [SRC.emotes, SRC.emoteGuide, SRC.badges, SRC.panels, SRC.channelPage],
  },

  "set-up-stream-overlay-obs-5-minutes": {
    title: "How to Add a Stream Overlay in OBS (Step by Step)",
    metaTitle: "How to Add a Stream Overlay in OBS (Step by Step)",
    excerpt:
      "Add a Twitch overlay in OBS in about five minutes: Media Source for animated WEBM files, Image Source for PNG, Loop on, then fit it to the canvas.",
    keywords: ["how to add overlay on obs", "how to setup a twitch overlay", "obs overlay", "add stream overlay obs"],
    answer:
      "To add an overlay in OBS, click **+** under Sources, choose **Media Source** for an animated WEBM file or **Image** for a PNG, and select the file. Tick **Loop** for animations, press **Ctrl+F** to fit it to the canvas, and drag it above your game and camera in the Sources list.",
    body: [
      {
        heading: "Before you start",
        paragraphs: [
          "You need [OBS Studio](https://obsproject.com/), which is free, and your overlay files. Unzip the download into a folder you will keep, for example Documents/Stream. OBS remembers where a file is, not the file itself, so moving it later breaks the source.",
          "No overlay yet? The [free Cozy Starter Pack](/free-pack) has four screens and 28 panels to practise with.",
        ],
      },
      {
        heading: "How to add the overlay",
        paragraphs: [],
        steps: [
          "Open **Settings → Video** and check that the Base (Canvas) Resolution is 1920×1080.",
          "In the Scenes box, click **+** and make a scene called Main.",
          "In the Sources box, click **+**. Choose **Media Source** for a .webm file, or **Image** for a .png file.",
          "Select the file. For an animation, tick **Loop**.",
          "Click the overlay in the preview and press **Ctrl+F** to fit it to the screen.",
          "Drag it to the right place in the Sources list. Sources at the top cover the ones below, so the order is alerts, overlay, camera, game.",
          "Click the padlock next to it so it stays in place.",
        ],
      },
      {
        heading: "Which source type for which file?",
        paragraphs: [],
        table: {
          columns: ["File", "OBS source", "Setting to remember"],
          rows: [
            ["Animated overlay or screen (.webm)", "Media Source", "Loop on"],
            ["Still overlay or frame (.png)", "Image", "None"],
            ["Alerts from StreamElements, Streamlabs or Twitch", "Browser", "Paste the alert link, 800×600"],
            ["Stinger transition (.webm)", "Scene Transitions → Stinger", "Transition point"],
            ["Panels, emotes and badges", "Not in OBS", "Upload them on Twitch"],
          ],
        },
      },
      {
        heading: "Build the other scenes",
        paragraphs: [
          "Most channels need four scenes: Starting Soon, Main, Be Right Back and Ending. Make each one the same way with its own screen, then set a key for each under **Settings → Hotkeys**. [How to use scenes in OBS](/blog/how-to-use-scenes-in-obs) shows a layout to copy.",
        ],
      },
      {
        heading: "If something looks wrong",
        paragraphs: [],
        list: [
          "**Black box behind the overlay:** the file has no transparency, or it is an MP4. See [the WEBM fix](/blog/obs-webm-not-playing-fix).",
          "**It plays once and stops:** Loop is off.",
          "**It stutters:** too many animations are playing at once. See [why an OBS overlay lags](/blog/why-is-my-obs-overlay-lagging).",
          "**It is hidden:** it sits below the game in the Sources list. Drag it up.",
        ],
        after: ["Every [animated overlay pack](/shop) in our shop comes as transparent WEBM plus PNG, so these steps are the same for all of them."],
      },
    ],
    faq: [
      { question: "Does this work in Streamlabs?", answer: "Yes. Streamlabs Desktop has the same Media Source and Image Source. Add the files by hand instead of using the theme importer." },
      { question: "Can I use the same overlay on Kick and YouTube?", answer: "Yes. The overlay is part of your OBS picture, so it goes to any platform you stream to." },
      { question: "Should I turn on hardware decoding?", answer: "It makes no difference for transparent WEBM files. OBS always plays those on the processor. It can help with large MP4 videos." },
    ],
    sources: [SRC.obsDecoder, SRC.obsMedia, SRC.alerts],
  },

  "why-is-my-obs-overlay-lagging": {
    title: "OBS Overlay Lagging? 7 Fixes, in the Right Order",
    metaTitle: "OBS Overlay Lagging or Stuttering? 7 Fixes That Work",
    excerpt:
      "An animated OBS overlay lags when too many transparent videos play at once, because OBS decodes them on the CPU. Check the Stats window, then try 7 fixes.",
    keywords: ["obs overlay lagging", "obs overlay stuttering", "animated overlay lag obs", "obs media source lag"],
    answer:
      "An animated overlay usually lags in OBS because several transparent WEBM videos play at the same time. OBS plays transparent WEBM on the **processor, not the graphics card**, so each one adds load. Tick **Close file when inactive** on every Media Source, keep one animation per scene, and cap your game's frame rate.",
    body: [
      {
        heading: "First, find out what is lagging",
        paragraphs: ["Open **View → Stats** in OBS while the problem happens. The line that keeps rising tells you what to fix."],
        table: {
          columns: ["Stats line", "What it means", "Start with"],
          rows: [
            ["Frames missed due to rendering lag", "The graphics card is full, usually because of the game", "Fix 4"],
            ["Skipped frames due to encoding lag", "The encoder can't keep up", "Fix 5"],
            ["Dropped frames (network)", "Your upload is too slow for the bitrate", "[Dropped frames guide](/blog/obs-dropped-frames-fix)"],
            ["Nothing rises, only the overlay stutters", "Too many videos, or a file problem", "Fixes 1 to 3"],
          ],
        },
      },
      {
        heading: "The 7 fixes",
        paragraphs: [],
        steps: [
          "**Close hidden videos.** Double-click each Media Source and tick **Close file when inactive**. A Starting Soon screen then stops using your PC once you leave it.",
          "**Keep one full-screen animation per scene.** Use the PNG version for the rest. Five animated layers cost about five times as much as one.",
          "**Remove duplicates.** Copy a source and use **Paste (Reference)** instead of adding the same file again.",
          "**Cap the game's frame rate** to your monitor or to 60. A game that uses all of the graphics card leaves OBS nothing to draw with.",
          "**Use a hardware encoder.** In **Settings → Output**, choose NVENC, AMD or QuickSync instead of x264. That frees the processor for the overlay.",
          "**Match canvas and files.** Use a 1920×1080 canvas with 1080p files. A 4K animation has four times the pixels to decode.",
          "**Shorten the browser sources.** Every alert box and chat widget is a small web page. Delete the ones you don't use.",
        ],
      },
      {
        heading: "Does hardware decoding fix it?",
        paragraphs: [
          "Not for a transparent overlay. Many guides, and an older version of this one, say to turn on hardware decoding. We checked the OBS source code: when a VP8 or VP9 file is marked as transparent, OBS picks the software decoder, whatever the checkbox says. The option still helps for normal MP4 videos, such as a full-screen background.",
        ],
      },
      {
        heading: "When the PC is simply too busy",
        paragraphs: [
          "Test the same scene without the game. If the overlay is smooth, the game is the problem and fix 4 matters most. If it still stutters, use the PNG version of the overlay. Every [CozyOverlays pack](/shop) includes both, and [streaming on a low-end PC](/blog/stream-on-a-low-end-pc) lists the other savings.",
        ],
      },
    ],
    faq: [
      { question: "Is WEBM heavier than MP4?", answer: "For transparent video, yes in practice, because the processor does the work. MP4 can be decoded by the graphics card but has no transparency. Use MP4 only for full-screen backgrounds." },
      { question: "Does an overlay lower my game's FPS?", answer: "One animated overlay normally costs little. Several at once, plus browser sources, can. PNG overlays cost almost nothing." },
      { question: "Why does the overlay lag only for viewers?", answer: "Then OBS is fine and the network is not. Look at Dropped frames (network) in Stats and lower the bitrate." },
    ],
    sources: [SRC.obsDecoder, SRC.obsMedia],
  },

  "obs-webm-not-playing-fix": {
    title: "OBS WEBM Not Playing, Black or Frozen? Here's the Fix",
    metaTitle: "OBS WEBM Not Playing or Black Background? The Fix",
    excerpt:
      "A WEBM overlay that shows a black box in OBS has lost its transparency. One that freezes has Loop off. Four checks that fix almost every case.",
    keywords: ["obs webm not playing", "obs webm black background", "webm transparent obs", "obs media source black"],
    answer:
      "Add the .webm file as a **Media Source**, not an Image, and tick **Loop**. If it plays with a black background, the file itself has no transparency: it must be **VP8 or VP9 with an alpha channel**. Changing the hardware decoding option does not bring transparency back.",
    body: [
      {
        heading: "Match what you see to the cause",
        paragraphs: [],
        table: {
          columns: ["What you see", "Cause", "Fix"],
          rows: [
            ["Black box around the art", "The file has no alpha channel", "Use the original file, or export VP9 with alpha"],
            ["Plays once, then stops", "Loop is off", "Tick Loop"],
            ["Nothing at all", "Wrong source type, or the file was moved", "Add it again as a Media Source"],
            ["Stutters", "Too many videos at once", "[Overlay lag fixes](/blog/why-is-my-obs-overlay-lagging)"],
          ],
        },
      },
      {
        heading: "Fix it step by step",
        paragraphs: [],
        steps: [
          "Delete the source and add it again with **+ → Media Source**.",
          "Leave **Local File** ticked, click **Browse** and select the .webm file.",
          "Tick **Loop** and **Restart playback when source becomes active**.",
          "Move the source above your game in the list. If the game still can't be seen through it, the file has no transparency.",
          "Update OBS if your version is several years old, then restart it.",
        ],
      },
      {
        heading: "How to check that a WEBM is really transparent",
        paragraphs: [
          "Test it in OBS: add a bright **Color Source** and put it under the overlay in the list. If you see the color around the art, the file is fine and the problem is somewhere else. If you see a black box, the file has no transparency.",
          "Transparency is lost when a file is converted. Online converters, video editors and chat apps often re-save WEBM without the alpha channel. Always go back to the file from the original zip.",
        ],
      },
      {
        heading: "Does hardware decoding cause the black box?",
        paragraphs: [
          "No. OBS reads a tag called alpha_mode inside VP8 and VP9 files. When the tag is there, OBS uses the decoder that supports transparency and ignores the hardware option. When the tag is missing, no setting can add it.",
        ],
      },
    ],
    faq: [
      { question: "Can I convert an MP4 to a transparent WEBM?", answer: "Not directly. A normal MP4 has no transparency to keep. If the background is one flat color you can remove it with a Chroma Key or Color Key filter in OBS." },
      { question: "Does Streamlabs play transparent WEBM?", answer: "Yes, as a Media Source. If the theme importer refuses the file, add it by hand." },
    ],
    sources: [SRC.obsDecoder, SRC.obsMedia],
  },

  "obs-recording-vs-streaming-settings": {
    title: "OBS Recording vs Streaming Settings: What to Use for Each",
    metaTitle: "OBS Recording vs Streaming Settings (Best for Each)",
    excerpt:
      "Stream with CBR at 6000 kbps for 1080p60. Record with CQP 16 to 23 in Hybrid MP4 or MKV. A side-by-side table of OBS streaming and recording settings.",
    keywords: ["obs recording settings", "obs streaming settings", "obs recording vs streaming", "best obs recording settings", "obs cqp"],
    answer:
      "For **streaming**, use CBR with a bitrate your upload can hold: 6000 kbps for 1080p60 on Twitch. For **recording**, use a quality setting instead of a bitrate: CQP or CRF between **16 and 23**, saved as Hybrid MP4 or MKV. A recording has no upload limit, so it can look much better than the stream.",
    body: [
      {
        heading: "Streaming and recording settings side by side",
        paragraphs: [],
        table: {
          columns: ["Setting", "Streaming", "Recording"],
          rows: [
            ["Rate control", "CBR (constant)", "CQP, CRF or ICQ (quality based)"],
            ["Quality number", "6000 kbps for 1080p60, 4500 for 720p60", "16 to 23, lower is better and bigger"],
            ["Keyframe interval", "2 seconds", "Leave on automatic"],
            ["Encoder", "Hardware (NVENC, AMD, QuickSync)", "Hardware, chosen separately"],
            ["Audio", "160 kbps AAC", "192 to 320 kbps, separate tracks"],
            ["File format", "None, it is sent live", "Hybrid MP4 or MKV"],
            ["What limits it", "Your upload speed", "Your disk space"],
          ],
        },
        after: ["The streaming numbers follow Twitch's Broadcasting Guidelines and the recording range follows the OBS recording guide."],
      },
      {
        heading: "How to set up both in OBS",
        paragraphs: [],
        steps: [
          "Open **Settings → Output** and change Output Mode to **Advanced**.",
          "On the **Streaming** tab, pick your hardware encoder, CBR, your bitrate and a keyframe interval of 2.",
          "On the **Recording** tab, choose a folder on a drive with space.",
          "Set the recording encoder to a hardware encoder instead of **Use stream encoder**. Otherwise the recording is a copy of the stream.",
          "Set Rate Control to **CQP** and start at 20. Go down to 18 for more detail, up to 23 for smaller files.",
          "Press Start Recording for a minute of real gameplay and watch it before you trust it.",
        ],
      },
      {
        heading: "Should you record in MP4 or MKV?",
        paragraphs: [
          "Both are safe in a recent OBS. Since OBS 32, new profiles record in **Hybrid MP4**, which survives a crash and opens in every editor. The old advice never to record in MP4 was about the normal MP4 option, where a crash could ruin the file.",
          "MKV is the other safe choice. If your editor doesn't open it, use **File → Remux Recordings** to turn it into MP4 in seconds, without losing quality.",
        ],
      },
      {
        heading: "Can your PC do both at once?",
        paragraphs: [
          "Usually, if the graphics card has a hardware encoder. Open **View → Stats** during a test. If skipped frames due to encoding lag go up, lower the recording quality a little, or record at the same settings as the stream.",
          "Recording while you stream gives you clean footage for clips and YouTube. It also saves you from a deleted VOD: Twitch keeps past broadcasts for only [7, 14 or 60 days](/blog/twitch-vod-and-highlights-guide).",
        ],
      },
    ],
    faq: [
      { question: "What is a good CQP for recording?", answer: "Start at 20. Between 16 and 18 it is hard to see any difference from the source, and files grow quickly. Above 23 fast scenes start to look soft." },
      { question: "Why does my recording look as bad as my stream?", answer: "The recording encoder is set to Use stream encoder, so it saves the same low-bitrate picture. Pick a separate encoder on the Recording tab." },
      { question: "Will my overlay be in the recording?", answer: "Yes. OBS records the scene the way viewers see it, with your [overlay](/shop), camera and alerts." },
    ],
    sources: [SRC.obsRecording, SRC.broadcast],
  },

  "how-to-back-up-your-obs-setup": {
    title: "How to Back Up OBS: Scenes, Settings and Overlay Files",
    metaTitle: "How to Back Up OBS Scenes, Settings & Files (or Move PC)",
    excerpt:
      "Export your OBS Scene Collection and Profile, then copy your media folder. Three steps to back up OBS or move it to a new PC without losing sources.",
    keywords: ["obs backup", "how to back up obs", "export obs settings", "move obs to new pc", "obs scene collection export"],
    answer:
      "To back up OBS, use **Scene Collection → Export** for your scenes and **Profile → Export** for your settings, then copy the folder that holds your overlays, sounds and images. OBS saves only the path to each media file, so without that folder your sources come back empty.",
    body: [
      {
        heading: "What each backup contains",
        paragraphs: [],
        table: {
          columns: ["Back up", "What is inside", "How"],
          rows: [
            ["Scene Collection", "Scenes, sources, positions, filters", "Scene Collection → Export"],
            ["Profile", "Video, audio, output and stream settings", "Profile → Export"],
            ["Media folder", "Overlays, alerts, sounds, images", "Copy it yourself"],
            ["Everything OBS stores", "All collections, profiles and plugin settings", "Copy the obs-studio settings folder"],
          ],
        },
      },
      {
        heading: "Back up OBS in three steps",
        paragraphs: [],
        steps: [
          "In OBS, choose **Scene Collection → Export** and save the .json file.",
          "Choose **Profile → Export** and save that folder next to it.",
          "Copy your Stream folder (overlays, alerts, sounds) to the same place: a USB drive or a private cloud folder.",
        ],
        after: [
          "To save everything at once, close OBS and copy the whole settings folder. On Windows it is **%APPDATA%\\obs-studio**. In OBS you can open it with **File → Show Settings Folder**.",
          "Keep the profile private. It can contain your stream key, and anyone who has the key can go live on your channel.",
        ],
      },
      {
        heading: "How to move OBS to a new PC",
        paragraphs: [],
        steps: [
          "Install the same OBS version, and any plugins you used, on the new PC.",
          "Put your media folder in the same location as before, for example D:\\Stream.",
          "Use **Profile → Import** and **Scene Collection → Import**, then select them in the same menus.",
          "If OBS shows a Missing Files window, click **Search Directory** and point it to your media folder.",
          "Choose your microphone, camera and monitor again. These are different on every PC.",
        ],
      },
      {
        heading: "When to do it",
        paragraphs: [
          "Export again after any change you would hate to redo: a new overlay, new hotkeys, a new layout. Also do it before a big OBS update. Give each export a date in its name so you can go back.",
          "Tidy folders make this easy. [How to organize stream files](/blog/how-to-organize-stream-files) has a simple structure, and packs you bought can be downloaded again if a drive dies.",
        ],
      },
    ],
    faq: [
      { question: "Does OBS have a cloud backup?", answer: "No. OBS keeps everything on your computer. Put the exports in a private cloud folder if you want a copy online." },
      { question: "Why are my sources red or missing after importing?", answer: "The media files are not at the path OBS remembers. Put them back at the old path, or point the Missing Files window to the new folder." },
    ],
  },

  "why-your-stream-looks-blurry": {
    title: "Why Is My Stream Blurry? Bitrate and OBS Settings That Fix It",
    metaTitle: "Why Is My Stream Blurry? 5 OBS Fixes (With Bitrates)",
    excerpt:
      "A blurry stream usually has too little bitrate for its resolution. On Twitch, 720p60 at 4500 kbps gives each pixel 70% more data than 1080p60 at 6000.",
    keywords: ["stream blurry", "why is my stream blurry", "obs stream blurry", "twitch stream pixelated", "obs downscale filter"],
    answer:
      "A stream looks blurry when its bitrate is too low for its resolution, most of all in fast games. Twitch recommends **6000 kbps for 1080p60** and **4500 kbps for 720p60**. If 1080p60 turns to mush, switch to 720p60 or 1080p30: each pixel then gets more data and the picture is cleaner.",
    body: [
      {
        heading: "How much data each pixel gets",
        paragraphs: ["Bits per pixel is the bitrate divided by the number of pixels sent each second. Higher is cleaner. We worked it out for Twitch's recommended settings:"],
        table: {
          columns: ["Resolution", "Bitrate", "Bits per pixel", "Good for"],
          rows: [
            ["1080p60", "6000 kbps", "0.048", "Slow games, chatting, art"],
            ["1080p30", "4500 kbps", "0.072", "Cozy games, strategy, art"],
            ["720p60", "4500 kbps", "0.081", "Shooters, racing, fast action"],
            ["720p30", "3000 kbps", "0.109", "Slow internet"],
          ],
        },
        after: ["So 720p60 gives each pixel about 70% more data than 1080p60. That is why a lower resolution can look better in a fast game."],
      },
      {
        heading: "Five fixes, in order",
        paragraphs: [],
        steps: [
          "**Test your upload speed** and keep the bitrate at about two thirds of it. The [bitrate calculator](/free-tools/bitrate-calculator) does this for you.",
          "**Lower the resolution or the frame rate** before you accept a weak bitrate.",
          "**Set the downscale filter.** In **Settings → Video**, Bicubic is the default. Lanczos is a little sharper and costs slightly more.",
          "**Use a hardware encoder** at a quality preset if your graphics card allows it.",
          "**Check your sources.** A 720p camera or overlay stretched to 1080p is soft before it ever leaves OBS.",
        ],
      },
      {
        heading: "Is it the stream or the viewer?",
        paragraphs: [
          "Open your own channel on a phone and set the quality to the highest option. If that looks fine, the viewer was watching a lower quality because of their connection. If it is blurry there too, the settings above are the cause.",
          "A local recording is the other quick test. If the recording is sharp and the stream is not, the problem is bitrate. If both are soft, look at your sources and canvas.",
        ],
      },
      {
        heading: "YouTube needs more bitrate than Twitch",
        paragraphs: [
          "YouTube recommends 17 Mbps for 1080p60 with H.264, and gives 6 Mbps as the minimum. If you stream only to YouTube and your upload allows it, go higher than you would on Twitch.",
        ],
      },
    ],
    faq: [
      { question: "Is 6000 kbps enough for 1080p60?", answer: "For slow games and talking, yes. For fast shooters it often looks soft, and 720p60 at 4500 kbps is the cleaner choice." },
      { question: "Why is my stream blurry only when I move?", answer: "Motion needs more data. When the whole picture changes, a fixed bitrate has to cover more new detail, so the image breaks into blocks." },
      { question: "Can an overlay make a stream blurry?", answer: "Only if it moves a lot over the full screen. A still or slow [overlay](/shop) takes almost no bitrate." },
    ],
    sources: [SRC.broadcast, SRC.ytEncoder],
  },

  "what-is-a-stinger-transition": {
    title: "What Is a Stinger Transition? How to Add One in OBS",
    metaTitle: "Stinger Transition: What It Is and How to Add One in OBS",
    excerpt:
      "A stinger transition is a short animation that covers the screen while OBS changes scenes. How to add one, and how to find the right transition point.",
    keywords: ["stinger transition", "obs stinger transition", "twitch stinger transition", "transition point obs"],
    answer:
      "A stinger transition is a short animation, usually about one second long, that covers the whole screen while your streaming software changes scenes behind it. In OBS you add it under **Scene Transitions → + → Stinger**, pick a transparent WEBM file, and set the **transition point** to the moment the screen is fully covered.",
    body: [
      {
        heading: "How to add a stinger transition in OBS",
        paragraphs: [],
        steps: [
          "In the **Scene Transitions** box, click **+** and choose **Stinger**. Give it a name.",
          "Next to Video File, click **Browse** and select the .webm file.",
          "Leave Transition Point Type on **Time (milliseconds)**.",
          "Type the transition point (see below) and click **Preview Transition**.",
          "Click OK. Switch between two scenes to test it live.",
        ],
      },
      {
        heading: "How to find the transition point",
        paragraphs: [
          "The transition point is the moment OBS swaps the scenes. It must fall while the animation hides everything. Play the file in a video player, pause when the screen is completely covered, and note the time. If it is covered from 0.4 to 0.6 seconds, use 500.",
          "If you count frames instead, divide by the frame rate: frame 30 of a 60 fps file is 30 ÷ 60 = 0.5 seconds, or 500 milliseconds.",
        ],
        table: {
          columns: ["What you see", "What to change"],
          rows: [
            ["The new scene appears before the screen is covered", "Raise the number"],
            ["The old scene is still there after the wipe", "Lower the number"],
            ["A black flash", "The file has no transparency. Use WEBM (VP9 with alpha)"],
            ["The sound is too loud", "Lower the stinger in the Audio Mixer or use a silent file"],
          ],
        },
      },
      {
        heading: "Do you need one?",
        paragraphs: [
          "A stinger helps if you change scenes often: Starting Soon, game, chatting, BRB. It hides the cut and makes the stream feel finished. If you stay on one scene all evening, a simple Fade does the job.",
          "Keep it between half a second and one and a half seconds. Your regulars will see it hundreds of times, so a soft wipe in your own colors ages better than a loud one.",
        ],
      },
      {
        heading: "Where to get one",
        paragraphs: [
          "Look for a transparent WEBM and a stated transition point in the description. We sell a [lofi pixel stinger set](/shop/midnight-pixel-lofi-animated-stinger-transitions), and several [overlay packs](/shop) include one that matches the screens.",
        ],
      },
    ],
    faq: [
      { question: "What file format does a stinger need?", answer: "WEBM with VP9 and an alpha channel is the usual choice. MOV with transparency also works but the files are much larger. MP4 has no transparency." },
      { question: "How long should a stinger be?", answer: "About one second. The part that covers the whole screen only needs a few frames." },
      { question: "Do stingers work in Streamlabs?", answer: "Yes. Open the Scene Transitions settings, add a Stinger, and set the same transition point." },
    ],
  },

  "best-microphone-settings-for-streaming": {
    title: "Best OBS Microphone Settings for Streaming (Filter Values Included)",
    metaTitle: "Best OBS Mic Settings for Streaming (Filters & Values)",
    excerpt:
      "Add four OBS mic filters in this order: noise suppression, noise gate, compressor, limiter. Starting values for each one, and how to test your level.",
    keywords: ["best mic settings for streaming", "obs mic settings", "obs microphone filters", "noise gate settings obs", "compressor settings obs"],
    answer:
      "In OBS, add these filters to your microphone in this order: **Noise Suppression (RNNoise), Noise Gate, Compressor, Limiter**. Start the gate at −32 dB close and −26 dB open, the compressor at a 4:1 ratio and −18 dB threshold, and the limiter at −3 dB. Your normal voice should peak around −12 dB.",
    body: [
      {
        heading: "Starting values for each filter",
        paragraphs: ["Right-click your mic in the Audio Mixer, choose **Filters**, and add them from top to bottom. Every voice and room is different, so treat these as a start and adjust by ear."],
        table: {
          columns: ["Filter", "Start with", "What it does"],
          rows: [
            ["Noise Suppression", "RNNoise", "Removes fans, hum and PC noise"],
            ["Noise Gate", "Close −32 dB, open −26 dB", "Mutes the mic while you are silent"],
            ["Compressor", "Ratio 4:1, threshold −18 dB, output gain 3 to 6 dB", "Brings quiet and loud speech closer"],
            ["Limiter", "−3 dB", "Stops a shout from distorting"],
          ],
        },
      },
      {
        heading: "Why the order matters",
        paragraphs: [
          "OBS runs filters from top to bottom. Noise goes first, because a compressor makes quiet sounds louder, and that includes your fan. The limiter goes last so nothing after it can push the level up again.",
        ],
      },
      {
        heading: "How to set your level",
        paragraphs: [],
        steps: [
          "Put the mic a hand's width from your mouth, slightly to the side. This helps more than any filter.",
          "Speak the way you do on stream and set the gain on the mic or interface so the meter peaks near −12 dB.",
          "Add the filters and record two minutes: normal talking, whispering, laughing.",
          "Listen on headphones and on a phone speaker.",
          "Turn the game and music down until your voice is always clear on top.",
        ],
      },
      {
        heading: "Common problems",
        paragraphs: [],
        list: [
          "**The start of words is cut off:** lower both gate values by 3 to 5 dB.",
          "**The keyboard is still loud:** move the mic closer to you and turn its gain down, then raise the gate a little.",
          "**Your voice sounds under water:** noise suppression is working too hard. Remove noise at the source, or try Speex.",
          "**Sound and lips don't match:** see [how to fix audio out of sync in OBS](/blog/obs-audio-out-of-sync-fix).",
        ],
      },
    ],
    faq: [
      { question: "Do I need an expensive microphone?", answer: "No. A basic USB mic close to your mouth in a quiet room beats an expensive one across the desk. See [what streaming gear to buy first](/blog/best-budget-streaming-gear)." },
      { question: "Should I use mono or stereo?", answer: "Mono. If your voice is only in one ear, open Advanced Audio Properties and tick Mono for the mic." },
      { question: "RNNoise or Speex?", answer: "RNNoise sounds better and is fine on most PCs. Speex uses less processor power, which helps on an old laptop." },
    ],
  },

  "obs-audio-out-of-sync-fix": {
    title: "OBS Audio Out of Sync: Fix the Delay With Sync Offset",
    metaTitle: "OBS Audio Out of Sync? Fix the Delay With Sync Offset",
    excerpt:
      "If your voice arrives before your lips move in OBS, add a positive Sync Offset to the microphone. How to measure the delay with one clap and fix it.",
    keywords: ["obs audio out of sync", "obs audio delay", "obs sync offset", "webcam audio sync obs"],
    answer:
      "Cameras and capture cards send video late, so your voice usually arrives **before** the picture. In OBS, click the gear in the Audio Mixer, open **Advanced Audio Properties**, and type a positive **Sync Offset** for the microphone, often 50 to 300 ms. A positive number delays the sound until the picture catches up.",
    body: [
      {
        heading: "Measure the delay with one clap",
        paragraphs: [],
        steps: [
          "Start a recording in OBS and clap once, with your hands in view of the camera.",
          "Open the file in a video editor and zoom in on the clap.",
          "Count the frames between the sound and the moment your hands touch.",
          "Multiply. At 60 fps one frame is about 17 ms, at 30 fps about 33 ms. Six frames at 60 fps is about 100 ms.",
          "Type that number into Sync Offset and record another clap to check.",
        ],
      },
      {
        heading: "Which source needs the offset?",
        paragraphs: [],
        table: {
          columns: ["What you notice", "Reason", "Fix"],
          rows: [
            ["Voice comes before the lips", "The camera is late", "Positive offset on the mic"],
            ["Voice comes after the lips", "The audio device is late, often Bluetooth", "Use a cable, or delay the camera"],
            ["Game sound comes before the game picture", "The capture card is late", "Positive offset on the game audio"],
            ["It drifts more and more over time", "Different sample rates", "Set OBS and Windows to 48 kHz"],
          ],
        },
        after: ["To delay a camera, right-click it, choose **Filters**, and add **Video Delay (Async)** or **Render Delay**."],
      },
      {
        heading: "When the delay changes during a stream",
        paragraphs: [
          "A fixed offset can't repair a delay that moves. Check that **Settings → Audio** in OBS and the sound settings in Windows use the same sample rate, normally 48 kHz. Then use a wired headset, and plug the camera straight into the PC instead of a USB hub.",
        ],
      },
    ],
    faq: [
      { question: "Can I use a negative Sync Offset?", answer: "OBS lets you type one, but sound that hasn't happened yet can't be played early. Delaying the thing that arrives first is more reliable." },
      { question: "Why is only my recording out of sync?", answer: "Some editors handle variable frame rate badly. Check the file in another player before you change OBS." },
    ],
  },
};
