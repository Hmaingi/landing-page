import Link from "next/link";

export const metadata = {
  title: "EquiKai App | Private Equine Care",
};

export default function AppPage() {
  return (
    <>
      <main>
        <section className="page-hero">
          <div className="container">
            <p className="eyebrow">The EquiKai App</p>
            <h1>Earlier care. In one private view.</h1>
            <p>
              A quieter way to notice change and make more considered care
              decisions.
            </p>
          </div>
        </section>

        <section className="section">
          <div className="container app-layout app-page-layout">
            <div className="app-copy app-page-copy">
              <p className="eyebrow brown">Your dashboard</p>

              <h2>Everything in one place.</h2>

              <p className="lead">
                EquiKai is designed to make the information collected by the
                device easier to understand and act on.
              </p>

              <div className="app-list">
                <div className="app-list-item">
                  <span>01</span>
                  <div>
                    <h3>Prevent disease</h3>
                    <p>
                      Notice changes in wellbeing before they become a larger
                      concern.
                    </p>
                  </div>
                </div>

                <div className="app-list-item">
                  <span>02</span>
                  <div>
                    <h3>Prevent injury</h3>
                    <p>
                      Put strain, recovery and routine into context.
                    </p>
                  </div>
                </div>

                <div className="app-list-item">
                  <span>03</span>
                  <div>
                    <h3>Protect performance</h3>
                    <p>
                      Make every next step with a clearer picture of the
                      horse.
                    </p>
                  </div>
                </div>

                <div className="app-list-item">
                  <span>04</span>
                  <div>
                    <h3>Early attention</h3>
                    <p>
                      Surface signals that may deserve a closer look.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="dashboard-frame">
              <img
                src="/dashboard%20photo.png"
                alt="Two EquiKai app dashboard screens showing horse activity and live health metrics"
              />
            </div>
          </div>
        </section>

        <section className="section alt">
          <div className="container">
            <div className="section-head">
              <h2>Built around the people using the data.</h2>
              <p className="lead">
                Owners, trainers, veterinary teams, and other equestrian
                professionals need different information from the same horse.
              </p>
            </div>
            <div className="process-grid">
              <article className="process-card">
                <span>01</span>
                <h3>See</h3>
                <p>
                  Bring important information into a single view.
                </p>
              </article>

              <article className="process-card">
                <span>02</span>
                <h3>Compare</h3>
                <p>
                  Understand change against the horse's previous patterns.
                </p>
              </article>

              <article className="process-card">
                <span>03</span>
                <h3>Understand</h3>
                <p>
                  Connect health information with activity and context.
                </p>
              </article>

              <article className="process-card">
                <span>04</span>
                <h3>Act</h3>
                <p>
                  Use better information to guide the next decision.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section className="final-cta">
          <div className="container">
            <p className="eyebrow">EquiKai App</p>
            <h2>Private care starts with a conversation.</h2>

            <Link href="/contact?reason=appointment" className="button button-light">
              Book an appointment
            </Link>
          </div>
        </section>

      </main>
    </>
  );
}
