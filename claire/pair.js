// 소리 구별하기: 한국말에는 없어서 같은 소리로 들리는 영어 소리를 여러 목소리로 듣고 고른다.
// 첫 줄: 소리 이름 | 앞소리 내는 법 | 뒷소리 내는 법.   낱말: 단어(같은 소리의 다른 철자) 뜻 / 단어 뜻
(function (window) {
  const T = `
L과 R|L은 혀끝을 윗니 뒤에 꾹 붙여요|R은 입술을 동그랗게 모으고 혀끝을 아무 데도 안 대요
light 빛/right(write) 오른쪽, long 긴/wrong 틀린, glass 유리/grass 잔디, lock 자물쇠/rock 바위, play 놀다/pray(prey) 기도하다, cloud 구름/crowd 사람들 무리, fly 날다/fry 튀기다, lane 차선/rain(reign) 비, late 늦은/rate 요금, load 짐/road(rode) 길, alive 살아 있는/arrive 도착하다, collect 모으다/correct 맞는
P와 F|P는 두 입술을 붙였다가 터뜨려요|F는 윗니를 아랫입술에 대고 바람을 내요
pan 프라이팬/fan 선풍기, pull 당기다/full 가득 찬, peel 껍질을 벗기다/feel 느끼다, pine 소나무/fine 괜찮은, past(passed) 지난/fast 빠른, pork 돼지고기/fork 포크, pour(poor) 붓다/four(for) 넷, leap 뛰다/leaf 나뭇잎, pool 수영장/fool 바보, pace 걸음 빠르기/face 얼굴, pair(pear) 한 쌍/fair(fare) 공평한
길고 짧은 ‘이’|긴 소리는 입꼬리를 옆으로 당기고 길게 내요|짧은 소리는 힘을 빼고 ‘이’와 ‘에’ 사이로 툭 내요
sheep 양/ship 배, seat 자리/sit 앉다, eat 먹다/it 그것, feel 느끼다/fill(phil) 채우다, sleep 자다/slip 미끄러지다, heat 열/hit 치다, cheap 싼/chip 감자칩, green 초록/grin 씩 웃다, reach 닿다/rich 부유한, steal(steel) 훔치다/still 아직도
두 가지 ‘애’|bed의 소리는 입을 조금만 벌리고 짧게 내요|bad의 소리는 턱을 내리고 입을 크게 벌려요
pen 펜/pan 프라이팬, bed 침대/bad 나쁜, men 남자들/man 남자, said 말했다/sad 슬픈, guess 짐작하다/gas 가스, bet 내기하다/bat 방망이, left 왼쪽/laughed 웃었다, better 더 나은/batter 묽은 반죽, set 놓다/sat 앉았다
B와 V|B는 두 입술을 붙였다가 떼요|V는 윗니를 아랫입술에 대고 떨리게 내요
berry(bury) 산딸기/very(vary) 아주, boat 배/vote 투표하다, best 가장 좋은/vest 조끼, ban 금지하다/van 승합차, bet 내기하다/vet 수의사, bent 구부러진/vent 환기구, curb 길가 턱/curve 굽은 길, marble 구슬/marvel 놀라다
S와 TH|S는 혀를 이 뒤에 두고 바람을 내요|TH는 혀끝을 이 사이에 살짝 내밀고 바람을 내요
sink(sync) 싱크대/think 생각하다, sing 노래하다/thing 물건, sick 아픈/thick 두꺼운, mouse 쥐/mouth 입, pass 지나가다/path 오솔길, worse 더 나쁜/worth 가치 있는, some(sum) 조금/thumb 엄지손가락, sank 가라앉았다/thank 고마워하다, force 힘/fourth(forth) 네 번째
‘어’와 ‘아’|cup의 소리는 입을 조금만 벌리고 짧게 내요|cop의 소리는 하품하듯 입을 크게 벌려 ‘아’에 가깝게 내요
cup 컵/cop 경찰, luck 행운/lock 자물쇠, nut 견과/not(knot) 아니다, hut 오두막/hot 뜨거운, duck 오리/dock 부두, stuck 꼼짝 못 하는/stock 재고, color 색/collar(caller) 옷깃, rub 문지르다/rob 빼앗다
S와 Z|S는 목을 울리지 않고 바람만 내요|Z는 목을 울려요. 끝에 오면 앞소리가 조금 더 길게 들려요
ice 얼음/eyes 눈, price 값/prize 상, rice 쌀/rise 오르다, race 경주/raise(rays) 들어 올리다, place 장소/plays 논다, loose 헐렁한/lose 잃다, bus 버스/buzz 윙윙거리다, sue 고소하다/zoo 동물원
두 가지 ‘오’|boat의 소리는 ‘오’에서 ‘우’로 입술을 오므려요|bought의 소리는 입을 ‘아’에 가깝게 벌린 채 그대로 두어요
boat 배/bought 샀다, low 낮은/law 법, cold 추운/called 전화했다, hole(whole) 구멍/hall(haul) 복도, coat 외투/caught(cot) 잡았다, woke 잠에서 깼다/walk(wok) 걷다, loan(lone) 대출/lawn 잔디밭, bowl 그릇/ball(bawl) 공, so(sew) 그래서/saw 봤다
S와 SH|S는 혀끝을 윗니 뒤에 가까이 두고 ‘스’처럼 바람을 내요|SH는 조용히 하라고 ‘쉿’ 할 때처럼 입술을 내밀어요
see(sea) 보다/she 그녀, so(sew) 그래서/show 보여 주다, sign 표지판/shine 빛나다, same 같은/shame 아쉬움, sell(cell) 팔다/shell 조개껍데기, sip 홀짝이다/ship 배, sort 종류/short 짧은, save 아끼다/shave 면도하다
D와 TH|D는 혀끝을 윗니 뒤에 붙였다가 떼요|TH는 혀끝을 이 사이에 살짝 내밀고 떨리게 내요
day 하루/they 그들, den 짐승 굴/then(than) 그때, dare 감히 하다/there(their) 거기, doze 졸다/those 저것들, dough(doe) 반죽/though 그래도, letter 편지/leather 가죽, ladder(latter) 사다리/lather 비누 거품
`;
  const one = s => { const m = s.trim().match(/^([a-z]+)(?:\(([a-z]+)\))? (.+)$/); return { w: m[1], same: [m[1], m[2]].filter(Boolean), ko: m[3] }; };
  const L = T.trim().split('\n'), P = []; for (let i = 0; i < L.length; i += 2) { const [n, a, b] = L[i].split('|'); P.push({ id: P.length, n, tip: [a, b], p: L[i + 1].split(', ').map(x => x.split('/').map(one)) }); }
  window.PAIRS = P;
})(typeof window !== 'undefined' ? window : globalThis);
