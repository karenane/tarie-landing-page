import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  BuildingIcon,
  SmartphoneIcon,
  TrendingUpIcon,
  LeafIcon,
  MessageSquareIcon,
  BrainCircuitIcon,
  ShieldIcon,
  CameraIcon,
  CheckCircleIcon,
  VoteIcon,
  BellIcon,
} from 'lucide-react'

export function Services() {
  return (
    <div className="flex min-h-screen flex-col">
      <section className="border-b bg-gradient-to-b from-background to-muted/20 px-4 py-16 sm:py-24">
        <div className="container mx-auto max-w-4xl text-center">
          <Badge variant="secondary" className="mb-6">
            Our Services
          </Badge>
          <h1 className="mb-6 text-4xl font-extrabold tracking-tight text-balance sm:text-5xl md:text-6xl">
            Reimagining how governance operates and how citizens participate
          </h1>
          <p className="text-lg text-muted-foreground">
            We provide a comprehensive suite of governance infrastructure services — from civic technology platforms,
            security control rooms to economic development consulting — all designed to make democracy work better for
            everyone.
          </p>
        </div>
      </section>

      <section className="border-b px-4 py-16 sm:py-24">
        <div className="container mx-auto max-w-5xl">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold tracking-tight sm:text-4xl">What We Do</h2>
            <p className="text-lg text-muted-foreground">A suite of solutions for modern governance</p>
            <p className="mt-2 text-sm text-muted-foreground">
              Among our platforms, the civic engagement app is the centerpiece — but our vision extends far beyond.
            </p>
          </div>

          <div className="space-y-8">
            <Card>
              <CardContent className="p-8">
                <div className="mb-6 inline-flex size-14 items-center justify-center rounded-lg bg-primary/10">
                  <BuildingIcon className="size-7 text-primary" />
                </div>
                <h3 className="mb-3 text-2xl font-semibold">Governance Infrastructure</h3>
                <p className="text-muted-foreground">
                  Modernized governance systems for state, local, and federal government. We build the digital rails that
                  make governance efficient, transparent, and responsive — from ward-level to the national stage.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-8">
                <div className="mb-6 inline-flex size-14 items-center justify-center rounded-lg bg-primary/10">
                  <SmartphoneIcon className="size-7 text-primary" />
                </div>
                <h3 className="mb-3 text-2xl font-semibold">Civic Technology Platform</h3>
                <p className="text-muted-foreground">
                  Our centerpiece. For the first time, citizens can propose development projects, vote on community
                  priorities, track whether promised projects were actually delivered, and receive official government
                  communications directly — eliminating rumor and misinformation.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-8">
                <div className="mb-6 inline-flex size-14 items-center justify-center rounded-lg bg-primary/10">
                  <TrendingUpIcon className="size-7 text-primary" />
                </div>
                <h3 className="mb-3 text-2xl font-semibold">Economic Development Services</h3>
                <p className="text-muted-foreground">
                  Strategic advisory and digital tools for state governments to attract investment, track development
                  outcomes, and make data-driven economic decisions. We work with development committees and influence
                  policies through evidence.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-8">
                <div className="mb-6 inline-flex size-14 items-center justify-center rounded-lg bg-primary/10">
                  <LeafIcon className="size-7 text-primary" />
                </div>
                <h3 className="mb-3 text-2xl font-semibold">Climate Action & Sustainability</h3>
                <p className="text-muted-foreground">
                  Integrating climate-conscious planning into governance. Our tools help governments track environmental
                  commitments, engage communities in sustainability initiatives, and align development with climate
                  goals.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-8">
                <div className="mb-6 inline-flex size-14 items-center justify-center rounded-lg bg-primary/10">
                  <MessageSquareIcon className="size-7 text-primary" />
                </div>
                <h3 className="mb-3 text-2xl font-semibold">Effective Policy Conversations</h3>
                <p className="text-muted-foreground">
                  Facilitating structured dialogue between citizens and government. No more shouting into the void —
                  every voice is channeled, aggregated, and delivered to decision-makers with clarity and context.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-8">
                <div className="mb-6 inline-flex size-14 items-center justify-center rounded-lg bg-primary/10">
                  <BrainCircuitIcon className="size-7 text-primary" />
                </div>
                <h3 className="mb-3 text-2xl font-semibold">AI-Powered Data Synthesis</h3>
                <p className="text-muted-foreground">
                  We use artificial intelligence to synthesize citizen data — proposals, reports, votes, and feedback —
                  into actionable intelligence before handing it off to officials. Governance decisions backed by real
                  community insight.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-8">
                <div className="mb-6 inline-flex size-14 items-center justify-center rounded-lg bg-primary/10">
                  <ShieldIcon className="size-7 text-primary" />
                </div>
                <h3 className="mb-3 text-2xl font-semibold">AI Policy & Governance</h3>
                <p className="text-muted-foreground">
                  Developing responsible AI policy frameworks for government agencies. We help shape the rules and
                  guidelines that ensure AI is deployed ethically, transparently, and in the public interest across all
                  levels of governance.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-8">
                <div className="mb-6 inline-flex size-14 items-center justify-center rounded-lg bg-primary/10">
                  <CameraIcon className="size-7 text-primary" />
                </div>
                <h3 className="mb-3 text-2xl font-semibold">Security Control Rooms</h3>
                <p className="text-muted-foreground">
                  Integrated digital security command centres for state and local governments. Real-time monitoring,
                  citizen reporting, and coordinated response systems that keep communities safe.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="border-b bg-muted/30 px-4 py-16 sm:py-24">
        <div className="container mx-auto max-w-5xl">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold tracking-tight sm:text-4xl">The Tarié Civic Platform</h2>
            <p className="text-lg text-muted-foreground">At the center of our suite of products</p>
          </div>

          <div className="mb-12 rounded-lg border bg-card p-8">
            <p className="text-lg text-muted-foreground">
              Any Nigerian with a mobile phone will know exactly who represents them at ward, local, state, and federal
              level — with direct contact details and accountability areas.
            </p>
            <p className="mt-6 text-muted-foreground">
              On the mobile app they can report anything and everything that they think the government needs to know
              about so they can act on it quickly, would receive direct communication from their local government
              officials directly to their phones and their apps as long as they've created an account.
            </p>
            <p className="mt-6 text-muted-foreground">
              During registration they have to use their numbers and enter their state of origin and local government for
              direct communication. They will have a "Know your Leaders" section where they get a list of ALL their
              government officials in their states and in all of Nigeria. There will be a contact information for their
              Wards for direct outreaches.
            </p>
            <p className="mt-6 text-muted-foreground">
              They can use the platform like they would any regular app and leave videos, comments, photos and anything
              that requires government attention.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <Card>
              <CardContent className="p-6">
                <div className="mb-4 inline-flex size-12 items-center justify-center rounded-lg bg-primary/10">
                  <SmartphoneIcon className="size-6 text-primary" />
                </div>
                <h3 className="mb-2 text-xl font-semibold">Propose Projects</h3>
                <p className="text-sm text-muted-foreground">
                  Citizens can propose development projects for their community and rally support.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="mb-4 inline-flex size-12 items-center justify-center rounded-lg bg-primary/10">
                  <VoteIcon className="size-6 text-primary" />
                </div>
                <h3 className="mb-2 text-xl font-semibold">Vote on Priorities</h3>
                <p className="text-sm text-muted-foreground">
                  Democratic voting on community priorities — what matters most gets addressed first.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="mb-4 inline-flex size-12 items-center justify-center rounded-lg bg-primary/10">
                  <CheckCircleIcon className="size-6 text-primary" />
                </div>
                <h3 className="mb-2 text-xl font-semibold">Track Delivery</h3>
                <p className="text-sm text-muted-foreground">
                  Track whether promised projects were actually delivered. Real accountability.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="mb-4 inline-flex size-12 items-center justify-center rounded-lg bg-primary/10">
                  <BellIcon className="size-6 text-primary" />
                </div>
                <h3 className="mb-2 text-xl font-semibold">Two-Way Communication</h3>
                <p className="text-sm text-muted-foreground">
                  Citizens report issues and concerns to government. Government communicates directly back to the people.
                  A true two-way street.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:py-24">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="mb-6 text-3xl font-bold tracking-tight sm:text-4xl">Ready to reimagine governance?</h2>
          <p className="mx-auto mb-8 max-w-2xl text-lg text-muted-foreground">
            Whether you're a citizen, government official, or development partner — share your insight with us and be
            part of the change.
          </p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button size="lg" asChild>
              <a href="/#waitlist">Join the App Waitlist</a>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <a
                href="https://docs.google.com/forms/d/1d79suMxK02nxHKCEFFckFUsP8rkBNY428kVbYYj36pE/edit#responses"
                target="_blank"
                rel="noopener noreferrer"
              >
                Share Your Insight
              </a>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
