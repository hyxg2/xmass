import React, { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import ChristmasTree from "./ChristmasTree.jsx";
import { config } from "./config.js";

const asset = (name) => `${import.meta.env.BASE_URL}assets/${name}`;

function Gift({ className="", style={} }) {
  return <div className={`gift ${className}`} style={style}>
    <div className="gift-lid"/><div className="gift-body"/>
    <div className="gift-ribbon vertical"/><div className="gift-ribbon horizontal"/>
    <div className="gift-bow"><i/><i/></div>
  </div>;
}

export default function App() {
  const stage = useRef(null), room = useRef(null), envelope = useRef(null), flap = useRef(null);
  const letter = useRef(null), photo = useRef(null), handwriting = useRef(null);
  const audio = useRef(null), timeline = useRef(null);
  const [musicOn,setMusicOn] = useState(false), [musicPrompt,setMusicPrompt] = useState(false);
  const [phase,setPhase] = useState("cinematic"), [written,setWritten] = useState(false);
  const [photoMissing,setPhotoMissing] = useState(false);

  const paragraphs = config.letterText.split("\n").filter(Boolean);
  const fullText = [config.greeting, ...paragraphs, config.signature, config.senderName].filter(Boolean).join("\n\n");

  const startMusic = async () => {
    if (!audio.current) return;
    try { await audio.current.play(); setMusicOn(true); setMusicPrompt(false); }
    catch { setMusicPrompt(true); }
  };

  const runExperience = (replay=false) => {
    timeline.current?.kill();
    setPhase("cinematic"); setWritten(false);
    gsap.set([envelope.current,letter.current,photo.current],{clearProps:"all"});
    gsap.set(room.current,{scale:1,x:0,y:0,filter:"blur(0px)"});
    gsap.set(envelope.current,{opacity:0,scale:.55,y:70,rotation:-7});
    gsap.set(letter.current,{opacity:0,y:50,scale:.9,rotation:-1});
    gsap.set(photo.current,{opacity:0,y:40,rotation:7});
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cameraDuration = reduced ? 0.5 : config.timings.camera;
    const tl = gsap.timeline({ onComplete:()=>setPhase("letter") });
    timeline.current=tl;
    tl.to(room.current,{scale:reduced?1.04:1.34,x:reduced?0:"-5%",y:reduced?0:"-7%",duration:cameraDuration,ease:"sine.inOut"})
      .to(envelope.current,{opacity:1,scale:1,y:0,rotation:0,duration:reduced?.2:config.timings.envelopeLift,ease:"power3.out"},"-=1.1")
      .to(room.current,{filter:"blur(8px)",duration:reduced?.2:1.5,ease:"sine.inOut"},"-=.7")
      .to(envelope.current,{scale:1.14,duration:.7,ease:"power2.inOut"})
      .to(flap.current,{rotationX:-180,duration:reduced?.2:config.timings.envelopeOpen*.42,transformOrigin:"50% 0%",ease:"power2.inOut"})
      .to(".wax-seal",{scale:.4,opacity:0,duration:.3,ease:"power2.in"},"-=.35")
      .to(letter.current,{opacity:1,y:0,scale:1,rotation:0,duration:reduced?.2:config.timings.letterReveal,ease:"power3.out"},"-=.25")
      .to(photo.current,{opacity:1,y:0,rotation:-3,duration:1.1,ease:"power2.out"},"-=.65")
      .to(envelope.current,{opacity:0,scale:.9,y:35,duration:.7,ease:"power2.in"},"-=.55")
      .add(()=>beginHandwriting(reduced));
  };

  const beginHandwriting = (reduced) => {
    const el=handwriting.current;
    if(!el) return;
    setPhase("writing");
    const lines=el.querySelectorAll(".write-line");
    gsap.set(lines,{clipPath:"inset(0 100% 0 0)"});
    const tl=gsap.timeline({onComplete:()=>{setWritten(true);setPhase("complete");}});
    const total = reduced ? 1 : config.timings.handwriting;
    lines.forEach((line,i)=>{
      tl.to(line,{clipPath:"inset(0 0% 0 0)",duration:total/Math.max(lines.length,1)*(line.textContent.length/48+.45),ease:"none"});
      if(i%2===1) tl.to({}, {duration:reduced?0:.35});
    });
  };

  useEffect(()=>{
    const a=audio.current;
    a?.load();
    startMusic();
    setMusicPrompt(true);
    runExperience();
    const click=()=>{ if(!musicOn) startMusic(); };
    window.addEventListener("pointerdown",click,{once:true});
    return ()=>{window.removeEventListener("pointerdown",click);timeline.current?.kill();};
  },[]);

  const toggleMusic=async()=>{
    if(!audio.current)return;
    if(musicOn){audio.current.pause();setMusicOn(false);}
    else await startMusic();
  };

  const letterLines=fullText.split("\n");
  return <main className="experience" ref={stage}>
    <audio ref={audio} src={asset(config.audioFile)} loop preload="auto" onError={()=>setMusicPrompt(false)}/>
    <div className="room-viewport">
      <div className="room" ref={room}>
        <div className="night-window"><div className="moon"/><div className="snow">{Array.from({length:34},(_,i)=><b key={i} style={{left:`${(i*29)%100}%`,animationDelay:`-${(i%9)*1.1}s`,animationDuration:`${5+i%6}s`}}/>)}</div></div>
        <div className="wall-art"><span>✦</span></div>
        <div className="fireplace"><div className="mantel"><span>✦　✦　✦</span></div><div className="fire"><i/><i/><i/></div><div className="hearth"/></div>
        <div className="rug"/>
        <div className="tree-area"><div className="tree-glow"/><ChristmasTree/></div>
        <div className="sofa"><div/><div/><div/></div>
        <div className="side-table"><i/></div>
        <div className="floor"/>
        <div className="room-vignette"/>
        <div className="presents">
          <Gift className="gift-small green"/><Gift className="gift-small cream"/>
          <Gift className={`gift-main gift-${config.gift.wrapping} ribbon-${config.gift.ribbon}`} />
          <div className="envelope" ref={envelope} aria-label="A red Christmas envelope">
            <div className="env-back"/><div className="env-paper"/>
            <div className="env-front"/><div className="env-flap" ref={flap}/>
            <div className="wax-seal">✦</div>
          </div>
        </div>
        <div className="foreground-sparkles">{Array.from({length:20},(_,i)=><b key={i} style={{left:`${(i*43)%100}%`,top:`${(i*31)%90}%`,animationDelay:`-${i*.4}s`}}>✦</b>)}</div>
      </div>
    </div>

    <section className="letter-scene" aria-live="polite">
      <div className="letter-sheet" ref={letter}>
        <div className="letter-border"/>
        <div className="letter-topline">✦　 A CHRISTMAS KEEPSAKE　 ✦</div>
        <div className="polaroid" ref={photo}>
          {!photoMissing ? <img src={asset(config.photoFile)} alt="A treasured Christmas memory" onError={()=>setPhotoMissing(true)}/> : <div className="photo-placeholder">A little memory<br/><small>Add your photo in public/assets</small></div>}
          <span>{config.recipientName}</span>
        </div>
        <div className="letter-content" ref={handwriting}>
          <h1>{config.letterHeading}</h1>
          {config.optionalGreeting && <p className="optional-greeting">{config.optionalGreeting}</p>}
          {letterLines.map((line,i)=>line ? <p className={`write-line ${i===0?"greeting":i===letterLines.length-1?"signature":""}`} key={i}>{line}</p> : <div className="paragraph-space" key={i}/>)}
        </div>
        <div className="letter-footer">❧　WITH WARMEST WISHES　 ❧</div>
      </div>
    </section>

    <div className="music-control">
      {musicPrompt && !musicOn && <button className="enable-music" onClick={startMusic}>Enable music ♪</button>}
      <button className="sound-button" onClick={toggleMusic} aria-label={musicOn?"Mute music":"Unmute music"}>{musicOn?"♫":"♪"} <span>{musicOn?"Sound on":"Sound off"}</span></button>
    </div>
    {phase==="complete" && <button className="replay" onClick={()=>runExperience(true)}>Experience Again</button>}
    {phase==="cinematic" && <button className="gift-revisit" aria-label="Revisit the special present" onClick={()=>runExperience(true)} title="Revisit the present"/>}
  </main>;
}