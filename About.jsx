export default function About({ s }) {
  return (
    <>
      <div className="about"><figure><img id="me" src={s.about.photo} alt="The photographer behind the studio" /><figcaption><small>Creative director</small>Secret Stories Weddings</figcaption></figure><div><span className="kicker">Behind the lens</span><h2>A patient witness to <em>honest moments</em>.</h2><p>{s.about.first}</p><p>{s.about.second}</p></div></div>
    <div className="stats">{s.stats.map((x, i) => <div key={i}><b>{x.value}</b>{x.label}</div>)}</div>
    <div className="pillars"><span className="kicker">Core pillars</span><h2>What our craft stands on.</h2><div>
      <article><i>01</i><h3>Honest Moments</h3><p>No forced posing. We look for quiet glances, sudden laughter and the gentle touch nobody planned.</p><small>Our promise</small></article>
      <article><i>02</i><h3>Careful Composition</h3><p>Every frame is built with intention, letting light, space and your surroundings hold the two of you.</p><small>Our promise</small></article>
      <article><i>03</i><h3>Made to Last</h3><p>Calm, true-to-life colour, so your photographs still feel right many years from now.</p><small>Our promise</small></article>
    </div></div>
    </>
  );
}
