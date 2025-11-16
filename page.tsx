"use client"

import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Hero from '@/components/Hero'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import Link from 'next/link'
import { CheckCircle, Lightbulb, Users, Leaf, ArrowRight, TrendingUp, Megaphone, BarChart3 } from 'lucide-react'
import { motion } from 'framer-motion'

export default function Home() {
  const features = [
    {
      icon: CheckCircle,
      title: 'Quality Assurance',
      description: 'Rigorous quality control processes'
    },
    {
      icon: Lightbulb,
      title: 'Innovative Solutions',
      description: 'Cutting-edge technologies'
    },
    {
      icon: Users,
      title: 'Expert Team',
      description: 'Highly skilled professionals'
    },
    {
      icon: Leaf,
      title: 'Sustainable Practices',
      description: 'Culture-conscious tailored solutions'
    }
  ]

  const services = [
    {
      icon: TrendingUp,
      title: 'Management Consulting',
      description: 'Optimizing Operations, Seize Asymmetric Advantage, Culture, Sustainable Growth at Scale.',
      number: '01'
    },
    {
      icon: Megaphone,
      title: 'Branding, Comms & Media',
      description: 'Strategic Brand Identity, Precision Media Convergence, Unbreakable Audience Connections.',
      number: '02'
    },
    {
      icon: BarChart3,
      title: 'Research & Business Intelligence',
      description: 'Positioned to Sharpen Your Competitive Edge.',
      number: '03'
    }
  ]

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1">
        <Hero />

        {/* About Section */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-16 items-center">
              {/* Left - Visual Block */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="relative"
              >
                <div className="relative aspect-[4/3] bg-black">
                  {/* Yellow accent strip */}
                  <div className="absolute left-0 top-1/3 w-full h-24 bg-[var(--corporate-secondary)]" />
                  
                  {/* Content overlay */}
                  <div className="absolute inset-0 flex flex-col justify-between p-8 text-white">
                    <div>
                      <div className="text-sm font-bold mb-2">ABOUT US</div>
                      <div className="w-12 h-1 bg-[var(--corporate-secondary)]" />
                    </div>
                    <div>
                      <div className="text-4xl font-bold font-['Cinzel'] mb-2">Major Business</div>
                      <div className="text-lg text-gray-300">Impact & Growth Consulting</div>
                    </div>
                  </div>
                </div>
              </motion.div>
              
              {/* Right - Text Content */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
              >
                <div className="mb-6">
                  <div className="inline-block px-6 py-2 bg-black text-[var(--corporate-secondary)] font-bold text-sm mb-4">
                    WHO WE ARE
                  </div>
                </div>

                <h2 className="text-3xl md:text-4xl font-bold font-['Cinzel'] text-black mb-6">
                  Major Business, Impact & Growth Consulting firm in the heart of Africa
                </h2>
                
                <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                  Our advisory services deliver adept counsel and assistance to both individuals and organizations who are striving to make knowledgeable determinations.
                </p>
                
                <div className="grid sm:grid-cols-2 gap-6 mb-8">
                  {features.map((feature, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      viewport={{ once: true }}
                      className="flex items-start gap-3"
                    >
                      <div className="flex-shrink-0">
                        <div className="w-12 h-12 bg-black flex items-center justify-center">
                          <feature.icon className="w-6 h-6 text-[var(--corporate-secondary)]" />
                        </div>
                      </div>
                      <div>
                        <h4 className="font-bold text-black mb-1">{feature.title}</h4>
                        <p className="text-sm text-gray-600">{feature.description}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>

                <Button 
                  asChild
                  size="lg"
                  className="bg-black hover:bg-black/90 text-white"
                >
                  <Link href="/about" className="flex items-center gap-2">
                    Learn More About Us
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </Button>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="mb-16"
            >
              <div className="inline-block px-6 py-2 bg-black text-[var(--corporate-secondary)] font-bold text-sm mb-6">
                WHAT WE DO
              </div>
              <h2 className="text-3xl md:text-4xl font-bold font-['Cinzel'] text-black mb-4">
                Our Services
              </h2>
            </motion.div>
            
            <div className="grid md:grid-cols-3 gap-8">
              {services.map((service, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card className="h-full overflow-hidden hover:shadow-xl transition-all duration-300 group border-0">
                    {/* Header Block */}
                    <div className="h-48 bg-black relative overflow-hidden">
                      <div className="absolute top-6 left-6">
                        <div className="text-6xl font-bold font-['Cinzel'] text-[var(--corporate-secondary)]">
                          {service.number}
                        </div>
                      </div>
                      <div className="absolute bottom-6 right-6">
                        <service.icon className="w-16 h-16 text-white/20" />
                      </div>
                      {/* Yellow accent */}
                      <div className="absolute bottom-0 left-0 w-full h-2 bg-[var(--corporate-secondary)] group-hover:h-4 transition-all duration-300" />
                    </div>
                    
                    <CardContent className="p-6">
                      <h3 className="text-xl font-bold font-['Cinzel'] text-black mb-3">
                        {service.title}
                      </h3>
                      <p className="text-gray-600 mb-4 leading-relaxed">
                        {service.description}
                      </p>
                      <Link 
                        href="/services" 
                        className="text-black font-bold flex items-center gap-2 hover:gap-3 transition-all"
                      >
                        Learn More
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center mt-12"
            >
              <Button 
                asChild
                size="lg"
                className="bg-black hover:bg-black/90 text-white"
              >
                <Link href="/services">View All Services</Link>
              </Button>
            </motion.div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-black text-white relative overflow-hidden">
          {/* Yellow accent elements */}
          <div className="absolute top-0 left-0 w-2 h-full bg-[var(--corporate-secondary)]" />
          <div className="absolute bottom-0 right-0 w-64 h-64 bg-[var(--corporate-secondary)]/10" />
          
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <div className="inline-block px-6 py-2 bg-[var(--corporate-secondary)] text-black font-bold text-sm mb-8">
                GET STARTED
              </div>
              
              <h2 className="text-3xl md:text-5xl font-bold font-['Cinzel'] mb-6">
                Ready to Transform Your Business?
              </h2>
              <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
                Get in touch with our team to discuss how we can help you achieve your goals
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button 
                  asChild
                  size="lg"
                  className="bg-[var(--corporate-secondary)] hover:bg-[var(--corporate-secondary)]/90 text-black text-lg px-8"
                >
                  <Link href="/contact">Get a Quote</Link>
                </Button>
                <Button 
                  asChild
                  size="lg"
                  variant="outline"
                  className="border-2 border-white text-white hover:bg-white hover:text-black text-lg px-8"
                >
                  <Link href="/services">Explore Services</Link>
                </Button>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}