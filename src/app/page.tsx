import { HackathonCard } from "@/components/certificationCard";
import BlurFade from "@/components/magicui/blur-fade";
import { ProjectCard } from "@/components/projectCard";
import { ResumeCard } from "@/components/resumeCard";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { ContactForm } from "@/components/ContactForm";
import { DATA } from "@/data/resume";

const BLUR_FADE_DELAY = 0.04;

export default function Page() {
  return (
    <main className="flex flex-col min-h-[100dvh] space-y-10">
      <section id="hero">
        <BlurFade delay={BLUR_FADE_DELAY} className="mx-auto w-full max-w-2xl">
          <div className="flex items-center gap-4">
            <Avatar className="size-16 border">
              <AvatarImage alt={DATA.name} src={DATA.avatarUrl} />
              <AvatarFallback>{DATA.initials}</AvatarFallback>
            </Avatar>
            <div>
              <h1 className="text-2xl font-bold tracking-tight">{DATA.name}</h1>
              <p className="text-muted-foreground">
                {DATA.role} · {DATA.location}
              </p>
            </div>
          </div>
          <p className="mt-4 leading-relaxed">{DATA.description}</p>
          <p className="mt-3 text-sm text-muted-foreground">
            {[
              DATA.contact.social.GitHub,
              DATA.contact.social.LinkedIn,
              { name: "Email", url: DATA.contact.social.email.url },
            ].map((link, i) => (
              <span key={link.name}>
                {i > 0 && " · "}
                <a
                  href={link.url}
                  target={link.url.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="underline-offset-4 hover:text-foreground hover:underline"
                >
                  {link.name}
                </a>
              </span>
            ))}
          </p>
        </BlurFade>
      </section>
      <section id="work">
        <div className="flex min-h-0 flex-col gap-y-3">
          <BlurFade delay={BLUR_FADE_DELAY * 5}>
            <h2 className="text-xl font-bold">Work Experience</h2>
          </BlurFade>
          {DATA.work.map((work, id) => (
            <BlurFade
              key={`${work.company}-${work.title}-${work.start}`}
              delay={BLUR_FADE_DELAY * 6 + id * 0.05}
            >
              <ResumeCard
                logoUrl={work.logoUrl}
                altText={work.company}
                title={work.company}
                subtitle={work.title}
                href={work.href}
                badges={work.badges}
                period={`${work.start} - ${work.end ?? "Present"}`}
                description={work.description}
                tasks={work.tasks}
              />
            </BlurFade>
          ))}
        </div>
      </section>
      <section id="education">
        <div className="flex min-h-0 flex-col gap-y-3">
          <BlurFade delay={BLUR_FADE_DELAY * 7}>
            <h2 className="text-xl font-bold">Education</h2>
          </BlurFade>
          {DATA.education.map((education, id) => (
            <BlurFade
              key={education.description}
              delay={BLUR_FADE_DELAY * 8 + id * 0.05}
            >
              <ResumeCard
                key={education.description}
                href={education.href}
                logoUrl={education.logoUrl}
                altText={education.school}
                title={education.school}
                description={education.description}
                subtitle={education.degree}
                period={
                  education.start === education.end
                    ? education.start
                    : `${education.start} - ${education.end}`
                }
              />
            </BlurFade>
          ))}
        </div>
      </section>
      <section id="skills">
        <BlurFade delay={BLUR_FADE_DELAY * 9}>
          <h2 className="text-xl font-bold">Hard Skills</h2>
        </BlurFade>
        {Object.entries(DATA.hardSkills).map(([tier, skills], tierId) => (
          <div key={tier} className="mt-2 first:mt-0">
            <BlurFade delay={BLUR_FADE_DELAY * 9.5 + tierId * 0.05}>
              <h3 className="text-xs font-semibold text-muted-foreground">
                {tier}
              </h3>
            </BlurFade>
            <div className="flex flex-wrap gap-1 mt-1">
              {skills.map((skill, id) => (
                <BlurFade
                  key={skill}
                  delay={BLUR_FADE_DELAY * 10 + tierId * 0.2 + id * 0.05}
                >
                  <Badge>{skill}</Badge>
                </BlurFade>
              ))}
            </div>
          </div>
        ))}
      </section>
      <section id="soft-skills">
        <BlurFade delay={BLUR_FADE_DELAY * 9}>
          <h2 className="text-xl font-bold">Soft Skills</h2>
        </BlurFade>
        <div className="flex flex-wrap gap-1">
          {DATA.softSkills.map((skill, id) => (
            <BlurFade key={skill} delay={BLUR_FADE_DELAY * 10 + id * 0.05}>
              <Badge key={skill}>{skill}</Badge>
            </BlurFade>
          ))}
        </div>
      </section>
      <section id="languages">
        <BlurFade delay={BLUR_FADE_DELAY * 9}>
          <h2 className="text-xl font-bold">Languages</h2>
        </BlurFade>
        <div className="flex flex-wrap gap-1">
          {DATA.languages.map((language, id) => (
            <BlurFade key={language} delay={BLUR_FADE_DELAY * 10 + id * 0.05}>
              <Badge key={language}>{language}</Badge>
            </BlurFade>
          ))}
        </div>
      </section>
      <section id="projects">
        <BlurFade delay={BLUR_FADE_DELAY * 9}>
          <h2 className="text-xl font-bold">Projects</h2>
        </BlurFade>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 max-w-[800px] mx-auto">
          {DATA.projects.map((project, id) => (
            <BlurFade
              key={project.title}
              delay={BLUR_FADE_DELAY * 12 + id * 0.05}
            >
              <ProjectCard
                href={project.href}
                key={project.title}
                title={project.title}
                description={project.description}
                dates={project.dates}
                tags={project.technologies}
                image={project.image}
                video={project.video}
                links={project.links}
              />
            </BlurFade>
          ))}
        </div>
      </section>
      <section id="certificates">
        <BlurFade delay={BLUR_FADE_DELAY * 9}>
          <h2 className="text-xl font-bold">Courses & Certificates</h2>
        </BlurFade>
        <BlurFade delay={BLUR_FADE_DELAY * 14}>
          <ul className="mb-4 ml-4 divide-y divide-dashed border-l">
            {DATA.certificates.map((project, id) => (
              <BlurFade
                key={project.title + project.dates}
                delay={BLUR_FADE_DELAY * 15 + id * 0.05}
              >
                <HackathonCard
                  title={project.title}
                  description={project.description}
                  location={project.location}
                  dates={project.dates}
                  image={project.image}
                  links={project.links}
                />
              </BlurFade>
            ))}
          </ul>
        </BlurFade>
      </section>
      <section id="contact">
        <div className="grid items-center justify-center text-center w-full ">
          <BlurFade delay={BLUR_FADE_DELAY * 9}>
            <h2 className="text-xl font-bold my-4">Contact me</h2>
            <section id="contact-me" className="bg-muted/50 py-12 rounded-lg">
              <ContactForm />
            </section>
          </BlurFade>
        </div>
      </section>
    </main>
  );
}
