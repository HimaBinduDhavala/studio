
import Image from "next/image"
import { Navigation } from "@/components/navigation"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ArrowRight, Brain, Smartphone, Users, Globe, Activity } from "lucide-react"
import { PlaceHolderImages } from "@/lib/placeholder-images"

export default function Home() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-wellness')

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative overflow-hidden py-16 lg:py-24">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="flex-1 space-y-6">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary font-bold text-sm uppercase tracking-wider mb-2">
                <Activity className="h-4 w-4" /> Digital Wellness Hub
              </div>
              <h1 className="font-headline text-5xl lg:text-7xl font-bold leading-tight text-primary">
                Balance your screen time, <span className="text-accent">protect your mind.</span>
              </h1>
              <p className="text-xl text-muted-foreground max-w-xl leading-relaxed">
                Empowering students to build healthier digital habits. Calculate your wellness score and join challenges to reclaim your attention.
              </p>
              <div className="flex flex-wrap gap-4 pt-4">
                <Button size="lg" className="rounded-full px-8 h-14 text-lg font-bold shadow-xl shadow-primary/20" asChild>
                  <Link href="/assessment">
                    Get Your Score <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" className="rounded-full px-8 h-14 text-lg border-2" asChild>
                  <Link href="/detox">Join Challenge</Link>
                </Button>
              </div>
            </div>
            <div className="flex-1 w-full">
              <div className="relative aspect-[16/10] overflow-hidden rounded-[48px] shadow-2xl rotate-1 group hover:rotate-0 transition-transform duration-500">
                <Image
                  src={heroImage?.imageUrl || "https://picsum.photos/seed/wellness/800/500"}
                  alt={heroImage?.description || "Digital Wellness Hero"}
                  fill
                  className="object-cover"
                  priority
                  data-ai-hint="mindful wellness"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Section */}
      <section className="py-24 bg-secondary/20">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <h2 className="text-4xl lg:text-5xl font-bold font-headline">Education for a Digital Age</h2>
            <p className="text-muted-foreground text-lg">Understanding the science behind digital addiction and its impact on student success.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="border-none shadow-xl hover:shadow-2xl transition-all duration-300 bg-white group hover:-translate-y-2">
              <CardHeader>
                <div className="h-14 w-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary mb-6 transition-transform group-hover:scale-110 group-hover:rotate-3">
                  <Smartphone className="h-7 w-7" />
                </div>
                <CardTitle className="text-2xl font-bold">Addiction Signs</CardTitle>
                <CardDescription>Identifying early warning patterns.</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">Recognizing phantom vibrations, compulsive checking, and emotional distress when away from devices are crucial steps in reclaiming control.</p>
              </CardContent>
            </Card>

            <Card className="border-none shadow-xl hover:shadow-2xl transition-all duration-300 bg-white group hover:-translate-y-2">
              <CardHeader>
                <div className="h-14 w-14 rounded-2xl bg-accent/10 flex items-center justify-center text-accent mb-6 transition-transform group-hover:scale-110 group-hover:rotate-3">
                  <Brain className="h-7 w-7" />
                </div>
                <CardTitle className="text-2xl font-bold">Mental Impact</CardTitle>
                <CardDescription>How screens reshape our cognitive health.</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">Excessive usage is scientifically linked to decreased attention spans, disrupted circadian rhythms, and increased symptoms of anxiety and isolation.</p>
              </CardContent>
            </Card>

            <Card className="border-none shadow-xl hover:shadow-2xl transition-all duration-300 bg-white group hover:-translate-y-2">
              <CardHeader>
                <div className="h-14 w-14 rounded-2xl bg-emerald-100 flex items-center justify-center text-emerald-600 mb-6 transition-transform group-hover:scale-110 group-hover:rotate-3">
                  <Globe className="h-7 w-7" />
                </div>
                <CardTitle className="text-2xl font-bold">Global Goals</CardTitle>
                <CardDescription>Connecting to SDG 3 & 4.</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">Promoting digital balance directly supports SDG 3 (Good Health and Wellbeing) and SDG 4 (Quality Education) for a more resilient future generation.</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="bg-primary rounded-[48px] py-20 px-8 text-primary-foreground relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-[600px] h-[600px] bg-white/10 rounded-full blur-[100px]" />
            <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-[400px] h-[400px] bg-accent/20 rounded-full blur-[80px]" />
            
            <div className="relative z-10 max-w-3xl mx-auto text-center space-y-8">
              <h2 className="text-4xl lg:text-6xl font-bold font-headline">Reclaim your attention today.</h2>
              <p className="text-xl opacity-90 leading-relaxed max-w-2xl mx-auto">
                Join thousands of students who have discovered a better balance. Take the first step with our AI-powered assessment tool.
              </p>
              <div className="flex justify-center pt-4">
                <Button size="lg" variant="secondary" className="rounded-full px-12 h-16 text-xl font-black text-primary hover:bg-white hover:scale-105 transition-all shadow-xl" asChild>
                  <Link href="/assessment">Start Assessment Now</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="py-16 border-t">
        <div className="container mx-auto px-4 text-center space-y-4">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="rounded-lg bg-primary p-1.5 text-primary-foreground">
              <Activity className="h-5 w-5" />
            </div>
            <span className="font-headline text-lg font-bold">MindfulScreen</span>
          </div>
          <p className="text-muted-foreground">© 2024 MindfulScreen. Empowering digital well-being for a smarter future.</p>
        </div>
      </footer>
    </div>
  )
}
