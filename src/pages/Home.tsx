import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { WaitlistForm } from '@/components/WaitlistForm'
import { Badge } from '@/components/ui/badge'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import {
  CheckCircleIcon,
  BellIcon,
  MapPinIcon,
  UsersIcon,
  VoteIcon,
  ImageIcon,
  ShieldCheckIcon,
  LockIcon,
  ZapIcon,
} from 'lucide-react'
import { Link } from 'react-router-dom'

export function Home() {
  const scrollToWaitlist = () => {
    document.getElementById('waitlist')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="flex min-h-screen flex-col">
      <section className="relative overflow-hidden border-b bg-gradient-to-b from-background to-muted/20 px-4 py-24 sm:py-32">
        <div className="container mx-auto">
          <div className="mx-auto max-w-3xl text-center">
            <Badge variant="secondary" className="mb-6">
              Development Reimagined
            </Badge>
            <h1 className="mb-6 text-4xl font-extrabold tracking-tight text-balance sm:text-5xl md:text-6xl">
              Governance systems built for the people, by the people.
            </h1>
            <p className="mb-8 text-lg leading-7 text-muted-foreground sm:text-xl">
              For decades, Nigeria's governance framework remained inherited and unchanged. Tarié bridges the gap
              between citizens and government — giving every voice a direct path to the leaders who serve them.
            </p>
            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button size="lg" onClick={scrollToWaitlist}>
                Join the Waitlist — It's Free
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link to="/about">Learn More</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b px-4 py-16 sm:py-24">
        <div className="container mx-auto max-w-4xl text-center">
          <p className="text-lg leading-relaxed text-muted-foreground sm:text-xl">
            Nigeria's governance was built on frameworks inherited over 80 years ago — post or pre colonialism systems
            that most leaders were born into. Tarié's aim is to build systems or infrastructure that modernizes how
            citizens and government connect, communicate, and collaborate. Uncompromising civic engagement. Direct
            communication. Governance that fits your community.
          </p>
          <p className="mt-8 text-lg leading-relaxed text-muted-foreground sm:text-xl">
            We're building a two-way platform where citizens can propose and discuss community priorities, while
            government officials communicate directly to the people they serve. No more invisible communities. No more
            unheard voices.
          </p>
        </div>
      </section>

      <section className="border-b px-4 py-16 sm:py-24">
        <div className="container mx-auto">
          <div className="mb-16 text-center">
            <h2 className="mb-4 text-3xl font-bold tracking-tight sm:text-4xl">Who It's For</h2>
            <p className="text-lg text-muted-foreground">Built for everyone in the system</p>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            <Card>
              <CardContent className="p-8">
                <h3 className="mb-4 text-2xl font-semibold">For Citizens</h3>
                <p className="mb-4 text-lg font-medium">Your voice matters. Now it has a direct path.</p>
                <p className="text-muted-foreground">
                  For years, citizens have been far from government — their opinions unheard, their communities
                  invisible. Tarié gives you a direct channel to the officials who serve your ward, your LGA, your
                  state.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-8">
                <h3 className="mb-4 text-2xl font-semibold">For Government Officials</h3>
                <p className="mb-4 text-lg font-medium">Govern smarter. Connect directly.</p>
                <p className="mb-6 text-muted-foreground">
                  The system has so many hiccups it hinders your progress, makes your work invisible, or so cumbersome
                  you can barely focus. Tarié streamlines governance so your good plans actually reach the people.
                </p>
                <ul className="space-y-3">
                  <li className="flex items-start gap-2">
                    <CheckCircleIcon className="mt-0.5 size-5 shrink-0 text-primary" />
                    <span className="text-sm">Direct Communication Channel — Reach your constituents instantly</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircleIcon className="mt-0.5 size-5 shrink-0 text-primary" />
                    <span className="text-sm">
                      Real-Time Community Insights — See what your communities actually need
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircleIcon className="mt-0.5 size-5 shrink-0 text-primary" />
                    <span className="text-sm">Streamlined Governance — Focus on what matters</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="border-b px-4 py-16 sm:py-24">
        <div className="container mx-auto">
          <div className="mb-16 text-center">
            <h2 className="mb-4 text-3xl font-bold tracking-tight sm:text-4xl">App Features</h2>
            <p className="text-lg text-muted-foreground">Everything you need, right in your pocket</p>
            <p className="mt-2 text-sm text-muted-foreground">
              The Tarié mobile app is free for all Nigerians. Download, register, and start engaging with your
              government today.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <Card>
              <CardContent className="p-6">
                <div className="mb-4 inline-flex size-12 items-center justify-center rounded-lg bg-primary/10">
                  <ImageIcon className="size-6 text-primary" />
                </div>
                <h3 className="mb-2 text-lg font-semibold">Report Anything</h3>
                <p className="text-sm text-muted-foreground">
                  Submit reports on infrastructure, security, or any issue requiring government attention — with photos,
                  videos, and comments.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="mb-4 inline-flex size-12 items-center justify-center rounded-lg bg-primary/10">
                  <BellIcon className="size-6 text-primary" />
                </div>
                <h3 className="mb-2 text-lg font-semibold">Direct Notifications</h3>
                <p className="text-sm text-muted-foreground">
                  Receive communications from your local government officials directly to your phone once you've
                  registered your state and LGA.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="mb-4 inline-flex size-12 items-center justify-center rounded-lg bg-primary/10">
                  <MapPinIcon className="size-6 text-primary" />
                </div>
                <h3 className="mb-2 text-lg font-semibold">Location-Based Registration</h3>
                <p className="text-sm text-muted-foreground">
                  Register with your phone number, state of origin, and local government for hyper-relevant, direct
                  communication.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="mb-4 inline-flex size-12 items-center justify-center rounded-lg bg-primary/10">
                  <UsersIcon className="size-6 text-primary" />
                </div>
                <h3 className="mb-2 text-lg font-semibold">Know Your Leaders</h3>
                <p className="text-sm text-muted-foreground">
                  Browse a complete directory of government officials in your state and across Nigeria with contact
                  information.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="mb-4 inline-flex size-12 items-center justify-center rounded-lg bg-primary/10">
                  <VoteIcon className="size-6 text-primary" />
                </div>
                <h3 className="mb-2 text-lg font-semibold">Propose & Vote</h3>
                <p className="text-sm text-muted-foreground">
                  Submit proposals for community development and vote on priorities — contributing directly to
                  governance decisions.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="mb-4 inline-flex size-12 items-center justify-center rounded-lg bg-primary/10">
                  <ZapIcon className="size-6 text-primary" />
                </div>
                <h3 className="mb-2 text-lg font-semibold">Rich Media Sharing</h3>
                <p className="text-sm text-muted-foreground">
                  Share videos, photos, and detailed comments — just like any social app — but directed at driving
                  government action.
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="mt-8 text-center">
            <Badge variant="secondary" className="text-base">
              100% Free • Coming Soon
            </Badge>
          </div>
        </div>
      </section>

      <section className="border-b px-4 py-16 sm:py-24">
        <div className="container mx-auto">
          <div className="mb-16 text-center">
            <ShieldCheckIcon className="mx-auto mb-4 size-12 text-primary" />
            <h2 className="mb-4 text-3xl font-bold tracking-tight sm:text-4xl">Your Data is Protected</h2>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground">Safe, Secure & Democratic</p>
          </div>

          <p className="mx-auto mb-12 max-w-3xl text-center text-muted-foreground">
            Your data is safe and secure on Tarié. Through democratic processes, you can safely engage with government
            officials on the platform without any issues. We are committed to protecting your privacy and ensuring
            transparent, accountable governance.
          </p>

          <div className="grid gap-8 sm:grid-cols-3">
            <div className="text-center">
              <div className="mb-4 inline-flex size-16 items-center justify-center rounded-full bg-primary/10">
                <LockIcon className="size-8 text-primary" />
              </div>
              <h3 className="mb-2 text-lg font-semibold">End-to-End Security</h3>
              <p className="text-sm text-muted-foreground">
                Your data is encrypted and protected with industry-standard security protocols.
              </p>
            </div>

            <div className="text-center">
              <div className="mb-4 inline-flex size-16 items-center justify-center rounded-full bg-primary/10">
                <ShieldCheckIcon className="size-8 text-primary" />
              </div>
              <h3 className="mb-2 text-lg font-semibold">Privacy First</h3>
              <p className="text-sm text-muted-foreground">
                We never share your personal information without your explicit consent.
              </p>
            </div>

            <div className="text-center">
              <div className="mb-4 inline-flex size-16 items-center justify-center rounded-full bg-primary/10">
                <CheckCircleIcon className="size-8 text-primary" />
              </div>
              <h3 className="mb-2 text-lg font-semibold">Democratic Engagement</h3>
              <p className="text-sm text-muted-foreground">
                Engage freely with officials through verified, transparent democratic channels.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b px-4 py-16 sm:py-24">
        <div className="container mx-auto max-w-3xl">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold tracking-tight sm:text-4xl">Frequently Asked Questions</h2>
          </div>

          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="item-1">
              <AccordionTrigger>What is Tarié?</AccordionTrigger>
              <AccordionContent>
                Tarié is a modernized governance infrastructure — a free digital platform that connects citizens
                directly with their government officials. Think of it as a two-way communication bridge where citizens
                can report issues, propose development priorities, and vote on community needs, while government
                officials can communicate directly with their constituents.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-2">
              <AccordionTrigger>Who is Tarié for?</AccordionTrigger>
              <AccordionContent>
                Tarié serves two core user groups: (1) Citizens who want to engage directly with governance, report
                community issues, and contribute to development decisions. (2) Government officials who want to connect
                with their constituents, receive real-time community feedback, and govern more effectively.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-3">
              <AccordionTrigger>Is Tarié free to use?</AccordionTrigger>
              <AccordionContent>
                Yes! Tarié is completely free for all users — both citizens and government officials. Our mission is to
                make civic engagement accessible and democratic for every Nigerian.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-4">
              <AccordionTrigger>How do I register on the app?</AccordionTrigger>
              <AccordionContent>
                Registration is simple. You'll sign up with your phone number, enter your state of origin, and select
                your local government area. This ensures you receive relevant communications from your specific
                government officials and can engage with your community.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-5">
              <AccordionTrigger>What can I do on the Tarié app?</AccordionTrigger>
              <AccordionContent>
                You can report infrastructure issues, security concerns, or anything requiring government attention —
                with photos, videos, and comments. You can browse a directory of all government officials (Know Your
                Leaders), propose and vote on community development priorities, and receive direct communications from
                your local officials.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-6">
              <AccordionTrigger>How is Tarié different from social media?</AccordionTrigger>
              <AccordionContent>
                Unlike social media where you're shouting into the void hoping an official notices, Tarié creates a
                structured, direct channel to the specific government officials responsible for your ward, LGA, and
                state. Every report, proposal, and vote goes directly to the right people.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-7">
              <AccordionTrigger>How does Tarié help government officials?</AccordionTrigger>
              <AccordionContent>
                Tarié streamlines governance by giving officials a direct communication channel to their constituents,
                real-time community insights based on citizen reports and proposals, and reduced reliance on outsourcing
                and bureaucracy — so they can focus on what matters most: serving the people.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </section>

      <section id="waitlist" className="scroll-mt-16 bg-muted/30 px-4 py-16 sm:py-24">
        <div className="container mx-auto">
          <div className="mx-auto grid max-w-5xl gap-12 lg:grid-cols-2 lg:gap-16">
            <div className="flex flex-col justify-center">
              <Badge variant="secondary" className="mb-4 w-fit">
                100% Free • Coming Soon
              </Badge>
              <h2 className="mb-4 text-3xl font-bold tracking-tight sm:text-4xl">
                Get Early Access to the Tarié Mobile App
              </h2>
              <p className="mb-8 text-muted-foreground">
                The Tarié app is completely free for all Nigerians. Report issues, propose priorities, know your
                leaders, and engage directly with your government — all from your phone.
              </p>
              <p className="mb-8 text-muted-foreground">
                Join the waitlist to get early access. Be among the first to experience a new era of civic engagement in
                Nigeria.
              </p>
              <WaitlistForm />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <img
                src="/Splash_screen.png"
                alt="Tarié App Splash Screen"
                className="h-auto w-full rounded-lg border shadow-lg"
              />
              <img
                src="/Propose.png"
                alt="Tarié App Proposals"
                className="h-auto w-full rounded-lg border shadow-lg"
              />
              <img
                src="/Announcement.png"
                alt="Tarié App Announcements"
                className="col-span-2 h-auto w-full rounded-lg border shadow-lg sm:col-span-1"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="border-b px-4 py-16 sm:py-24">
        <div className="container mx-auto text-center">
          <h2 className="mb-6 text-3xl font-bold tracking-tight sm:text-4xl">Ready to reimagine governance?</h2>
          <p className="mx-auto mb-8 max-w-2xl text-lg text-muted-foreground">
            Whether you're a citizen, government official, or development partner — share your insight with us and be
            part of the change.
          </p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button size="lg" onClick={scrollToWaitlist}>
              Join the App Waitlist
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
