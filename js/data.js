/* data.js – semua data yang mudah diedit. GANTI = isi sesuai kebijakan usaha Anda */
const SITE = {
  name: "Rahekspor Muria Raya",
  legal: "PT RAHEKSPOR MURIA RAYA",
  wa: "6289672005866", // format internasional tanpa + dan 0 di depan
  phone: "+62 896-7200-5866",
  email: "rahekspor.muria.id@gmail.com",
  address: "Dusun Madaran, RT 7/RW 1, Mijen, Kaliwungu, Kudus, Central Java 59332, Indonesia",
  port: "Tanjung Emas, Semarang" // sesuai brief
};

const PRODUCTS = [
  { type: "green", name: "Green Bean Arabica", desc: "Single-origin Arabica from the Muria highlands, supplied as green beans for roasters and importers." },
  { type: "green", name: "Green Bean Robusta", desc: "Single-origin Robusta from Mount Muria, Kudus. Grade and screen size shared with each sample." },
  { type: "green", name: "Green Bean Liberica", desc: "Liberica from the Muria region, for buyers looking for a distinctive, limited-volume origin." },
  { type: "roasted", name: "Roasted Beans", desc: "Roasted whole beans in Arabica, Robusta or Liberica. Roast level agreed with the buyer." },
  { type: "ground", name: "Ground Coffee", desc: "Ground coffee in your preferred grind size. Private label discussed on request." }
];

const STEPS = [
  ["Sample", "Tell us the coffee you need. We send a sample lot for cupping."],
  ["Quotation", "After approval, you receive a quote with price, Incoterm and packaging."],
  ["Contract", "We confirm terms in writing and verify both parties before any payment."],
  ["Loading & documents", "We load the cargo and prepare the shipping documents."]
];

/* GANTI: semua isi di bawah ini adalah placeholder */
const TERMS = [
  ["Minimum order", "[ GANTI: minimum order per product ]"],
  ["Samples", "[ GANTI: sample size, whether free, who pays shipping ]"],
  ["Payment terms", "[ GANTI: T/T or L/C. Terms are agreed in the contract after buyer verification. ]"],
  ["Lead time", "[ GANTI: time from sample approval to loading ]"],
  ["Documents", "Commercial invoice, packing list and bill of lading. Certificate of Origin and phytosanitary certificate as required by the destination country. [ GANTI: confirm final list ]"]
];

/* ===== Data halaman tambahan ===== */
["arabica-green","robusta-green","liberica-green","roasted","ground"].forEach((id,i)=>PRODUCTS[i].id=id);

/* GANTI: semua nilai spesifikasi di bawah adalah placeholder */
const SPECS=[["Origin","Mount Muria, Kudus, Central Java, Indonesia"],["Altitude","[ GANTI ]"],["Process","[ GANTI ]"],["Moisture content","[ GANTI ]"],["Screen size","[ GANTI ]"],["Defects","[ GANTI ]"],["Cupping notes","[ GANTI ]"],["Packaging","[ GANTI ]"],["MOQ","[ GANTI ]"],["Indicative price","On request"],["Incoterms","FOB / CIF"]];

/* GANTI: isi nomor bulan panen (0=Jan ... 11=Des) setelah dikonfirmasi pemasok */
const HARVEST={Arabica:[],Robusta:[],Liberica:[]};

/* GANTI: konfirmasi layanan yang benar-benar tersedia */
const SERVICES=[
["Sourcing & purchasing","Direct purchasing from coffee growers around Mount Muria."],
["Grading, sorting & quality control","Cupping and moisture checks before a lot is offered."],
["Roasting & private label","Roasted and ground coffee, with private label on request."],
["Packaging & custom labels","Packaging and labels agreed with each buyer."],
["Export documents & logistics","FOB/CIF quotations and shipping documents required by the destination."],
["Farmer partnership & traceability","Each lot traced back to its growing area."]];

const FLOW=[
["Inquiry & sample","You share your needs; we send a sample."],
["Quotation","Price, Incoterm, packaging and volume."],
["Contract & verification","Written terms, with identity checks on both sides."],
["Sourcing & quality check","Lot prepared and checked against the approved sample."],
["Packing & stuffing","Bagging, labelling and container loading."],
["Export documents & customs","Invoice, packing list, certificates as required, and export declaration."],
["Shipping","Cargo shipped from the loading port to your destination port."]];

const FAQ=[
["Which coffee varieties do you offer?","Arabica, Robusta and Liberica from the Mount Muria area."],
["Which forms are available?","Green beans, roasted beans and ground coffee."],
["Can I order a sample?","Yes. [ GANTI: sample size, cost and shipping policy ]"],
["Which Incoterms do you quote?","FOB or CIF. [ GANTI: confirm loading port and terms ]"]];

const ARTICLES=[
{id:1,cat:"News & Insights",title:"Meet Muria coffee: a single-origin story",excerpt:"An introduction to coffee grown around Mount Muria in Kudus."},
{id:2,cat:"Buyer Guides",title:"Understanding green coffee beans",excerpt:"What buyers look at when evaluating green coffee."},
{id:3,cat:"Buyer Guides",title:"What affects coffee prices",excerpt:"The main factors behind coffee price movements."},
{id:4,cat:"Buyer Guides",title:"How to import coffee from Indonesia",excerpt:"A step-by-step overview of the import process."},
{id:5,cat:"Buyer Guides",title:"Coffee HS codes explained",excerpt:"How HS codes classify green, roasted and ground coffee."},
{id:6,cat:"News & Insights",title:"Why single origin matters",excerpt:"Traceability and flavor identity from one growing region."}];
ARTICLES.forEach(a=>a.body="Sample content – replace this text with your real article. Add paragraphs, photos and sources here.");
