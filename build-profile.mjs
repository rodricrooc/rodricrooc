import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// Self-contained GitHub README artwork. Text is native Markdown; image variants
// handle narrow screens. No browser JS, remote fonts or custom README CSS.
const out=process.argv[2]||'.';
fs.mkdirSync(out,{recursive:true});
const C={bg:'#080f0c',panel:'#0b1511',border:'#1f4938',ink:'#e3eee7',muted:'#9ab4a4',green:'#65edb5',dim:'#38785d'};
const mono='ui-monospace, SFMono-Regular, Consolas, Liberation Mono, monospace';
const wm={"units":1000,"glyphs":{"R":{"d":"M20,754L420,754Q474,754 520.5,742.5Q567,731 601.5,709Q636,687 655.5,655Q675,623 675,582Q675,505 617.5,459.5Q560,414 464,400L464,394Q498,386 531,367.5Q564,349 590,323Q616,297 632,264.5Q648,232 648,196L648,151Q648,82 663,57Q678,32 717,32L755,32L755,0L638,0Q600,0 568,11Q536,22 511.5,42Q487,62 472.5,90Q458,118 457,153L452,262Q449,329 413.5,360.5Q378,392 321,392L273,392L273,30L391,30L391,0L20,0L20,30L115,30L115,724L20,724ZM273,724L273,422L350,422Q386,422 411.5,428Q437,434 453.5,451Q470,468 477.5,498Q485,528 485,575Q485,622 477.5,651Q470,680 455.5,696.5Q441,713 419.5,718.5Q398,724 370,724Z","advance":740,"bbox":{"xMin":20,"yMin":0,"xMax":755,"yMax":754}},"O":{"d":"M411,-13Q333,-13 265,19.5Q197,52 147,106Q97,160 68.5,230.5Q40,301 40,378Q40,455 68.5,524.5Q97,594 147,647Q197,700 265,731.5Q333,763 411,763Q489,763 557,731.5Q625,700 675.5,647Q726,594 754.5,524.5Q783,455 783,378Q783,301 754.5,230.5Q726,160 675.5,106Q625,52 557,19.5Q489,-13 411,-13ZM410,22Q461,22 495.5,37Q530,52 552,92Q574,132 583.5,200.5Q593,269 593,376Q593,482 583.5,550.5Q574,619 552,658.5Q530,698 495.5,713Q461,728 410,728Q360,728 325.5,713Q291,698 270,659Q249,620 239.5,552Q230,484 230,378Q230,269 239.5,200Q249,131 270.5,91.5Q292,52 326,37Q360,22 410,22Z","advance":823,"bbox":{"xMin":40,"yMin":-13,"xMax":783,"yMax":763}},"D":{"d":"M421,754Q494,754 557,723.5Q620,693 667,641.5Q714,590 741,522Q768,454 768,380Q768,305 740.5,236Q713,167 664.5,114.5Q616,62 551,31Q486,0 411,0L20,0L20,30L115,30L115,724L20,724L20,754ZM273,724L273,30L381,30Q435,30 472.5,44.5Q510,59 533.5,98Q557,137 567.5,204.5Q578,272 578,379Q578,483 568,550Q558,617 535.5,655.5Q513,694 477,709Q441,724 390,724Z","advance":798,"bbox":{"xMin":20,"yMin":0,"xMax":768,"yMax":754}},"I":{"d":"M20,754L371,754L371,724L273,724L273,30L371,30L371,0L20,0L20,30L115,30L115,724L20,724Z","advance":386,"bbox":{"xMin":20,"yMin":0,"xMax":371,"yMax":754}},"C":{"d":"M412,-13Q333,-13 266.5,18.5Q200,50 152,103Q104,156 77,225.5Q50,295 50,372Q50,449 77,519.5Q104,590 152.5,644Q201,698 268,730.5Q335,763 416,763Q468,763 505.5,748.5Q543,734 583,704L627,754L652,754L652,523L622,523Q614,566 597.5,603.5Q581,641 555.5,669Q530,697 494.5,712.5Q459,728 412,728Q375,728 343.5,714.5Q312,701 289,661Q266,621 253,549.5Q240,478 240,361Q240,258 250.5,192Q261,126 283,88.5Q305,51 337,36.5Q369,22 413,22Q464,22 502,37.5Q540,53 567,80Q594,107 610.5,142.5Q627,178 636,217L666,217L666,0L636,0L592,46Q548,14 504,0.5Q460,-13 412,-13Z","advance":711,"bbox":{"xMin":50,"yMin":-13,"xMax":666,"yMax":763}}}};
const italicWm={"units":2000,"glyphs":{"F":{"d":"M80,0L428,1500L618,1500L270,0ZM-90,0L-90,39L471,39L471,0ZM732,536Q747,603 730.5,645Q714,687 664,707Q614,727 527,727L418,727L418,766L527,766Q613,766 676,783Q739,800 777.5,839Q816,878 828,945L867,945L771,536ZM1160,1090Q1185,1197 1173.5,1281Q1162,1365 1103.5,1413Q1045,1461 928,1461L248,1461L248,1500L1295,1500L1199,1090Z","advance":1124,"bbox":{"xMin":-90,"yMin":0,"xMax":1295,"yMax":1500}},"r":{"d":"M45,0L264,881L111,881L111,920L423,920L203,0ZM252,305Q270,386 298,474Q326,562 363,644.5Q400,727 445.5,793.5Q491,860 543.5,899.5Q596,939 654,939Q715,939 749.5,906Q784,873 784,823Q784,777 758,745Q732,713 686,713Q643,713 614.5,739Q586,765 586,807Q586,847 613,875Q640,903 687,903Q729,903 755.5,882Q782,861 782,823L743,823Q743,855 720.5,878Q698,901 656,901Q602,901 552.5,862.5Q503,824 460.5,759.5Q418,695 382.5,616.5Q347,538 319.5,457Q292,376 275,305Z","advance":832,"bbox":{"xMin":45,"yMin":0,"xMax":784,"yMax":939}},"a":{"d":"M318,-20Q188,-20 126.5,67.5Q65,155 65,305Q65,420 108.5,532.5Q152,645 223.5,737Q295,829 381,884.5Q467,940 552,940Q626,940 667.5,900Q709,860 726,794.5Q743,729 743,651Q743,582 728.5,505.5Q714,429 686.5,354Q659,279 621,211.5Q583,144 535.5,92Q488,40 433.5,10Q379,-20 318,-20ZM348,38Q404,38 457,75.5Q510,113 556,176Q602,239 637,318.5Q672,398 691.5,483Q711,568 711,648Q711,721 697,775Q683,829 653,858.5Q623,888 574,888Q522,888 470.5,845.5Q419,803 373.5,731.5Q328,660 292.5,573.5Q257,487 237,397.5Q217,308 217,230Q217,135 252,86.5Q287,38 348,38ZM753,-20Q683,-20 650,18Q617,56 617,116Q617,133 618,146.5Q619,160 621,170L650,331L701,486L730,668L791,920L960,920L743,104Q739,89 739,72Q739,55 748.5,42.5Q758,30 780,30Q824,30 862,60Q900,90 937,153.5Q974,217 1014,319L1052,306Q1009,191 965.5,119Q922,47 871,13.5Q820,-20 753,-20Z","advance":1097,"bbox":{"xMin":65,"yMin":-20,"xMax":1052,"yMax":940}},"m":{"d":"M1265,-20Q1186,-20 1152,15.5Q1118,51 1118,108Q1118,130 1122.5,149.5Q1127,169 1131,184L1257,616Q1295,747 1294,816.5Q1293,886 1231,886Q1173,886 1111,833Q1049,780 990.5,691Q932,602 885,491.5Q838,381 809,266L780,266Q809,380 856.5,498.5Q904,617 967,717Q1030,817 1105,878Q1180,939 1264,939Q1354,939 1396,897.5Q1438,856 1442.5,788Q1447,720 1423,639L1269,106Q1266,97 1264.5,87Q1263,77 1263,68Q1263,52 1273.5,41.5Q1284,31 1303,31Q1346,31 1384.5,60Q1423,89 1460.5,152.5Q1498,216 1538,319L1576,306Q1533,191 1489.5,119Q1446,47 1392.5,13.5Q1339,-20 1265,-20ZM55,0L265,881L135,881L135,920L435,920L215,0ZM585,0L735,616Q767,749 769,817.5Q771,886 709,886Q651,886 587.5,833Q524,780 464,691Q404,602 355.5,491.5Q307,381 278,266L249,266Q278,380 327.5,498.5Q377,617 442.5,717Q508,817 586,878Q664,939 749,939Q831,939 870.5,897.5Q910,856 915.5,788Q921,720 901,639L744,0Z","advance":1643,"bbox":{"xMin":55,"yMin":-20,"xMax":1576,"yMax":939}},"e":{"d":"M356,-20Q260,-20 194,20.5Q128,61 94,133Q60,205 60,300Q60,415 102,528.5Q144,642 220,735Q296,828 398.5,884Q501,940 621,940Q729,940 788.5,886.5Q848,833 848,754Q848,672 792,607.5Q736,543 642.5,498Q549,453 436.5,426.5Q324,400 210,392L210,426Q295,432 370,448.5Q445,465 505.5,493Q566,521 609.5,562Q653,603 676.5,657.5Q700,712 700,782Q700,829 678.5,864.5Q657,900 607,900Q550,900 498.5,868Q447,836 402.5,780.5Q358,725 322,655Q286,585 260.5,507.5Q235,430 221.5,353.5Q208,277 208,210Q208,110 254.5,70.5Q301,31 371,31Q451,31 517.5,63Q584,95 638,151Q692,207 733,279L768,258Q729,182 669.5,119Q610,56 531.5,18Q453,-20 356,-20Z","advance":923,"bbox":{"xMin":60,"yMin":-20,"xMax":848,"yMax":940}}}};
const artUri="data:image/png;base64,"+fs.readFileSync(path.join(path.dirname(fileURLToPath(import.meta.url)),"assets","frame-posters.png")).toString("base64");
const icons={"html":{"label":"HTML","svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 128 128\"><path fill=\"#E44D26\" d=\"M19.037 113.876L9.032 1.661h109.936l-10.016 112.198-45.019 12.48z\"/><path fill=\"#F16529\" d=\"M64 116.8l36.378-10.086 8.559-95.878H64z\"/><path fill=\"#EBEBEB\" d=\"M64 52.455H45.788L44.53 38.361H64V24.599H29.489l.33 3.692 3.382 37.927H64zm0 35.743l-.061.017-15.327-4.14-.979-10.975H33.816l1.928 21.609 28.193 7.826.063-.017z\"/><path fill=\"#fff\" d=\"M63.952 52.455v13.763h16.947l-1.597 17.849-15.35 4.143v14.319l28.215-7.82.207-2.325 3.234-36.233.335-3.696h-3.708zm0-27.856v13.762h33.244l.276-3.092.628-6.978.329-3.692z\"/></svg>"},"css":{"label":"CSS","svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 128 128\"><path fill=\"#1572B6\" d=\"M18.814 114.123L8.76 1.352h110.48l-10.064 112.754-45.243 12.543-45.119-12.526z\"/><path fill=\"#33A9DC\" d=\"M64.001 117.062l36.559-10.136 8.601-96.354h-45.16v106.49z\"/><path fill=\"#fff\" d=\"M64.001 51.429h18.302l1.264-14.163H64.001V23.435h34.682l-.332 3.711-3.4 38.114h-30.95V51.429z\"/><path fill=\"#EBEBEB\" d=\"M64.083 87.349l-.061.018-15.403-4.159-.985-11.031H33.752l1.937 21.717 28.331 7.863.063-.018v-14.39z\"/><path fill=\"#fff\" d=\"M81.127 64.675l-1.666 18.522-15.426 4.164v14.39l28.354-7.858.208-2.337 2.406-26.881H81.127z\"/><path fill=\"#EBEBEB\" d=\"M64.048 23.435v13.831H30.64l-.277-3.108-.63-7.012-.331-3.711h34.646zm-.047 27.996v13.831H48.792l-.277-3.108-.631-7.012-.33-3.711h16.447z\"/></svg>"},"javascript":{"label":"JavaScript","svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 128 128\"><path fill=\"#F0DB4F\" d=\"M1.408 1.408h125.184v125.185H1.408z\"/><path fill=\"#323330\" d=\"M116.347 96.736c-.917-5.711-4.641-10.508-15.672-14.981-3.832-1.761-8.104-3.022-9.377-5.926-.452-1.69-.512-2.642-.226-3.665.821-3.32 4.784-4.355 7.925-3.403 2.023.678 3.938 2.237 5.093 4.724 5.402-3.498 5.391-3.475 9.163-5.879-1.381-2.141-2.118-3.129-3.022-4.045-3.249-3.629-7.676-5.498-14.756-5.355l-3.688.477c-3.534.893-6.902 2.748-8.877 5.235-5.926 6.724-4.236 18.492 2.975 23.335 7.104 5.332 17.54 6.545 18.873 11.531 1.297 6.104-4.486 8.08-10.234 7.378-4.236-.881-6.592-3.034-9.139-6.949-4.688 2.713-4.688 2.713-9.508 5.485 1.143 2.499 2.344 3.63 4.26 5.795 9.068 9.198 31.76 8.746 35.83-5.176.165-.478 1.261-3.666.38-8.581zM69.462 58.943H57.753l-.048 30.272c0 6.438.333 12.34-.714 14.149-1.713 3.558-6.152 3.117-8.175 2.427-2.059-1.012-3.106-2.451-4.319-4.485-.333-.584-.583-1.036-.667-1.071l-9.52 5.83c1.583 3.249 3.915 6.069 6.902 7.901 4.462 2.678 10.459 3.499 16.731 2.059 4.082-1.189 7.604-3.652 9.448-7.401 2.666-4.915 2.094-10.864 2.07-17.444.06-10.735.001-21.468.001-32.237z\"/></svg>"},"typescript":{"label":"TypeScript","svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 128 128\"><path fill=\"#fff\" d=\"M22.67 47h99.67v73.67H22.67z\"/><path data-name=\"original\" fill=\"#007acc\" d=\"M1.5 63.91v62.5h125v-125H1.5zm100.73-5a15.56 15.56 0 017.82 4.5 20.58 20.58 0 013 4c0 .16-5.4 3.81-8.69 5.85-.12.08-.6-.44-1.13-1.23a7.09 7.09 0 00-5.87-3.53c-3.79-.26-6.23 1.73-6.21 5a4.58 4.58 0 00.54 2.34c.83 1.73 2.38 2.76 7.24 4.86 8.95 3.85 12.78 6.39 15.16 10 2.66 4 3.25 10.46 1.45 15.24-2 5.2-6.9 8.73-13.83 9.9a38.32 38.32 0 01-9.52-.1 23 23 0 01-12.72-6.63c-1.15-1.27-3.39-4.58-3.25-4.82a9.34 9.34 0 011.15-.73L82 101l3.59-2.08.75 1.11a16.78 16.78 0 004.74 4.54c4 2.1 9.46 1.81 12.16-.62a5.43 5.43 0 00.69-6.92c-1-1.39-3-2.56-8.59-5-6.45-2.78-9.23-4.5-11.77-7.24a16.48 16.48 0 01-3.43-6.25 25 25 0 01-.22-8c1.33-6.23 6-10.58 12.82-11.87a31.66 31.66 0 019.49.26zm-29.34 5.24v5.12H56.66v46.23H45.15V69.26H28.88v-5a49.19 49.19 0 01.12-5.17C29.08 59 39 59 51 59h21.83z\"/></svg>"},"react":{"label":"React","svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 128 128\"><g fill=\"#61DAFB\"><circle cx=\"64\" cy=\"64\" r=\"11.4\"/><path d=\"M107.3 45.2c-2.2-.8-4.5-1.6-6.9-2.3.6-2.4 1.1-4.8 1.5-7.1 2.1-13.2-.2-22.5-6.6-26.1-1.9-1.1-4-1.6-6.4-1.6-7 0-15.9 5.2-24.9 13.9-9-8.7-17.9-13.9-24.9-13.9-2.4 0-4.5.5-6.4 1.6-6.4 3.7-8.7 13-6.6 26.1.4 2.3.9 4.7 1.5 7.1-2.4.7-4.7 1.4-6.9 2.3C8.2 50 1.4 56.6 1.4 64s6.9 14 19.3 18.8c2.2.8 4.5 1.6 6.9 2.3-.6 2.4-1.1 4.8-1.5 7.1-2.1 13.2.2 22.5 6.6 26.1 1.9 1.1 4 1.6 6.4 1.6 7.1 0 16-5.2 24.9-13.9 9 8.7 17.9 13.9 24.9 13.9 2.4 0 4.5-.5 6.4-1.6 6.4-3.7 8.7-13 6.6-26.1-.4-2.3-.9-4.7-1.5-7.1 2.4-.7 4.7-1.4 6.9-2.3 12.5-4.8 19.3-11.4 19.3-18.8s-6.8-14-19.3-18.8zM92.5 14.7c4.1 2.4 5.5 9.8 3.8 20.3-.3 2.1-.8 4.3-1.4 6.6-5.2-1.2-10.7-2-16.5-2.5-3.4-4.8-6.9-9.1-10.4-13 7.4-7.3 14.9-12.3 21-12.3 1.3 0 2.5.3 3.5.9zM81.3 74c-1.8 3.2-3.9 6.4-6.1 9.6-3.7.3-7.4.4-11.2.4-3.9 0-7.6-.1-11.2-.4-2.2-3.2-4.2-6.4-6-9.6-1.9-3.3-3.7-6.7-5.3-10 1.6-3.3 3.4-6.7 5.3-10 1.8-3.2 3.9-6.4 6.1-9.6 3.7-.3 7.4-.4 11.2-.4 3.9 0 7.6.1 11.2.4 2.2 3.2 4.2 6.4 6 9.6 1.9 3.3 3.7 6.7 5.3 10-1.7 3.3-3.4 6.6-5.3 10zm8.3-3.3c1.5 3.5 2.7 6.9 3.8 10.3-3.4.8-7 1.4-10.8 1.9 1.2-1.9 2.5-3.9 3.6-6 1.2-2.1 2.3-4.2 3.4-6.2zM64 97.8c-2.4-2.6-4.7-5.4-6.9-8.3 2.3.1 4.6.2 6.9.2 2.3 0 4.6-.1 6.9-.2-2.2 2.9-4.5 5.7-6.9 8.3zm-18.6-15c-3.8-.5-7.4-1.1-10.8-1.9 1.1-3.3 2.3-6.8 3.8-10.3 1.1 2 2.2 4.1 3.4 6.1 1.2 2.2 2.4 4.1 3.6 6.1zm-7-25.5c-1.5-3.5-2.7-6.9-3.8-10.3 3.4-.8 7-1.4 10.8-1.9-1.2 1.9-2.5 3.9-3.6 6-1.2 2.1-2.3 4.2-3.4 6.2zM64 30.2c2.4 2.6 4.7 5.4 6.9 8.3-2.3-.1-4.6-.2-6.9-.2-2.3 0-4.6.1-6.9.2 2.2-2.9 4.5-5.7 6.9-8.3zm22.2 21l-3.6-6c3.8.5 7.4 1.1 10.8 1.9-1.1 3.3-2.3 6.8-3.8 10.3-1.1-2.1-2.2-4.2-3.4-6.2zM31.7 35c-1.7-10.5-.3-17.9 3.8-20.3 1-.6 2.2-.9 3.5-.9 6 0 13.5 4.9 21 12.3-3.5 3.8-7 8.2-10.4 13-5.8.5-11.3 1.4-16.5 2.5-.6-2.3-1-4.5-1.4-6.6zM7 64c0-4.7 5.7-9.7 15.7-13.4 2-.8 4.2-1.5 6.4-2.1 1.6 5 3.6 10.3 6 15.6-2.4 5.3-4.5 10.5-6 15.5C15.3 75.6 7 69.6 7 64zm28.5 49.3c-4.1-2.4-5.5-9.8-3.8-20.3.3-2.1.8-4.3 1.4-6.6 5.2 1.2 10.7 2 16.5 2.5 3.4 4.8 6.9 9.1 10.4 13-7.4 7.3-14.9 12.3-21 12.3-1.3 0-2.5-.3-3.5-.9zM96.3 93c1.7 10.5.3 17.9-3.8 20.3-1 .6-2.2.9-3.5.9-6 0-13.5-4.9-21-12.3 3.5-3.8 7-8.2 10.4-13 5.8-.5 11.3-1.4 16.5-2.5.6 2.3 1 4.5 1.4 6.6zm9-15.6c-2 .8-4.2 1.5-6.4 2.1-1.6-5-3.6-10.3-6-15.6 2.4-5.3 4.5-10.5 6-15.5 13.8 4 22.1 10 22.1 15.6 0 4.7-5.8 9.7-15.7 13.4z\"/></g></svg>"},"nextjs":{"label":"Next.js","svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 128 128\"><circle cx=\"64\" cy=\"64\" r=\"64\"/><path fill=\"url(#a)\" d=\"M106.317 112.014 49.167 38.4H38.4v51.179h8.614v-40.24l52.54 67.884a64.216 64.216 0 0 0 6.763-5.209z\"/><path fill=\"url(#b)\" d=\"M81.778 38.4h8.533v51.2h-8.533z\"/><defs><linearGradient id=\"a\" x1=\"109\" x2=\"144.5\" y1=\"116.5\" y2=\"160.5\" gradientTransform=\"scale(.71111)\" gradientUnits=\"userSpaceOnUse\"><stop stop-color=\"#fff\"/><stop offset=\"1\" stop-color=\"#fff\" stop-opacity=\"0\"/></linearGradient><linearGradient id=\"b\" x1=\"121\" x2=\"120.799\" y1=\"54\" y2=\"106.875\" gradientTransform=\"scale(.71111)\" gradientUnits=\"userSpaceOnUse\"><stop stop-color=\"#fff\"/><stop offset=\"1\" stop-color=\"#fff\" stop-opacity=\"0\"/></linearGradient></defs></svg>\n"},"tailwind":{"label":"Tailwind CSS","svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 128 128\"><path d=\"M64.004 25.602c-17.067 0-27.73 8.53-32 25.597 6.398-8.531 13.867-11.73 22.398-9.597 4.871 1.214 8.352 4.746 12.207 8.66C72.883 56.629 80.145 64 96.004 64c17.066 0 27.73-8.531 32-25.602-6.399 8.536-13.867 11.735-22.399 9.602-4.87-1.215-8.347-4.746-12.207-8.66-6.27-6.367-13.53-13.738-29.394-13.738zM32.004 64c-17.066 0-27.73 8.531-32 25.602C6.402 81.066 13.87 77.867 22.402 80c4.871 1.215 8.352 4.746 12.207 8.66 6.274 6.367 13.536 13.738 29.395 13.738 17.066 0 27.73-8.53 32-25.597-6.399 8.531-13.867 11.73-22.399 9.597-4.87-1.214-8.347-4.746-12.207-8.66C55.128 71.371 47.868 64 32.004 64zm0 0\" fill=\"#38bdf8\"/></svg>\n"},"nodejs":{"label":"Node.js","svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 128 128\"><path fill=\"url(#a)\" d=\"M66.958.825a6.07 6.07 0 0 0-6.035 0L11.103 29.76c-1.895 1.072-2.96 3.095-2.96 5.24v57.988c0 2.143 1.183 4.167 2.958 5.24l49.82 28.934a6.07 6.07 0 0 0 6.036 0l49.82-28.935c1.894-1.072 2.958-3.096 2.958-5.24V35c0-2.144-1.183-4.167-2.958-5.24z\"/><path fill=\"url(#b)\" d=\"M116.897 29.76 66.841.825A8.161 8.161 0 0 0 65.302.23L9.21 96.798a6.251 6.251 0 0 0 1.657 1.43l50.057 28.934c1.42.833 3.076 1.072 4.615.595l52.66-96.925a3.702 3.702 0 0 0-1.302-1.072z\"/><path fill=\"url(#c)\" d=\"M116.898 98.225c1.42-.833 2.485-2.262 2.958-3.81L65.066.108c-1.42-.238-2.959-.119-4.26.715L11.104 29.639l53.606 98.355c.71-.12 1.54-.358 2.25-.715z\"/><defs><linearGradient id=\"a\" x1=\"34.513\" x2=\"27.157\" y1=\"15.535\" y2=\"30.448\" gradientTransform=\"translate(-129.242 -73.715) scale(6.18523)\" gradientUnits=\"userSpaceOnUse\"><stop stop-color=\"#3F873F\"/><stop offset=\".33\" stop-color=\"#3F8B3D\"/><stop offset=\".637\" stop-color=\"#3E9638\"/><stop offset=\".934\" stop-color=\"#3DA92E\"/><stop offset=\"1\" stop-color=\"#3DAE2B\"/></linearGradient><linearGradient id=\"b\" x1=\"30.009\" x2=\"50.533\" y1=\"23.359\" y2=\"8.288\" gradientTransform=\"translate(-129.242 -73.715) scale(6.18523)\" gradientUnits=\"userSpaceOnUse\"><stop offset=\".138\" stop-color=\"#3F873F\"/><stop offset=\".402\" stop-color=\"#52A044\"/><stop offset=\".713\" stop-color=\"#64B749\"/><stop offset=\".908\" stop-color=\"#6ABF4B\"/></linearGradient><linearGradient id=\"c\" x1=\"21.917\" x2=\"40.555\" y1=\"22.261\" y2=\"22.261\" gradientTransform=\"translate(-129.242 -73.715) scale(6.18523)\" gradientUnits=\"userSpaceOnUse\"><stop offset=\".092\" stop-color=\"#6ABF4B\"/><stop offset=\".287\" stop-color=\"#64B749\"/><stop offset=\".598\" stop-color=\"#52A044\"/><stop offset=\".862\" stop-color=\"#3F873F\"/></linearGradient></defs></svg>\n"},"vite":{"label":"Vite","svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 128 128\"><defs><linearGradient id=\"a\" x1=\"6\" x2=\"235\" y1=\"33\" y2=\"344\" gradientTransform=\"translate(0 .937) scale(.3122)\" gradientUnits=\"userSpaceOnUse\"><stop offset=\"0\" stop-color=\"#41d1ff\"/><stop offset=\"1\" stop-color=\"#bd34fe\"/></linearGradient><linearGradient id=\"b\" x1=\"194.651\" x2=\"236.076\" y1=\"8.818\" y2=\"292.989\" gradientTransform=\"translate(0 .937) scale(.3122)\" gradientUnits=\"userSpaceOnUse\"><stop offset=\"0\" stop-color=\"#ffea83\"/><stop offset=\".083\" stop-color=\"#ffdd35\"/><stop offset=\"1\" stop-color=\"#ffa800\"/></linearGradient></defs><path fill=\"url(#a)\" d=\"M124.766 19.52 67.324 122.238c-1.187 2.121-4.234 2.133-5.437.024L3.305 19.532c-1.313-2.302.652-5.087 3.261-4.622L64.07 25.187a3.09 3.09 0 0 0 1.11 0l56.3-10.261c2.598-.473 4.575 2.289 3.286 4.594Zm0 0\"/><path fill=\"url(#b)\" d=\"M91.46 1.43 48.954 9.758a1.56 1.56 0 0 0-1.258 1.437l-2.617 44.168a1.563 1.563 0 0 0 1.91 1.614l11.836-2.735a1.562 1.562 0 0 1 1.88 1.836l-3.517 17.219a1.562 1.562 0 0 0 1.985 1.805l7.308-2.223c1.133-.344 2.223.652 1.985 1.812l-5.59 27.047c-.348 1.692 1.902 2.614 2.84 1.164l.625-.968 34.64-69.13c.582-1.16-.421-2.48-1.69-2.234l-12.185 2.352a1.558 1.558 0 0 1-1.793-1.965l7.95-27.562A1.56 1.56 0 0 0 91.46 1.43Zm0 0\"/></svg>\n"},"cloudflare":{"label":"Cloudflare","svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 128 128\"><path fill=\"#FFF\" d=\"m115.679 69.288-15.591-8.94-2.689-1.163-63.781.436v32.381h82.061z\"/><path fill=\"#F38020\" d=\"M87.295 89.022c.763-2.617.472-5.015-.8-6.796-1.163-1.635-3.125-2.58-5.488-2.689l-44.737-.581c-.291 0-.545-.145-.691-.363s-.182-.509-.109-.8c.145-.436.581-.763 1.054-.8l45.137-.581c5.342-.254 11.157-4.579 13.192-9.885l2.58-6.723c.109-.291.145-.581.073-.872-2.906-13.158-14.644-22.97-28.672-22.97-12.938 0-23.913 8.359-27.838 19.952a13.35 13.35 0 0 0-9.267-2.58c-6.215.618-11.193 5.597-11.811 11.811-.145 1.599-.036 3.162.327 4.615C10.104 70.051 2 78.337 2 88.549c0 .909.073 1.817.182 2.726a.895.895 0 0 0 .872.763h82.57c.472 0 .909-.327 1.054-.8l.617-2.216z\"/><path fill=\"#FAAE40\" d=\"M101.542 60.275c-.4 0-.836 0-1.236.036-.291 0-.545.218-.654.509l-1.744 6.069c-.763 2.617-.472 5.015.8 6.796 1.163 1.635 3.125 2.58 5.488 2.689l9.522.581c.291 0 .545.145.691.363.145.218.182.545.109.8-.145.436-.581.763-1.054.8l-9.924.582c-5.379.254-11.157 4.579-13.192 9.885l-.727 1.853c-.145.363.109.727.509.727h34.089c.4 0 .763-.254.872-.654.581-2.108.909-4.325.909-6.614 0-13.447-10.975-24.422-24.458-24.422\"/></svg>"},"git":{"label":"Git","svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 128 128\"><path fill=\"#F34F29\" d=\"M124.737 58.378L69.621 3.264c-3.172-3.174-8.32-3.174-11.497 0L46.68 14.71l14.518 14.518c3.375-1.139 7.243-.375 9.932 2.314 2.703 2.706 3.461 6.607 2.294 9.993l13.992 13.993c3.385-1.167 7.292-.413 9.994 2.295 3.78 3.777 3.78 9.9 0 13.679a9.673 9.673 0 01-13.683 0 9.677 9.677 0 01-2.105-10.521L68.574 47.933l-.002 34.341a9.708 9.708 0 012.559 1.828c3.778 3.777 3.778 9.898 0 13.683-3.779 3.777-9.904 3.777-13.679 0-3.778-3.784-3.778-9.905 0-13.683a9.65 9.65 0 013.167-2.11V47.333a9.581 9.581 0 01-3.167-2.111c-2.862-2.86-3.551-7.06-2.083-10.576L41.056 20.333 3.264 58.123a8.133 8.133 0 000 11.5l55.117 55.114c3.174 3.174 8.32 3.174 11.499 0l54.858-54.858a8.135 8.135 0 00-.001-11.501z\"/></svg>"},"github":{"label":"GitHub","svg":"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 128 128\"><g fill=\"#181616\"><path fill-rule=\"evenodd\" clip-rule=\"evenodd\" d=\"M64 5.103c-33.347 0-60.388 27.035-60.388 60.388 0 26.682 17.303 49.317 41.297 57.303 3.017.56 4.125-1.31 4.125-2.905 0-1.44-.056-6.197-.082-11.243-16.8 3.653-20.345-7.125-20.345-7.125-2.747-6.98-6.705-8.836-6.705-8.836-5.48-3.748.413-3.67.413-3.67 6.063.425 9.257 6.223 9.257 6.223 5.386 9.23 14.127 6.562 17.573 5.02.542-3.903 2.107-6.568 3.834-8.076-13.413-1.525-27.514-6.704-27.514-29.843 0-6.593 2.36-11.98 6.223-16.21-.628-1.52-2.695-7.662.584-15.98 0 0 5.07-1.623 16.61 6.19C53.7 35 58.867 34.327 64 34.304c5.13.023 10.3.694 15.127 2.033 11.526-7.813 16.59-6.19 16.59-6.19 3.287 8.317 1.22 14.46.593 15.98 3.872 4.23 6.215 9.617 6.215 16.21 0 23.194-14.127 28.3-27.574 29.796 2.167 1.874 4.097 5.55 4.097 11.183 0 8.08-.07 14.583-.07 16.572 0 1.607 1.088 3.49 4.148 2.897 23.98-7.994 41.263-30.622 41.263-57.294C124.388 32.14 97.35 5.104 64 5.104z\"/><path d=\"M26.484 91.806c-.133.3-.605.39-1.035.185-.44-.196-.685-.605-.543-.906.13-.31.603-.395 1.04-.188.44.197.69.61.537.91zm2.446 2.729c-.287.267-.85.143-1.232-.28-.396-.42-.47-.983-.177-1.254.298-.266.844-.14 1.24.28.394.426.472.984.17 1.255zM31.312 98.012c-.37.258-.976.017-1.35-.52-.37-.538-.37-1.183.01-1.44.373-.258.97-.025 1.35.507.368.545.368 1.19-.01 1.452zm3.261 3.361c-.33.365-1.036.267-1.552-.23-.527-.487-.674-1.18-.343-1.544.336-.366 1.045-.264 1.564.23.527.486.686 1.18.333 1.543zm4.5 1.951c-.147.473-.825.688-1.51.486-.683-.207-1.13-.76-.99-1.238.14-.477.823-.7 1.512-.485.683.206 1.13.756.988 1.237zm4.943.361c.017.498-.563.91-1.28.92-.723.017-1.308-.387-1.315-.877 0-.503.568-.91 1.29-.924.717-.013 1.306.387 1.306.88zm4.598-.782c.086.485-.413.984-1.126 1.117-.7.13-1.35-.172-1.44-.653-.086-.498.422-.997 1.122-1.126.714-.123 1.354.17 1.444.663zm0 0\"/></g></svg>"}};
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const txt=(s,x,y,size=22,fill=C.ink,attr='')=>'<text x="'+x+'" y="'+y+'" fill="'+fill+'" font-family="'+mono+'" font-size="'+size+'" '+attr+'>'+esc(s)+'</text>';
function svg(w,h,title,description,art,defs=''){
 return '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'" role="img" aria-labelledby="title desc"><title id="title">'+esc(title)+'</title><desc id="desc">'+esc(description)+'</desc><defs>'+defs+'</defs>'+art+'</svg>';
}
function save(name,s){fs.writeFileSync(path.join(out,name+'.svg'),s);}
function pair(name,render){for(const mobile of [false,true])save(name+(mobile?'-mobile':''),render(mobile));}
function picture(name,alt){
 return '<picture>\n  <source media="(max-width: 820px)" srcset="./'+name+'-mobile.svg" />\n  <img src="./'+name+'.svg" width="100%" alt="'+esc(alt)+'" />\n</picture>';
}
const linked=(url,name,alt)=>'<a href="'+url+'">\n'+picture(name,alt)+'\n</a>';

// Libre Bodoni Bold (name) and Bodoni Moda Italic (Frame), SIL OFL 1.1. Vectors ensure every device
// shows the selected serif letterforms without remote font loading.
function lettering(font,label,x,baseline,maxWidth,maxHeight,fill,center=false,gap=0){
 let dx=0,xMin=Infinity,xMax=-Infinity,yMin=Infinity,yMax=-Infinity,paths='';
 for(const ch of label){
  const g=font.glyphs[ch];if(!g)throw Error('Missing letter '+ch);
  xMin=Math.min(xMin,dx+g.bbox.xMin);xMax=Math.max(xMax,dx+g.bbox.xMax);
  yMin=Math.min(yMin,g.bbox.yMin);yMax=Math.max(yMax,g.bbox.yMax);
  paths+='<path d="'+g.d+'" transform="translate('+dx+' 0)"/>';dx+=g.advance+gap;
 }
 const scale=Math.min(maxWidth/(xMax-xMin),maxHeight/(yMax-yMin));
 const extra=center?(maxWidth-(xMax-xMin)*scale)/2:0;
 return '<g aria-hidden="true" transform="translate('+(x+extra-xMin*scale)+' '+baseline+') scale('+scale+' '+(-scale)+')" fill="'+fill+'">'+paths+'</g>';
}
function prepareIcon(key){
 let source=icons[key].svg.trim();
 const match=source.match(/viewBox=["']([^"']+)["']/),view=match?match[1]:'0 0 128 128';
 let body=source.replace(/^[\s\S]*?<svg\b[^>]*>/,'').replace(/<\/svg>\s*$/,'');
 body=body.replace(/\bid=["']([^"']+)["']/g,(_,id)=>'id="'+key+'-'+id+'"').replace(/url\(#([^)]+)\)/g,(_,id)=>'url(#'+key+'-'+id+')').replace(/href=["']#([^"']+)["']/g,(_,id)=>'href="#'+key+'-'+id+'"');
 if(key==='github')body=body.replace(/#181616|#000000|#000\b/g,C.ink);
 return {view,body};
}

// No external images, JS or fonts at render time. Rebuild with node build-profile.mjs .
const cream = '#fff5df', mint = '#9bf1c7', forest = '#083a30';
const serif = 'Georgia, Times New Roman, serif';
const sans = 'Inter, -apple-system, BlinkMacSystemFont, Segoe UI, Arial, sans-serif';
const type = (s,x,y,size,fill=cream,font=sans,attr='') =>
  `<text x="${x}" y="${y}" fill="${fill}" font-family="${font}" font-size="${size}" ${attr}>${esc(s)}</text>`;
const repeat = (n,draw) => Array.from({length:n},(_,i)=>draw(i)).join('');
const star = (x,y,r,color=cream) =>
  `<path transform="translate(${x} ${y}) scale(${r/10})" fill="${color}" d="M0-10Q1-1 9 0Q1 1 0 10Q-1 1-9 0Q-1-1 0-10Z"/>`;
const arrow = (x,y,color) =>
  `<path d="M${x} ${y}l19-19m-18 0h18v18" fill="none" stroke="${color}" stroke-width="2.7"/>`;
function random(seed) {
  return () => (seed = (Math.imul(seed,1664525)+1013904223)>>>0)/4294967296;
}

// A continuous loop of code. Two identical runs per column meet at the loop
// boundary. Without motion the static transform keeps each column staggered.
function welcome(m) {
  const w=m?480:1200, h=m?366:528, pad=m?18:40, mid=w/2;
  const rnd=random(m?712:539);
  const alphabet=[...'アカサタハムコトリワナサアネクオモヤキハシラツエノ0101010010110110010110ZRX7359'];
  const glyph=()=>alphabet[Math.floor(rnd()*alphabet.length)];
  const columns=m?20:40;
  const rain=repeat(columns,i=>{
    const size=m?16+Math.floor(rnd()*6):19+Math.floor(rnd()*9);
    const line=size+(m?3:4), rows=Math.ceil(h/line)+3, span=rows*line;
    const x=((i+.5)*w/columns).toFixed(1);
    const dur=(6+7*rnd()).toFixed(2), offset=rnd();
    const strength=(.48+.51*rnd()).toFixed(2);
    const chars=repeat(rows-2,j=>{
      const gain=Math.pow((j+1)/(rows-2),1.7);
      const tip=j===rows-3;
      const alpha=tip?1:(.09+gain*(.32+rnd()*.58)).toFixed(2);
      return `<tspan x="0" y="${j*line}" fill="${tip?'#deffea':j===rows-4?'#6effad':'#28e781'}" opacity="${alpha}">${glyph()}</tspan>`;
    });
    return `<g transform="translate(${x} 0)" opacity="${strength}">
      <g class="fall" transform="translate(0 ${Math.round((offset-1)*span)})" style="--start:${-span}px;animation-duration:${dur}s;animation-delay:-${(dur*offset).toFixed(2)}s">
        <text id="line${i}" font-size="${size}">${chars}</text>
        <use xlink:href="#line${i}" y="${span}"/>
      </g>
    </g>`;
  });
  const defs=`<clipPath id="clip"><rect x="1" y="1" width="${w-2}" height="${h-2}" rx="14"/></clipPath>
    <radialGradient id="shade" cx=".5" cy=".505" r=".55" gradientTransform="translate(-.19 .02) scale(1.38 .96)">
      <stop stop-color="#010705" stop-opacity=".998"/>
      <stop offset=".54" stop-color="#010705" stop-opacity=".93"/>
      <stop offset=".79" stop-color="#010705" stop-opacity=".40"/>
      <stop offset="1" stop-color="#010705" stop-opacity=".05"/>
    </radialGradient>
    <linearGradient id="band" x2="0" y2="1">
      <stop stop-color="#020b06" stop-opacity=".02"/>
      <stop offset=".3" stop-color="#020b06" stop-opacity=".06"/>
      <stop offset=".46" stop-color="#020b06" stop-opacity=".68"/>
      <stop offset=".55" stop-color="#020b06" stop-opacity=".68"/>
      <stop offset=".73" stop-color="#020b06" stop-opacity=".08"/>
      <stop offset="1" stop-color="#020b06" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="ray"><stop stop-color="#4dfa92" stop-opacity="0"/><stop offset="1" stop-color="#4dfa92" stop-opacity=".85"/></linearGradient>`;
  let art=`<style>
    @keyframes descend { from { transform:translateY(var(--start)) } to { transform:translateY(0) } }
    @keyframes blink { 0%,55%{opacity:1} 56%,100%{opacity:.12} }
    @media (prefers-reduced-motion:no-preference) {
      .fall { animation-name:descend; animation-timing-function:linear; animation-iteration-count:infinite }
      .cursor { animation:blink 1.4s steps(1,end) infinite }
    }
  </style>
  <rect x="1" y="1" width="${w-2}" height="${h-2}" rx="14" fill="#020a06" stroke="#144830" stroke-width="2"/>
  <g clip-path="url(#clip)">
    <g font-family="${mono}" font-weight="500" text-anchor="middle" aria-hidden="true">${rain}</g>
    <rect width="100%" height="100%" fill="url(#shade)"/>
    <rect width="100%" height="100%" fill="url(#band)"/>
  </g>`;
  const titleY=m?107:152, size=m?24:36;
  art+=txt('Welcome to my GitHub',mid,titleY,size,'#99ffbf','text-anchor="middle" letter-spacing="1"');
  art+=`<rect class="cursor" x="${mid+(m?162:234)}" y="${titleY-2}" width="${m?13:20}" height="${m?3:4}" fill="#65ffa0"/>`;
  art+=lettering(wm,'RODRICROOC',pad,m?184:300,w-2*pad,m?61:130,'#f7f4e9',true,2);
  art+=`<g transform="translate(${mid} ${m?223:353}) scale(${m ? .83 : 1})">
    <path d="M-200 0H-56" stroke="url(#ray)" stroke-width="2"/>
    <path d="M-200 0H-56" stroke="url(#ray)" stroke-width="2" transform="scale(-1 1)"/>
    <path d="M-21-11L-34 0l13 11M6-17L-6 17M21-11L34 0 21 11" fill="none" stroke="#6effa8" stroke-linecap="round" stroke-linejoin="round" stroke-width="3.7"/>
  </g>`;
  art+=txt('Follow the white rabbit.',mid,m?277:415,m?22:26,'#cbf3da','text-anchor="middle"');
  return svg(w,h,'Welcome to my GitHub · RODRICROOC','Follow the white rabbit. Lluvia animada de código verde sobre fondo negro.',art,defs);
}
pair('welcome-matrix',welcome);

// A cinema ticket with a perforated stub on desktop and a full-width button on mobile.
const frameUrl='https://frame.sotos.workers.dev/';
const albumUrl='https://github.com/rodricrooc/romantic-anniversary-website';
const email='rodri.crooc@gmail.com';
const sectionTag=(s,x,y,color)=>type(s,x,y,20,color,mono,'letter-spacing="2" font-weight="bold"');
// A record slipping out of a sleeve, a letter and a heart seal.
function keepsake() {
  return `<g transform="translate(18 0)">
    <circle cx="230" cy="109" r="102" fill="#230e23" stroke="#edac9e" stroke-width="2"/>
    ${repeat(13,i=>`<circle cx="230" cy="109" r="${45+4*i}" fill="none" stroke="#ed8f9f" opacity=".27"/>`)}
    <path d="M230 109L255 13A99 99 0 0 1 319 67Z" fill="#f3a9ca" opacity=".18"/>
    <circle cx="230" cy="109" r="37" fill="#ffa49c"/><circle cx="230" cy="109" r="7" fill="#401733"/>
    <g transform="rotate(-11 125 135)">
      <rect x="20" y="69" width="201" height="140" rx="5" fill="#ffe9cc"/>
      <path d="M20 205l100-83 101 83" fill="#fbd3bb" stroke="#d38c79" stroke-width="2"/>
      <path d="M20 72l95 81q6 5 12 0l94-81" fill="#ffefd9" stroke="#d38c79" stroke-width="2"/>
      <path d="M121 167C56 126 107 100 121 129C140 98 182 130 121 167" fill="#b52845"/>
    </g>
    ${star(63,45,16)}${star(105,28,7)}${star(310,197,12)}
  </g>`;
}

// The same grid, hierarchy and action area for both projects.
const projects = [
  {
    file:'showcase-frame', label:'01  /  CINE SOCIAL', url:frameUrl,
    title:'Frame', accent:'#89f7b9', ink:'#062216', glow:'#155039', edge:'#28533d',
    caption:'Guarda películas o deja que el azar elija por ti.',
    mobile:['Guarda películas o deja que','el azar elija por ti.'],
    action:'Explorar Frame', alt:'Abrir Frame para buscar películas por género, guardar títulos o elegir uno al azar.'
  },
  {
    file:'showcase-album', label:'02  /  WEB INTERACTIVA', url:albumUrl,
    title:'Álbum de aniversario', accent:'#ffbdc2', ink:'#320e18', glow:'#542034', edge:'#58313c',
    caption:'Fotos, música y una carta secreta.',
    mobile:['Fotos, música','y una carta secreta.'],
    action:'Ver en GitHub', alt:'Ver en GitHub el código del álbum de aniversario con fotos, música y una carta secreta.'
  }
];

function projectCard(project,m) {
  const {title,label,caption,mobile,action,glow,accent,ink,edge}=project;
  const film=project.url===frameUrl;
  const w=m?480:1200, h=m?544:344, p=m?26:48;
  const defs=`<radialGradient id="back" cx="${m?'.50':'.82'}" cy="${m?'.52':'.56'}" r="${m?'.66':'.68'}">
      <stop stop-color="${glow}"/><stop offset="1" stop-color="#080d0e"/>
    </radialGradient>
    <clipPath id="bounds"><rect x="1" y="1" width="${w-2}" height="${h-2}" rx="16"/></clipPath>
    <pattern id="dots" patternUnits="userSpaceOnUse" width="17" height="17"><circle cx="2" cy="2" r="1" fill="${accent}"/></pattern>`;
  let art=`<rect x="1" y="1" width="${w-2}" height="${h-2}" rx="16" fill="url(#back)" stroke="${edge}" stroke-width="2"/>
    <g clip-path="url(#bounds)">
    <rect x="${m?0:666}" y="${m?216:0}" width="${m?480:534}" height="${m?213:h}" fill="url(#dots)" opacity=".15"/>`;
  art+=sectionTag(label,p,m?44:55,accent);
  if(film) {
    art+=lettering(italicWm,title,p,m?133:163,m?300:508,m?68:83,cream);
    art+=`<image xlink:href="${artUri}" x="${m?24:624}" y="${m?225:36}" width="${m?432:544}" height="${m?216:272}" preserveAspectRatio="xMidYMid meet"/>`;
    art+=star(m?435:1116,m?37:44,14,accent);
  } else {
    art+=type(title,p,m?127:154,m?44:65,cream,serif,'font-style="italic"');
    art+=`<g transform="${m?'translate(62 226) scale(.94)':'translate(677 43) scale(1.16)'}">${keepsake()}</g>`;
    if(m) art+=star(435,37,14,accent);
  }
  if(m) art+=mobile.map((s,i)=>type(s,p,175+31*i,24,'#e0e7e3')).join('');
  else art+=type(caption,p,214,26,'#e0e7e3');
  const y=m?453:251, bw=m?428:284, bh=m?65:58;
  art+=`<rect x="${p}" y="${y}" width="${bw}" height="${bh}" rx="${bh/2}" fill="${accent}"/>`;
  art+=type(action,p+bw/2-(m?23:19),y+(m?42:37),m?26:24,ink,sans,'text-anchor="middle" font-weight="bold"');
  art+=arrow(p+bw-(m?110:48),y+(m?42:38),ink);
  return svg(w,h,title,project.alt,art+'</g>',defs);
}
for(const project of projects) pair(project.file,m=>projectCard(project,m));


// Devicon SVG sources (MIT, see THIRD_PARTY_NOTICES.md). All artwork is local.
const devicons=JSON.parse(fs.readFileSync(new URL('./assets/tech-icons.json',import.meta.url),'utf8'));
const labels={
  java:'Java',tomcat:'Tomcat',mysql:'MySQL',sqlite:'SQLite',docker:'Docker',shadcn:'shadcn/ui',
  cloudflareworkers:'Workers',githubactions:'GitHub Actions',npm:'npm',maven:'Maven',dbeaver:'DBeaver',
  netbeans:'NetBeans',ollama:'Ollama',vscode:'VS Code',powershell:'PowerShell',eslint:'ESLint',
  threejs:'Three.js',webgl:'WebGL',codex:'Codex',bash:'Bash'
};
for(const [key,source] of Object.entries(devicons)){
  if(!labels[key]) throw Error('Missing technology label for '+key);
  icons[key]={label:labels[key],svg:source};
}
// Small vector symbols for tools without an icon in the bundled set.
function symbol(key,label,art) {
  icons[key]={label,svg:`<svg viewBox="0 0 32 32">${art}</svg>`};
}
function database(fill,shadow) {
  return `<path d="M3 7v18c0 7 26 7 26 0V7" fill="${shadow}"/>
    <ellipse cx="16" cy="7" rx="13" ry="5" fill="${fill}"/>
    <path d="M3 13c0 7 26 7 26 0M3 20c0 7 26 7 26 0" stroke="${fill}" stroke-width="2" fill="none"/>`;
}
symbol('sql','SQL',database('#9be7ff','#216ba8'));
symbol('jakarta','Jakarta EE','<path d="M18 1 3 22l15-4Z" fill="#ffbd43"/><path d="M20 6v12l9 4Z" fill="#e68434"/><path d="M2 25q7-6 15-3t14 1q-5 6-14 3T2 25m3 4q6-4 12-2t10 1q-3 4-11 2T5 29" fill="#64bfe3"/>');
symbol('drizzle','Drizzle ORM','<path d="m3 16 5-9m2 18 5-9m2 0 5-9m2 18 5-9" stroke="#c5f74f" stroke-width="4" stroke-linecap="round"/>');
symbol('svg','SVG','<g stroke="#ffb537" stroke-width="4.6" stroke-linecap="round"><path d="M16 3v26M3 16h26M7 7l18 18M25 7 7 25"/></g><circle cx="16" cy="16" r="5" fill="#101210"/>');
symbol('canvas','Canvas','<rect x="2" y="4" width="28" height="24" rx="4" fill="#85d6fb"/><circle cx="22" cy="10" r="3" fill="#ffea8e"/><path d="M4 25 13 12l6 8 4-4 6 9Z" fill="#184365"/>');
symbol('servlets','Servlets','<g fill="none" stroke="#71c2f5" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10h25l-6-6m7 18H4l6 6"/></g>');
symbol('jsp','JSP','<path fill="#ffba6d" d="M4 2h16l8 8v20H4Z"/><path fill="#fff0ba" d="M20 2v9h8Z"/><path d="m12 15-5 5 5 5m8-10 5 5-5 5m-3-11-2 12" stroke="#2f1e04" stroke-width="2.4" fill="none"/>');
symbol('jdbc','JDBC','<path d="M10 3v9m12-9v9M16 22v8" stroke="#ffcf7f" stroke-width="4" stroke-linecap="round"/><path d="M5 10h22v4a11 11 0 1 1-22 0Z" fill="#ec8c4c"/><path d="M12 15h8" stroke="#ffecba" stroke-width="3"/>');
symbol('d1','D1',database('#ffc487','#ac5018'));
symbol('wrangler','Wrangler','<rect x="1" y="3" width="30" height="26" rx="5" fill="#f58628"/><path d="m7 10 6 6-6 6m9 0h9" fill="none" stroke="white" stroke-width="3"/>');
symbol('opencode','OpenCode','<path d="M4 2h24v28H4Zm6 6v16h12V8Z" fill="#edeeee" fill-rule="evenodd"/><path fill="#969c9d" d="M10 16h12v8H10z"/>');
symbol('webui','Open WebUI','<rect x="1.5" y="3" width="29" height="26" rx="6" fill="#f8f8f8"/><path d="M7 12v8m6-12v16m6-14v12m6-9v6" stroke="#141918" stroke-width="3" stroke-linecap="round"/>');

const coreGroups=[
  ['Web',['html','css','javascript','typescript']],
  ['Interfaces',['react','nextjs','tailwind','shadcn']],
  ['Java web',['java','jakarta','tomcat','maven']],
  ['Datos',['sql','mysql','sqlite','drizzle']],
  ['Entorno web',['nodejs','npm','vite','eslint']],
  ['Git y nube',['git','github','docker','cloudflare']]
];
const moreGroups=[
  ['Gráficos',['threejs','webgl','svg','canvas']],
  ['Java y datos',['servlets','jsp','jdbc','dbeaver']],
  ['Desarrollo',['vscode','netbeans','bash','powershell']],
  ['Despliegue',['githubactions','cloudflareworkers','d1','wrangler']],
  ['IA',['ollama','webui','opencode','codex']]
];


function techPanel(file,title,groups) {
  const description=groups.map(([label,keys])=>label+' · '+keys.map(k=>(['cloudflareworkers','d1'].includes(k)?'Cloudflare ':'')+icons[k].label).join(', ')).join('. ');
  pair(file,m=>{
    const w=m?480:1200, row=m?158:100, h=groups.length*row+10;
    let art=`<rect x="1" y="1" width="${w-2}" height="${h-2}" rx="16" fill="#070f0c" stroke="#254636" stroke-width="2"/>`;
    groups.forEach(([label,keys],i)=>{
      if(keys.length!==4) throw Error('Expected four entries in '+label);
      const top=i*row+5;
      if(i) art+=`<path d="M${m?26:48} ${top}H${m?454:1152}" stroke="#253d32" stroke-width="1.5"/>`;
      art+=sectionTag(label.toUpperCase(),m?26:48,top+(m?35:57),mint);
      keys.forEach((key,j)=>{
        const {view,body}=prepareIcon(key);
        const cx=m?43+220*(j%2):379+j*212, y=top+(m?71+51*Math.floor(j/2):33),size=m?34:39;
        const pale=['nextjs','tomcat','bash','dbeaver','sqlite'].includes(key);
        if(pale) art+=`<circle cx="${cx}" cy="${y}" r="${size/2+1.4}" fill="#e8f2ed"/>`;
        let shapes=body;
        if(key==='threejs')shapes='<g stroke="#ecf8f3" stroke-width="1.7" stroke-linejoin="round">'+shapes+'</g>';
        if(key==='eslint')shapes=body.replaceAll('#4b32c3','#8471fa').replaceAll('#8080f2','#bbb5ff');
        if(key==='mysql')shapes=body.replaceAll('#00618A','#59c2f2');
        if(key==='java')shapes=body.replaceAll('#0074BD','#51bcfa');
        if(key==='ollama'||key==='threejs')shapes=body.replace(/#000000|#000\b/g,'#ecf8f3');
        const tone=key==='webgl'?'#ff7979':'#f4f8f3';
        const fill=['shadcn','webgl','threejs'].includes(key)?` fill="${tone}"`:'';
        art+=`<svg x="${cx-size/2}" y="${y-size/2}" width="${size}" height="${size}" viewBox="${view}"${fill}>${shapes}</svg>`;
        const name=icons[key].label;
        art+=type(name,m?cx+29:cx,m?y+8:top+80,m?(name.length>12?20:22):23,cream,sans,m?'':'text-anchor="middle"');
      });
    });
    return svg(w,h,title,description,art);
  });
  return description;
}
const technologies=techPanel('stack-core','Tecnologías',coreGroups);
const extras=techPanel('stack-more','Herramientas e integraciones',moreGroups);

// Small, individually clickable links fit in one row on a phone.
const links=[
  ['frame','FRAME',frameUrl,88,'<rect x="2" y="3" width="20" height="18" rx="2"/><path d="M6 3v18M18 3v18M2 9h4m12 0h4M2 15h4m12 0h4M6 12h12"/>'],
  ['repos','REPOS','https://github.com/rodricrooc?tab=repositories',88,'<circle cx="6" cy="5" r="3"/><circle cx="18" cy="6" r="3"/><circle cx="6" cy="19" r="3"/><path d="M6 8v8M18 9q0 4-5 4H9l-3 3"/>'],
  ['mail','CORREO','mailto:'+email,96,'<rect x="2" y="4" width="20" height="16" rx="2"/><path d="M3 6l9 7 9-7"/>']
];
const nav=links.map(([id,label,url,width,icon])=>{
  const body=`<rect x=".5" y=".5" width="${width-1}" height="31" rx="5" fill="#040d09" stroke="#1c5738"/>
    <g transform="translate(10 8) scale(.66)" fill="none" stroke="#7fffae" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${icon}</g>`
    +txt(label,34,20,12,'#f7f4e9','letter-spacing="1" font-weight="bold"');
  save('link-'+id,svg(width*2,64,label,'',`<g transform="scale(2)">${body}</g>`));
  return `<a href="${url}"><img src="./link-${id}.svg" alt="${label}" width="${Math.round(width*.905)}" height="29" /></a>`;
}).join(' ');

// The white rabbit returns as a small pixel mark by the introduction.
const rabbit=`
  <g shape-rendering="crispEdges">
    <path fill="#0a3220" d="M9 0h5v3h2v6h2V2h2V0h5v10h-2v2h3v3h3v6h-3v2h-4v4h3v4H5v-2H1v-6h3v-4h3v-3h5v-4H9Z"/>
    <path fill="#fff7e9" d="M11 2h2v3h1v5h-3ZM21 2h2v7h-2v3h-2V9h1V4h1ZM14 12h7v2h3v3h3v3h-4v1h-3v7h3v1H7v-3H3v-2h3v-4h3v-2h5Z"/>
    <path fill="#062d1a" d="M21 16h2v2h-2Z"/><path fill="#4cc48b" d="M12 22h3v2h2v3h-2v-2h-3Z"/>
  </g>`;
save('rabbit',svg(32,32,'Conejo blanco','',rabbit));

// The same rabbit and green code as the welcome, with a quiet area for the address.
pair('contact-matrix',m=>{
  const w=m?480:1200,h=m?182:156, p=m?26:48;
  const rnd=random(524), by=m?67:83;
  const columns=repeat(m?7:13,i=>{
    const x=w-12-i*23, y=-Math.floor(12+rnd()*67);
    const code=repeat(12,j=>`<tspan x="${x}" y="${y+j*23}" opacity="${(.15+.5*rnd()).toFixed(2)}">${'0123456789アイウエオテ'[Math.floor(rnd()*16)]}</tspan>`);
    return `<text opacity="${(.64-.038*i).toFixed(2)}">${code}</text>`;
  });
  let art=`<rect x="1" y="1" rx="16" width="${w-2}" height="${h-2}" fill="#040d09" stroke="#214936" stroke-width="2"/>
    <g clip-path="url(#clip)" text-anchor="middle" fill="#55ef9a" font-size="18" font-family="${mono}">${columns}</g>
    <g transform="translate(${m?371:1014} ${m?18:31}) scale(${m?2.1:3})">${rabbit}</g>`;
  art+=type('Hablemos.',p,m?73:100,m?58:72,cream,serif,'font-style="italic"');
  art+=txt(email,m?p:433,m?143:by+6,m?27:30,mint);
  art+=arrow(m?424:861,m?142:by+6,mint);
  return svg(w,h,'Hablemos',email,art,`<clipPath id="clip"><rect x="2" y="2" width="${w-4}" height="${m?95:h-4}" rx="15"/></clipPath>`);
});


// Native section headings remain navigable in the GitHub outline.
const marks={
  projects:'<path fill="#fff7e9" d="M2 6h12v3h16v18H2z"/><path fill="#68efaa" d="M2 12h28v15H2z"/><path d="m12 16-4 4 4 4m8-8 4 4-4 4m-3-9-2 10" fill="none" stroke-width="2"/>',
  tools:'<path d="m3 20 13-6 13 6v4l-13 6-13-6z" fill="#46c489"/><path d="m3 14 13-6 13 6v4l-13 6-13-6z" fill="#9af7c5"/><path d="M3 9 16 3l13 6v3l-13 6-13-6z" fill="#fff7e9"/>',
  activity:'<path fill="#fff7e9" d="M3 17h6v11H3zm20-5h6v16h-6z"/><path fill="#6ef8b1" d="M13 4h6v24h-6z"/>'
};
for(const [id,shape] of Object.entries(marks)){
  save('mark-'+id,svg(32,32,id,'',`<g stroke="#0a3220" stroke-width="2.3" stroke-linejoin="round">${shape}</g>`));
}
const heading=(label,icon)=>`<h2 align="center"><img src="./${icon}.svg" width="25" height="25" align="middle" alt="" /> <em>${label}</em></h2>`;
const center=content=>`<p align="center">${content}</p>`;
const details=(label,body)=>`<details>\n<summary>${label}</summary>\n\n${body}\n\n</details>`;
const library=[
  '- [Pro Git](https://git-scm.com/book/es/v2) · Control de versiones en español.',
  '- [TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/intro.html) · Tipos y funciones con ejemplos.',
  '- [Learn React](https://react.dev/learn) · Componentes, eventos y estado.'
].join('\n');
const credits=[
  '[Código del perfil](https://github.com/rodricrooc/rodricrooc) · [Licencias](./THIRD_PARTY_NOTICES.md)',
  'La portada usa [Libre Bodoni](https://github.com/impallari/Libre-Bodoni) y el nombre de Frame usa [Bodoni Moda](https://github.com/google/fonts/tree/main/ofl/bodonimoda). Algunos iconos provienen de [Devicon](https://github.com/devicons/devicon).',
  'GitHub Actions actualiza las contribuciones con [github-profile-3d-contrib](https://github.com/yoshi389111/github-profile-3d-contrib) y [snk](https://github.com/Platane/snk).'
].join('\n\n');
const activity=`<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="./profile-3d-contrib/profile-green.svg" />
  <source media="(prefers-color-scheme: dark)" srcset="./dist/github-snake-dark.svg" />
  <img src="./dist/github-snake.svg" width="100%" alt="Mi calendario de contribuciones en GitHub" />
</picture>`;
const calendar=`<a href="./profile-3d-contrib/profile-night-green.svg">
<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="./profile-3d-contrib/profile-green.svg" />
  <img src="./profile-3d-contrib/profile-night-green.svg" width="100%" alt="Abrir calendario 3D animado" />
</picture>
</a>`;
const moreTech=[
  center(picture('stack-more',extras)),
  [
    '- **Componentes** · Radix UI, Base UI, Lucide React, Sonner, Embla Carousel, Vaul, cmdk y react-resizable-panels.',
    '- **Formularios y datos** · React Hook Form, React DayPicker, input-otp, Recharts y Drizzle Kit.',
    '- **Estilos** · PostCSS, next-themes, clsx, Class Variance Authority, tailwind-merge y tw-animate-css.',
    '- **Formatos de datos** · JSON y XML.',
    '- **Otras dependencias** · vinext, Zod, date-fns y qrcode-generator.',
    '- **Herramientas de escritorio** · GitHub Desktop y Wireshark con Npcap.',
    '- **Modelos locales** · Qwen3-Coder, Qwen2.5-Coder, gpt-oss, DeepSeek-R1 y Llama 3.2.'
  ].join('\n')
].join('\n\n');
const md=[
  '<!-- Generado por build-profile.mjs. Edita el generador para conservar los cambios. -->',
  center(picture('welcome-matrix','Welcome to my GitHub · RODRICROOC · Follow the white rabbit.')),
  center(nav),
  heading('Sobre mí','rabbit'),
  center('<strong>Ingeniero Civil Informático</strong><br />Diseño interfaces y escribo el código que las hace funcionar.<br />Creé <strong>Frame</strong> para esas noches en que elegir una película toma más tiempo que verla.'),
  heading('Proyectos','mark-projects'),
  ...projects.map(project=>center(linked(project.url,project.file,project.alt))),
  heading('Tecnologías','mark-tools'),
  center(picture('stack-core',technologies)),
  details('Más herramientas, bibliotecas e IA',moreTech),
  details('Biblioteca de desarrollo web',library),
  heading('Actividad','mark-activity'),
  center(activity),
  details('Ver el calendario en 3D',calendar),
  center(linked('mailto:'+email,'contact-matrix','Hablemos · Escribir a '+email)),
  details('Código, licencias y créditos',credits)
].join('\n\n')+'\n';
fs.writeFileSync(path.join(out,'README.md'),md);

// Match the real contribution graphics to the profile without changing data,
// dates, geometry, contribution levels or animation timing.
const graphPath=path.join(out,'profile-3d-contrib','profile-night-green.svg');
if(fs.existsSync(graphPath)){
 let graph=fs.readFileSync(graphPath,'utf8').replace(/^\uFEFF/,'');
 const rule=(name,body)=>{const re=new RegExp('\\.'+name+'\\s*\\{[^}]*\\}','g');graph=graph.replace(re,'.'+name+' { '+body+' }');};
 rule('fill-fg','fill: '+C.ink+';');rule('stroke-fg','stroke: '+C.ink+';');
 rule('fill-bg','fill: '+C.bg+';');rule('stroke-bg','stroke: '+C.bg+';');
 rule('fill-strong','fill: '+C.green+';');rule('fill-weak','fill: '+C.muted+';');rule('stroke-weak','stroke: '+C.dim+';');
 rule('radar','stroke-width: 4px; stroke: '+C.green+'; fill: '+C.green+'; fill-opacity: .35;');
 const levels=[['#183126','#12271e','#0d2118'],['#225c40','#1b4c35','#153b29'],['#2a9563','#227d53','#1b6542'],['#3dc88a','#31a873','#278c5e'],['#65edb5','#50c694','#3eab7c']];
 for(let level=0;level<5;level++)['top','left','right'].forEach((side,i)=>rule('cont-'+side+'-'+level,'fill: '+levels[level][i]+';'));
 graph=graph.replaceAll('#f1e05a',C.green);
 fs.writeFileSync(graphPath,graph);
}
for(const name of ['github-snake.svg','github-snake-dark.svg']){
 const snakePath=path.join(out,'dist',name);if(!fs.existsSync(snakePath))continue;
 let s=fs.readFileSync(snakePath,'utf8').replace(/^\uFEFF/,'');
 const vars=Object.fromEntries([...s.matchAll(/--([a-z0-9]+):([^;}]+)/g)].map(m=>[m[1],m[2]]));
 if(name.includes('-dark'))Object.assign(vars,{cb:'#244332',cs:C.green,ce:'#12271e',c0:'#12271e',c1:'#225c40',c2:'#2a9563',c3:'#3dc88a',c4:C.green});
 s=s.replace(/--([a-z0-9]+):([^;}]+)/g,(_,key,old)=>'--'+key+':'+(vars[key]||old));
 s=s.replace(/var\(--([a-z0-9]+)\)/g,(whole,key)=>vars[key]||whole);
 fs.writeFileSync(snakePath,s);
}


fs.writeFileSync(path.join(out,'THIRD_PARTY_NOTICES.md'),"# Third-party notices\n\n## Bodoni Moda\n\nCopyright 2020 The Bodoni Moda Project Authors (https://github.com/indestructible-type/Bodoni)\n\nThis Font Software is licensed under the SIL Open Font License, Version 1.1.\nThis license is copied below, and is also available with a FAQ at:\nhttps://openfontlicense.org/\n\n\n-----------------------------------------------------------\nSIL OPEN FONT LICENSE Version 1.1 - 26 February 2007\n-----------------------------------------------------------\n\nPREAMBLE\nThe goals of the Open Font License (OFL) are to stimulate worldwide\ndevelopment of collaborative font projects, to support the font creation\nefforts of academic and linguistic communities, and to provide a free and\nopen framework in which fonts may be shared and improved in partnership\nwith others.\n\nThe OFL allows the licensed fonts to be used, studied, modified and\nredistributed freely as long as they are not sold by themselves. The\nfonts, including any derivative works, can be bundled, embedded, \nredistributed and/or sold with any software provided that any reserved\nnames are not used by derivative works. The fonts and derivatives,\nhowever, cannot be released under any other type of license. The\nrequirement for fonts to remain under this license does not apply\nto any document created using the fonts or their derivatives.\n\nDEFINITIONS\n\"Font Software\" refers to the set of files released by the Copyright\nHolder(s) under this license and clearly marked as such. This may\ninclude source files, build scripts and documentation.\n\n\"Reserved Font Name\" refers to any names specified as such after the\ncopyright statement(s).\n\n\"Original Version\" refers to the collection of Font Software components as\ndistributed by the Copyright Holder(s).\n\n\"Modified Version\" refers to any derivative made by adding to, deleting,\nor substituting -- in part or in whole -- any of the components of the\nOriginal Version, by changing formats or by porting the Font Software to a\nnew environment.\n\n\"Author\" refers to any designer, engineer, programmer, technical\nwriter or other person who contributed to the Font Software.\n\nPERMISSION & CONDITIONS\nPermission is hereby granted, free of charge, to any person obtaining\na copy of the Font Software, to use, study, copy, merge, embed, modify,\nredistribute, and sell modified and unmodified copies of the Font\nSoftware, subject to the following conditions:\n\n1) Neither the Font Software nor any of its individual components,\nin Original or Modified Versions, may be sold by itself.\n\n2) Original or Modified Versions of the Font Software may be bundled,\nredistributed and/or sold with any software, provided that each copy\ncontains the above copyright notice and this license. These can be\nincluded either as stand-alone text files, human-readable headers or\nin the appropriate machine-readable metadata fields within text or\nbinary files as long as those fields can be easily viewed by the user.\n\n3) No Modified Version of the Font Software may use the Reserved Font\nName(s) unless explicit written permission is granted by the corresponding\nCopyright Holder. This restriction only applies to the primary font name as\npresented to the users.\n\n4) The name(s) of the Copyright Holder(s) or the Author(s) of the Font\nSoftware shall not be used to promote, endorse or advertise any\nModified Version, except to acknowledge the contribution(s) of the\nCopyright Holder(s) and the Author(s) or with their explicit written\npermission.\n\n5) The Font Software, modified or unmodified, in part or in whole,\nmust be distributed entirely under this license, and must not be\ndistributed under any other license. The requirement for fonts to\nremain under this license does not apply to any document created\nusing the Font Software.\n\nTERMINATION\nThis license becomes null and void if any of the above conditions are\nnot met.\n\nDISCLAIMER\nTHE FONT SOFTWARE IS PROVIDED \"AS IS\", WITHOUT WARRANTY OF ANY KIND,\nEXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO ANY WARRANTIES OF\nMERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT\nOF COPYRIGHT, PATENT, TRADEMARK, OR OTHER RIGHT. IN NO EVENT SHALL THE\nCOPYRIGHT HOLDER BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY,\nINCLUDING ANY GENERAL, SPECIAL, INDIRECT, INCIDENTAL, OR CONSEQUENTIAL\nDAMAGES, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING\nFROM, OUT OF THE USE OR INABILITY TO USE THE FONT SOFTWARE OR FROM\nOTHER DEALINGS IN THE FONT SOFTWARE.\n\r\n\n\n## Devicon\n\nThe MIT License (MIT)\n\nCopyright (c) 2015 konpa\n\nPermission is hereby granted, free of charge, to any person obtaining a copy of\nthis software and associated documentation files (the \"Software\"), to deal in\nthe Software without restriction, including without limitation the rights to\nuse, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of\nthe Software, and to permit persons to whom the Software is furnished to do so,\nsubject to the following conditions:\n\nThe above copyright notice and this permission notice shall be included in all\ncopies or substantial portions of the Software.\n\nTHE SOFTWARE IS PROVIDED \"AS IS\", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR\nIMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS\nFOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR\nCOPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER\nIN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN\nCONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.\n\n");


fs.appendFileSync(path.join(out,'THIRD_PARTY_NOTICES.md'),"\n\n## Libre Bodoni\n\nCopyright (c) 2012, Impallari Type (www.impallari.com)\n\nThis Font Software is licensed under the SIL Open Font License, Version 1.1.\nThis license is copied below, and is also available with a FAQ at:\nhttp://scripts.sil.org/OFL\n\n\n-----------------------------------------------------------\nSIL OPEN FONT LICENSE Version 1.1 - 26 February 2007\n-----------------------------------------------------------\n\nPREAMBLE\nThe goals of the Open Font License (OFL) are to stimulate worldwide\ndevelopment of collaborative font projects, to support the font creation\nefforts of academic and linguistic communities, and to provide a free and\nopen framework in which fonts may be shared and improved in partnership\nwith others.\n\nThe OFL allows the licensed fonts to be used, studied, modified and\nredistributed freely as long as they are not sold by themselves. The\nfonts, including any derivative works, can be bundled, embedded, \nredistributed and/or sold with any software provided that any reserved\nnames are not used by derivative works. The fonts and derivatives,\nhowever, cannot be released under any other type of license. The\nrequirement for fonts to remain under this license does not apply\nto any document created using the fonts or their derivatives.\n\nDEFINITIONS\n\"Font Software\" refers to the set of files released by the Copyright\nHolder(s) under this license and clearly marked as such. This may\ninclude source files, build scripts and documentation.\n\n\"Reserved Font Name\" refers to any names specified as such after the\ncopyright statement(s).\n\n\"Original Version\" refers to the collection of Font Software components as\ndistributed by the Copyright Holder(s).\n\n\"Modified Version\" refers to any derivative made by adding to, deleting,\nor substituting -- in part or in whole -- any of the components of the\nOriginal Version, by changing formats or by porting the Font Software to a\nnew environment.\n\n\"Author\" refers to any designer, engineer, programmer, technical\nwriter or other person who contributed to the Font Software.\n\nPERMISSION & CONDITIONS\nPermission is hereby granted, free of charge, to any person obtaining\na copy of the Font Software, to use, study, copy, merge, embed, modify,\nredistribute, and sell modified and unmodified copies of the Font\nSoftware, subject to the following conditions:\n\n1) Neither the Font Software nor any of its individual components,\nin Original or Modified Versions, may be sold by itself.\n\n2) Original or Modified Versions of the Font Software may be bundled,\nredistributed and/or sold with any software, provided that each copy\ncontains the above copyright notice and this license. These can be\nincluded either as stand-alone text files, human-readable headers or\nin the appropriate machine-readable metadata fields within text or\nbinary files as long as those fields can be easily viewed by the user.\n\n3) No Modified Version of the Font Software may use the Reserved Font\nName(s) unless explicit written permission is granted by the corresponding\nCopyright Holder. This restriction only applies to the primary font name as\npresented to the users.\n\n4) The name(s) of the Copyright Holder(s) or the Author(s) of the Font\nSoftware shall not be used to promote, endorse or advertise any\nModified Version, except to acknowledge the contribution(s) of the\nCopyright Holder(s) and the Author(s) or with their explicit written\npermission.\n\n5) The Font Software, modified or unmodified, in part or in whole,\nmust be distributed entirely under this license, and must not be\ndistributed under any other license. The requirement for fonts to\nremain under this license does not apply to any document created\nusing the Font Software.\n\nTERMINATION\nThis license becomes null and void if any of the above conditions are\nnot met.\n\nDISCLAIMER\nTHE FONT SOFTWARE IS PROVIDED \"AS IS\", WITHOUT WARRANTY OF ANY KIND,\nEXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO ANY WARRANTIES OF\nMERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT\nOF COPYRIGHT, PATENT, TRADEMARK, OR OTHER RIGHT. IN NO EVENT SHALL THE\nCOPYRIGHT HOLDER BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY,\nINCLUDING ANY GENERAL, SPECIAL, INDIRECT, INCIDENTAL, OR CONSEQUENTIAL\nDAMAGES, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING\nFROM, OUT OF THE USE OR INABILITY TO USE THE FONT SOFTWARE OR FROM\nOTHER DEALINGS IN THE FONT SOFTWARE.\n");
