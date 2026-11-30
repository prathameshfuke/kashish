const STEPS = [
  ['goal', 'Goal', 'What the brand needed to change.'],
  ['audience', 'Audience', 'Who it had to reach, and what they care about.'],
  ['idea', 'Idea', 'The one thought the campaign was built on.'],
  ['creatives', 'Creatives', 'The ads and posts made from that idea.'],
  ['budget', 'Budget', 'What was spent, where and for how long.'],
  ['result', 'Result', 'What happened, in real numbers.']
];

// A campaign is a sequence, so the cards pile up in order as you scroll.
const CaseStack = ({ study }) => (
  <article className="case">
    <header className="case-header">
      <h2>{study.title}</h2>
      {study.concept && <p>Concept project</p>}
      {study.image && <img src={study.image} alt="" />}
    </header>
    <ol className="case-steps">
      {STEPS.filter(([key]) => study.sample || study[key]).map(([key, label, hint], i) => (
        <li key={key} className={`case-step case-step--${i % 3}`} style={{ '--step': i }}>
          <h3>{label}</h3>
          <p>{study[key] || hint}</p>
        </li>
      ))}
    </ol>
  </article>
);

export default CaseStack;
