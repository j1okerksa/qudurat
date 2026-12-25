/* مقاطع يوتيوب لكل فكرة. كلها موجهة للقدرات، واتفحصت في ديسمبر 2026: موجودة وتشتغل داخل الموقع.
   VCH القنوات، VV المقطع: [القناة, المدة بالثواني]، VID الفكرة: المقاطع بالترتيب.
   'id@80-150' يعني من الثانية 80 إلى 150، و'~' قبله يعني يشرح الموضوع عمومًا مو الفكرة بالذات.
   لو انحذف مقطع: شله من VID أو حط بداله رقم مقطع ثاني وأضفه في VV. */
const VCH = { K: 'Exam Keys', H: 'هشام للرياضيات', S: 'سهم للقدرات', J: 'جادالله في القدرات', X: 'الخبير للقدرات', M: 'محمد المرشد', I: 'اختصارات القدرات', R: 'قدرات روان', N: 'مدارس مسار نون', A: 'أبدع بقدراتك', F: 'أ. فيصل باسل', Q: 'منصة قُدرتي', Y: 'أيمن عبدالله', P: 'منصة راء', W: 'عالم الإبداع التعليمية', T: 'تحدي القدرات', D: 'خلاصة القدرات مع محمود', B: 'تميز بقدراتك', L: 'معلمك' };
const VV = {};
for (const x of `K fIdeE0GGZWU 221 ZiI2MUfCVic 217 HCHeRCko9lw 208 As4D0G7KCcs 157 4KeWrjg_1nk 240 mSJF9lu8D1Y 182 X3hh_ZGzHqg 227 sa1l1zTefg4 313 zfzB62zM2Ho 267 HCd5kA2RTcw 205 WfZpByy4P5E 192 schUlzdYCus 246 Jf4aQHtmq-U 234 QABTX2EyKB0 223 gNYvK3loKE8 190 DeuTOpqZ5Eg 191 IygbXL7CyN8 219 LQA2uitCQos 209 4eYP5lCa46s 250 1p1xAfIHulo 193 IAYVPPepp_c 198 UFnaOjZB40g 221 igApEVHURgs 186 tFsBjDTlp8Y 238 y8cJCR3pnrQ 198 pm6QU9p-chQ 259 dPQfAtklHBM 201 KhCLiYGzJtY 213 nCaNMK6WS7I 235 3Ev9ekbX5ls 179 lpOJqPVD7Sg 188 oO3slN9mZas 231 g6t8ZbaRC6c 186 oODyfffHqts 172 JspQ1rwAios 236 7EBhHiBjyoE 245 -FEnGUhL35M 154 MDrfGJHuUbg 169 QJrfIUbA330 190 ijjoSmFLPuU 205 coV6RVEAH6E 176 n4ZHQKr2wYk 203 80eMgP8-CMQ 195 v535qTXLAq4 239 eosRUoozR9U 251 ploGH6WsSgY 173 1BDotvuApaU 228 quPllgB0mnM 236 RxNxE_rEuyo 216 N999HQykWLA 176 jgqwcMRurkQ 231 U7JuuyOJCGk 206 h0NtJEbcoBQ 256 YmElJKLU7YA 217 47C_hGsxQsY 224 pJvROyId55k 242 37-zFGQLz5k 187 97dCihZv7AU 225 uAy-swplI2o 203 o0pThD5wVrA 208 bFalydEZZ5I 225 8BhFsGWcdr8 204 PHrh6TG_SWE 234 M1optceNVf8 156 ZwvEJ9rxCwE 247 SyaexQf1xgA 242 bRKGyTN4J8A 238 RD6zH0xWcHU 235 cxmHOmJLJ4A 226 3E36DohO4JM 230
H rBCFJf6iJ50 455 9-0OA2EWR0k 305 spGvM2kQjJM 405 4wpg4reI-rM 343 Coha2y-AzI4 438 6OzNMQ-xBXY 322 4d1bSVt2yyI 622 B7jQlGHjS-g 710 5fYrb_DUDMY 635 eemToEcUdm8 305 8xAJROvLfgc 712 2-G5nw4vK-0 833 TiC302jo5gQ 407 jfz0hrS2Ui0 832 o0KU5SfUG-0 400 _Kf29F1vfbM 419 dqWqlVWdLIU 668 hN_i2PftltE 791 sOT-eAdXoGM 967 gQGLzpuyZ2M 911 i9UWH__BGw4 948 2kg-bO5xl20 701 sYXXkRh5vlY 650 Q6xLc0hnuvQ 887 TEFC3y2E8u0 636 vrrORXdEnag 626 2_aWVecOCbw 893 Cx44kMH-87o 381 KtYR5eMuDQ8 652 pWOncyv-nVw 523 38JXpqrrScg 758 ccHTaNYjZEQ 761 G2J5R0hIs6k 518 F0jqXf5gPWc 521 N-SDDhRtySQ 504 5KmTTlvH3Jc 496 SLvm1j2wsko 648 6G7npMIQWiM 734 C2ZJ6alL5Ok 613 uYExSo_UpwQ 230 9fIvO0BrYgw 408 5xGDGaQNHFA 449
S 8ojW0ynk_4c 804 _2tY4a1DD6I 1136 FQ1A2KsMR6s 278 0H3Mscuk1oI 567 DM8H_KzDWlg 664 AYLnVf_AKUg 509 CugwZ9jBhGk 1126 9mz5zPoyYf8 380 PQ_GcCHJiNY 330 6WXsKf0shUk 697 qJmhB-8Z7jY 1258 SGdadBcrjrA 347 0KdHnR02OYM 477 Y_KeHRT31M0 427 7hI68QsI3vA 1102 uAHYEp4HPSc 1164 9Dy9XS_HAtw 739 tUqqTiS1k6w 523 7ZrgHKyEn3M 794 AsepBRh0KkM 927 1FdB6-qAkrs 894
J _fyAc8CGQiY 522 W4qXf0YCnso 730 EmUqn0ZhWEg 987 77LiK1otsTY 393 -jZ4OfcCwns 598 fXIUYgX9yh4 696 fCML6QWvM_A 753 gUVGNtRTCdY 662
X HvYMbBLIcY0 1486 MJsfDXEJCdw 892 9iwRSMivMUg 1009 2yFzPjVjLpg 1774 pCfG4p_f5KE 1223 KEglO1513G4 1423 WdyigaMzHJk 1117 fMdY88wZzSg 1193 xykfINMX7l8 1028
M 28gvBvz7yr4 665 T-Pvd6VtL68 610 vlalfcTRP3Q 497 GJgOCiSmSaw 311 hL3gMfZk7aI 732 xw1BICB2QTU 741 M8bOlbL63Uk 381
I kWJt9DeDm88 547 yLhevL4M80g 587 ZKYuetnMPHQ 803 hsqSGjhekgM 595 uPpFMQdTKJ0 1118 HBoRt31ZDAA 658 mweCcV20t-o 1264 p2Nn3Tk9D_g 819 PLU5kcfFTOQ 653 n2MlmC0ucBM 565 w62tvGX9GeE 690 nnS02Cgs1xs 518
R AMMlCfH6N3U 601
N wuPkh477nBs 379 aGsh3_Rr1Xw 462 bRz23aLRyw4 110 Zc4L4yKYX7A 143 0BnCVgmoPfg 138 Bn93MNkRenw 170 xR_owEcjbsU 81 kXxZYrIko54 396 q1-vQj6d9vo 665 T1_D1Xbjp0Q 544 CG0Ba3M7RHE 457 Aern3QHLgBs 89
A U3GvPniIoJA 343 bunorS-HkGo 581 YeJRLkJ49Gs 596 v_ZFERMuPXI 598 5SUuJSEv4k4 517
F rcQ9GbPksVQ 728 Gz0RMQbzyBs 1279 GhZIpDEit8I 1061 DEUgLrIhFaY 1140 D1aZml88vIM 708 JTIAHaKuM7M 1084
Q DQv9_V0ml5w 404
Y rLMXXgNB2d0 221 HvOCmWtXgR0 241
P x85KjgK78Dw 300
W IANLsdPiISI 79
T eyCFYnUoc-g 60
D s11_m5sUewQ 79
B YNHrgrfEQZI 60
L d1PhPkBgrJ4 344`.split('\n')) { const p = x.split(' '); for (let i = 1; i < p.length; i += 2) VV[p[i]] = [p[0], +p[i + 1]]; }

const VID = {};
for (const x of `ops fIdeE0GGZWU rBCFJf6iJ50
neg ZiI2MUfCVic 8ojW0ynk_4c
common _fyAc8CGQiY _2tY4a1DD6I
rev FQ1A2KsMR6s
bus HCHeRCko9lw
est As4D0G7KCcs 9-0OA2EWR0k
n99 IANLsdPiISI kWJt9DeDm88
place 4KeWrjg_1nk 0H3Mscuk1oI
posts mSJF9lu8D1Y spGvM2kQjJM
cuts mSJF9lu8D1Y W4qXf0YCnso
week X3hh_ZGzHqg 4wpg4reI-rM
addf sa1l1zTefg4 DM8H_KzDWlg
divf AYLnVf_AKUg@285
fof zfzB62zM2Ho
spend HCd5kA2RTcw Coha2y-AzI4
tank WfZpByy4P5E 6OzNMQ-xBXY
cmpf schUlzdYCus 4d1bSVt2yyI
dmul Jf4aQHtmq-U B7jQlGHjS-g
d2f Jf4aQHtmq-U HvYMbBLIcY0
tele yLhevL4M80g@475-575
cfr schUlzdYCus 4d1bSVt2yyI
div9 QABTX2EyKB0 5fYrb_DUDMY
lcm gNYvK3loKE8@104-165 EmUqn0ZhWEg
gcdq DeuTOpqZ5Eg 77LiK1otsTY
cons IygbXL7CyN8 -jZ4OfcCwns
remq HCHeRCko9lw eemToEcUdm8
dir LQA2uitCQos CugwZ9jBhGk
split 4eYP5lCa46s MJsfDXEJCdw
rdiff 1p1xAfIHulo MJsfDXEJCdw
rcomb 8xAJROvLfgc@600
shadow ~LQA2uitCQos ~9mz5zPoyYf8
inv UFnaOjZB40g 2-G5nw4vK-0
leave ~UFnaOjZB40g ~igApEVHURgs
taps PQ_GcCHJiNY TiC302jo5gQ
food ~UFnaOjZB40g ~2-G5nw4vK-0
pof tFsBjDTlp8Y jfz0hrS2Ui0
pwhole y8cJCR3pnrQ jfz0hrS2Ui0@185-330
remcap y8cJCR3pnrQ
pwhat 6WXsKf0shUk
peq jfz0hrS2Ui0@695
disc pm6QU9p-chQ o0KU5SfUG-0
orig dPQfAtklHBM o0KU5SfUG-0@312
succ _Kf29F1vfbM
updown _Kf29F1vfbM@185-300
back YNHrgrfEQZI
gain KhCLiYGzJtY fXIUYgX9yh4
pmul nCaNMK6WS7I dqWqlVWdLIU
psum 3Ev9ekbX5ls hN_i2PftltE
last x85KjgK78Dw 28gvBvz7yr4
expeq lpOJqPVD7Sg ZKYuetnMPHQ@640
half dqWqlVWdLIU@410-515
pdiff 3Ev9ekbX5ls hN_i2PftltE
rsimp oO3slN9mZas sOT-eAdXoGM
rbet gQGLzpuyZ2M@235-395
rmul i9UWH__BGw4
radd oO3slN9mZas sOT-eAdXoGM
rdec 2kg-bO5xl20
sdiff g6t8ZbaRC6c hsqSGjhekgM
sgeo hsqSGjhekgM qJmhB-8Z7jY
snth sYXXkRh5vlY@355-475
stwo ~hsqSGjhekgM ~qJmhB-8Z7jY
match ~g6t8ZbaRC6c ~sYXXkRh5vlY@355-475
avgm oODyfffHqts AMMlCfH6N3U
avgadd Q6xLc0hnuvQ
avgc -jZ4OfcCwns
med JspQ1rwAios TEFC3y2E8u0
wavg 7EBhHiBjyoE AMMlCfH6N3U@280
prob -FEnGUhL35M vrrORXdEnag
hand MDrfGJHuUbg SGdadBcrjrA
outfit QJrfIUbA330 0KdHnR02OYM
both ijjoSmFLPuU T-Pvd6VtL68
spd Y_KeHRT31M0 2_aWVecOCbw
rtrip Cx44kMH-87o
train rLMXXgNB2d0
meet coV6RVEAH6E@94 KtYR5eMuDQ8
unit ~coV6RVEAH6E ~7hI68QsI3vA
ages n4ZHQKr2wYk pWOncyv-nVw
birth ~80eMgP8-CMQ ~pWOncyv-nVw
ages2 n4ZHQKr2wYk pWOncyv-nVw
lin v535qTXLAq4 uAHYEp4HPSc
lin2 uAHYEp4HPSc fMdY88wZzSg
sumd 1p1xAfIHulo@104-150 eosRUoozR9U
expr eosRUoozR9U ploGH6WsSgY
wordeq 1BDotvuApaU 9iwRSMivMUg
ineq quPllgB0mnM vlalfcTRP3Q@300
dsq RxNxE_rEuyo 38JXpqrrScg
sq2 N999HQykWLA ccHTaNYjZEQ
recip ccHTaNYjZEQ
fact ~38JXpqrrScg
angr IAYVPPepp_c eyCFYnUoc-g
iso jgqwcMRurkQ
line 9Dy9XS_HAtw@0-165
clock U7JuuyOJCGk tUqqTiS1k6w
ext uPpFMQdTKJ0@470-620 G2J5R0hIs6k
para uPpFMQdTKJ0@625-745 9Dy9XS_HAtw@335
pyth h0NtJEbcoBQ DQv9_V0ml5w
ladder h0NtJEbcoBQ
sim 9mz5zPoyYf8 F0jqXf5gPWc
walk ~h0NtJEbcoBQ
diag N-SDDhRtySQ
rect 7ZrgHKyEn3M ~YmElJKLU7YA
triin 5KmTTlvH3Jc
circ 47C_hGsxQsY AsepBRh0KkM
shade pJvROyId55k rcQ9GbPksVQ
scal s11_m5sUewQ
tile 37-zFGQLz5k HvOCmWtXgR0
box 97dCihZv7AU SLvm1j2wsko
cube 97dCihZv7AU 6G7npMIQWiM@590
poly C2ZJ6alL5Ok 1FdB6-qAkrs
reg uAy-swplI2o C2ZJ6alL5Ok
dist fCML6QWvM_A
surf 6G7npMIQWiM
bdiff o0pThD5wVrA HBoRt31ZDAA@112-172
bpct bFalydEZZ5I
pieang 8BhFsGWcdr8 GJgOCiSmSaw
piepct HBoRt31ZDAA@432-508 8BhFsGWcdr8
linec HBoRt31ZDAA@173-335 GJgOCiSmSaw
cvar PHrh6TG_SWE gUVGNtRTCdY
cpow M1optceNVf8 uYExSo_UpwQ
cpct ~ZwvEJ9rxCwE ~jfz0hrS2Ui0
cdis _Kf29F1vfbM
croot gQGLzpuyZ2M@475
cneg M1optceNVf8 9fIvO0BrYgw
csq 5xGDGaQNHFA
a_syn PLU5kcfFTOQ@235-292 wuPkh477nBs
a_ant PLU5kcfFTOQ@393-432 aGsh3_Rr1Xw
a_grade bRz23aLRyw4
a_part 0BnCVgmoPfg PLU5kcfFTOQ@293-345
a_mem bunorS-HkGo@320 Bn93MNkRenw
a_type bunorS-HkGo@320 Bn93MNkRenw
a_tool xR_owEcjbsU
a_craft kXxZYrIko54
a_place PLU5kcfFTOQ@80-150 q1-vQj6d9vo
a_make ~PLU5kcfFTOQ ~bunorS-HkGo
a_cause PLU5kcfFTOQ@490-535 T1_D1Xbjp0Q
a_mat PLU5kcfFTOQ@345-392 d1PhPkBgrJ4
a_seq CG0Ba3M7RHE
a_need ~PLU5kcfFTOQ ~bunorS-HkGo
a_cont PLU5kcfFTOQ@155-232 Aern3QHLgBs
a_attr ~PLU5kcfFTOQ ~bunorS-HkGo
a_sound 3E36DohO4JM
a_young 3E36DohO4JM
a_home 3E36DohO4JM q1-vQj6d9vo
a_rev Zc4L4yKYX7A
odd nnS02Cgs1xs 5SUuJSEv4k4
c_but cxmHOmJLJ4A YeJRLkJ49Gs
c_cause cxmHOmJLJ4A YeJRLkJ49Gs
c_res cxmHOmJLJ4A YeJRLkJ49Gs
c_cond cxmHOmJLJ4A YeJRLkJ49Gs
c_two n2MlmC0ucBM
e_flip w62tvGX9GeE v_ZFERMuPXI
e_fit ~w62tvGX9GeE ~v_ZFERMuPXI
e_wis ~w62tvGX9GeE ~v_ZFERMuPXI
r_main SyaexQf1xgA mweCcV20t-o@955
r_detail bRKGyTN4J8A mweCcV20t-o@440-715
r_vocab RD6zH0xWcHU mweCcV20t-o@108-282
r_infer mweCcV20t-o@750-955`.split('\n')) { const p = x.split(' '); VID[p[0]] = p.slice(1); }

/* درس كامل للموضوع لمن يبي يأخذه من أوله */
const VMOD = { q1: 'hL3gMfZk7aI', q3: '2yFzPjVjLpg', q4: 'HvYMbBLIcY0', q5: 'xw1BICB2QTU', q6: 'JTIAHaKuM7M', q8: 'pCfG4p_f5KE', q10: 'KEglO1513G4', q11: 'WdyigaMzHJk', q12: 'M8bOlbL63Uk', q13: 'GhZIpDEit8I', q14: 'DEUgLrIhFaY', q15: 'D1aZml88vIM', q17: 'fMdY88wZzSg', q19: 'uPpFMQdTKJ0', q21: 'xykfINMX7l8', q23: 'HBoRt31ZDAA', q24: 'Gz0RMQbzyBs', v1: 'U3GvPniIoJA', v2: 'bunorS-HkGo', v3: 'PLU5kcfFTOQ', v4: 'YeJRLkJ49Gs', v5: 'PLU5kcfFTOQ', v6: 'v_ZFERMuPXI', v7: 'PLU5kcfFTOQ', v8: 'YeJRLkJ49Gs', v9: 'p2Nn3Tk9D_g', v10: 'v_ZFERMuPXI', v11: 'bunorS-HkGo', v13: '5SUuJSEv4k4' };
const vPart = s => { const m = s.match(/^(~?)([\w-]{11})(?:@(\d+)(?:-(\d+))?)?$/), a = +(m[3] || 0), b = +(m[4] || 0); return { g: !!m[1], id: m[2], a, b, ch: VCH[VV[m[2]][0]], d: (b || VV[m[2]][1]) - a }; };
