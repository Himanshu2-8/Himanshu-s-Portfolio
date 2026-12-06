import { motion } from "framer-motion";

const experience = [
  {
    company: "Binaire",
    role: "Software Engineering Intern",
    period: "Sep 2026 – Present",
    location: "Delhi, India",
    contributions: [
      "Engineered core desktop workflows in Navic (Electron, React), implementing a custom-protocol and local-server OAuth flow with CSRF validation and session persistence, alongside an in-app auto-update pipeline (electron-updater) for macOS and Windows (dmg/msi) releases.",
      "Built a proctored assessment and notification module in Navic featuring scheduled task unlocking, live countdowns, webcam proctoring, pdfjs-dist rendering, and system-tray/OS notifications backed by local payload caching and GA4 event tracking.",
      "Developed the Notification Management System desktop tool (Electron, React, MUI, JSON Forms) to fetch, edit, and validate multi-region notification schemas across dev/production environments, caching assets locally, pruning orphaned files, and exporting deployment-ready ZIP bundles.",
    ],
  },
];

const Experience = () => {
  return (
    <section className="py-24 md:py-32 px-6 md:px-12 lg:px-24 bg-card">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-4 mb-16"
        >
          <span className="text-primary font-display text-lg">01</span>
          <h2 className="section-heading">Experience</h2>
          <div className="flex-1 decorative-line" />
        </motion.div>

        <div className="space-y-6">
          {experience.map((position, index) => (
            <motion.article
              key={position.company}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="border border-border bg-background p-6 md:p-8"
            >
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-3 mb-6">
                <div>
                  <h3 className="font-display text-xl md:text-2xl font-semibold">
                    {position.company}
                  </h3>
                  <p className="text-muted-foreground mt-1">{position.role}</p>
                </div>
                <div className="md:text-right text-sm text-muted-foreground">
                  <p>{position.period}</p>
                  <p>{position.location}</p>
                </div>
              </div>
              <ul className="space-y-3">
                {position.contributions.map((contribution) => (
                  <li
                    key={contribution}
                    className="border-l-2 border-border pl-4 text-sm md:text-base leading-relaxed text-muted-foreground"
                  >
                    {contribution}
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
