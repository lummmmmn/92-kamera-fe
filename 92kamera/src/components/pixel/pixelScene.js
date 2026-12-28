import { WISH_SOCKS } from "./wishSocks.js";
// Cảnh tiệm pixel (SVG). Tách từ bản demo giao diện, không phụ thuộc DOM.
// Trả về { svg, screens, W, H } — screens là toạ độ 3 màn hình xanh để đặt nút bấm.
export function buildScene() {
  var s="",W=160,H=90;
  function F(x,y,p,c){R(x-1,y-2,3,1,p);R(x-2,y-1,5,3,p);R(x-1,y+2,1,1,p);R(x+1,y+2,1,1,p);R(x,y,1,1,c)}
  function R(x,y,w,h,c,x2){s+='<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+c+'"'+(x2||"")+'/>'}
  R(0,0,160,60,"#efe3cc");R(0,58,160,3,"#b08d57");
  for(var i=0;i<20;i++)for(var j=0;j<4;j++)R(i*8,61+j*8,8,8,(i+j)%2?"#6e3b2a":"#653425");
  /* dây cờ đỏ vàng */
  for(var i=0;i<40;i++)R(i*4,i%2,4,1,"#5e0f12");
  for(var i=0;i<20;i++)R(i*8+2,2,2,3,i%2?"#d4ad55":"#8e1b1b",' class="tw"'+(i%2?' style="animation-delay:-.8s"':''));
  /* bảng hiệu kiểu cũ, phối màu Tết */
  /* thu nhỏ cả bảng hiệu (chữ + lồng đèn), giữ canh giữa — chỉnh số .68 nếu muốn to/nhỏ */
  s+='<g transform="translate(80 .8) scale(.68) translate(-80 0)" shape-rendering="geometricPrecision">';
  R(44,2.5,72,16,"#2a0a0b");R(45.2,3.7,69.6,13.6,"#8e1b1b");R(45.2,3.7,69.6,.8,"#d4ad55");R(45.2,16.5,69.6,.8,"#d4ad55");
  [[46.8,1],[112,-1]].forEach(function(b){var x=b[0];R(x,5.5,1.2,10,"#d4ad55");R(b[1]>0?x:x-1.4,5.5,2.6,1.2,"#d4ad55");R(b[1]>0?x:x-1.4,14.3,2.6,1.2,"#d4ad55")});
  var FT={"9":"01110 10001 10001 01111 00001 00010 01100","2":"01110 10001 00001 00010 00100 01000 11111",K:"10001 10010 10100 11000 10100 10010 10001",A:"01110 10001 10001 11111 10001 10001 10001",M:"10001 11011 10101 10101 10001 10001 10001",E:"11111 10000 10000 11110 10000 10000 11111",R:"11110 10001 10001 11110 10100 10010 10001"};
  /* gộp cả dòng chữ vào 1 path để nét liền, đều khi thu nhỏ */
  [[.7,"#2a0a0b"],[0,"#f3e9d6"]].forEach(function(o){var u=.98,x=49.8+o[0],y=8.3+o[0],d="";
   function P(px,py){d+="M"+px.toFixed(2)+" "+py.toFixed(2)+"h"+(u*1.25).toFixed(2)+"v"+(u*1.04).toFixed(2)+"h-"+(u*1.25).toFixed(2)+"z"}
   "92 KA ME RA".split("").forEach(function(ch){if(ch===" "){x+=2.6*u;return}
    FT[ch].split(" ").forEach(function(row,j){for(var i=0;i<5;i++)if(row[i]==="1")P(x+i*u,y+j*u)});
    if(ch==="E"){P(x+2*u,y-2.4*u);P(x+u,y-1.5*u);P(x+3*u,y-1.5*u)}
    x+=6*u});
   s+='<path d="'+d+'" fill="'+o[1]+'"/>';});
  s+='<g class="rec">';R(106.4,6,4.4,4.4,"#f3e9d6");R(107,6.6,3.2,3.2,"#ff1f1f");s+='</g>';
  /* lồng đèn nhỏ 2 góc bảng */
  [44,116].forEach(function(c){R(c-.6,0,1.2,2,"#d4ad55");R(c-2,2,4,1,"#d4ad55");R(c-3,3,6,4,"#8e1b1b");R(c-2,7,4,1,"#d4ad55");R(c-.5,8,1,2.5,"#d4ad55")});
  s+='</g>';
  /* bàn máy tính: mặt gỗ sáng + cạnh bàn + chân sắt, gầm bàn để trống */
  R(13,59.2,116,1,"rgba(36,20,15,.25)");
  [16,124.5].forEach(function(x){R(x,48.5,2,11,"#3a3f4b");R(x,48.5,.6,11,"#6b7280");R(x-1,59.2,4,1,"#24140f")});
  R(12.5,42.5,117,6.5,"#24140f");R(13,43,116,4,"#c98f55");R(13,43,116,.6,"#e2b47c");R(13,47,116,1.5,"#8a5a32");
  /* thùng CPU dưới gầm bàn */
  R(98,49,9,11,"#24140f");R(98.6,49.6,7.8,9.8,"#4b5262");R(99.6,50.8,5.8,.8,"#24140f");R(99.6,52.4,5.8,.8,"#24140f");R(101.5,55,2,2,"#3ddc84",' class="tw"');
  /* màn hình */
  var M=[[28,"MÁY ẢNH"],[60,"ĐẶT MÁY"],[92,"LIÊN HỆ"]];
  M.forEach(function(m,k){var x=m[0],y=20;
   R(x+12,40,4,4,"#24140f");R(x-1,y-1,30,22,"#24140f");
   s+='<g class="scr" style="animation-delay:'+(.2+k*.25)+'s">';R(x,y,28,20,"#1e2a47");
   if(k==0){R(x+9,y+6,10,6,"#e8cc85");R(x+11,y+5,4,1,"#e8cc85");R(x+12,y+7,4,4,"#121a30")}
   if(k==1){R(x+9,y+4,10,9,"#e8cc85");R(x+9,y+4,10,2,"#121a30");R(x+11,y+8,2,2,"#1e2a47");R(x+15,y+8,2,2,"#1e2a47")}
   if(k==2){R(x+8,y+4,12,8,"#e8cc85");R(x+10,y+12,2,2,"#e8cc85");R(x+10,y+7,8,1,"#1e2a47");R(x+10,y+9,5,1,"#1e2a47")}
   s+='<text x="'+(x+14)+'" y="'+(y+18)+'" text-anchor="middle" font-size="4.6" fill="#e8cc85">'+m[1]+'</text></g>';
     /* đế màn hình + bàn phím + chuột */
     R(x+8,42.6,12,1.4,"#24140f");
     R(x+3,44.3,18,2.6,"#24140f");R(x+3.5,44.7,17,1.6,"#e6ebf2");for(var q=0;q<8;q++)R(x+4.2+q*2,45,1.3,.8,"#8b95a5");
     R(x+23,44.3,3.4,2.6,"#24140f");R(x+23.5,44.7,2.4,1.8,"#e6ebf2");R(x+24.5,44.7,.4,.8,"#24140f")});
  /* ═══ TRANG TRÍ GIÁNG SINH (thêm mới — không đụng toạ độ màn hình/nút bấm) ═══ */
  var TWK=function(d){return ' class="tw"'+(d?' style="animation-delay:-'+d+'s"':'')};
  function BL(cx,cy,r,c){for(var dy=-r;dy<=r;dy++){var h=Math.round(Math.sqrt(r*r-dy*dy+.25));R(cx-h,cy+dy,h*2+1,1,c)}}
  /* bao lì xì treo trước quầy (vẫn là các "tất điều ước") */
  WISH_SOCKS.forEach(function(k){var x=k.x;R(x+3,49,.6,1,"#d4ad55");R(x,50,7,9,k.color);R(x,50,7,1,"#d4ad55");R(x+1,51,5,1,"#d4ad55");R(x+2,53,3,3,"#d4ad55");R(x+3,54,1,1,k.color)});
  /* nồi bánh chưng trên bếp củi */
  /* dời cả nồi + bếp sang góc dưới trái */
  s+='<g transform="translate(-59 0)">';
  [66,70,86,90].forEach(function(x){R(x,84,4,5,"#8f3b24");R(x,84,4,1,"#c0603f")});
  R(69,87,22,2,"#6b4226");
  [[74,3],[77,5],[80,4],[83,5],[85,3]].forEach(function(f,i){R(f[0],88-f[1],2,f[1],"#ff6a00",TWK(i%2?.4:0));R(f[0],86,1,2,"#d4ad55")});
  [[70,64],[78,62],[86,64]].forEach(function(b){R(b[0]-1,b[1]-1,8,9,"#24140f");R(b[0],b[1],6,7,"#1f4d42");R(b[0]+2,b[1],1,7,"#f2e3a0");R(b[0],b[1]+3,6,1,"#f2e3a0")});
  R(66,69,28,3,"#24140f");R(67,70,26,1,"#8b95a5");R(68,72,24,11,"#24140f");R(69,83,22,1,"#24140f");R(70,73,2,8,"#566072");R(65,73,3,3,"#24140f");R(92,73,3,3,"#24140f");
  [[68,57,0],[82,55,.6],[91,59,1.1]].forEach(function(p){R(p[0],p[1],2,2,"#fff",TWK(p[2]));R(p[0]+1,p[1]-3,2,2,"#fff",TWK(p[2]+.5))});
  s+='</g>';
  /* cành đào nhỏ ở góc */
  s+='<g transform="translate(0,2) scale(.52)">';
  /* cành đào góc trên trái */
  [[0,7,8,2],[7,8,7,2],[13,10,8,1],[20,11,7,1],[26,13,2,1],[9,10,2,5],[10,15,2,4],[18,7,1,3],[19,5,4,1],[25,14,1,5],[3,9,1,6]].forEach(function(b){R(b[0],b[1],b[2],b[3],"#5a3423")});
  [[4,6],[11,7],[17,11],[23,5],[11,19],[25,19],[3,16]].forEach(function(f){F(f[0],f[1],"#dc8f94","#d4ad55")});
  s+='</g>';
  /* câu đối treo tường */
  [[16,["PHÚC","AN","VUI"]],[135,["LỘC","TÀI","MAY"]]].forEach(function(cd){var x=cd[0];
    R(x+4.3,4,.4,2,"#8a5a2b");R(x-.5,6,10,1.2,"#8a5a2b");R(x,7,9,20,"#5e0f12");R(x+.5,7.5,8,19,"#8e1b1b");R(x-.5,27,10,1.2,"#8a5a2b");
    cd[1].forEach(function(t,i){s+='<text x="'+(x+4.5)+'" y="'+(13+i*5.8)+'" text-anchor="middle" font-size="4" fill="#d4ad55">'+t+'</text>'});});
  /* chủ tiệm */
  s+='<g transform="translate(0,6)"><g class="chr" id="sgb" role="button" tabindex="0" aria-label="Chủ tiệm" style="cursor:pointer"><rect x="122" y="24" width="38" height="40" fill="transparent"/>';R(125,24,33,9.5,"#24140f");R(126,25,31,7.5,"#fff");s+='<text id="sgt" x="127.5" y="30.6" font-size="6.2" textLength="28" lengthAdjust="spacing" fill="#24140f">Chào bro nha!</text>';
  var O="#24140f",D="#8e1b1b",DD="#5e0f12",G="#d4ad55",SK="#f4c9a0",SH="#d99f76";
  function B(x,y,w,h,c){R(x-.5,y-.5,w+1,h+1,O);R(x,y,w,h,c)}
  /* quần + giày */
  B(137,59,3.8,6,"#f3e9d6");B(142.2,59,3.8,6,"#f3e9d6");R(140,59,.8,6,"#e3d3ac");
  R(136,65,5,1.5,O);R(142,65,5,1.5,O);R(136.5,65,2,.5,"#8b95a5");R(142.5,65,2,.5,"#8b95a5");
  /* tay áo giơ bảng */
  [[126,0],[153.5,1]].forEach(function(a){B(a[0],36,3.5,13,D);B(a[1]?147:126,47.5,10,3.5,D);R(a[1]?156:126,36,1,13,DD);R(a[0],36,3.5,1,G);B(a[0],32.5,3.5,3,SK)});
  /* thân áo dài */
  [[135.5,48,12,6],[136.5,54,10,3],[135.5,57,12,3],[135,60,13,2]].forEach(function(t){R(t[0]-.5,t[1]-.5,t[2]+1,t[3]+1,O)});[[135.5,48,12,6],[136.5,54,10,3],[135.5,57,12,3],[135,60,13,2]].forEach(function(t){R(t[0],t[1],t[2],t[3],D)});
  R(135.5,48,1.5,6,DD);R(146,48,1.5,6,DD);R(141.2,55,.6,7,DD);R(135,61.3,6,.7,G);R(142,61.3,6,.7,G);
  /* cổ đứng + khuy chéo + chữ thọ */
  B(139,46,5,2.5,D);R(139,46,5,.6,G);R(141.2,46,.6,2.5,G);
  [[141.5,49],[143,50],[144.5,51],[145.5,52.5]].forEach(function(k){R(k[0],k[1],1,1,G)});
  F(138.5,53.5,G,"#a97f2c");
  /* mặt */
  B(137,38,9,7,SK);R(138,45,7,1,SK);R(139,46,5,.5,SH);R(136,41,1,2,SK);R(146,41,1,2,SK);R(145,38,1,7,SH);
  R(138,40,2.6,.8,O);R(142.6,40,2.6,.8,O);
  R(138.5,41.5,1.6,1.4,O);R(143,41.5,1.6,1.4,O);R(138.5,41.5,.6,.6,"#fff");R(143,41.5,.6,.6,"#fff");
  R(141.3,42,.7,1.8,SH);R(139.8,44.6,3,.6,"#8f3b24");R(142.8,44,.8,.6,"#8f3b24");
  R(138,43.5,1.2,.6,"#f2998a");R(143.8,43.5,1.2,.6,"#f2998a");
  /* tóc + khăn đóng */
  R(136.5,37,2,4,O);R(144.5,37,2,4,O);R(137,37.5,6,1.5,O);R(137,39,2,.8,O);
  B(136.5,35,10,2.5,D);R(137.5,34,8,1,DD);R(136.5,36,10,.6,G);R(141,34.5,1,1,G);
  s+='</g></g>';

  return { svg: s, screens: M, socks: WISH_SOCKS, W: W, H: H };
}
