// Soạn bài IELTS: sửa t1..t7.js rồi chạy  node build/ielts-src/build.js  (kiểm tra: node build/ielts-src/check.js build/ielts-src/t*.js). Sau đó tăng VERSION trong sw.js.
const fs=require('fs'),path=require('path');
let all=[];
for(let t=1;t<=7;t++){ const f=path.resolve(__dirname, `t${t}.js`); if(fs.existsSync(f)) all=all.concat(require(f)); }
const out=all.map(r=>({id:`ielts-d${r.test}-p${r.p}`,type:"IELTS Academic",level:r.level,label:`Đề ${r.test} – Passage ${r.p}`,test:r.test,passage:r.p,topic:r.topic,title:r.title,paras:r.paras,q:r.q}));
fs.writeFileSync(path.resolve(__dirname, '../../ielts.js'),"// Bộ luyện IELTS Academic Reading: 7 đề × 3 passage (đề 7 có 2 passage) = 20 bài.\n// Bài viết mới theo đúng dạng đề (độ dài, chủ đề học thuật, dạng câu hỏi), KHÔNG sao chép đề thi thật (Cambridge IELTS… có bản quyền).\n// Mỗi bài: paras [[en, vi]], q = nhóm câu hỏi {type: headings|tfng|ynng}. Nguồn soạn ở ngoài repo, build ra file này.\nwindow.READINGS = (window.READINGS || []).concat("+JSON.stringify(out)+");\n");
console.log(out.length,'passages');
