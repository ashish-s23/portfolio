import { useState } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [open,setOpen] = useState(false);
  const close = () => setOpen(false);
  return <header id="home" onKeyDown={e => { if(e.key==="Escape") close(); }}>
    <div className="wrap headrow">
      <a className="wordmark" href="#home" onClick={close}>Ashish Kumar Singh<span>.</span></a>
      <button className="menu" aria-label="Toggle navigation" aria-expanded={open} aria-controls="navigation" onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button>
      <nav id="navigation" className={open?"open":""}>
        {["Home","About","Projects","Experience","Coding","Contact"].map(label=>
          <a key={label} href={"#"+label.toLowerCase()} onClick={close}>{label}</a>)}
      </nav>
    </div>
  </header>
}
