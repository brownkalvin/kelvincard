// The road scenery for each shop theme. drawRoadMap() in index.html paints it.
// ground: [main, patches, specks]. road: [stripe, stripe, edge]. lane: more stripes than two. night: colours for dark mode (without it, dark mode darkens the day ones).
// art: sprites as rows of letters, each letter a colour from ROAD_COLOURS or ROAD_MORE. "check" paints a chessboard.
const ROAD_MORE = { n:"#f2d3b0", N:"#dca183", t:"#d97757", T:"#a94f2c", m:"#4a2a1c", d:"#3a3733", e:"#efdfb2", E:"#c9ad72", j:"#3f6fb5", J:"#2b4a8a", q:"#f2541b" };
const PINE = "....g....|...ggg...|..gggGg..|...gGg...|..gggGg..|.ggggGGg.|...gGg...|.ggggGGg.|ggggGGGGg|....b....", BUSH = "..lgg..|.lggggG|ggggGGG", CLOUD = "..www...|.wwwwww.|wwwwwwww|.WWWWWW.", HEART = ".pp.pp.|pwppppP|ppppppP|.ppppP.|..ppP..|...P...", STAR = "...y...|..yyy..|yyyyyyy|.yyyyo.|.yyoyo.|.y...o.";
const THEME_ROADS = {
  blocks:{ ground:["#7cb850","#6fa846","#8dc95f"], road:["#b98a5e","#a67a50","#5f4227"], night:{ ground:["#46413c","#3b3733","#57514b"], road:["#8a8078","#776e67","#1b1816"] }, art:[
    "gggggggg|gGggggGg|gggGgggg|gggggggg|..gbBg..|...bB...|...bB...", "ssssssss|scsssSss|ssssscss|sSscssss|ssssssSs|scssscss|SSSSSSSS", "ssssssss|sysssSss|ssssysss|sSssssys|ssyssssS|sssssyss|SSSSSSSS", ".r.|ryr|.r.|.g.|.gg", "g..g.|.g.gg|.ggg."] },
  nether:{ ground:["#d98a70","#cc7b62","#e59c82"], road:["#f6eae0","#e6d5c7","#6b2318"], night:{ ground:["#4a1418","#3d0f13","#5e1d1f"], road:["#9c4634","#833826","#1a0406"] }, art:[
    ".qqqqqqq..|qqoyyyoqq.|qoyyoyyoqq|qqoyyyyoq.|.qqqoooqq.|...qqqq...", "..rrrr..|.rrwrrr.|rrrrrrwr|rwrrrrrr|...nn...|...nn...|...nN...", "...q....|..qq..q.|..qoq.qq|.qoooqoq|.qoyyooq|qoyyyyoq|.oyyyyo.", "...w...|..wwW..|w.wwW..|wWwwWw.|wWwwWwW"] },
  end:{ ground:["#e9e5b8","#dcd7a2","#f4f1cf"], road:["#b79ad6","#a184c4","#4a2a6b"], night:{ ground:["#241a3a","#1c142f","#3d2f5c"], road:["#ded89e","#c8c186","#08040f"] }, art:[
    "vv...vv.|vv.v.vv.|.v.vv.v.|.vvv.vv.|..vv.v..|...vvv..|...vv...|...vv...", "..p..|.pwp.|pwppP|ppppP|.ppP.|..P..|.SSS.", "kVVVVk|kVkkVk|kkkkkk|kVkkVk|kkkVkk|kVkkkk|kkkkVk|kkkkkk", ".ccc.|cCCCc|cCkCc|cCCCc|.ccc."] },
  arcade:{ ground:["#e8cbfb","#ddb9f6","#f6e4ff"], road:["#5fd3ea","#ff8fc6","#5a1a8a"], night:{ ground:["#170a33","#1f0f42","#4a2a8a"], road:["#4be8ff","#d14be8","#05020f"] }, art:[
    "..p.....p..|...p...p...|..ppppppp..|.pp.ppp.pp.|ppppppppppp|p.ppppppp.p|p.p.....p.p|...pp.pp...", "..cccc..|.cccccc.|cwwccwwc|cwkccwkc|cccccccc|cccccccc|c.cc.cc.", ".yyyy.|yyooyy|yoyyoy|yoyyoy|yyooyy|.yyyy.", "..r..|.rrr.|..k..|..k..|vvvvv|vyvcv|VVVVV"] },
  balloons:{ ground:["#c6de84","#b3cf70","#d8eb9d"], road:["#fff0c4","#f3d891","#8a5a36"], art:[
    "..rrwwrr..|.rrrwwrrr.|rrrrwwrrrr|rrrrwwrrrr|rrrrwwrrrr|.rrrwwrrr.|..rrwwrr..|...k..k...|...bbbb...|...bBBb...", "..ccyycc..|.cccyyccc.|ccccyycccc|yyyyyyyyyy|ccccyycccc|.cccyyccc.|..ccyycc..|...k..k...|...bbbb...|...bBBb...", "...ggg...|..glggg..|.gggggGg.|.ggggGGg.|...bB....|...bB....", ".yyyy.|yoyyoy|yoyyoy|.oooo."] },
  summit:{ ground:["#f3ced4","#eabcc7","#fbe4e4"], road:["#fff5e6","#f7dcc4","#8a2648"], art:[
    ".....w......|....www.....|...wwwWw....|..wwvwWWw...|..vvvvVWVw..|.vvvvvVVVV..|vvvvvvVVVVV.|vvvvvvVVVVVV", CLOUD, PINE, "rrr.|rrrr|rrr.|b...|b...|b...|sSS."] },
  winter:{ ...{ ground:["#e6f3ff","#d3e7f9","#ffffff"], road:["#b9d3ec","#9dbedd","#4d6f99"] }, art:[
    "....w....|...wgw...|..wggGw..|...gGG...|..wggGw..|.wgggGGw.|..ggGGG..|.wgggGGw.|wggggGGGw|....bB...", "...kkk...|..kkkkk..|..wwwww..|..wkwkw..|..wwoww..|.rrrrrrr.|.wwwwwww.|wwwwkwwwW|wwwwwwwWW|.wwwkwWW.", "..w..|w.c.w|.ccc.|w.c.w|..w..", "..wwwwww..|.wwwwwwww.|wwwwwwwwww|.bnnbbnnb.|.bybbbbyb.|.bbbmmbbb.|.bbbmmbbb."] },
  boba:{ ground:["#f8dfc5","#f0d1b2","#fdeedd"], road:["#a8703f","#966034","#4a2a1c"], night:{ ground:["#432a21","#38221a","#5e3d30"], road:["#d9a878","#c7946a","#170b07"], colours:{ m:"#8d5c3e" } }, art:[
    "....rr...|....r....|.wwwwwww.|wwwwwwwww|.nnnnnnn.|.nNnnnNn.|.nnnnnnn.|.nmnmnmn.|..mnmnm..|..nmnmn..", "....cc...|....c....|.wwwwwww.|wwwwwwwww|.ppppppp.|.pwpppPp.|.ppppppp.|.pmpmpmp.|..mpmpm..|..pmpmp..", ".mmm.|mwmmm|mmmmm|mmmmm|.mmm.", "..gg..|.gggg.|rrrrrr|ryrryr|rrryrr|.rrrr.|..rr.."] },
  falls:{ ground:["#8ad2a0","#79c491","#a5e2b7"], road:["#dcd7ca","#c7c1b2","#4b5a5a"], art:[
    "gssssssssg|sssscwcsss|SsscwwcssS|SSscwwcsSS|.SScwwcSS.|...cwwc...|..ccwwcc..|.cwccccwc.|..cccccc..", "...p...|.pwpwp.|..pyp..|ggggggg|.gggggG", "..ss...|.glgsS.|glssSSS|sssSSSS", "g.....g|gg.g.gg|.ggggg.|..gGg..|...G...", PINE] },
  beach:{ ground:["#ffe7ae","#fbdc99","#fff2cb"], road:["#c98d55","#b47743","#6a4128"], art:[
    ".gg..gg..|gGgggGgg.|G.ggGg.Gg|.gGbBgG..|gG.bB.Gg.|G..bb..G.|...bB....|...bb....|....bB...|....bb...", "...r...|...r...|rrrorrr|.rrorr.|..rrr..|.rr.rr.|.r...r.", "..rrwwrr..|.rrwwwwrr.|rrrwwwwrrr|....bb....|....bb....|....bb....", ".pp.|pwPp|pPwP|.PP."] },
  city:{ ground:["#c5d0da","#b8c4d0","#d8e1e8"], road:["#626a7c","#6f778a","#f3f6f9"], night:{ ground:["#232a54","#1d2347","#3a4478"], road:["#10142c","#191e3d","#ffcf70"] }, art:[
    "...ss...|..ssss..|ssssssss|sysscsSS|ssssssSS|scssysSS|ssssssSS|sysscsSS|ssssssSS|scssysSS|ssssssSS", "NNNNNNN|NyNcNyN|NNNNNNN|NcNyNcN|NNNNNNN|NyNcNyN|NNNNNNN|TTTmTTT", "jjjjjj|jyjycJ|jjjjjJ|jcjyjJ|jjjjjJ|jyjcyJ|jjjjjJ", "..yyyy...|.ycckcy..|yyyyyyyyy|yywwyywwy|.kk...kk.", "..ggg..|.glggG.|gggggGG|.ggGGG.|...b...|...b..."] },
  bunnies:{ ground:["#9dbbe8","#8fafdf","#b3ccf0"], road:["#ffe3f0","#ffcbe1","#2b4a9b"], night:{ ground:["#1f2a5e","#192250","#3a478c"], road:["#ffacd4","#f08fc0","#0a0f2a"] }, art:[
    ".ww..ww.|.wp..pw.|.wp..pw.|.wwwwww.|wwkwwkww|wwwppwww|.wwwwww.|wwwwwwww|wwwwwwwW|.ww..ww.", "..wwww..|.wccppw.|wcccpppw|wvvkkyyw|wvvkkyyw|wvvvyyyw|.wvvyyw.|..wwww..", "ppppp|pcccp|pcccp|ppppp|PPPPP|pwpwp|pwpwp|ppppp", HEART] },
  spires:{ ground:["#a9cb8a","#9bbf7c","#bedaa0"], road:["#f0e2ba","#e2d09f","#86693c"], night:{ ground:["#22304a","#1b273f","#38496b"], road:["#c9ad72","#b5985e","#0b0e20"] }, art:[
    "....e....|....e....|....E....|...eEe...|...eEe...|..eeEEe..|..ekEke..|..eeEEe..|e.ekEke.E|eeeeEEEEE|ekeeEEEkE|eeeeEEEEE", "....e....|...eeE...|..eeeEE..|.eeeeeEE.|eeeeeeEEE|.ekekEkE.|.ekekEkE.|eeeeeeEEE", "........b.|.......b..|...r..b...|...k.b....|bbbbbbbbbb|.BBBBBBBB.", "...ggg...|..glggg..|.gggggGg.|.ggggGGg.|...bB....|...bB...."] },
  chess:{ check:1, ground:["#a3cb88","#dfe9c4","#dfe9c4"], road:["#fdf3dc","#ead6ac","#4a3820"], night:{ ground:["#24443d","#1a322d","#1a322d"], road:["#f0c95f","#d9b04a","#081210"] }, art:[
    "..www..|.wwwWW.|.wwwWW.|..wWW..|..wWW..|.wwwWW.|wwwwWWW|kkkkkkk", "kk.kk.kk|kkkkkkkk|.kkkkkk.|..kkSk..|..kkSk..|..kkSk..|.kkkkSk.|kkkkkkkk|kkkkkkkk", "...y...|..yyy..|...y...|.wwwWW.|wwwwWWW|.wwwWW.|..wWW..|.wwwWW.|wwwwWWW|kkkkkkk", "...kk...|..kkkk..|.kkwkkk.|kkkkkkk.|kk.kkkkk|..kkkkkk|.kkkkkk.|.kkkkkk.|kkkkkkkk"] },
  claude:{ ground:["#f5ebda","#ecdfc9","#fdf8ee"], road:["#e08a6a","#d97757","#3a3733"], night:{ ground:["#2a2723","#23201d","#453f38"], road:["#d97757","#c4623f","#0f0e0c"] }, art:[
    ".tttttttt.|.tttttttt.|.ttkttktt.|.ttkttktt.|tttttttttt|.tttttttt.|.tttttttt.|..t.tt.t..", "SSSSSSSSSS|SrdydldddS|SSSSSSSSSS|SdwddddddS|SddwdllldS|SdwddddddS|SddddyyydS|SSSSSSSSSS", ".g....g.|..g..g..|..gggg..|.gkggkg.|gggggggg|.gGGGGg.|g.g..g.g", "..tt|.t..|.t..|t...|.t..|.t..|..tt", "tt..|..t.|..t.|...t|..t.|..t.|tt.."] },
  rainbow:{ ground:["#f4edff","#e8dcfd","#ffffff"], road:["#ff8f8f","#ffc46b","#5856d6"], lane:["#ff8f8f","#ffc46b","#fff08a","#9ce69a","#8fd0ff","#c9a2ff"], art:[
    "...rrrrrr...|..roooooor..|.royyyyyyor.|royyggggyyor|roygccccgyor|roygc..cgyor|wwww....wwww|wwwww..wwwww", CLOUD, STAR, HEART] }
};
// The plain colour themes: soft hills in the theme's own colour.
function colourRoad(theme, dark){
  const c = dark ? theme.dark.accent : theme.light.accent, hex = a=>"#"+a.map(v=>v.toString(16).padStart(2, "0")).join(""), mix = (to, k)=>hex(roadMix(c, to, k));
  return { ground:[mix("#ffffff", .68), mix("#ffffff", .6), mix("#ffffff", .82)], road:["#ffffff", mix("#ffffff", .86), mix("#000000", .45)], night:{ ground:[mix("#0a0c14", .8), mix("#0a0c14", .85), mix("#0a0c14", .62)], road:[mix("#ffffff", .35), mix("#ffffff", .2), "#05060a"] },
    colours:{ a:c, A:mix("#000000", .25), i:mix("#ffffff", .35) }, art:["...aaa...|..iiaaa..|.iiaaaAa.|iaaaaaAAa|aaaaaAAAa|.aaAAAAa.|...bB....|...bB....", ".a.|aya|.a.|.g.|.gg", "..iaa..|.iaaaaA|aaaaAAA", STAR] };
}
// The scenery for the theme that's showing. Classic has none of its own, so its roads go through the six worlds in ROAD_WORLDS.
function themeRoad(dark){
  const world = document.documentElement.dataset.world, t = activeTheme(), r = world ? THEME_ROADS[world] : t.style || t.id==="classic" ? null : colourRoad(t, dark);
  return r && dark && r.night ? { ...r, ...r.night, own:1 } : r;
}
