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

/* 9 produk: urutan Robusta, Arabica, Liberica; masing-masing green, roasted, ground */
const FORMS={green:["Green Bean","supplied as green beans for roasters and importers. Grade and screen size are shared with each sample."],roasted:["Roasted Beans","roasted whole beans. Roast level is agreed with the buyer."],ground:["Ground Coffee","ground to your preferred size. Private label can be discussed."]};
const PRODUCTS=["Robusta","Arabica","Liberica"].flatMap(v=>Object.entries(FORMS).map(([type,[label,text]])=>{
  const variety=v.toLowerCase(),id=variety+"-"+type;
  return {id,type,variety,name:label+" "+v,desc:v+" from the Mount Muria area, "+text,url:type==="green"?"product-"+id+".html":"product-"+type+".html?v="+variety};
}));
const tags=p=>`<div class="tags"><span class="tag ${p.type}">${{green:"Green Bean",roasted:"Roasted Bean",ground:"Ground Coffee"}[p.type]}</span><span class="tag ${p.variety}">${p.variety}</span></div>`;

/* GANTI: semua nilai spesifikasi di bawah adalah placeholder */
const SPECS=[["Origin","Mount Muria, Kudus, Central Java, Indonesia"],["Altitude","[ GANTI ]"],["Process","[ GANTI ]"],["Moisture content","[ GANTI ]"],["Screen size","[ GANTI ]"],["Defects","[ GANTI ]"],["Cupping notes","[ GANTI ]"],["Packaging","[ GANTI ]"],["MOQ","[ GANTI ]"],["Indicative price","On request"],["Incoterms","FOB / CIF"]];

/* GANTI: isi nomor bulan panen (0=Jan ... 11=Des) setelah dikonfirmasi pemasok */
const HARVEST={Arabica:[],Robusta:[],Liberica:[]};

/* GANTI: konfirmasi layanan yang benar-benar tersedia */
const SERVICES=[
["Coffee sourcing","We buy Arabica, Robusta and Liberica from the Mount Muria area."],
["Sorting & quality check","We compare each lot with the approved sample before shipping."],
["Roasted & ground coffee","Available roasted or ground. Ask us about private label."],
["Packing & labels","Bag size and label design are agreed with you before packing."],
["Export documents","FOB or CIF quotations and the shipping documents your country requires."],
["Origin information","We tell you which area each lot comes from."]];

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
