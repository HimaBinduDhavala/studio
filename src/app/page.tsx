import Image from "next/image"
import { Navigation } from "@/components/navigation"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ArrowRight, Brain, Smartphone, Users, Globe, Activity, ShieldCheck, Heart } from "lucide-react"
import { PlaceHolderImages } from "@/lib/placeholder-images"

export default function Home() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-wellness')

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-20 pb-24 lg:pt-32 lg:pb-40">
        <div className="container mx-auto px-4 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="flex-1 space-y-8 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary font-bold text-xs uppercase tracking-widest animate-in fade-in slide-in-from-top-4 duration-1000">
                <ShieldCheck className="h-4 w-4" /> Trusted Student Resource
              </div>
              <h1 className="font-headline text-5xl lg:text-8xl font-black leading-[1.1] text-foreground animate-in fade-in slide-in-from-left-8 duration-1000 delay-200">
                Focus on what <span className="text-primary underline decoration-primary/20 underline-offset-8">matters</span>.
              </h1>
              <p className="text-xl text-muted-foreground max-w-xl mx-auto lg:mx-0 leading-relaxed animate-in fade-in slide-in-from-left-8 duration-1000 delay-500">
                Empowering students to build healthier digital habits. Calculate your wellness score and join challenges to reclaim your attention.
              </p>
              <div className="flex flex-wrap justify-center lg:justify-start gap-4 pt-4 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-700">
                <Button size="lg" className="rounded-full px-10 h-16 text-lg font-bold shadow-2xl shadow-primary/30 btn-hover-effect" asChild>
                  <Link href="/assessment">
                    Get Your Score <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" className="rounded-full px-10 h-16 text-lg border-2 hover:bg-white btn-hover-effect" asChild>
                  <Link href="/detox">Explore Challenges</Link>
                </Button>
              </div>
            </div>
            <div className="flex-1 w-full relative group animate-in fade-in zoom-in duration-1000 delay-300">
              <div className="absolute -inset-4 bg-primary/10 rounded-[60px] blur-3xl group-hover:bg-primary/20 transition-colors" />
              <div className="relative aspect-[4/3] overflow-hidden rounded-[56px] shadow-[0_32px_64px_-16px_rgba(0,0,0,0.1)] border-4 border-white">
                <Image
                  src={heroImage?.imageUrl || "https://picsum.photos/seed/wellness/800/600"}
                  alt={heroImage?.description || "Digital Wellness Hero"}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  priority
                  data-ai-hint="mindful lifestyle"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Section */}
      <section className="py-32 bg-secondary/30 relative">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
            <h2 className="text-4xl lg:text-6xl font-bold font-headline">Education for a Digital Age</h2>
            <p className="text-muted-foreground text-lg">Understanding the science behind digital habits and their impact on your success.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {[
              {
                icon: Smartphone,
                title: "Usage Patterns",
                desc: "Identify early warning signs like phantom vibrations and compulsive checking to reclaim control.",
                color: "bg-blue-500",
                lightColor: "bg-blue-50"
              },
              {
                icon: Brain,
                title: "Cognitive Health",
                desc: "Learn how excessive screen time reshapes attention spans and disrupts circadian rhythms.",
                color: "bg-indigo-500",
                lightColor: "bg-indigo-50"
              },
              {
                icon: Heart,
                title: "Wellbeing Goals",
                desc: "Align your habits with Global Sustainability Goal 3: Good Health and Quality Education.",
                color: "bg-emerald-500",
                lightColor: "bg-emerald-50"
              }
            ].map((feature, i) => (
              <Card key={i} className="border-none shadow-xl hover:shadow-2xl transition-all duration-500 bg-white/80 backdrop-blur-sm group hover:-translate-y-3">
                <CardContent className="pt-10">
                  <div className={`h-16 w-16 rounded-[22px] ${feature.lightColor} flex items-center justify-center mb-8 transition-transform group-hover:scale-110 group-hover:rotate-6`}>
                    <feature.icon className={`h-8 w-8 ${feature.color.replace('bg-', 'text-')}`} />
                  </div>
                  <h3 className="text-2xl font-bold mb-4">{feature.title}</h3>
                  <p className="text-muted-foreground leading-relaxed text-sm">{feature.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24">
        <div className="container mx-auto px-4 text-center">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { label: "Community Members", value: "12k+" },
              { label: "Detox Success Rate", value: "84%" },
              { label: "Focus Improved By", value: "40%" }
            ].map((stat, i) => (
              <div key={i} className="space-y-2">
                <div className="text-5xl font-black text-primary">{stat.value}</div>
                <div className="text-sm font-bold text-muted-foreground uppercase tracking-widest">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-32">
        <div className="container mx-auto px-4">
          <div className="bg-foreground rounded-[64px] py-24 px-8 text-white relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-[600px] h-[600px] bg-primary/20 rounded-full blur-[120px]" />
            <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-[400px] h-[400px] bg-accent/20 rounded-full blur-[100px]" />
            
            <div className="relative z-10 max-w-3xl mx-auto text-center space-y-10">
              <h2 className="text-5xl lg:text-7xl font-bold font-headline leading-tight">Reclaim your <br/><span className="text-primary italic">attention</span> today.</h2>
              <p className="text-xl opacity-80 leading-relaxed max-w-2xl mx-auto">
                Join thousands of students who have discovered a better balance. Take the first step with our AI-powered assessment tool.
              </p>
              <div className="flex justify-center pt-6">
                <Button size="lg" className="rounded-full px-12 h-20 text-2xl font-black bg-primary hover:bg-white hover:text-foreground hover:scale-105 transition-all shadow-2xl" asChild>
                  <Link href="/assessment">Start Assessment Now</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="py-20 border-t bg-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-12">
            <div className="flex items-center gap-3">
              <div className="rounded-2xl bg-primary p-2 text-white shadow-lg">
                <Activity className="h-6 w-6" />
              </div>
              <span className="font-headline text-2xl font-black tracking-tight">MindfulScreen</span>
            </div>
            <div className="flex gap-8 text-sm font-bold text-muted-foreground">
              <Link href="/" className="hover:text-primary transition-colors">Home</Link>
              <Link href="/assessment" className="hover:text-primary transition-colors">Score</Link>
              <Link href="/detox" className="hover:text-primary transition-colors">Detox</Link>
              <Link href="/feedback" className="hover:text-primary transition-colors">Feedback</Link>
            </div>
          </div>
          <p className="text-muted-foreground text-center text-sm">© 2024 MindfulScreen. Built for a smarter, more balanced student life.</p>
        </div>
      </footer>
    </div>
  )
}