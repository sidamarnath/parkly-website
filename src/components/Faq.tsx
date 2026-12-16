const questions = [
  {
    question: 'How much does Parkly cost?',
    answer:
      'For drivers, the price you see is the price you pay. For hosts, Parkly keeps 15% of each sale, so a $15 spot pays you $12.75. There are no listing or monthly fees.',
  },
  {
    question: 'How do payments work?',
    answer:
      'Drivers pay by card in the app. Payments are processed by Stripe, which also pays hosts directly to their bank account. Parkly never sees or stores card numbers.',
  },
  {
    question: 'What do hosts need to start selling?',
    answer:
      'A Parkly account and a quick payout setup with Stripe, which takes a few minutes and needs your bank details. After that you can list spots for any upcoming event.',
  },
  {
    question: 'Can someone else book the spot I’m paying for?',
    answer:
      'No. When you start checkout, the space is held for you, so two people can’t buy the last spot. If you leave without paying, it’s released for someone else.',
  },
  {
    question: 'Am I allowed to rent out my driveway?',
    answer:
      'In many places, yes, but rules vary. Check your city’s rules and any HOA or lease terms before you list. You must own the space or have permission to rent it.',
  },
  {
    question: 'Where is Parkly available?',
    answer:
      'Parkly is starting in Detroit, around Little Caesars Arena, Ford Field and the Fox Theatre, with more cities to follow.',
  },
];

export function Faq() {
  return (
    <section id="faq" className="section section-alt">
      <div className="container container-narrow">
        <div className="section-head">
          <p className="eyebrow">FAQ</p>
          <h2>Questions, answered</h2>
        </div>
        <div className="faq">
          {questions.map(({ question, answer }) => (
            <details key={question}>
              <summary>{question}</summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
