// Shows the vibe in this page's link. The app writes the link (VibeLink.swift),
// with the vibe after the "#", which browsers don't send to the website.
(function () {
    "use strict";

    // LoveBirds' own vibes go by id, whatever else the link says.
    var builtIn = {
        heartbeat: ["❤️", "Heartbeat"],
        hug: ["🤗", "Hug"],
        kiss: ["💋", "Kiss"],
        thinking_of_you: ["💭", "Thinking of you"],
        wake_up: ["☀️", "Wake up"],
        goodnight: ["🌙", "Goodnight"],
        miss_you: ["🥺", "Miss you"],
        good_luck: ["🍀", "Good luck"],
        proud: ["🌟", "Proud of you"],
        laugh: ["😂", "Laughing"],
        sos: ["🆘", "SOS"],
        im_here: ["🫂", "I'm here"]
    };

    function read(hash) {
        var details = new URLSearchParams(hash.replace(/^#/, ""));
        var id = details.get("id") || "";
        if (Object.prototype.hasOwnProperty.call(builtIn, id)) {
            return { emoji: builtIn[id][0], title: builtIn[id][1] };
        }
        var title = (details.get("title") || "").trim();
        if (id.indexOf("custom.") !== 0 || !title) { return null; }
        var emoji = details.get("emoji") || "";
        return {
            emoji: emoji && emoji.length <= 16 && !/[\w\s]/.test(emoji) ? emoji : "❤️",
            title: Array.from(title).slice(0, 40).join("")
        };
    }

    function show() {
        var vibe = read(location.hash);
        if (!vibe) { return; }
        document.getElementById("emoji").textContent = vibe.emoji;
        document.getElementById("title").textContent = vibe.title;
        document.getElementById("detail").textContent = "Someone sent you this vibe with LoveBirds.";
        var open = document.getElementById("open");
        open.href = "lovebirds://vibe" + location.hash;
        open.hidden = false;
    }

    window.addEventListener("hashchange", show);
    show();
})();
