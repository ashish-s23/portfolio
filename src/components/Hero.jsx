export default function Hero(){
  return <>
    <section className="wrap intro">
      <div className="hello">
        <p>Hello<span>.</span></p>
        <p className="byline">I’m Ashish</p>
        <h1>Software Developer</h1>
        <div className="actions">
          <a className="cta" href="#contact">Got a project?</a>
          <a className="cta outline-btn" href="/?view=resume" target="_blank" rel="noreferrer">My resume</a>
        </div>
      </div>
      <div className="portrait">
        <span aria-hidden="true">&lt;</span><span aria-hidden="true">&gt;</span>
        <svg viewBox="0 0 350 465" role="img" aria-label="Ashish Kumar Singh" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <clipPath id="portrait-mask">
              <path d="M62 465 L62 441 Q51 430 48 410 Q27 353 28 282 L31 245 Q34 218 54 211 L84 196 L91 161 L121 149 L115 135 Q101 138 102 107 L104 106 Q89 57 125 37 Q152 17 186 40 Q221 55 208 95 Q217 128 201 129 L197 146 L218 154 L232 164 L236 187 Q292 194 302 219 Q314 238 316 271 L321 317 Q326 368 315 389 Q306 402 275 400 L274 409 L290 465 Z"/>
            </clipPath>
          </defs>
          <image href="/profile.jpeg" x="-165" y="-300" width="660" height="990" preserveAspectRatio="none" clipPath="url(#portrait-mask)"/>
        </svg>
      </div>
    </section>
    <div className="techstrip"><div className="wrap">{["HTML5","CSS","JavaScript","Node.js","React","Git","GitHub"].map(t=><span key={t}>{t}</span>)}</div></div>
  </>
}
