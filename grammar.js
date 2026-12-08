// Ngữ pháp B2 -> C1, ưu tiên các điểm người Việt hay sai và các cấu trúc dùng nhiều trong báo cáo/email công việc.
// Mỗi bài: lý thuyết ngắn + bài tập trắc nghiệm. Câu làm sai được đưa vào ôn tập SRS.
// item: [câu hỏi, [lựa chọn], index đáp án đúng, giải thích]
window.GRAMMAR = [
{
  id:"g01", level:"B2", title:"Present perfect vs past simple khi báo cáo kết quả",
  why:"Lỗi rất phổ biến trong email báo cáo: dùng sai thì khi nói về kết quả đến hiện tại và kết quả của kỳ đã kết thúc.",
  theory:`<p><b>Past simple</b>: sự việc trong khoảng thời gian <i>đã kết thúc</i>, thường có mốc thời gian: <i>last year, in Q2, in 2024, yesterday</i>.</p>
<p><b>Present perfect</b> (have/has + V3): khoảng thời gian <i>chưa kết thúc</i> hoặc kết quả còn liên quan đến hiện tại: <i>so far, this year, since, yet, already, recently</i>.</p>
<ul><li>Revenue <b>rose</b> 8% <b>last year</b>. (năm đã kết thúc)</li>
<li>Revenue <b>has risen</b> 5% <b>so far this year</b>. (năm chưa kết thúc)</li>
<li>We <b>have completed</b> the feasibility study. (kết quả: giờ đã có báo cáo)</li></ul>
<p class="small mute">Quy tắc nhanh: thấy mốc thời gian cụ thể trong quá khứ thì <b>không</b> dùng present perfect. "We have finished it yesterday" là sai.</p>`,
  items:[
    ["The board ___ the budget at last Tuesday's meeting.",["has approved","approved","has been approving"],1,"Có mốc thời gian đã kết thúc (last Tuesday) nên dùng past simple."],
    ["Since the plant started operation, unit costs ___ by 12%.",["fell","have fallen","fall"],1,"'Since' + khoảng thời gian kéo dài đến nay nên dùng present perfect."],
    ["We ___ the supplier's revised quote yet.",["didn't receive","haven't received","don't receive"],1,"'yet' đi với present perfect."],
    ["In 2023, the company ___ its second production line.",["opened","has opened","has been opening"],0,"Năm 2023 là mốc đã kết thúc."],
    ["So far this quarter, we ___ three major orders.",["won","have won","had won"],1,"'So far this quarter': khoảng thời gian chưa kết thúc."],
    ["Energy prices ___ sharply over the past six months.",["increased","have increased","increase"],1,"'over the past six months' kéo dài đến hiện tại nên dùng present perfect."]
  ]
},
{
  id:"g02", level:"B2", title:"Mạo từ a/an/the và không mạo từ",
  why:"Tiếng Việt không có mạo từ nên đây là lỗi số 1 của người Việt, kể cả ở trình độ cao.",
  theory:`<ul><li><b>a/an</b>: danh từ đếm được số ít, nhắc lần đầu hoặc "một cái bất kỳ": <i>We need <b>a</b> new supplier.</i></li>
<li><b>the</b>: người nghe biết đang nói cái nào (đã nhắc, duy nhất, có cụm xác định phía sau): <i><b>The</b> supplier we chose is in Thailand.</i> / <i><b>the</b> cost of capital</i> / <i><b>the</b> board</i></i></li>
<li><b>Không mạo từ</b>: danh từ không đếm được hoặc số nhiều nói chung: <i><b>Inflation</b> affects all industries. <b>Banks</b> are cautious.</i></li></ul>
<p>Hay sai: <i>the</i> + so sánh nhất (<i>the highest</i>), <i>the</i> + danh từ có <i>of</i> (<i>the impact of tariffs</i>), <i>an</i> trước nguyên âm <b>âm</b> (<i>an MBA, an hour, a unit, a European</i>).</p>`,
  items:[
    ["___ inflation is expected to remain above 3% this year.",["The","An","(không mạo từ)"],2,"Inflation nói chung, không đếm được, nên không dùng mạo từ."],
    ["We hired ___ consultant. ___ consultant recommended closing the line.",["a / The","the / A","a / A"],0,"Nhắc lần đầu dùng a, lần sau dùng the."],
    ["This is ___ highest margin we have achieved.",["a","the","(không mạo từ)"],1,"So sánh nhất dùng the."],
    ["She has ___ MBA from INSEAD.",["a","an","the"],1,"MBA đọc /em-bi-ei/, bắt đầu bằng nguyên âm nên dùng an."],
    ["___ impact of the new tariff on our exports is significant.",["An","The","(không mạo từ)"],1,"'impact of …' đã xác định bởi cụm of phía sau."],
    ["The project needs ___ unit cost below $40 to be viable.",["an","a","the"],1,"'unit' đọc /ju:/, phụ âm nên dùng a."]
  ]
},
{
  id:"g03", level:"B2", title:"Danh từ đếm được / không đếm được trong công việc",
  why:"Data, information, equipment, feedback, advice, research… người Việt hay thêm -s hoặc dùng 'a'.",
  theory:`<p>Không đếm được (không thêm -s, không dùng a/an, đi với <i>much, little, a piece of</i>): <b>information, equipment, feedback, advice, research, evidence, progress, knowledge, software, machinery, furniture, staff</b> (thường coi là tập hợp), <b>funding, inventory</b>.</p>
<ul><li><i>Thanks for <b>the feedback</b></i> (không nói "feedbacks").</li>
<li><i>We need <b>some advice</b> / <b>a piece of advice</b></i>.</li>
<li><i><b>Data</b></i>: trong văn bản kinh doanh thường dùng như không đếm được: <i>The data <b>shows</b>…</i> (học thuật có thể dùng <i>show</i>).</li></ul>`,
  items:[
    ["Thank you for your ___ on the draft model.",["feedbacks","feedback","a feedback"],1,"Feedback không đếm được."],
    ["We have made good ___ on the permit application.",["progresses","progress","a progress"],1,"Progress không đếm được."],
    ["How ___ equipment needs to be imported?",["many","much","few"],1,"Equipment không đếm được nên dùng much."],
    ["Can you send me ___ about the financing terms?",["an information","some informations","some information"],2,"Information không đếm được, không có -s."],
    ["The new ___ will reduce manual reconciliation.",["softwares","software","a software"],1,"Software không đếm được."],
    ["There is little ___ that the price will recover soon.",["evidences","evidence","an evidence"],1,"Evidence không đếm được."]
  ]
},
{
  id:"g04", level:"B2", title:"Hòa hợp chủ ngữ – động từ với số liệu",
  why:"Câu báo cáo số liệu hay có chủ ngữ phức tạp: 'the number of', 'one of the', 'each'…",
  theory:`<ul><li><b>The number of</b> + N số nhiều + động từ <b>số ít</b>: <i>The number of orders <b>has</b> fallen.</i></li>
<li><b>A number of</b> (= several) + động từ <b>số nhiều</b>: <i>A number of suppliers <b>have</b> raised prices.</i></li>
<li><b>One of the</b> + N số nhiều + động từ số ít: <i>One of the main risks <b>is</b> FX.</i></li>
<li><b>Each / every</b> + số ít: <i>Each project <b>requires</b> board approval.</i></li>
<li>Chủ ngữ dài: tìm danh từ chính: <i>The cost of the new machines <b>is</b> high.</i></li>
<li>Số tiền/khoảng thời gian coi là một khối: <i>$5 million <b>is</b> a lot to commit.</i></li></ul>`,
  items:[
    ["The number of late payments ___ increased this quarter.",["have","has"],1,"The number of… dùng động từ số ít."],
    ["A number of banks ___ expressed interest in the deal.",["has","have"],1,"A number of = several, động từ số nhiều."],
    ["One of the key assumptions ___ the exchange rate.",["is","are"],0,"One of the … dùng số ít."],
    ["The cost of the two new lines ___ estimated at $45m.",["is","are"],0,"Danh từ chính là 'cost'."],
    ["Each of the options ___ a different risk profile.",["have","has"],1,"Each of … dùng số ít."],
    ["Ten million dollars ___ too much for a pilot project.",["are","is"],1,"Số tiền coi là một khối, dùng số ít."]
  ]
},
{
  id:"g05", level:"B2", title:"Bị động trong báo cáo (passive & impersonal)",
  why:"Văn bản tài chính ưu tiên câu bị động/khách quan để nhấn vào kết quả, không vào người làm.",
  theory:`<ul><li>be + V3: <i>The budget <b>was approved</b> in March. / The plant <b>is being upgraded</b>.</i></li>
<li>Bị động với modal: <i>Costs <b>should be reviewed</b> quarterly. / The loan <b>must be repaid</b> by 2030.</i></li>
<li>Câu khách quan (impersonal): <i><b>It is expected that</b> demand will recover.</i> = <i>Demand <b>is expected to</b> recover.</i></li>
<li>Quá khứ: <i>The delay <b>is thought to have been</b> caused by customs.</i></li></ul>`,
  items:[
    ["The new line ___ next month.",["will commission","will be commissioned","is commissioning"],1,"Dây chuyền được chạy thử: bị động."],
    ["Prices ___ to rise by 4% next year.",["expect","are expected","are expecting"],1,"be expected to + V."],
    ["The figures ___ by the auditors at the moment.",["are reviewed","are being reviewed","have reviewed"],1,"Đang diễn ra: be being + V3."],
    ["It ___ that the project will be delayed.",["is believed","believes","is believing"],0,"It is believed that… (cấu trúc khách quan)."],
    ["The contract should ___ before the end of the month.",["sign","be signed","be signing"],1,"Modal + be + V3."],
    ["The losses are thought ___ by poor planning.",["to cause","to have been caused","being caused"],1,"Nguyên nhân trong quá khứ: to have been + V3."]
  ]
},
{
  id:"g06", level:"B2", title:"Mệnh đề quan hệ: which / that / whose / dấu phẩy",
  why:"Giúp nối câu chuyên nghiệp hơn thay vì nhiều câu ngắn; dấu phẩy làm đổi nghĩa.",
  theory:`<ul><li><b>Xác định</b> (không có dấu phẩy, dùng được <i>that</i>): <i>The supplier <b>that/which</b> we chose is reliable.</i></li>
<li><b>Không xác định</b> (có dấu phẩy, <b>không</b> dùng that): <i>Our CFO, <b>who</b> joined last year, wants a review.</i></li>
<li><i>which</i> thay cho cả mệnh đề trước: <i>Sales fell 10%, <b>which</b> hurt margins.</i></li>
<li><b>whose</b> = sở hữu: <i>a contractor <b>whose</b> track record is strong</i>.</li>
<li>Giới từ + which/whom: <i>the rate <b>at which</b> we borrow</i>; <i>the bank <b>with which</b> we negotiated</i>.</li></ul>`,
  items:[
    ["Our main plant, ___ was built in 2010, needs an upgrade.",["that","which","what"],1,"Mệnh đề có dấu phẩy không dùng that."],
    ["Revenue fell by 15%, ___ led to a covenant breach.",["that","which","what"],1,"which thay cho cả mệnh đề trước."],
    ["We need a contractor ___ track record is proven.",["who","whose","which"],1,"Sở hữu: whose."],
    ["This is the rate ___ the bank is willing to lend.",["which","at which","that at"],1,"lend at a rate → the rate at which."],
    ["The analyst ___ prepared this model has left the company.",["which","who","whom"],1,"Người làm chủ ngữ: who."],
    ["___ we need is a clear decision by Friday.",["That","What","Which"],1,"What = the thing that."]
  ]
},
{
  id:"g07", level:"B2", title:"Câu điều kiện 0/1/2 khi dự báo & đưa kịch bản",
  why:"Dùng liên tục khi trình bày sensitivity, kịch bản và đàm phán.",
  theory:`<ul><li><b>Loại 0</b> (sự thật/quy luật): <i>If utilisation <b>falls</b> below 60%, the plant <b>loses</b> money.</i></li>
<li><b>Loại 1</b> (khả năng thật): <i>If the bank <b>approves</b> the loan, we <b>will start</b> in May.</i> (không dùng will trong mệnh đề if)</li>
<li><b>Loại 2</b> (giả định ít khả năng / lịch sự trong đàm phán): <i>If we <b>ordered</b> 10,000 units, <b>would</b> you <b>offer</b> a discount?</i></li>
<li>Thay "if": <b>unless</b> (= if not), <b>provided/providing that, as long as, in case</b>.</li></ul>`,
  items:[
    ["If prices ___ below $500/t, the project will not be viable.",["will fall","fall","would fall"],1,"Loại 1: if + hiện tại đơn."],
    ["We won't proceed ___ the tax incentive is confirmed.",["if","unless","provided"],1,"unless = if … not."],
    ["If we ___ a longer contract, would you reduce the price?",["sign","signed","will sign"],1,"Loại 2 (đề xuất lịch sự): if + quá khứ."],
    ["___ the inputs are correct, the model is reliable.",["Unless","Provided that","In case"],1,"Provided that = với điều kiện là."],
    ["If I ___ you, I would renegotiate the payment terms.",["am","were","will be"],1,"If I were you (loại 2)."],
    ["Take some extra cash ___ the supplier asks for a deposit.",["unless","in case","provided"],1,"in case = phòng khi."]
  ]
},
{
  id:"g08", level:"B2", title:"V-ing hay to V sau động từ",
  why:"recommend doing, suggest doing, agree to do… sai nhiều trong email.",
  theory:`<ul><li>+ <b>V-ing</b>: <i>recommend, suggest, consider, avoid, delay, postpone, risk, involve, mind, finish, look forward to, be used to, object to</i>.</li>
<li>+ <b>to V</b>: <i>agree, decide, plan, aim, expect, fail, manage, offer, refuse, intend, seem, afford</i>.</li>
<li>Đổi nghĩa: <i>stop doing</i> (ngừng làm) vs <i>stop to do</i> (dừng lại để làm); <i>remember doing</i> (nhớ đã làm) vs <i>remember to do</i> (nhớ phải làm).</li>
<li>Chú ý: <i>look forward to <b>hearing</b></i> (to là giới từ).</li></ul>`,
  items:[
    ["We recommend ___ the decision until Q2.",["to postpone","postponing","postpone"],1,"recommend + V-ing."],
    ["The supplier agreed ___ the price for two years.",["fixing","to fix","fix"],1,"agree + to V."],
    ["I look forward to ___ from you.",["hear","hearing","be heard"],1,"look forward to + V-ing."],
    ["We can't afford ___ another delay.",["having","to have","have"],1,"afford + to V."],
    ["The plan involves ___ two warehouses.",["to close","closing","close"],1,"involve + V-ing."],
    ["Please remember ___ the file before the meeting.",["sending","to send","send"],1,"remember to do = nhớ phải làm (việc tương lai)."]
  ]
},
{
  id:"g09", level:"B2", title:"Modal: suy đoán & nói giảm (hedging)",
  why:"Người dùng thành thạo ít khi khẳng định tuyệt đối; dùng modal để thể hiện mức độ chắc chắn.",
  theory:`<ul><li>Chắc chắn → không chắc: <b>will → should → may/might/could</b>: <i>Demand <b>should</b> recover next year</i> (khá chắc), <i>prices <b>could</b> fall further</i> (có thể).</li>
<li>Suy luận hiện tại: <i>That <b>must</b> be a typo</i> (chắc chắn là), <i>It <b>can't</b> be right</i> (không thể).</li>
<li>Suy luận quá khứ: <b>must/might/can't have + V3</b>: <i>The supplier <b>must have misread</b> the spec.</i></li>
<li>Lẽ ra nên: <b>should have + V3</b>: <i>We <b>should have hedged</b> the USD exposure.</i></li></ul>`,
  items:[
    ["The numbers don't match. Someone ___ a wrong exchange rate.",["must use","must have used","should use"],1,"Suy luận chắc chắn về quá khứ: must have + V3."],
    ["In hindsight, we ___ the contract earlier.",["should sign","should have signed","must have signed"],1,"Tiếc nuối: should have + V3."],
    ["That margin ___ be right. It's twice the industry average.",["can't","mustn't","shouldn't have"],0,"Suy luận phủ định: can't."],
    ["Demand ___ recover next year, but it's far from certain.",["will","could","must"],1,"Không chắc chắn: could/might."],
    ["The shipment ___ arrive by Friday if there are no delays at customs.",["should","must have","can't"],0,"Kỳ vọng hợp lý: should."],
    ["He ___ seen the email; he replied to it an hour ago.",["can't have","must have","might not have"],1,"Có bằng chứng chắc chắn: must have."]
  ]
},
{
  id:"g10", level:"B2", title:"Mô tả xu hướng & số liệu: by / to / of / from…to",
  why:"Giới từ sai làm đổi nghĩa con số. Đây là lỗi nguy hiểm trong báo cáo tài chính.",
  theory:`<ul><li><b>rise/fall by</b> X: thay đổi một lượng X: <i>Revenue rose <b>by</b> 10%.</i></li>
<li><b>rise/fall to</b> X: đạt mức X: <i>Revenue rose <b>to</b> $50m.</i></li>
<li><b>from</b> A <b>to</b> B: <i>Margin fell <b>from</b> 30% <b>to</b> 25%</i> (giảm 5 <b>percentage points</b>, không phải 5%).</li>
<li>Danh từ: <i>an increase <b>of</b> 10%</i>, <i>an increase <b>in</b> revenue</i>.</li>
<li><b>stand at / peak at / level off at</b>: <i>Net debt stood <b>at</b> $120m.</i></li></ul>`,
  items:[
    ["Sales increased ___ $40m to $46m.",["from","by","of"],0,"from A to B."],
    ["Costs fell ___ 8%, saving us $2m.",["to","by","at"],1,"Thay đổi một lượng: by."],
    ["There was a sharp increase ___ freight costs.",["of","in","by"],1,"increase in + thứ tăng."],
    ["There was an increase ___ 15% in energy prices.",["of","by","in"],0,"increase of + con số."],
    ["Margin went from 30% to 25%. That is a drop of five ___.",["percent","percentage points","percents"],1,"Chênh lệch giữa hai tỷ lệ % tính bằng percentage points."],
    ["Net debt stood ___ $120m at year-end.",["on","at","to"],1,"stand at + mức."]
  ]
},
{
  id:"g11", level:"B2", title:"So sánh nâng cao",
  why:"So sánh phương án là việc hằng ngày của Project Economics.",
  theory:`<ul><li>Bội số: <b>twice/three times as + adj + as</b>: <i>Option B is <b>twice as expensive as</b> Option A.</i></li>
<li>Nhấn mạnh mức độ: <b>much / far / considerably / significantly / slightly / marginally</b> + so sánh hơn: <i><b>significantly</b> lower</i>.</li>
<li>Càng… càng: <b>the + so sánh, the + so sánh</b>: <i><b>The longer</b> we wait, <b>the higher</b> the cost.</i></li>
<li><i>not as/so … as</i>; <i>the same as</i>; <i>similar to</i>; <i>different from</i>.</li></ul>`,
  items:[
    ["Option B's capex is ___ Option A's.",["twice as high as","twice higher than","two times as higher as"],0,"twice as + adj + as."],
    ["The new machine is ___ more efficient than the old one.",["very","considerably","too"],1,"Không dùng very trước so sánh hơn."],
    ["___ we delay, the more it will cost.",["The longer","Longer","The long"],0,"The + comparative, the + comparative."],
    ["Our cost base is not ___ competitive as our rivals'.",["so","more","than"],0,"not so/as … as."],
    ["This year's results are similar ___ last year's.",["with","to","as"],1,"similar to."],
    ["The difference is small; Option A is only ___ cheaper.",["marginally","far","much"],0,"marginally = chênh rất ít."]
  ]
},
{
  id:"g12", level:"B2", title:"Động từ tường thuật: suggest, recommend, insist…",
  why:"Tóm tắt cuộc họp/email cần đúng cấu trúc của từng reporting verb.",
  theory:`<ul><li><b>suggest / recommend</b> + V-ing hoặc + that + S + (should) + V nguyên mẫu: <i>She suggested <b>delaying</b>… / She suggested that we <b>delay</b>…</i> (KHÔNG: suggest us to delay).</li>
<li><b>advise / urge / ask / remind</b> + sb + to V: <i>The bank advised us <b>to hedge</b>.</i></li>
<li><b>deny / admit</b> + V-ing: <i>The contractor denied <b>causing</b> the delay.</i></li>
<li><b>insist on</b> + V-ing / <b>insist that</b>; <b>blame</b> sb <b>for</b>; <b>accuse</b> sb <b>of</b>.</li></ul>`,
  items:[
    ["The CFO suggested ___ the project into two phases.",["to split","splitting","us to split"],1,"suggest + V-ing."],
    ["The lenders advised us ___ the interest rate.",["fixing","to fix","fix"],1,"advise sb to V."],
    ["The consultant recommended that the company ___ its cost base.",["reviews","review","to review"],1,"recommend that + S + V nguyên mẫu (subjunctive)."],
    ["The contractor denied ___ the specifications.",["to change","changing","change"],1,"deny + V-ing."],
    ["The client insisted ___ a fixed-price contract.",["to have","on having","having"],1,"insist on + V-ing."],
    ["They blamed the delay ___ the customs authorities.",["for","on","to"],1,"blame sth on sb / blame sb for sth."]
  ]
},
{
  id:"g13", level:"B2", title:"Các thì tương lai trong kế hoạch dự án",
  why:"Phân biệt quyết định, kế hoạch, lịch cố định và hoàn thành trước mốc.",
  theory:`<ul><li><b>will</b>: dự đoán, quyết định tức thời, cam kết: <i>I'll send it today.</i></li>
<li><b>be going to</b>: kế hoạch đã định / dự đoán có căn cứ: <i>We're going to refinance next year.</i></li>
<li><b>present continuous</b>: sắp xếp đã chốt: <i>We're meeting the bank on Monday.</i></li>
<li><b>present simple</b>: lịch trình cố định: <i>The tender closes on 15 May.</i></li>
<li><b>future perfect</b> (will have + V3): hoàn thành trước một mốc: <i>By 2030, we <b>will have repaid</b> the loan.</i></li>
<li><b>future continuous</b>: đang diễn ra tại một thời điểm tương lai: <i>This time next week I'll be visiting the site.</i></li></ul>`,
  items:[
    ["By the end of 2028, we ___ the full loan.",["will repay","will have repaid","are repaying"],1,"By + mốc tương lai: future perfect."],
    ["The tender ___ at 5 pm on Friday.",["closes","will be closing","is going to close"],0,"Lịch trình cố định: present simple."],
    ["Look at these numbers. We ___ miss the target.",["will","are going to","are missing"],1,"Dự đoán có bằng chứng: going to."],
    ["I ___ the bank at 10 tomorrow; it's in my calendar.",["meet","am meeting","will have met"],1,"Sắp xếp đã chốt: present continuous."],
    ["Don't worry, I ___ the file right now.",["send","'ll send","am going to have sent"],1,"Quyết định tức thời: will."],
    ["This time next month, the plant ___ at full capacity.",["will run","will be running","runs"],1,"Đang diễn ra tại thời điểm tương lai: future continuous."]
  ]
},
{
  id:"g14", level:"C1", title:"Câu điều kiện loại 3 & hỗn hợp: phân tích sau dự án",
  why:"Dùng khi review dự án (post-mortem), bài học kinh nghiệm.",
  theory:`<ul><li><b>Loại 3</b> (quá khứ không có thật): <i>If we <b>had hedged</b>, we <b>would have saved</b> $2m.</i></li>
<li><b>Hỗn hợp</b> (quá khứ → hiện tại): <i>If we <b>had chosen</b> the other site, costs <b>would be</b> lower now.</i></li>
<li><b>Hỗn hợp</b> (hiện tại → quá khứ): <i>If we <b>were</b> more cautious, we <b>wouldn't have signed</b> that contract.</i></li>
<li>Đảo ngữ trang trọng: <i><b>Had we known</b> about the permit issue, we would have delayed the order.</i></li></ul>`,
  items:[
    ["If we ___ the currency risk, we would have avoided the loss.",["hedged","had hedged","would hedge"],1,"Loại 3: if + had + V3."],
    ["If we had built the plant in Vietnam, our costs ___ lower today.",["would have been","would be","will be"],1,"Hỗn hợp: kết quả ở hiện tại (today)."],
    ["___ the risks, we would have asked for more contingency.",["If we knew","Had we known","Have we known"],1,"Đảo ngữ loại 3: Had + S + V3."],
    ["If the bank had approved the loan, we ___ construction last year.",["would start","would have started","had started"],1,"Loại 3."],
    ["If she weren't so experienced, she ___ that error in the model.",["wouldn't have spotted","won't spot","didn't spot"],0,"Hỗn hợp: đặc điểm hiện tại → kết quả quá khứ."]
  ]
},
{
  id:"g15", level:"C1", title:"Đảo ngữ để nhấn mạnh",
  why:"Dấu hiệu rõ của C1 trong văn viết/thuyết trình trang trọng.",
  theory:`<p>Đưa trạng từ phủ định/giới hạn lên đầu câu và <b>đảo trợ động từ</b> lên trước chủ ngữ:</p>
<ul><li><b>Not only</b> does the project reduce costs, <b>but</b> it also cuts emissions.</li>
<li><b>Only after</b> the audit <b>did we</b> discover the error.</li>
<li><b>Under no circumstances should</b> the model be shared externally.</li>
<li><b>Rarely/Seldom have we</b> seen such volatility.</li>
<li><b>Should you</b> need further information, please let me know. (= If you should need)</li></ul>`,
  items:[
    ["Not only ___ costs, but it also improves quality.",["the upgrade reduces","does the upgrade reduce","the upgrade does reduce"],1,"Not only + trợ động từ + S + V."],
    ["Only after the audit ___ the discrepancy.",["we discovered","did we discover","we did discover"],1,"Only after … + đảo ngữ."],
    ["___ you have any questions, please contact me.",["Should","Would","If should"],0,"Should you… = If you…"],
    ["Rarely ___ such a sharp fall in demand.",["we have seen","have we seen","we saw"],1,"Rarely + have + S + V3."],
    ["Under no circumstances ___ the data be shared.",["should","it should","we"],0,"Under no circumstances should + S + V."]
  ]
},
{
  id:"g16", level:"C1", title:"Câu chẻ (cleft sentences) để nhấn trọng tâm",
  why:"Giúp trình bày điểm chính rõ ràng khi nói và viết: 'What we need is…'",
  theory:`<ul><li><b>What</b>-cleft: <i><b>What</b> worries the lenders <b>is</b> the FX exposure.</i></li>
<li><b>It</b>-cleft: <i><b>It was</b> the delay in permits <b>that</b> pushed up costs.</i></li>
<li><b>All</b> we need <b>is</b>…; <b>The reason why</b>… <b>is that</b>…; <b>The thing is</b>…</li>
<li><b>What</b> + S + <b>do is</b> + V: <i>What we should <b>do is renegotiate</b> the terms.</i></li></ul>`,
  items:[
    ["___ concerns me most is the payback period.",["That","What","Which"],1,"What-cleft."],
    ["It was the exchange rate ___ hurt our margins.",["what","that","which it"],1,"It was X that…"],
    ["What we need to do ___ cut working capital.",["is","is to doing","are"],0,"What … do is + V."],
    ["The reason ___ we lost the tender is that our price was too high.",["because","why","what"],1,"The reason why … is that…"],
    ["All we need ___ a signature from the CFO.",["are","is","be"],1,"All we need is…"]
  ]
},
{
  id:"g17", level:"C1", title:"Mệnh đề phân từ (participle clauses)",
  why:"Rút gọn câu, văn phong gọn và chuyên nghiệp: 'Having reviewed the model, …'",
  theory:`<ul><li>V-ing (chủ động, cùng lúc): <i><b>Using</b> conservative assumptions, we still get a positive NPV.</i></li>
<li>Having + V3 (xảy ra trước): <i><b>Having reviewed</b> the data, the team recommended Option B.</i></li>
<li>V3 (bị động): <i><b>Compared with</b> last year, costs are 5% lower. / <b>Built</b> in 1998, the plant needs an upgrade.</i></li>
<li>Chủ ngữ ngầm phải <b>trùng</b> chủ ngữ mệnh đề chính. Sai: <i>Having reviewed the model, <b>the numbers</b> look fine</i> (numbers không review).</li></ul>`,
  items:[
    ["___ the figures, the CFO approved the budget.",["Having checked","Checked","Having been checked"],0,"CFO đã kiểm tra trước: Having + V3."],
    ["___ with last year, energy costs are 20% higher.",["Comparing","Compared","Having compared"],1,"Compared with = khi so với (bị động)."],
    ["___ in 2005, the plant now needs a major overhaul.",["Building","Built","Having built"],1,"Nhà máy được xây: bị động V3."],
    ["Which sentence is correct?",["Having reviewed the model, the numbers look fine.","Having reviewed the model, we think the numbers look fine.","Reviewed the model, we think it is fine."],1,"Chủ ngữ phải là người thực hiện 'review'."],
    ["___ a strong balance sheet, the company can fund the project internally.",["Having","Had","Been"],0,"Having = vì có."]
  ]
},
{
  id:"g18", level:"C1", title:"Danh từ hóa (nominalisation) trong văn viết trang trọng",
  why:"Văn bản tài chính/học thuật C1 chuyển động từ thành danh từ để câu gọn và khách quan hơn.",
  theory:`<p><i>We decided to delay because costs increased</i> → <i>The <b>decision</b> to delay was driven by the <b>increase</b> in costs.</i></p>
<ul><li>analyse → analysis; implement → implementation; fail → failure; approve → approval; reduce → reduction; grow → growth; deliver → delivery; assume → assumption; depend → dependence/dependency.</li>
<li>Cấu trúc hay dùng: <i>the + N + of</i>; <i>lead to / result in / be driven by / be attributable to + N</i>.</li></ul>`,
  items:[
    ["Chọn bản danh từ hóa của: 'Costs fell because we automated the line.'",["The fall in costs was due to the automation of the line.","Costs fell due to we automated the line.","The costs falling because of automating."],0,"the fall in… / the automation of…"],
    ["The ___ of the new system took six months.",["implement","implementation","implementing of"],1,"implement → implementation."],
    ["Board ___ is required for capex above $1m.",["approve","approval","approving"],1,"approve → approval."],
    ["The project's ___ on a single customer is a key risk.",["depend","dependence","depending"],1,"depend → dependence."],
    ["A ___ in interest rates would improve the IRR.",["reduce","reduction","reducing"],1,"reduce → reduction."]
  ]
},
{
  id:"g19", level:"C1", title:"Cấu trúc giả định (subjunctive) trang trọng",
  why:"Gặp nhiều trong biên bản, khuyến nghị, hợp đồng.",
  theory:`<p>Sau các động từ/tính từ đề nghị, yêu cầu, tầm quan trọng, động từ để ở <b>nguyên mẫu</b> (không chia, không -s) cho mọi chủ ngữ:</p>
<ul><li><i>recommend / suggest / insist / require / request / propose + that + S + V</i>: <i>We recommend that the project <b>proceed</b>.</i></li>
<li><i>It is essential / vital / important / crucial + that + S + V</i>: <i>It is essential that the loan <b>be</b> repaid on time.</i></li>
<li>Tiếng Anh-Anh hay dùng <i>should + V</i>: <i>…that the project <b>should proceed</b></i>.</li></ul>`,
  items:[
    ["The board requires that every project ___ a sensitivity analysis.",["includes","include","included"],1,"Subjunctive: V nguyên mẫu."],
    ["It is essential that the report ___ submitted by Monday.",["is","be","will be"],1,"It is essential that … be."],
    ["We propose that the company ___ its dividend this year.",["suspend","suspends","to suspend"],0,"propose that + S + V nguyên mẫu."],
    ["The lenders insisted that the sponsor ___ more equity.",["provide","provides","provided to"],0,"insist that + S + V nguyên mẫu."],
    ["It is vital that he ___ informed immediately.",["is","be","being"],1,"vital that … be."]
  ]
},
{
  id:"g20", level:"C1", title:"Từ nối & dấu câu: however, although, despite, whereas",
  why:"Lỗi dấu câu với 'however' và lẫn 'despite/although' khiến câu thiếu chuyên nghiệp.",
  theory:`<ul><li><b>although / even though / whereas</b> + mệnh đề: <i><b>Although</b> sales rose, profit fell.</i></li>
<li><b>despite / in spite of</b> + danh từ/V-ing: <i><b>Despite</b> higher sales, profit fell. / Despite <b>the fact that</b> sales rose…</i></li>
<li><b>however / nevertheless / therefore / moreover</b> là trạng từ, nối hai câu: <i>Sales rose<b>. However,</b> profit fell.</i> hoặc dùng <b>;</b> trước nó. Không viết: <i>Sales rose, however profit fell.</i></li>
<li><b>due to / because of</b> + N; <b>because / since / as</b> + mệnh đề.</li></ul>`,
  items:[
    ["___ the delay, the project stayed within budget.",["Although","Despite","However"],1,"Despite + danh từ."],
    ["Which is correctly punctuated?",["Sales rose, however profit fell.","Sales rose; however, profit fell.","Sales rose however, profit fell."],1,"however nối hai mệnh đề cần ; hoặc dấu chấm, và phẩy sau."],
    ["___ the market is growing, our share is shrinking.",["Despite","Although","Due to"],1,"Although + mệnh đề."],
    ["The delay was ___ late delivery of equipment.",["because","due to","although"],1,"due to + danh từ."],
    ["Option A is cheaper to build, ___ Option B is cheaper to run.",["whereas","despite","however"],0,"whereas nối hai mệnh đề đối lập."],
    ["In spite of ___ the target, the team received a bonus.",["they missed","missing","miss"],1,"In spite of + V-ing."]
  ]
},
{
  id:"g21", level:"C1", title:"Lượng từ: fewer/less, few/a few, little/a little",
  why:"Sai nhỏ nhưng người bản xứ để ý ngay; 'a few' và 'few' khác hẳn sắc thái.",
  theory:`<ul><li><b>fewer</b> + số nhiều đếm được (fewer errors); <b>less</b> + không đếm được (less risk). Với số tiền/thời gian vẫn dùng <i>less than $5m</i>.</li>
<li><b>a few / a little</b> = một ít (tích cực, đủ dùng); <b>few / little</b> = rất ít (tiêu cực, gần như không).</li>
<li><b>most</b> companies (chung) vs <b>most of the</b> companies (xác định); <b>each</b> (từng cái riêng), <b>every</b> (tất cả như nhau).</li></ul>`,
  items:[
    ["The new process produces ___ errors.",["less","fewer"],1,"errors đếm được: fewer."],
    ["There is ___ risk in Option A.",["less","fewer"],0,"risk ở đây không đếm được: less."],
    ["We have ___ time left, so let's focus on the key points.",["little","a little"],0,"Ngữ cảnh tiêu cực: little = gần như không còn."],
    ["We still have ___ days before the deadline, so we can review it again.",["few","a few"],1,"Tích cực: a few = vẫn còn vài ngày."],
    ["___ suppliers expect prices to rise next year.",["Most","Most of","The most"],0,"Nói chung dùng Most + N. 'Most of' phải có the/our… trước danh từ (most of the suppliers). 'The most' là so sánh nhất."],
    ["The project will cost ___ than $10 million.",["fewer","less"],1,"Số tiền coi như một khối: less than."]
  ]
},
{
  id:"g22", level:"C1", title:"Giới từ cố định trong tiếng Anh tài chính",
  why:"Giới từ đi kèm cố định (dependent prepositions) là lỗi kéo dài nhất ở band 6–7.",
  theory:`<ul><li>invest <b>in</b>; spend <b>on</b>; depend <b>on</b>; comply <b>with</b>; account <b>for</b>; exposure <b>to</b>; demand <b>for</b>; impact/effect <b>on</b>; responsible <b>for</b>; in charge <b>of</b>; subject <b>to</b>; in line <b>with</b>; at risk <b>of</b>; on behalf <b>of</b>; in excess <b>of</b>; with regard <b>to</b>.</li>
<li>Thời gian: <b>in</b> Q2/2025, <b>on</b> 15 May, <b>at</b> year-end, <b>by</b> Friday (hạn chót), <b>until</b> Friday (kéo dài đến).</li></ul>`,
  items:[
    ["We plan to invest ___ a new packaging line.",["on","in","into to"],1,"invest in."],
    ["Demand ___ our products remains strong.",["of","for","on"],1,"demand for."],
    ["Our exposure ___ USD has increased.",["with","to","on"],1,"exposure to."],
    ["The plant must comply ___ new emission standards.",["to","with","on"],1,"comply with."],
    ["Please send me the report ___ Friday at the latest.",["until","by","on"],1,"Hạn chót: by."],
    ["Capex was ___ excess of $50m.",["on","in","at"],1,"in excess of."]
  ]
}
];
