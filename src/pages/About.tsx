import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'

export function About() {
  return (
    <div className="flex min-h-screen flex-col">
      <section className="border-b bg-gradient-to-b from-background to-muted/20 px-4 py-16 sm:py-24">
        <div className="container mx-auto max-w-4xl text-center">
          <Badge variant="secondary" className="mb-6">
            About Tarié
          </Badge>
          <h1 className="mb-8 text-4xl font-extrabold tracking-tight text-balance sm:text-5xl md:text-6xl">
            "The most critical infrastructure gap in Africa isn't technological. It's governance — and no one is treating
            it like the engineering problem it actually is."
          </h1>
        </div>
      </section>

      <section className="border-b px-4 py-16 sm:py-24">
        <div className="container mx-auto">
          <div className="mx-auto grid max-w-5xl gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <img
                src="/Profile_Photo_Cropped.jpg"
                alt="Karenane E. Iyakoregha, Founder of Tarié"
                className="aspect-[3/4] w-full rounded-lg border object-cover shadow-lg"
              />
            </div>

            <div className="flex flex-col justify-center">
              <h2 className="mb-6 text-3xl font-bold tracking-tight">Who She Is</h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  Hi, I'm <span className="font-semibold text-foreground">Karenane E. Iyakoregha</span> — a founder
                  building systems that close the gap between government and citizens.
                </p>
                <p>
                  I hold a BSc in Political Science from the University of Ibadan, and I spent 7 years designing
                  solutions that served millions across tech ecosystems. What I kept returning to was a question no
                  product sprint could answer: why do the systems meant to govern and develop Africa remain the most
                  neglected infrastructure on the continent?
                </p>
                <p className="font-semibold text-foreground">That question became Tarié.</p>
              </div>

              <div className="mt-8 aspect-video w-full rounded-lg border bg-muted/50">
                <div className="flex h-full items-center justify-center text-sm text-muted-foreground">
                  Founder Video Coming Soon
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b bg-muted/30 px-4 py-16 sm:py-24">
        <div className="container mx-auto max-w-4xl">
          <h2 className="mb-8 text-3xl font-bold tracking-tight">The Problem She's Solving</h2>
          <div className="space-y-6 text-muted-foreground">
            <p>
              Nigeria's governance framework was inherited — not designed. Post-colonial systems, built over 80 years
              ago, were handed to a generation of leaders who were born into them, not trained to interrogate or improve
              them. The same is true across most of Africa.
            </p>
            <p>
              Meanwhile, the world modernized. Technology reshaped how we communicate, how we work, how we access
              services. But the architecture of how citizens and their governments relate to each other? Largely
              unchanged.
            </p>
            <p>
              This isn't an indictment of individuals. It's an indictment of systems we haven't invested in. Nigerians
              debate endlessly about which president was worse — but the pattern persists across administrations, across
              decades. The problem isn't only the people. It's the infrastructure they're operating inside.
            </p>
            <p className="font-semibold text-foreground">
              Karenane believes that if governance is treated with the same rigor we apply to medicine, law, and
              engineering — with training pipelines, institutional memory, and modern tools — it can be transformed. And
              if it works in Nigeria, it can work across Africa.
            </p>
          </div>
        </div>
      </section>

      <section className="border-b px-4 py-16 sm:py-24">
        <div className="container mx-auto max-w-5xl">
          <h2 className="mb-12 text-center text-3xl font-bold tracking-tight sm:text-4xl">The Five Pillars of Tarié</h2>

          <div className="space-y-8">
            <Card>
              <CardContent className="p-8">
                <div className="mb-4 flex items-start gap-4">
                  <Badge variant="secondary" className="shrink-0 text-lg">
                    01
                  </Badge>
                  <h3 className="text-2xl font-semibold">
                    A Leadership Pipeline for the Next Generation of Public Servants
                  </h3>
                </div>
                <p className="text-muted-foreground">
                  Tarié is institutionalizing a Political Science Leadership Development Programme — a structured,
                  intensive training track for political science students, modelled after what law school is to lawyers
                  and housemanship is to doctors. Students identify real community challenges, draft evidence-based
                  policy proposals, and coordinate development initiatives with actual stakeholders — not in simulation,
                  but in practice. The deliberate goal: a generation of technically equipped young leaders who are
                  trained, ready, and choosing to stay in Nigeria and enter public service.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-8">
                <div className="mb-4 flex items-start gap-4">
                  <Badge variant="secondary" className="shrink-0 text-lg">
                    02
                  </Badge>
                  <h3 className="text-2xl font-semibold">Institutional Memory — Making Government Officials Human Again</h3>
                </div>
                <p className="text-muted-foreground">
                  One of governance's most costly failures is that when a leader leaves office, everything they learned
                  leaves with them. Tarié changes that.
                </p>
                <p className="mt-4 text-muted-foreground">
                  Former government officials will serve as trainers and mentors to students in the Leadership
                  Development Programme for up to 10 years post-tenure — documenting their lessons, their mistakes,
                  their advice, and ultimately their humanity. This does something profound: it keeps officials connected
                  to people during their tenure (knowing they will one day account for their decisions in a classroom),
                  it creates a living archive of governance knowledge, and it begins to surface the systemic challenges
                  that officials face so we can actually fix them — rather than blaming the person in the seat.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-8">
                <div className="mb-4 flex items-start gap-4">
                  <Badge variant="secondary" className="shrink-0 text-lg">
                    03
                  </Badge>
                  <h3 className="text-2xl font-semibold">A New Professional Category: Civic Engineers</h3>
                </div>
                <p className="text-muted-foreground">
                  Tarié is pioneering an entirely new job role at the intersection of technology, policy, and public
                  service. We call them Civic Engineers.
                </p>
                <p className="mt-4 text-muted-foreground">
                  Civic Engineers are trained political science graduates who work directly with government officials,
                  aggregate and translate citizen feedback, and ensure that Tarié's technology enhances — rather than
                  replaces — the human relationships at the core of governance. They are the connective tissue between
                  citizens, leaders, and systems. This is the first wave of a professional category that does not yet
                  formally exist in Nigeria. We're building it from scratch.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-8">
                <div className="mb-4 flex items-start gap-4">
                  <Badge variant="secondary" className="shrink-0 text-lg">
                    04
                  </Badge>
                  <h3 className="text-2xl font-semibold">Technology That Makes Democracy Accessible</h3>
                </div>
                <p className="text-muted-foreground">
                  Voting on a development project. Proposing one. Earning recognition — and even employment
                  opportunities — for an exceptional civic contribution. All of this, from a mobile device.
                </p>
                <p className="mt-4 text-muted-foreground">
                  Tarié's platform is designed to make democratic participation literal and tangible for everyday
                  Nigerians — not an abstract civic duty, but an active, rewarded, visible role in shaping their own
                  communities. Where technology has largely bypassed African governance systems, Tarié is building the
                  bridge.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-8">
                <div className="mb-4 flex items-start gap-4">
                  <Badge variant="secondary" className="shrink-0 text-lg">
                    05
                  </Badge>
                  <h3 className="text-2xl font-semibold">
                    A Continent-Wide Conversation About What Change Actually Requires
                  </h3>
                </div>
                <p className="text-muted-foreground">
                  How does Africa produce world-class talent, excellence, and innovation everywhere except within its own
                  governance systems? Karenane doesn't think that's permanent — she thinks it's a design flaw we haven't
                  named clearly enough yet.
                </p>
                <p className="mt-4 text-muted-foreground">
                  Tarié is creating a dedicated channel — through the app and website — for citizens, thinkers,
                  practitioners, and dreamers across Africa to share their ideas on what real change looks like and how
                  it could work. We believe the intellectual capital to transform Africa already exists. We're building
                  the infrastructure to collect, organize, and act on it.
                </p>
                <p className="mt-4 text-muted-foreground">
                  Karenane also writes extensively on the deeper forces shaping Africa's trajectory — including the role
                  of post-colonial epigenetic memory in how institutions behave and how people relate to authority.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="border-b bg-muted/30 px-4 py-16 sm:py-24">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="mb-6 text-3xl font-bold tracking-tight sm:text-4xl">The Vision, Simply Put</h2>
          <div className="space-y-6 text-left text-muted-foreground">
            <p>
              Tarié — Development Reimagined — is a governance innovation initiative built on a simple premise:{' '}
              <span className="font-semibold text-foreground">governance is infrastructure, and infrastructure can be rebuilt.</span>
            </p>
            <p>
              We are modernizing how government operates, how citizens participate, how leaders are developed before they
              serve and honored after, and how the hard-won lessons of one generation are passed deliberately to the
              next. The old trains the young. The young innovates forward. And we measure everything — because we are
              committed not just to change, but to knowing whether it's actually working.
            </p>
            <p className="text-center text-xl font-semibold text-foreground">
              If it works in Nigeria, it works in Africa.
            </p>
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:py-24">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="mb-6 text-3xl font-bold tracking-tight">Connect With the Founder</h2>
          <p className="mb-8 text-muted-foreground">
            Karenane writes on governance, systems thinking, and Africa's transformation. Follow her work, share your
            ideas, and join the conversation.
          </p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button size="lg" asChild>
              <a href="https://medium.com/@karenane" target="_blank" rel="noopener noreferrer">
                Read on Medium
              </a>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <a href="https://substack.com/@karenane" target="_blank" rel="noopener noreferrer">
                Follow on Substack
              </a>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
