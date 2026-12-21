const sharp = require("sharp");
const path = require("node:path");
const fs = require("node:fs/promises");
const source = path.join(__dirname, "../public/video-yalda/hafez");
const destination = path.join(__dirname, "../public/yalda-media");
const files = {
  "night": "4b27c3a5ea070ecc8f1882900a9fdc30.jpg",
  "glass-pomegranate": "videoframe_4871.png",
  "ruby-seeds": "videoframe_4453.png",
  "pomegranate-market": "videoframe_4128.png",
  "pomegranate": "0e90fb77bb335705513616e3b8dfc2e6.jpg",
  "hafez": "d238a5597f1b3ad9ba8630ac8ac8c65d.jpg",
  "divan": "7213b892e622de3af38ee9ace887edaa.jpg",
};
(async () => {
  await fs.mkdir(destination, {recursive:true});
  await Promise.all(Object.entries(files).map(([name,file]) =>
    sharp(path.join(source,file)).resize({width:1000,withoutEnlargement:true}).webp({quality:82}).toFile(path.join(destination,name+".webp"))));
})().catch(error => { console.error(error); process.exitCode=1; });
