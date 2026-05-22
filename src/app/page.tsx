
import Image from "next/image"
import { Navigation } from "@/components/navigation"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ArrowRight, Brain, Smartphone, Users, Globe } from "lucide-react"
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
              <h1 className="font-headline text-5xl lg:text-7xl font-bold leading-tight text-primary">
                Balance your screen time, <span className="text-accent">protect your mind.</span>
              </h1>
              <p className="text-xl text-muted-foreground max-w-xl leading-relaxed">
                Take control of your digital life. Understand the impact of technology on your mental health and start your journey towards a healthier relationship with screens.
              </p>
              <div className="flex flex-wrap gap-4 pt-4">
                <Button size="lg" className="rounded-full px-8" asChild>
                  <Link href="/assessment">
                    Get Your Score <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" className="rounded-full px-8" asChild>
                  <Link href="/detox">Join the 7-Day Challenge</Link>
                </Button>
              </div>
            </div>
            <div className="flex-1 w-full">
              <div className="relative aspect-[16/10] overflow-hidden rounded-[40px] shadow-2xl">
                <Image
                  src={heroImage?.imageUrl || "https://picsum.photos/seed/wellness/800/500"}
                  alt={heroImage?.description || "Digital Wellness Hero"}
                  fill
                  className="object-cover"
                  priority
                  data-ai-hint="mindful wellness"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Educational Grid */}
      <section className="py-20 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="mb-16 text-center max-w-2xl mx-auto">
            <h2 className="text-4xl font-bold mb-4">Educational Education Hub</h2>
            <p className="text-muted-foreground text-lg">Knowledge is the first step towards a healthier digital lifestyle.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="border-none shadow-xl hover:shadow-2xl transition-shadow bg-white">
              <CardHeader>
                <div className="h-12 w-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary mb-4">
                  <Smartphone className="h-6 w-6" />
                </div>
                <CardTitle className="text-2xl">Digital Addiction Symptoms</CardTitle>
                <CardDescription>Recognizing the warning signs early.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-muted-foreground">Persistent urge to check your phone, neglecting responsibilities, and feelings of anxiety when offline are key signs of digital dependency.</p>
              </CardContent>
            </Card>

            <Card className="border-none shadow-xl hover:shadow-2xl transition-shadow bg-white">
              <CardHeader>
                <div className="h-12 w-12 rounded-2xl bg-accent/10 flex items-center justify-center text-accent mb-4">
                  <Brain className="h-6 w-6" />
                </div>
                <CardTitle className="text-2xl">Mental Health Effects</CardTitle>
                <CardDescription>How screens impact your cognitive well-being.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-muted-foreground">Excessive screen time is linked to disrupted sleep patterns, reduced attention spans, and increased rates of depression and isolation.</p>
              </CardContent>
            </Card>

            <Card className="border-none shadow-xl hover:shadow-2xl transition-shadow bg-white">
              <CardHeader>
                <div className="h-12 w-12 rounded-2xl bg-secondary-foreground/10 flex items-center justify-center text-secondary-foreground mb-4">
                  <Globe className="h-6 w-6" />
                </div>
                <CardTitle className="text-2xl">SDG 3 & 4 Connections</CardTitle>
                <CardDescription>Global goals for health and education.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-muted-foreground">Digital wellness directly supports Sustainable Development Goals for Good Health (SDG 3) and Quality Education (SDG 4) for all.</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 text-center">
        <div className="container mx-auto px-4">
          <div className="bg-primary rounded-[40px] py-16 px-8 text-primary-foreground relative overflow-hidden">
            <div className="relative z-10 max-w-3xl mx-auto space-y-6">
              <h2 className="text-4xl font-bold">Ready to take the first step?</h2>
              <p className="text-xl opacity-90">Calculate your digital wellness score today and receive AI-powered suggestions tailored just for you.</p>
              <Button size="lg" variant="secondary" className="rounded-full px-12 text-primary font-bold hover:bg-white" asChild>
                <Link href="/assessment">Start Assessment</Link>
              </Button>
            </div>
            {/* Abstract decorative shapes could go here */}
          </div>
        </div>
      </section>

      <footer className="py-12 border-t">
        <div className="container mx-auto px-4 text-center text-muted-foreground">
          <p>© 2024 MindfulScreen. Empowering digital well-being for students everywhere.</p>
        </div>
      </footer>
    </div>
  )
}
