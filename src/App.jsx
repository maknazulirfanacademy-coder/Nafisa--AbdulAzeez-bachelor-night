import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createClient } from '@supabase/supabase-js';
import {
  ArrowRight, Award, BookOpen, Check, ChevronRight, Copy, Crown, Gamepad2,
  Heart, Home, Info, MessageCircle, PartyPopper, Play, QrCode, RefreshCw,
  ShieldCheck, Sparkles, Trophy, Users, Wifi, WifiOff, X, Zap
} from 'lucide-react';

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL;
const SUPABASE_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY;
const supabase = SUPABASE_URL && SUPABASE_KEY ? createClient(SUPABASE_URL, SUPABASE_KEY) : null;

const ROUNDS = [
  { id:'groom', title:"The Groom's Secret File", subtitle:'How well do you know AbdulAzeez?', icon:'😂', duration:5, color:'rose' },
  { id:'speed', title:'Fastest Finger', subtitle:'Quick thinking wins the round.', icon:'⚡', duration:5, color:'gold' },
  { id:'values', title:'Islamic Values Challenge', subtitle:'Faith, character and good companionship.', icon:'☪️', duration:5, color:'green' },
  { id:'couple', title:'Nafisa or AbdulAzeez?', subtitle:'Make your best playful prediction.', icon:'❤️', duration:4, color:'pink' },
  { id:'brotherhood', title:'Brotherhood Challenge', subtitle:'Funny, kind and memorable moments.', icon:'🤝', duration:5, color:'blue' },
  { id:'blessing', title:'Final Blessing', subtitle:'Send the couple into married life with love.', icon:'🤲', duration:4, color:'violet' }
];

const QUESTIONS = {
  groom: [
    { q:"Which quality makes a friendship with AbdulAzeez valuable?", a:["Loyalty and kindness","Keeping score of favours","Always winning arguments","Never listening"], correct:0, why:"Good friends support one another with loyalty and kindness." },
    { q:"What is the best way to settle a harmless disagreement between friends?", a:["Listen and speak respectfully","Make it a competition","Ignore each other forever","Bring an audience"], correct:0, why:"Respectful communication helps preserve brotherhood." },
    { q:"Which would make the best groom's entrance soundtrack?", a:["A joyful nasheed","A dramatic alarm","A washing machine","Silence forever"], correct:0, why:"A little celebration is part of the fun!" },
    { q:"What is a great wedding gift that costs nothing?", a:["Sincere dua","A rumour","A late arrival","A long complaint"], correct:0, why:"Sincere prayers and goodwill are meaningful gifts." },
    { q:"A good friend should encourage the groom to…", a:["Be patient, caring and responsible","Win every disagreement","Forget his friends","Avoid communication"], correct:0, why:"Marriage and friendship both need care and responsibility." }
  ],
  speed: [
    { q:"Unscramble this wedding word: R A M R I A G E", a:["Marriage","Margarine","Mirage","Manager"], correct:0, why:"MARRIAGE — the reason we're celebrating!" },
    { q:"What does the emoji combination 💍❤️🤲 suggest?", a:["A prayerful wedding celebration","A football match","A cooking lesson","A road trip"], correct:0, why:"A ring, love and dua: a beautiful wedding wish." },
    { q:"Which word means trust or responsibility?", a:["Amanah","Sabr","Shukr","Salam"], correct:0, why:"Amanah refers to trust and responsibility." },
    { q:"What is the opposite of patience?", a:["Impatience","Gratitude","Kindness","Trust"], correct:0, why:"Sabr means patience." },
    { q:"Finish the phrase: Two heads are better than…", a:["One","Ten","None","A hat"], correct:0, why:"Teamwork makes the dream work." }
  ],
  values: [
    { q:"What does Sabr mean?", a:["Patience","Pride","Wealth","Speed"], correct:0, why:"Sabr means patience and perseverance." },
    { q:"What does Amanah teach us?", a:["Trustworthiness and responsibility","Showing off","Avoiding duties","Breaking promises"], correct:0, why:"Amanah is about being trustworthy and fulfilling responsibilities." },
    { q:"Which is a strong foundation for a healthy marriage?", a:["Mercy, respect and communication","Keeping secrets to hurt each other","Winning every argument","Comparing constantly"], correct:0, why:"Mercy, respect and good communication help a marriage flourish." },
    { q:"When a friend makes a mistake, what is the kind response?", a:["Advise gently and privately","Humiliate them publicly","Spread the story","Refuse to forgive"], correct:0, why:"Gentle, private advice protects dignity." },
    { q:"Which is a beautiful thing to ask for a newly married couple?", a:["Blessing, mercy and harmony","Endless arguments","Jealousy","Hardship"], correct:0, why:"May Allah bless their union and place mercy between them." }
  ],
  couple: [
    { q:"Who is more likely to remember an important date?", a:["Nafisa","AbdulAzeez","Both of them","Their calendar app"], correct:null, why:"The host can reveal the couple's real answer!" },
    { q:"Who is more likely to make the other laugh after a long day?", a:["Nafisa","AbdulAzeez","Both of them","The best friend"], correct:null, why:"A home filled with laughter is a lovely home." },
    { q:"Who is more likely to suggest a spontaneous treat?", a:["Nafisa","AbdulAzeez","Both of them","Neither — save it for later"], correct:null, why:"A playful prediction — let the couple decide!" },
    { q:"Who is most likely to say 'let's talk about it' first?", a:["Nafisa","AbdulAzeez","Both of them","The family group chat"], correct:null, why:"Good communication is always a winning answer." }
  ],
  brotherhood: [
    { q:"Give the groom one quality every husband should practise.", a:["Kindness","Patience","Honesty","All three"], correct:3, why:"All three are excellent qualities." },
    { q:"What is the best way to support a newly married friend?", a:["Respect their time and offer help","Expect every weekend together","Share private matters","Only call when you need something"], correct:0, why:"Support the couple while respecting their new chapter." },
    { q:"Which challenge should every friend accept?", a:["Give one sincere compliment","Reveal someone's secret","Embarrass the groom","Start an argument"], correct:0, why:"Tonight is about building each other up." },
    { q:"A true brotherhood is built on…", a:["Respect and sincerity","Competition alone","Gossip","Popularity"], correct:0, why:"Respect and sincerity create lasting bonds." },
    { q:"What should the friends promise the groom?", a:["Support, dua and good advice","Unannounced visits every day","More pressure","To never let him rest"], correct:0, why:"Brotherhood continues through every new chapter." }
  ]
};

const randomCode = () => Math.random().toString(36).slice(2,8).toUpperCase();
const initials = name => name.trim().split(/\s+/).map(x=>x[0]).join('').slice(0,2).toUpperCase();

function App() {
  const [screen,setScreen] = useState('home');
  const [name,setName] = useState('');
  const [roomCode,setRoomCode] = useState('');
  const [room,setRoom] = useState('');
  const [players,setPlayers] = useState([]);
  const [host,setHost] = useState(false);
  const [round,setRound] = useState(-1);
  const [questionIndex,setQuestionIndex] = useState(0);
  const [answer,setAnswer] = useState(null);
  const [scores,setScores] = useState({});
  const [answers,setAnswers] = useState({});
  const [timeLeft,setTimeLeft] = useState(20);
  const [message,setMessage] = useState('');
  const [blessing,setBlessing] = useState('');
  const [blessings,setBlessings] = useState([]);
  const [copied,setCopied] = useState(false);
  const [showRules,setShowRules] = useState(false);
  const [connected,setConnected] = useState(false);
  const [channel,setChannel] = useState(null);
  const [gameState,setGameState] = useState(null);
  const timerRef = useRef(null);
  const playerId = useRef(crypto.randomUUID());
  const isHost = host;

  const currentRound = ROUNDS[round];
  const currentQuestions = currentRound ? (QUESTIONS[currentRound.id] || []) : [];
  const currentQuestion = currentQuestions[questionIndex];
  const sortedPlayers = useMemo(()=>[...players].sort((a,b)=>(scores[b.id]||0)-(scores[a.id]||0)),[players,scores]);

  const send = (event,payload) => {
    if (channel) channel.send({type:'broadcast',event,payload});
  };

  const syncPlayers = (next) => {
    setPlayers(next);
    send('players',{players:next});
  };

  const syncState = (patch) => {
    const next = { round, questionIndex, scores, answers, timeLeft, screen, ...patch };
    setGameState(next);
    send('game-state',{state:next});
  };

  useEffect(()=>{
    if (!room || !supabase) return;
    const ch = supabase.channel(`groom-night-${room}`, {config:{presence:{key:playerId.current},broadcast:{self:false}}});
    ch.on('broadcast',{event:'players'},({payload})=>setPlayers(payload.players||[]))
      .on('broadcast',{event:'game-state'},({payload})=>{
        const s=payload.state; if(!s) return;
        setGameState(s); setRound(s.round); setQuestionIndex(s.questionIndex); setScores(s.scores||{}); setAnswers(s.answers||{}); setTimeLeft(s.timeLeft??20); setScreen(s.screen||'lobby');
      })
      .on('broadcast',{event:'answer'},({payload})=>{
        setAnswers(prev=>({...prev,[payload.playerId]:payload.option}));
        if(payload.correct) setScores(prev=>({...prev,[payload.playerId]:(prev[payload.playerId]||0)+10}));
      })
      .on('broadcast',{event:'blessing'},({payload})=>setBlessings(prev=>[payload,...prev]))
      .on('presence',{event:'sync'},()=> {
        const state=ch.presenceState();
        const online=Object.values(state).flat().map(p=>p.player).filter(Boolean);
        if(online.length) setPlayers(prev=>{
          const merged=[...prev];
          online.forEach(p=>{if(!merged.some(x=>x.id===p.id)) merged.push(p)});
          return merged.slice(0,10);
        });
      })
      .subscribe(async status=>{
        if(status==='SUBSCRIBED'){
          setConnected(true);
          await ch.track({player:{id:playerId.current,name,host}});
          if(host) send('players',{players:[{id:playerId.current,name,host:true}]});
        }
      });
    setChannel(ch);
    return ()=>{supabase.removeChannel(ch);setChannel(null);setConnected(false)};
  },[room]);

  useEffect(()=>{
    if(screen!=='game' || !currentQuestion || !host) return;
    setTimeLeft(20);
    timerRef.current=setInterval(()=>{
      setTimeLeft(t=>{
        if(t<=1){clearInterval(timerRef.current); return 0;}
        return t-1;
      });
    },1000);
    return ()=>clearInterval(timerRef.current);
  },[screen,round,questionIndex,host]);

  useEffect(()=>{
    if(timeLeft===0 && host && screen==='game') {
      const id=setTimeout(()=>advanceQuestion(),900);
      return ()=>clearTimeout(id);
    }
  },[timeLeft,host,screen]);

  const createRoom = async () => {
    if(!name.trim()) return setMessage('Enter your name first.');
    const code=randomCode();
    setRoom(code);setRoomCode(code);setHost(true);setPlayers([{id:playerId.current,name:name.trim(),host:true}]);setScores({[playerId.current]:0});setScreen('lobby');setMessage('');
  };

  const joinRoom = async () => {
    if(!name.trim() || roomCode.trim().length!==6) return setMessage('Enter your name and the 6-character room code.');
    setRoom(roomCode.toUpperCase());setHost(false);setScreen('lobby');setMessage('');
    const me={id:playerId.current,name:name.trim(),host:false};
    setPlayers(prev=>prev.some(p=>p.id===me.id)?prev:[...prev,me]);
    setScores(prev=>({...prev,[me.id]:0}));
  };

  const startGame = () => {
    setRound(0);setQuestionIndex(0);setScores(Object.fromEntries(players.map(p=>[p.id,0])));setAnswers({});setScreen('game');
    const s={round:0,questionIndex:0,scores:{},answers:{},timeLeft:20,screen:'game'};
    setGameState(s);send('game-state',{state:s});
  };

  const submitAnswer = (option) => {
    if(answer!==null || !currentQuestion) return;
    setAnswer(option);
    const correct=currentQuestion.correct===null || option===currentQuestion.correct;
    if(currentQuestion.correct!==null && correct) setScores(prev=>({...prev,[playerId.current]:(prev[playerId.current]||0)+10}));
    const payload={playerId:playerId.current,option,correct};
    send('answer',payload);
    setAnswers(prev=>({...prev,[playerId.current]:option}));
  };

  const advanceQuestion = () => {
    setAnswer(null);
    if(questionIndex < currentQuestions.length-1) {
      const next=questionIndex+1;setQuestionIndex(next);setAnswers({});
      const s={round,questionIndex:next,scores,answers:{},timeLeft:20,screen:'game'};
      send('game-state',{state:s});
    } else if(round < ROUNDS.length-1) {
      const next=round+1;setRound(next);setQuestionIndex(0);setAnswers({});
      const s={round:next,questionIndex:0,scores,answers:{},timeLeft:20,screen:'game'};
      send('game-state',{state:s});
    } else {
      setScreen('final');send('game-state',{state:{round,questionIndex,scores,answers,screen:'final'}});
    }
  };

  const submitBlessing = () => {
    if(!blessing.trim()) return;
    const item={id:crypto.randomUUID(),name,text:blessing.trim()};
    setBlessings(prev=>[item,...prev]);send('blessing',item);setBlessing('');
  };

  const copyCode = async () => {
    try { await navigator.clipboard.writeText(room);setCopied(true);setTimeout(()=>setCopied(false),1500); }
    catch { setMessage(`Room code: ${room}`); }
  };

  const reset = () => {
    setScreen('home');setRoom('');setHost(false);setRound(-1);setQuestionIndex(0);setAnswer(null);setPlayers([]);setScores({});setAnswers({});setBlessings([]);setMessage('');
  };

  const Header = () => <header className="topbar"><div className="brand"><div className="brand-mark"><Crown size={18}/></div><div><b>THE GROOM'S NIGHT</b><small>NAFISA & ABDULAZEEZ</small></div></div><button className="icon-btn" onClick={()=>setShowRules(true)} aria-label="Game rules"><Info size={19}/></button></header>;

  return <div className="app-shell">
    <Header/>
    <main>
      {screen==='home' && <section className="hero-wrap">
        <div className="hero-art"><div className="moon">☾</div><div className="hero-kicker"><Sparkles size={14}/> A WEDDING CELEBRATION SPECIAL</div><h1>The Groom's<br/><em>Night</em></h1><p className="hero-couple">NAFISA <span>♥</span> ABDULAZEEZ</p><div className="hero-line"></div><p className="hero-copy">Laugh together. Compete together.<br/>Celebrate a beautiful new beginning.</p><div className="hero-meta"><span><Users size={15}/> 5–10 FRIENDS</span><span><Zap size={15}/> 30 MINUTES</span></div></div>
        <div className="home-panel">
          <div className="panel-heading"><span className="eyebrow">LET THE CELEBRATION BEGIN</span><h2>Ready, brothers?</h2><p>Enter your name to host a game or join your friends.</p></div>
          <label className="field-label">YOUR DISPLAY NAME</label><input value={name} onChange={e=>setName(e.target.value)} placeholder="e.g. Tunde" maxLength={22}/>
          <div className="action-stack"><button className="btn btn-primary" onClick={createRoom}><Crown size={18}/> Create a game room <ArrowRight size={17}/></button><div className="or"><span/>OR<span/></div><div className="join-row"><input value={roomCode} onChange={e=>setRoomCode(e.target.value.toUpperCase().slice(0,6))} placeholder="6-DIGIT CODE" maxLength={6}/><button className="btn btn-secondary" onClick={joinRoom}>Join room</button></div></div>
          {message && <p className="inline-message">{message}</p>}
          {!supabase && <div className="demo-note"><WifiOff size={15}/> Preview mode: phones need Supabase setup for live multiplayer.</div>}
          <p className="credit">Created by <b>SHITTU QUADRI ADESHINA</b></p>
        </div>
      </section>}

      {screen==='lobby' && <section className="content-card lobby-card">
        <div className="section-icon"><Users size={23}/></div><span className="eyebrow">YOUR GAME ROOM</span><h1>You're in, {name}!</h1><p className="muted">Invite the groom's friends. The host starts when everyone is ready.</p>
        <div className="room-code"><span>ROOM CODE</span><strong>{room}</strong><button onClick={copyCode}><Copy size={16}/>{copied?'Copied':'Copy'}</button></div>
        <div className="share-hint"><QrCode size={17}/> Share the code with 4–9 friends so everyone can join on their own phone.</div>
        <div className="player-heading"><b><Users size={17}/> Players ({players.length}/10)</b><span>{connected?<><Wifi size={14}/> Live connection</>:<><WifiOff size={14}/> Local preview</>}</span></div>
        <div className="player-grid">{players.map((p,i)=><div className="player-chip" key={p.id}><div className="avatar">{initials(p.name)}</div><div><b>{p.name}</b><small>{p.host?'HOST':'PLAYER'}</small></div>{p.host&&<Crown size={15} className="gold-icon"/>}</div>)}</div>
        {!supabase && <div className="warning-box"><Info size={17}/> Live multiplayer is not enabled yet. Add your Supabase project keys to <code>.env</code> after setup.</div>}
        {isHost ? <button className="btn btn-primary btn-wide" disabled={players.length<1} onClick={startGame}><Play size={18}/> Start the 30-minute challenge</button> : <div className="waiting"><span className="pulse"></span> Waiting for the host to start the game…</div>}
        <button className="text-btn" onClick={reset}><Home size={15}/> Leave room</button>
      </section>}

      {screen==='game' && currentRound?.id==='blessing' && <section className="content-card final-card">
        <div className="trophy-burst"><Heart size={38}/></div>
        <span className="eyebrow">THE FINAL ROUND</span><h1>Send a blessing</h1>
        <p className="muted">Share a sincere dua, a kind wish or a message of encouragement for Nafisa and AbdulAzeez.</p>
        <div className="blessing-entry"><label className="field-label">YOUR MESSAGE</label><textarea value={blessing} onChange={e=>setBlessing(e.target.value)} placeholder="May Allah bless your home with love, mercy and peace…" maxLength={240}/><button className="btn btn-primary btn-wide" onClick={submitBlessing}><MessageCircle size={17}/> Send your blessing</button></div>
        {blessings.length>0&&<div className="blessing-feed">{blessings.map(b=><div key={b.id}><b>{b.name}</b><p>{b.text}</p></div>)}</div>}
        {host&&<button className="btn btn-secondary btn-wide" onClick={()=>{setScreen('final');send('game-state',{state:{round,questionIndex,scores,answers,screen:'final'}})}}><Trophy size={17}/> Reveal final leaderboard</button>}
        {!host&&<div className="waiting"><span className="pulse"></span> Waiting for the host to reveal the winners…</div>}
      </section>}

      {screen==='game' && currentQuestion && <section className="game-wrap">
        <div className="game-top"><div><span className="eyebrow">ROUND {round+1} OF 6</span><h2>{currentRound.title}</h2></div><div className="timer"><span>{timeLeft}</span><small>SEC</small></div></div>
        <div className="progress-track"><div style={{width:`${((round*5+questionIndex+1)/29)*100}%`}}/></div>
        <div className="question-card"><div className="question-count">QUESTION {questionIndex+1} <span>•</span> {currentRound.subtitle}</div><h1>{currentQuestion.q}</h1><div className="answer-list">{currentQuestion.a.map((option,i)=><button key={option} className={`answer-option ${answer===i?'selected':''}`} onClick={()=>submitAnswer(i)} disabled={answer!==null}><span className="option-letter">{String.fromCharCode(65+i)}</span>{option}{answer===i&&<Check size={18}/>}</button>)}</div>
          {answer!==null&&<div className="answer-feedback"><Check size={17}/>{currentQuestion.correct===null?'Prediction locked in!':answer===currentQuestion.correct?'Correct! +10 points':'Answer submitted!'} <small>{currentQuestion.why}</small></div>}
        </div>
        <div className="game-footer"><div className="mini-players"><Users size={16}/>{players.length} PLAYERS <span>•</span> {Object.keys(answers).length} ANSWERED</div>{host?<button className="btn btn-primary" onClick={advanceQuestion}>Next question <ChevronRight size={17}/></button>:<span className="waiting-small">Waiting for host…</span>}</div>
        <div className="score-strip">{sortedPlayers.slice(0,4).map((p,i)=><div key={p.id}><span className="rank">{i+1}</span><b>{p.name}</b><strong>{scores[p.id]||0}</strong></div>)}</div>
      </section>}

      {screen==='final' && <section className="content-card final-card"><div className="trophy-burst"><Trophy size={42}/></div><span className="eyebrow">THE NIGHT'S CHAMPIONS</span><h1>What a brotherhood!</h1><p className="muted">Congratulations to every friend who made this celebration special.</p><div className="winner-list">{sortedPlayers.map((p,i)=><div className={`winner-row ${i===0?'first':''}`} key={p.id}><span className="winner-rank">{i===0?'🏆':i===1?'🥈':i===2?'🥉':`#${i+1}`}</span><b>{p.name}</b><strong>{scores[p.id]||0} pts</strong></div>)}</div>
        <div className="blessing-box"><div className="blessing-title"><Heart size={18}/> A MESSAGE FOR THE COUPLE</div><p>May Allah bless Nafisa and AbdulAzeez, place love and mercy between them, grant them patience and understanding, and make their home a source of peace and goodness. Ameen.</p></div>
        <div className="blessing-entry"><label className="field-label">LEAVE YOUR PERSONAL WISH</label><textarea value={blessing} onChange={e=>setBlessing(e.target.value)} placeholder="Write a dua or a heartfelt message…" maxLength={240}/><button className="btn btn-primary btn-wide" onClick={submitBlessing}><MessageCircle size={17}/> Send your blessing</button></div>
        {blessings.length>0&&<div className="blessing-feed">{blessings.map(b=><div key={b.id}><b>{b.name}</b><p>{b.text}</p></div>)}</div>}
        <button className="btn btn-secondary btn-wide" onClick={reset}><RefreshCw size={17}/> Back to home</button>
      </section>}
    </main>
    <footer><div className="footer-mark">✦</div><p>With joy and heartfelt prayers for <b>Nafisa & AbdulAzeez</b></p><small>CREATED BY SHITTU QUADRI ADESHINA</small></footer>
    {showRules&&<div className="modal-backdrop" onClick={()=>setShowRules(false)}><div className="modal" onClick={e=>e.stopPropagation()}><button className="modal-close" onClick={()=>setShowRules(false)}><X/></button><span className="eyebrow">HOW TO PLAY</span><h2>Good vibes. Good manners. Great memories.</h2><ul><li>5–10 friends can join one room using the six-character code.</li><li>One host controls the rounds and moves the game forward.</li><li>Correct answers earn 10 points; special bonuses may be awarded by the host.</li><li>Keep every joke respectful. No pressure, embarrassing secrets or inappropriate dares.</li><li>Islamic questions are educational prompts, not religious rulings.</li><li>Finish by sharing a sincere prayer or kind message for the couple.</li></ul><button className="btn btn-primary btn-wide" onClick={()=>setShowRules(false)}>Let's play</button></div></div>}
  </div>;
}

export default App;
