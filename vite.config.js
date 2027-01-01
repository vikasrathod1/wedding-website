import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// WhatsApp preview: put your live address here, e.g. "https://your-project.vercel.app"
const SITE = "";

export default defineConfig({
  plugins: [
    react(),
    {
      name: "share-preview",
      transformIndexHtml: (html) =>
        SITE ? html.replace("</head>", `<meta property="og:type" content="website"><meta property="og:url" content="${SITE}/"><meta property="og:title" content="Manisha &amp; Swapnil | शुभविवाह"><meta property="og:description" content="12 February 2027. सस्नेह निमंत्रण"><meta property="og:image" content="${SITE}/share.jpg">` + "</head>") : html,
    },
  ],
});
