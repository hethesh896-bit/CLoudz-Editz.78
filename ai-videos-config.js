// =========================================================================
// EASY VIDEO LINK SETUP (Works with Google Drive links OR YouTube links!)
// 1. Upload both MP4 videos to your Google Drive and set Share -> "Anyone with the link"
// 2. Paste the share links (or File IDs) inside the quotes below and save!
// =========================================================================

const AI_VIDEO_1_LINK = "https://drive.google.com/file/d/1DsCa7G0umCqJuhS-FJaVdozHW2cV7aH8/view?usp=sharing"; // Naga — Dindigul (நாகா - திண்டுக்கல்)
const AI_VIDEO_2_LINK = "https://drive.google.com/file/d/16WEJouXZzYq2nWbalJckiO0JNmL4bJuk/view?usp=sharing"; // The Real Aura Farming (தி ரியல் ஆரா பார்மிங்)

(function () {
  function toEmbedUrl(raw) {
    if (!raw || !raw.trim()) return "";
    const str = raw.trim();
    // Google Drive URL: https://drive.google.com/file/d/FILE_ID/view...
    const driveMatch = str.match(/\/d\/([a-zA-Z0-9_-]+)/) || str.match(/[?&]id=([a-zA-Z0-9_-]+)/);
    if (driveMatch) {
      return `https://drive.google.com/file/d/${driveMatch[1]}/preview`;
    }
    // YouTube URL
    const ytMatch = str.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/shorts\/)([a-zA-Z0-9_-]{11})/);
    if (ytMatch) {
      return `https://www.youtube.com/embed/${ytMatch[1]}`;
    }
    // Raw Drive File ID
    if (/^[a-zA-Z0-9_-]{20,}$/.test(str)) {
      return `https://drive.google.com/file/d/${str}/preview`;
    }
    return str;
  }

  const embeds = {
    "1": toEmbedUrl(AI_VIDEO_1_LINK),
    "2": toEmbedUrl(AI_VIDEO_2_LINK)
  };

  document.querySelectorAll("[data-ai-slot]").forEach((box) => {
    const slot = box.getAttribute("data-ai-slot");
    const url = embeds[slot];
    if (url) {
      box.innerHTML = `<iframe src="${url}" allow="autoplay" allowfullscreen loading="lazy" title="AI Video Edit ${slot}"></iframe>`;
    }
  });
})();
