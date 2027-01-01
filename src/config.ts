import hands from "./photos/hands.jpg";
import bride from "./photos/bride.jpg";
import brideBack from "./photos/brideBack.jpg";
import groom from "./photos/groom.jpg";
import groomPooja from "./photos/groomPooja.jpg";
// Edit all wedding details here.
const u = (id: string, w = 1000) => `https://unsplash.com/photos/${id}/download?force=true&w=${w}`;
export const config = {
  bride: "Manisha", groom: "Swapnil",
  brideMr: "मनीषा", groomMr: "स्वप्नील",
  date: "2027-02-12T12:15:00+05:30",
  dateText: "Friday, 12 February 2027",
  venue: { name: "गोल्डी लॉन्स जालना", address: "अंबड रोड, भारत पेट्रोल पंपाच्या मागे जालना - 431203" },
  contacts: ["8698181142", "9922377528"],
  whatsapp: "918698181142",
  music: "/WeddigMusic.mp3",
  photos: {
    ganesh: {
  src: "/bappa.jpg",
  alt: "Beautiful Lord Ganesha idol",
  by: "Local image"
},
    hands: { src: hands, alt: "Manisha’s mehendi hand held by Swapnil", by: "", pos: "50% 45%" },
    bride: { src: bride, alt: "Bride Manisha smiling", by: "", pos: "52% 45%" },
    brideBack: { src: brideBack, alt: "Manisha looking over her shoulder", by: "", pos: "48% 55%" },
    groom: { src: groom, alt: "Groom Swapnil in wedding attire", by: "", pos: "55% 30%" },
    groomPooja: { src: groomPooja, alt: "Swapnil at the pooja", by: "", pos: "50% 55%" },
  },
  // Family names: replace the blanks with real names.
  // family: [
  //   { side: "वधू पक्ष", parents: "श्री. ________ व सौ. ________", of: "यांची सुकन्या" },
  //   { side: "वर पक्ष", parents: "श्री. ________ व सौ. ________", of: "यांचे सुपुत्र" },
  // ],
  family: [
    { side: "चि. सौ. का.", parents: "श्री. राम राठोड व सौ. पिंकीबाई राठोड", of: "यांची सुकन्या" },
    { side: "चि.", parents: "श्री. साहेबराव जाधव व सौ. शिलाबाई जाधव", of: "यांचे सुपुत्र" },
  ],
  elders: "________, ________",
  // Developer links: paste full https:// addresses.
  developer: { instagram: "", portfolio: "" },
  story: [
    // ["2026", "The first hello", "A friend’s Diwali gathering, one plate of faral, and a conversation neither wanted to end."],
    // ["2024", "Two families meet", "Over chai and kande pohe, our parents discovered they had much in common."],
    // ["2026", "साखरपुडा", "Rings exchanged, blessings received, and a date chosen."],
    
  ["May 2026", "A Sweet Beginning", "A simple meeting over a cup of tea and delicious kande pohe turned into a beautiful moment we will always cherish."],

  ["July 2026", "Two Families Meet", "Our families came together, shared smiles, exchanged blessings, and celebrated the beginning of a new bond."],

  ["August 2026", "Engagement", "With rings exchanged, blessings received, and hearts filled with happiness, our journey towards forever became official."]

  ],
  events: [
    { mr: "हळद समारंभ", name: "Haldi ceremony", when: "11 February, 06:15 PM", where: "बंजारा कॉलनी, अंबड रोड, जालना" },
    // { mr: "मेहंदी", name: "Mehendi ceremony", when: "10 February, 5:00 PM", where: "Deshmukh Residence, College Road" },
    { mr: "विवाह सोहळा", name: "Wedding ceremony", when: "12 February, 06:35 PM", where: "गोल्डी लॉन्स, अंबड रोड, भारत पेट्रोल पंपाच्या मागे जालना" },
    // { mr: "स्वागत समारंभ", name: "Reception", when: "12 February, 7:00 PM", where: "Shubham Lawns, Gangapur Road" },
  ],
};
