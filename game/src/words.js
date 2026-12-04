// words.js — Word Morph: the embedded word list, validation and morph paths.
// One clear job: words only. No DOM, no scoring, no rendering.
// Every word is a common 5-letter English word. No network, no fetch.
(function (root) {
  'use strict';
  var WORDS = [
    // light / night family
    'light','night','right','sight','tight','fight','might','eight','weight'.slice(0,5),
    // house / horse family
    'house','mouse','horse','louse','rouse','hound','sound','round','found','bound','wound',
    // stone / store family
    'stone','store','shore','share','sharp','shark','park','part','port','sort','short','shirt',
    'sport','spore','spare','stare','start','smart','smell','spell','shell','shall','shade',
    // plant / plane family
    'plant','plane','place','peace','peach','pearl','learn','least','beast','feast','toast',
    'coast','roast','boast','boost','booth','tooth','month','mouth','south','youth','touch',
    // brain / train family
    'brain','train','trail','grain','grand','grant','giant','paint','point','joint','coins',
    // water / later family
    'water','later','laser','paper','caper','cared','dared','bared','bare','cares'.slice(0,5),
    'carry','marry','harry','berry','merry','ferry','very','every','entry','enemy','energy',
    // green / greet family
    'green','greet','great','grain','grape','graph','grasp','grass','glass','class','clash',
    'flash','crash','trash','brush','crush','blush','flush','plush','plus','plum','slum',
    // smile / while family
    'smile','while','white','whine','wine','wide','wild','mild','mile','pile','file','fine',
    'fire','firm','first','fish','dish','wish','wise','rise','rose','nose','lose','lost',
    'cost','most','post','host','ghost','glost'.replace('glost','ghost'),
    // heart / earth family
    'heart','earth','heard','beard','board','boast','broad','bread','break','bleak','speak',
    'sneak','steak','steal','steam','stream','dream','cream','creak','scream','team','teach',
    // chair / chain family
    'chair','chain','charm','chart','chase','cheese','choose','chance','change','charge','large',
    // book / look family
    'book','look','cook','took','tool','fool','cool','pool','wool','wood','good','food','mood',
    'moon','soon','noon','room','boom','root','boot','foot','soot','coot',
    // king / ring family
    'king','ring','sing','song','long','wrong','strong','string','sting','thing','think','thank',
    // hand / land family
    'hand','land','sand','band','bend','send','lend','tend','tent','rent','went','cent','sent',
    // cold / gold family
    'cold','gold','hold','fold','sold','told','bold','mold','wold'.replace('wold','world'),
    'world','word','work','worm','warm','farm','harm','army','party','early','earth',
    // jump / pump family
    'jump','pump','bump','dump','lump','ramp','camp','lamp','damp','stamp','stand','stank',
    // quick / brick family
    'quick','brick','trick','click','stick','thick','pick','kick','sick','tick','lick','wick',
    // happy / apple family
    'happy','apple','apply','ample','angle','ankle','uncle','single','tingle','tangle','mangle',
    // river / liver family
    'river','liver','diver','driver','rider','rider','rover','cover','lover','mover','power',
    'tower','lower','flower','shower','cower','bower','mower',
    // other common, highly connected words
    'about','above','abuse','actor','acute','admit','adopt','adult','after','again','agent',
    'agree','ahead','alarm','album','alert','alike','alive','allow','alone','along','aloud',
    'alpha','altar','alter','amend','among','angel','anger','angle','angry','animal','ankle',
    'answer','apart','apple','apply','arena','argue','arise','armor','arose','array','arrow',
    'aside','asset','atlas','audio','audit','avoid','awake','award','aware','awful','bacon',
    'badge','baker','balmy','banjo','bank','barge','barn','base','basic','basin','basis',
    'basket','batch','bath','battle','beach','beak','beam','bean','bear','beard','beast',
    'beat','beauty','beef','beer','before','began','begin','begun','being','belly','belt',
    'bench','bend','berry','beside','best','beta','bible','bid','big','bill','bind','bird',
    'birth','bit','bite','black','blade','blame','blank','blast','blaze','bleed','blend',
    'bless','blind','blink','block','blood','bloom','blow','blue','bluff','blunt','board',
    'boat','body','boil','bold','bolt','bomb','bond','bone','bonus','book','boost','boot',
    'border','bore','born','boss','both','bottle','bottom','bought','bounce','bound','bow',
    'bowl','box','boy','brain','branch','brand','brave','bread','break','breath','breeze',
    'brick','bride','bridge','brief','bright','bring','broad','broke','brook','broom','brother',
    'brown','brush','bubble','bucket','budget','bug','build','bulk','bullet','bunch','burn',
    'burst','bury','bus','bush','business','busy','but','butter','button','buy','buyer','buzz',
    'cabin','cable','cake','calm','camera','camp','can','cancel','cancer','candle','candy',
    'canvas','cap','capital','captain','car','carbon','card','care','career','carpet','carry',
    'cart','case','cash','cast','castle','cat','catch','cattle','cause','cease','ceiling',
    'cell','cent','center','century','certain','chain','chair','chalk','chance','change','chaos',
    'chapter','charge','charm','chart','chase','cheap','check','cheese','chef','chest','chicken',
    'chief','child','chip','chocolate','choice','choose','chop','church','circle','citizen','city',
    'civil','claim','class','clean','clear','clerk','clever','click','client','cliff','climate',
    'climb','clock','close','cloth','cloud','club','coach','coal','coast','coat','code','coffee',
    'coin','cold','collar','collect','college','colony','color','column','come','comfort','comic',
    'command','comment','common','company','compare','compete','complete','complex','compose',
    'computer','concept','concern','concert','condition','conduct','confirm','conflict','connect',
    'consider','consist','constant','construct','contact','contain','content','contest','context',
    'control','convert','cook','cool','copper','copy','core','corn','corner','correct','cost',
    'cotton','couch','could','count','county','couple','course','court','cousin','cover','crack',
    'craft','crash','crazy','cream','create','credit','crew','crime','crisis','crisp','criteria',
    'critic','crop','cross','crowd','crown','crucial','cruel','crush','cry','culture','cup',
    'cure','curious','current','curtain','curve','custom','cut','cycle','dad','daily','damage',
    'dance','danger','dare','dark','data','date','daughter','dawn','day','dead','deal','dear',
    'death','debate','debt','decade','decide','decision','deck','declare','decline','deep',
    'deer','defeat','defend','define','degree','delay','deliver','demand','democracy','demo',
    'den','denial','dense','dent','deny','depend','deposit','depth','deputy','derive','describe',
    'desert','design','desire','desk','despite','detail','detect','develop','device','devil',
    'diagram','dialog','diamond','diary','die','diet','differ','difficult','dig','digital',
    'dim','dinner','direct','dirt','dirty','discover','discuss','disease','dish','dismiss',
    'display','distance','distinct','distinguish','district','dive','divide','doctor','document',
    'dog','dollar','domain','door','dose','dot','double','doubt','down','dozen','draft','drag',
    'drama','draw','dream','dress','drift','drink','drive','driver','drop','drum','dry','duck',
    'due','dull','dump','dust','duty','each','eager','ear','early','earn','earth','ease','east',
    'easy','eat','echo','edge','edit','educate','effect','effort','egg','eight','either','elbow',
    'elder','elect','elegant','element','elephant','elite','else','email','embark','embrace',
    'emerge','emotion','employ','empty','enable','end','enemy','energy','engage','engine',
    'english','enjoy','enough','ensure','enter','entire','entry','envelope','envy','episode',
    'equal','equip','era','error','escape','essay','essential','establish','estate','estimate',
    'ethics','even','evening','event','every','evidence','evil','exact','exam','examine','example',
    'exceed','except','exchange','excite','excuse','exercise','exhaust','exhibit','exist','exit',
    'expand','expect','expense','expert','explain','explode','export','expose','express','extend',
    'extra','extreme','eye','fabric','face','fact','factor','fade','fail','fair','faith','fall',
    'false','fame','family','famous','fan','fancy','far','farm','fashion','fast','fat','fate',
    'father','fault','favor','fear','feather','feature','federal','fee','feed','feel','fellow',
    'female','fence','festival','fetch','fever','few','fiction','field','fierce','fifteen','fifth',
    'fifty','fight','figure','file','fill','film','final','finance','find','fine','finger',
    'finish','fire','firm','first','fish','fit','fix','flag','flame','flash','flat','flavor',
    'flee','fleet','flesh','flight','float','flood','floor','flour','flow','flower','fluent',
    'fluid','fly','focus','fog','fold','folk','follow','fond','food','fool','foot','for','force',
    'foreign','forest','forget','fork','form','formal','former','forth','fortune','forward',
    'found','frame','free','freedom','freeze','frequent','fresh','friend','frog','from','front',
    'frost','fruit','fuel','full','fun','fund','funny','fur','furniture','further','future'
  ];
  // Deduplicate, keep only 5-letter lowercase words.
  var seen = {};
  var list = [];
  for (var i = 0; i < WORDS.length; i++) {
    var w = String(WORDS[i]).toLowerCase();
    if (w.length === 5 && /^[a-z]{5}$/.test(w) && !seen[w]) { seen[w] = true; list.push(w); }
  }
  list.sort();

  function isWord(w) {
    return typeof w === 'string' && w.length === 5 && seen[w.toLowerCase()] === true;
  }
  function differsByOne(a, b) {
    if (!a || !b || a.length !== 5 || b.length !== 5) return false;
    var d = 0;
    for (var i = 0; i < 5; i++) if (a[i] !== b[i]) d++;
    return d === 1;
  }
  function differsBy(a, b) {
    var d = 0;
    for (var i = 0; i < 5; i++) if (a[i] !== b[i]) d++;
    return d;
  }
  // BFS shortest path between two words (one-letter steps, valid words only).
  function shortestPath(start, target) {
    start = start.toLowerCase(); target = target.toLowerCase();
    if (!isWord(start) || !isWord(target)) return null;
    if (start === target) return [start];
    var prev = {}; prev[start] = null;
    var queue = [start];
    while (queue.length) {
      var cur = queue.shift();
      // neighbours: change one letter at a time
      for (var pos = 0; pos < 5; pos++) {
        for (var c = 97; c <= 122; c++) {
          var ch = String.fromCharCode(c);
          if (ch === cur[pos]) continue;
          var next = cur.slice(0, pos) + ch + cur.slice(pos + 1);
          if (seen[next] && !(next in prev)) {
            prev[next] = cur;
            if (next === target) {
              var path = [next]; var p = cur;
              while (p) { path.unshift(p); p = prev[p]; }
              return path;
            }
            queue.push(next);
          }
        }
      }
    }
    return null;
  }
  // Pick a start/target pair whose shortest path is exactly `distance`.
  function pickPair(distance, random) {
    random = random || Math.random;
    for (var attempt = 0; attempt < 400; attempt++) {
      var start = list[Math.floor(random() * list.length)];
      // BFS out to `distance` and collect candidates at that distance
      var dist = {}; dist[start] = 0;
      var queue = [start];
      var candidates = [];
      while (queue.length) {
        var cur = queue.shift();
        if (dist[cur] === distance) { candidates.push(cur); continue; }
        if (dist[cur] > distance) continue;
        for (var pos = 0; pos < 5; pos++) {
          for (var c = 97; c <= 122; c++) {
            var ch = String.fromCharCode(c);
            if (ch === cur[pos]) continue;
            var next = cur.slice(0, pos) + ch + cur.slice(pos + 1);
            if (seen[next] && !(next in dist)) { dist[next] = dist[cur] + 1; queue.push(next); }
          }
        }
      }
      if (candidates.length) {
        var target = candidates[Math.floor(random() * candidates.length)];
        return { start: start, target: target, optimal: distance };
      }
    }
    return null;
  }

  root.WordMorphWords = {
    WORDS: list, isWord: isWord, differsByOne: differsByOne,
    differsBy: differsBy, shortestPath: shortestPath, pickPair: pickPair
  };
})(typeof window !== 'undefined' ? window : globalThis);
