import { Hammer, LifeBuoy, MessageSquare } from "lucide-react";

const steps = [
  { Icon: MessageSquare, title: "1 · Talk", body: "Tell me what's slow, manual or error-prone today. I reply within a day." },
  { Icon: Hammer, title: "2 · Build", body: "You get a working demo early and see progress as it happens, not just at the end." },
  { Icon: LifeBuoy, title: "3 · Launch & support", body: "I deploy it, train your staff, and stay on to fix and improve it." },
];

const HowIWork = () => (
  <section>
    <div className="section-head">
      <div>
        <h2>How working with me goes</h2>
        <p>Simple, with no surprises.</p>
      </div>
    </div>
    <div className="grid-3 boxed">
      {steps.map(({ Icon, title, body }) => (
        <div className="card" key={title}>
          <div className="card-header">
            <div className="icon-box">
              <Icon aria-hidden="true" />
            </div>
            <h3 className="card-title">{title}</h3>
            <p className="card-desc">{body}</p>
          </div>
        </div>
      ))}
    </div>
  </section>
);

export default HowIWork;
