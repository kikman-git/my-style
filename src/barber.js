const P={
 keep:['今の長さと形のまま、伸びた分だけ整える','keep the current length and shape; only tidy what has grown out'],
 up:['上げる（下ろさない）','worn up, not down'],
 back:['後ろへ流す（下ろさない）','swept back, not worn down'],
 down:['下ろす','worn down'],
 side:['横へ流す','swept to the side'],
 diag:['斜めに流す','swept diagonally across'],
 vol:['根元から立ち上げる','lifted at the roots'],
 center:['センターパート','center part'],
 part73:['7:3で分ける','side part, about 7:3'],
 part64:['6:4で分ける','soft side part, about 6:4'],
 nopart:['分け目なし','no parting'],
 curtain:['左右に分けて外へ流す','parted and flowing out to both sides'],
 framefringe:['自然に流したときに毛先がメガネの上縁のすぐ上にくる長さ','let the fringe fall just above the top rim of my glasses when swept into place'],
 curlin:['毛先を内側へカーブさせる（コンマ）','ends curving inward (comma shape)'],
 nofringe:['前髪は作らない','no separate fringe'],
 highforehead:['生え際から2〜3cmの短さ','very short, 2–3 cm below the hairline'],
 forehead:['おでこの真ん中あたり（眉より上）','mid-forehead, above the eyebrows'],
 brow:['眉にかかる長さ','reaching the eyebrows'],
 browcover:['眉が隠れる長さ','covering the eyebrows'],
 eye:['目にかかる長さ','reaching the eyes'],
 cheek:['頬骨までの長さ','reaching the cheekbones'],
 lencheek:['下ろすと頬骨までの長さ','cheekbone length when pulled down'],
 lenchin:['下ろすとあごまでの長さ','chin length when pulled down'],
 blunt:['まっすぐそろえる','cut in a straight line'],
 jagged:['ラインはそろえず不ぞろいに','uneven, jagged line'],
 wispy:['毛先は軽く、すき間を作る','light, see-through ends'],
 frontlong:['前を長く、つむじに向かって短く','longest in front, shorter toward the crown'],
 centerlong:['真ん中を長く、左右は短く','longest down the middle, shorter at each side'],
 heavy:['重さを残す','keep the weight'],
 layer:['レイヤーを入れて動きを出す','layered for movement'],
 layerlight:['レイヤーは軽めに','light layers only'],
 onelength:['段を入れない（ワンレングス）','one length, no layers'],
 even:['全体を同じ長さに','same length all over'],
 forward:['前へ流す','directed forward'],
 round:['丸いシルエットに','rounded silhouette'],
 flat:['上を平らに','flat across the top'],
 crownvol:['つむじまわりは短めにしてふくらみを出す','shorter around the crown for volume'],
 tieable:['結べる長さを残す','keep it long enough to tie up'],
 trimonly:['毛先をそろえるだけ','only even up the ends'],
 shave:['全体を0mm（スキン）に。可能ならカミソリで仕上げ','0 mm all over; razor finish if possible'],
 scissors:['ハサミで切る','scissor cut'],
 curtainsides:['サイドの上部は3〜4cm残し、耳のすぐ上は1.5〜2cmになるようにハサミで自然につなげる','leave 3–4 cm on the upper sides and taper gently with scissors to 1.5–2 cm just above the ears'],
 templelength:['こめかみは後ろに流せる長さを残す','keep enough length at the temples for the top to sweep back naturally'],
 softtb:['内側はハサミで短くして、上の髪を自然にかぶせる','short underneath by scissors, top hair laid over naturally'],
 overear:['かぶせる髪は耳の上までの長さ','the top hair hangs to the top of the ears'],
 lowtaper:['ローテーパー（耳まわりと襟足だけ短くぼかす）','low taper: only around the ears and nape goes short'],
 lowfade:['ローフェード（耳の上あたりまでぼかす）','low fade, up to just above the ears'],
 midfade:['ミドルフェード（こめかみの下までぼかす）','mid fade, up to below the temples'],
 highfade:['ハイフェード（こめかみの上までぼかす）','high fade, up past the temples'],
 blend:['上の髪と自然につなげる','blended smoothly into the top'],
 taperdown:['下に向かって短く','shorter toward the bottom'],
 sweepback:['後ろへ流れるように','flowing backward'],
 earout:['耳は出す（耳にかからない）','ears fully uncovered'],
 eartip:['耳の上に少しかかる','just touching the top of the ears'],
 earhalf:['耳が半分隠れる','covering half the ears'],
 eartuck:['耳にかけられる長さ','long enough to tuck behind the ears'],
 earcover:['耳が隠れる','covering the ears'],
 chin:['あごのラインまで','down to the jawline'],
 shoulder:['肩につく長さ','touching the shoulders'],
 burnnat:['自然に残す','left natural'],
 burnshort:['短めに整える','trimmed short and neat'],
 burnfade:['サイドに合わせてぼかす','faded to match the sides'],
 burnlong:['長めに残す','left long'],
 napenat:['刈り上げない、自然な形','not clippered, natural outline'],
 napetaper:['下に向かって自然に短く','tapering shorter toward the bottom'],
 napelong:['長めに残す','left long'],
 napeblunt:['まっすぐ切りそろえる','cut in one straight line'],
 napewispy:['毛先は軽く','wispy ends'],
 fadenape:['サイドと同じ高さでぼかす','faded to the same height as the sides'],
 lowclip:['刈り上げは低めに','keep the clippered area low'],
 hairline:['生え際の高さで','at the nape hairline'],
 midneck:['首の真ん中あたりまで','down to mid-neck'],
 collar:['襟にかかる長さ','touching the collar'],
 flick:['毛先は外にはねる','ends flicking outward'],
 thinlow:['すきは少なめ','only light thinning'],
 thinmid:['すきは普通','normal thinning'],
 thinhigh:['しっかりすいて軽く','thinned well for a light feel'],
 nothin:['すかない','no thinning'],
 smooth:['まとまりのある仕上がり','smooth, tidy finish'],
 airy:['ふんわり空気感','soft and airy'],
 piece:['毛先に束感','piecey ends'],
 choppy:['ザクザクした束感','choppy, separated texture'],
 wavy:['ゆるい毛流れ','loose, flowing movement'],
 gloss:['つやのある仕上がり','glossy finish'],
 permno:['パーマなし（ブローとスタイリング剤で作る）','no perm; shaped by blow-dry and product'],
 permopt:['基本はパーマなし。直毛で形が出にくければ、ゆるいパーマを相談したい','no perm by default; if my straight hair won’t hold the shape, I’d like to discuss a loose perm'],
 permwave:['ゆるめのウェーブパーマが必要','needs a loose wave perm'],
 permcurl:['カールが出るパーマが必要','needs a curl perm'],
 permspiral:['細かいスパイラルパーマが必要','needs a tight spiral perm']
};

const ZONES=[['前髪','Fringe'],['トップ','Top'],['サイド','Sides'],['もみあげ','Sideburns'],['襟足','Nape'],['量・質感','Thinning & texture'],['パーマ','Perm']];

// Bare numbers are cm, cN clipper mm, tbN two-block mm, bN the bottom guard.
const SPECS={
 natural:['今の髪型のまま整える','center curtain','keep','scissors earout','burnnat','napenat','thinlow','permno'],
 curtains:['センターパート','center curtain eye','9-10 heavy','scissors 4 eartip','burnnat','napenat 2-3 napetaper','thinlow smooth','permno'],
 'korean-curtains':['韓国風センターパート（自然な6:4分け）','part64 curtain framefringe wispy','8-9 layerlight','curtainsides templelength','burnnat','napenat 3','thinmid airy','permopt'],
 'long-curtains':['ロングのセンターパート','center curtain cheek','11-12 layerlight','scissors 5-6 eartip','burnlong','napenat 5 napewispy','thinlow wavy','permopt'],
 comma:['コンマヘア','part64 curlin brow','7-8 layer','scissors 3 earout','burnnat','napenat 2-3 napetaper','thinmid piece','permopt'],
 'double-comma':['コンマヘア（センターパート・左右とも）','center curlin brow','8-9 heavy','scissors 3-4 earout','burnnat','napenat 2-3 napetaper','thinlow smooth','permopt'],
 'soft-comma':['ゆるめのコンマヘア','part64 curlin brow wispy','8 layerlight','scissors 3-4 earout','burnnat','napenat 3','thinmid airy','permopt'],
 'side-part':['サイドパート（七三分け）','part73 up side','7-8 frontlong','scissors 2 taperdown earout','burnshort','napetaper 1.5-2','thinlow smooth','permno'],
 'ivy-league':['アイビーカット（短めの七三）','part73 up side','4-5 frontlong','c9-12 b6 blend earout','burnshort','napetaper b6','thinlow smooth','permno'],
 'business-cut':['ビジネスショート','up side','3-4 frontlong','c6-9 b3 blend earout','burnshort','napetaper b3','thinmid smooth','permno'],
 'textured-crop':['クロップ（束感ショート）','down forehead jagged','5-6 layer','lowtaper c9-12 b6 earout','burnshort','napetaper b6','thinhigh choppy','permno'],
 'french-crop':['フレンチクロップ','down highforehead blunt','4-5 forward','midfade b0 earout','burnfade','fadenape b0','thinmid choppy','permno'],
 caesar:['シーザーカット','down highforehead blunt','2.5-3 even forward','c6-9 b3 blend earout','burnshort','napetaper b3','thinlow','permno'],
 quiff:['アップバング（クイッフ）','up vol','7-8 frontlong','scissors 2 taperdown earout','burnshort','napetaper 1.5-2','thinmid piece','permno'],
 'textured-quiff':['束感アップバング','up vol','7-8 layer','scissors 2-3 earout','burnnat','napenat 2-3','thinhigh choppy','permno'],
 'short-quiff':['ショートアップバング','up','3-4 frontlong','lowfade c6 b1.5 earout','burnfade','napetaper b1.5','thinmid','permno'],
 pompadour:['ポンパドール（長めのかき上げ）','back vol','10','scissors 5 sweepback eartip','burnlong','napenat 5 napewispy','thinlow','permopt'],
 'loose-pomp':['ゆるめのポンパドール','up vol','8 layer','scissors 3 earout','burnnat','napenat 3','thinmid piece','permno'],
 'high-pomp':['ハイポンパドール','back vol','9-10 frontlong','scissors 1.5-2 taperdown sweepback earout','burnshort','napetaper 1','thinlow smooth','permno'],
 'slick-back':['オールバック','back','9-10','scissors 4 sweepback earout','burnnat','napenat 3-4','thinlow smooth','permno'],
 'wet-slick':['オールバック（タイト・ウェット）','back','8','scissors 1.5 taperdown sweepback earout','burnshort','napetaper 1-2','thinlow gloss','permno'],
 'loose-slick':['ロングのかき上げ','back lenchin','15','scissors 12 sweepback eartuck','burnlong','napelong 12 collar flick','thinlow wavy','permopt'],
 'two-block':['ツーブロック（センターパート）','center curtain eye','9-10 heavy','tb6-9 overear','burnshort','c6 b3 lowclip','thinlow smooth','permno'],
 'soft-two-block':['ソフトツーブロック','center curtain brow','8-9 heavy','softtb 1.5-2 earout','burnnat','napenat 2-3','thinmid','permno'],
 bowl:['マッシュ','nopart down browcover round','9 heavy round','tb9 overear','burnshort','c6 lowclip napetaper','thinlow smooth','permno'],
 buzz:['坊主（ボウズ）','','c9 even','c6 earout','burnfade','napetaper b3','',''],
 crew:['クルーカット','up','2-2.5 frontlong','c6 b3 blend earout','burnfade','napetaper b3','thinlow',''],
 butch:['ベリーショート＋ミドルフェード','up','3 layer','midfade b0 earout','burnfade','fadenape b0','thinmid choppy',''],
 'low-fade':['ローテーパーフェード','up side','6-7 layer','lowtaper scissors 1.5-2 b3 earout','burnfade','napetaper b3 lowclip','thinmid piece','permno'],
 'mid-fade':['ミドルフェード（短め）','up','2.5-3','midfade b1.5 earout','burnfade','fadenape b1.5','thinlow',''],
 'high-fade':['ハイフェード','up','4 layer','highfade b0 earout','burnfade','fadenape b0','thinmid choppy',''],
 undercut:['アンダーカット（かき上げツーブロック）','up side vol','9-10','tb6-9 earout','burnshort','c6 b3 napetaper','thinlow','permno'],
 'side-undercut':['流し前髪のツーブロック','part73 diag eye','9-10 layer','tb12 earout','burnshort','napenat 2','thinmid piece','permno'],
 'textured-undercut':['束感ショートのツーブロック','up','6-7 layer','tb9 earout','burnshort','c6 napetaper','thinhigh choppy','permopt'],
 'messy-fringe':['無造作ミディアム（前髪長め）','nopart down eye jagged','9 layer','scissors 5 eartip','burnlong','napenat 5 napewispy','thinmid piece','permno'],
 'angular-fringe':['斜め前髪のショート','down diag brow jagged','8 layer','scissors 3 earout','burnnat','napenat 3','thinhigh piece','permno'],
 'long-fringe':['長め前髪のミディアム（襟足長め）','center curtain eye','10 layer','scissors 6 earhalf','burnlong','napelong 8-9 collar napewispy','thinmid wavy','permopt'],
 waves:['ウェーブパーマのセンターパート','center curtain cheek','11-12 layer','scissors 5 eartip','burnlong','napenat 4','thinlow wavy','permwave'],
 'beach-waves':['ロングのウェーブ','center curtain cheek','14 layer','scissors 9-10 earhalf','burnlong','napelong 8 collar flick','thinlow wavy','permwave'],
 'wavy-part':['ウェーブのサイドパート','part73 up side','8-9 layer','c9 b6 blend earout','burnshort','napetaper b6','thinmid wavy','permwave'],
 curls:['ゆるめのカールパーマ','down forehead','10 layer','scissors 6 eartip','burnlong','napenat 5','thinlow','permcurl'],
 'tight-curls':['スパイラルパーマ','down forehead','10 round','scissors 5 earout','burnnat','napenat 3','nothin','permspiral'],
 'curly-top':['パーマ＋フェード（カーリートップ）','down forehead','7-8','midfade b0 earout','burnfade','fadenape b0','nothin','permcurl'],
 shag:['シャギー（レイヤーミディアム）','center curtain cheek','11 layer','scissors 6 eartuck','burnlong','napenat 4-5 napewispy','thinmid piece','permno'],
 wolf:['ウルフカット','down eye jagged','9-10 layer crownvol','scissors 7 earhalf','burnlong','napelong 10 collar napewispy','thinhigh choppy','permopt'],
 mullet:['ソフトマレット','part64 side brow','9 layer','scissors 3-4 earout','burnnat','napelong 7 midneck','thinmid','permno'],
 flow:['かき上げミディアム（フロー）','center back lencheek','12 layerlight','scissors 6 sweepback eartuck','burnlong','napenat 4-5','thinlow wavy','permopt'],
 surfer:['サーファーロング','center back lenchin','14 layer','scissors 10 earhalf','burnlong','napelong 10-12 collar flick','thinlow wavy','permwave'],
 'ear-tuck':['耳かけミディアム','center back lencheek','12','scissors 9 eartuck','burnlong','napelong 7 midneck napewispy','thinlow smooth','permno'],
 bob:['ボブ（あごライン）','center nofringe lenchin','18-20 onelength','scissors 15 chin earcover','burnlong','napeblunt 10 hairline','nothin smooth','permno'],
 'layered-bob':['レイヤーボブ','center nofringe lenchin','15 layer','scissors 10 eartuck','burnlong','napelong 8 midneck napewispy','thinmid','permno'],
 'long-straight':['肩までのストレートロング','center nofringe','25 layerlight','scissors 22 shoulder earcover','burnlong','napelong 15 shoulder flick','thinlow smooth','permno'],
 'top-knot':['トップノット（マンバン）','back nofringe','15-18 trimonly tieable','scissors 12 tieable','burnnat','napelong 10 tieable','thinlow','permno'],
 'low-bun':['低めのお団子（マンバン）','back nofringe','22-25 trimonly tieable','scissors 18 tieable','burnlong','napelong 12 tieable','thinlow','permno'],
 'half-up':['ハーフアップ','back nofringe','15 tieable','scissors 12 eartuck','burnlong','napelong 12 collar napewispy','thinlow wavy','permopt'],
 'faux-hawk':['ソフトモヒカン','up','6 centerlong','scissors 2 taperdown earout','burnshort','napetaper 1.5','thinhigh choppy','permno'],
 spiky:['スパイキーショート','up','5 layer','scissors 1.5 taperdown earout','burnshort','napetaper 1','thinhigh choppy','permno'],
 'flat-top':['フラットトップ（短め）','up','1.5-2 flat','c6 b1.5 blend earout','burnfade','napetaper b1.5','',''],
 bald:['スキンヘッド','','shave','','','','','']
};

// Estimated from the natural portrait; drives the "needs growing" note.
const NOW={top:8,sides:4,nape:3};

const span=(value,dash)=>value.replace('-',dash);
function phrase(token){
 if(P[token])return P[token];
 let m;
 if((m=/^([\d.]+(?:-[\d.]+)?)$/.exec(token)))return [`約${span(m[1],'〜')}cm`,`about ${span(m[1],'–')} cm`];
 if((m=/^c([\d.]+(?:-[\d.]+)?)$/.exec(token)))return [`バリカン${span(m[1],'〜')}mm`,`clippers at ${span(m[1],'–')} mm`];
 if((m=/^tb([\d.]+(?:-[\d.]+)?)$/.exec(token)))return [`ツーブロック（内側をバリカン${span(m[1],'〜')}mmで刈り、上の髪をかぶせる）`,`two-block: underside clippered to ${span(m[1],'–')} mm, top hair laid over it`];
 if((m=/^b([\d.]+)$/.exec(token)))return m[1]==='0'?['一番下は0mm（スキン）','skin (0 mm) at the very bottom']:[`一番下は${m[1]}mm`,`${m[1]} mm at the very bottom`];
 throw new Error(`Unknown barber token: ${token}`);
}
const sentence=text=>text[0].toUpperCase()+text.slice(1);

export function barberSheet(hair){
 const spec=SPECS[hair.id];if(!spec)return null;
 const fittedCurtains = hair.id === 'korean-curtains';
 const [name,...zones]=spec,tokens=zones.map(zone=>zone?zone.split(' '):[]),all=tokens.flat(),has=(...keys)=>keys.some(key=>all.includes(key));
 const rows=ZONES.map((label,i)=>{const parts=tokens[i].map(phrase);return parts.length?{label,ja:parts.map(p=>p[0]).join('、'),en:sentence(parts.map(p=>p[1]).join(', '))}:null;}).filter(Boolean);
 const shaved=has('shave'),fade=has('lowfade','midfade','highfade'),clippers=fade||shaved||has('lowtaper')||all.some(token=>/^(c|tb|b)[\d.]/.test(token)),perm=has('permwave','permcurl','permspiral');
 const longest=i=>Math.max(0,...tokens[i].filter(token=>/^[\d.]+(-[\d.]+)?$/.test(token)).map(token=>Number(token.split('-').pop())));
 const gaps=[['top',longest(1)-NOW.top],['sides',longest(2)-NOW.sides],['nape',longest(4)-NOW.nape]].filter(([,gap])=>gap>=3),growing=gaps.length>0;
 const ng=shaved?[]:[
  !fittedCurtains&&['shorter','写真より短くしないでください','Don’t cut shorter than the photos'],
  !clippers&&['clippers','バリカンは使わないでください（ハサミのみ）','No clippers, scissors only'],
  clippers&&!has('highfade')&&['height','刈り上げを指定より高くしないでください','Don’t take the clippered area higher than specified'],
  has('thinlow','nothin')&&['thin','すきすぎないでください','Don’t over-thin'],
  has('brow','browcover','eye','cheek')&&['fringe','前髪を眉より短くしないでください','Don’t cut the fringe above the eyebrows'],
  has('burnnat','burnlong')&&['burns','もみあげを短くしすぎないでください','Don’t cut the sideburns too short'],
  has('napenat','napelong')&&['nape','襟足を刈り上げないでください','Don’t clipper the nape']
 ].filter(Boolean).map(([id,ja,en])=>({id,ja,en}));
 const asks=shaved?[['頭の形や肌の状態で気になる点があれば、剃る前に教えてください。','If anything about my head shape or skin is a concern, please tell me before shaving.']]:[
  fittedCurtains
   ? ['写真はAIで作った仕上がりのイメージです。全体の形は写真を参考に、前髪と耳まわりは今のメガネに合わせてください。','The AI photos show the overall shape. Please fit the fringe and the hair around my ears to the glasses I’m wearing today.']
   : ['写真は私の顔にAIで髪型を合成したイメージです。長さとシルエットをこの写真に近づけてください。','The photos are AI renderings of this cut on my own face. Please match their length and silhouette.'],
  !fittedCurtains&&['数字は目安です。写真と違う場合は写真を優先してください。','The numbers are guides. Where they disagree with the photos, follow the photos.'],
  ['私の髪質や生えぐせで難しいところがあれば、切る前に教えてください。','If my hair type or growth pattern makes any part difficult, please tell me before cutting.'],
  ['迷ったら長めに残して、短くする前に一度鏡で確認させてください。','When in doubt, leave it longer and let me check in the mirror before going shorter.'],
  growing&&['長さが足りない部分は切らずに残してください（伸ばしている途中です）。','Where my hair isn’t long enough yet, please leave it uncut; I’m growing it out.'],
  perm&&['パーマをかける場合は、料金と時間を先に教えてください。','If a perm is involved, please tell me the price and time first.'],
  ['最後に、今日の長さ（トップ◯cm、サイド◯mmなど）を教えてください。次回のために記録します。','At the end, please tell me today’s lengths (top in cm, sides in mm) so I can note them for next time.']
 ].filter(Boolean);
 const tips=[
  growing&&`Needs more length than you have now: ${gaps.map(([zone,gap])=>`${zone} +${Math.round(gap)} cm`).join(', ')}, roughly ${Math.round(Math.max(...gaps.map(([,gap])=>gap)))} months of growing. The sheet asks them to leave those areas uncut.`,
  perm&&'This look needs a perm. Book カット＋パーマ at a 美容室 (salon) and allow 2–3 hours.',
  has('permopt')&&'Shown with some bend. If your hair dries flat, it needs a loose perm or a daily blow-dry; the sheet raises this with the stylist.',
  fade&&'Fades are barbershop work. A バーバー or 理容室 usually does them better than a 美容室.',
  shaved&&'A razor finish needs a 理容室 (barber). Salons usually only clipper to 0 mm.'
 ].filter(Boolean);
 const greeting = fittedCurtains
  ? ['仕上げに今のメガネをかけて確認したいです。耳の上で髪がつるに乗って膨らむところだけ、軽く整えてください。','At the end, please let me put my glasses on. Lightly trim any hair that bunches over the arms above my ears.']
  : ['本日はこの髪型でお願いします。','This is the cut I’d like today.'];
 return {name,english:hair.name,greeting,rows,ng,asks,tips};
}

export function drawSheetImage(sheet,photos){
 const W=1080,pad=48,inner=W-pad*2,indent=190,ink='#303b32',font=(size,weight=400)=>`${weight} ${size}px 'Hiragino Sans','Hiragino Kaku Gothic ProN','Noto Sans JP','Yu Gothic',Meiryo,sans-serif`;
 const measure=document.createElement('canvas').getContext('2d'),ops=[];let y=pad;
 const wrap=(text,width,face)=>{measure.font=face;const lines=[];let line='';for(const ch of text){if(line&&measure.measureText(line+ch).width>width&&!'、。）」'.includes(ch)){lines.push(line);line=ch;}else line+=ch;}lines.push(line);return lines;};
 const write=(text,x,size,{weight=400,color=ink}={})=>{const face=font(size,weight);for(const line of wrap(text,inner-(x-pad),face)){const base=y+size;ops.push(ctx=>{ctx.font=face;ctx.fillStyle=color;ctx.fillText(line,x,base);});y+=size*1.55;}};
 const rule=()=>{const at=y;ops.push(ctx=>{ctx.fillStyle='#dfe2d6';ctx.fillRect(pad,at,inner,2);});y+=16;};
 write('オーダーシート',pad,24,{weight:600,color:'#7f8576'});write(sheet.name,pad,46,{weight:700});write(sheet.greeting[0],pad,26,{color:'#5d6b52'});y+=14;
 const gap=18,width=(inner-gap*2)/3,height=width*1.25,top=y;
 photos.forEach((photo,i)=>ops.push(ctx=>ctx.drawImage(photo,pad+i*(width+gap),top,width,height)));y+=height+8;
 const captions=y;['正面','横','後ろ'].forEach((label,i)=>ops.push(ctx=>{ctx.font=font(24,600);ctx.fillStyle='#5d6b52';ctx.textAlign='center';ctx.fillText(label,pad+i*(width+gap)+width/2,captions+24);ctx.textAlign='left';}));y+=52;rule();
 for(const row of sheet.rows){const start=y;write(row.ja,pad+indent,28);const base=start+28;ops.push(ctx=>{ctx.font=font(28,700);ctx.fillStyle=ink;ctx.fillText(row.label[0],pad,base);});y+=10;rule();}
 if(sheet.ng.length){y+=10;write('やらないでほしいこと',pad,30,{weight:700,color:'#b4472f'});y+=4;for(const item of sheet.ng)write(`✕ ${item.ja}`,pad,28);y+=12;rule();}
 y+=10;write('お願い',pad,30,{weight:700});y+=4;for(const [ja] of sheet.asks){write(`・${ja}`,pad,26);y+=6;}
 const canvas=document.createElement('canvas');canvas.width=W;canvas.height=Math.ceil(y+pad);canvas.setAttribute('lang','ja');
 const ctx=canvas.getContext('2d');ctx.fillStyle='#fff';ctx.fillRect(0,0,W,canvas.height);ctx.textBaseline='alphabetic';for(const op of ops)op(ctx);
 return canvas;
}
