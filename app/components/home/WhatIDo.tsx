import { Database, Monitor, Wrench } from "lucide-react";

const items = [
  {
    Icon: Monitor,
    title: "Custom business software",
    body: "Point-of-sale, booking, inventory and internal dashboards, built around how your team already works.",
  },
  {
    Icon: Database,
    title: "Reliable back ends",
    body: "Your data stays safe, the app stays fast as you grow, and each person only sees what they should.",
  },
  {
    Icon: Wrench,
    title: "Maintain and improve",
    body: "I keep what's live running and add features as your business changes, for a client or as part of a team.",
  },
];

const WhatIDo = () => (
  <section>
    <div className="section-head">
      <div>
        <h2>What I can build for you</h2>
        <p>For a business that needs software, or a team that needs an engineer.</p>
      </div>
    </div>
    <div className="grid-3 boxed">
      {items.map(({ Icon, title, body }) => (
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

export default WhatIDo;
