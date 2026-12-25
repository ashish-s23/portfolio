const email = "ashishsingh1371984@gmail.com";

function compose(event) {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const body = [data.get("message"), "", data.get("name"), data.get("email")].join("\n");
  window.location.href = "mailto:"+email+"?subject=Portfolio%20inquiry&body="+encodeURIComponent(body);
}

export default function Contact(){
  return <section id="contact" className="wrap duo contact">
    <div>
      <p className="byline">Contact</p>
      <h2>Have a project?<br/>Let’s talk!</h2>
      <a href={"mailto:"+email}>{email}</a>
      <a href="tel:+919305041031">+91 9305041031</a>
      <p>Ghaziabad, Uttar Pradesh, India</p>
    </div>
    <form onSubmit={compose}>
      <label>Name<input name="name" autoComplete="name" required maxLength={80}/></label>
      <label>Email<input name="email" type="email" autoComplete="email" required/></label>
      <label>Message<textarea name="message" rows={3} required maxLength={1200}/></label>
      <button className="cta">Open email draft ↗</button>
    </form>
  </section>
}
