"use client"

import HeaderSimple from '@/components/HeaderSimple'
import Footer from '@/components/Footer'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Phone, Mail, MapPin, Clock, Send } from 'lucide-react'
import { useState } from 'react'

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    referredBy: '',
    service: '',
    phone: '',
    message: '',
    date: ''
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    // Validate required fields
    if (!formData.name || !formData.phone) {
      alert("Please fill in required fields: Name and Phone Number")
      return
    }

    const phoneNumber = "+256394717119"
    const whatsappMessage = `New Inquiry from INZOZI Partners Website:
Name: ${formData.name}
Referred by: ${formData.referredBy || 'N/A'}
Service Needed: ${formData.service}
Phone: ${formData.phone}
Message: ${formData.message || 'N/A'}
Date: ${formData.date || 'Not specified'}`

    const encodedMessage = encodeURIComponent(whatsappMessage)
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`
    window.open(whatsappUrl, '_blank')
  }

  const services = [
    'Human Capital',
    'Business Advisory',
    'Media, Brand & Comms Consult',
    'Technology Consult',
    'Grants, Audit & Finance Consult',
    'General Business Appointment',
    'Research / Analyst Consult',
    'Survey',
    'Education Consult'
  ]

  const contactInfo = [
    {
      icon: Phone,
      title: 'Phone',
      details: ['+256 394 717 119'],
      link: 'tel:+256394717119'
    },
    {
      icon: Mail,
      title: 'Email',
      details: ['admin@inzozi.co'],
      link: 'mailto:admin@inzozi.co'
    },
    {
      icon: MapPin,
      title: 'Location',
      details: ['Kampala, Uganda'],
      link: null
    },
    {
      icon: Clock,
      title: 'Business Hours',
      details: ['Mon - Fri: 8AM - 6PM', 'Sat: 9AM - 2PM'],
      link: null
    }
  ]

  return (
    <div className="min-h-screen flex flex-col">
      <HeaderSimple />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative py-20 bg-gradient-to-r from-[var(--corporate-primary)] to-[var(--corporate-accent)]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center text-white">
              <h1 className="text-4xl md:text-5xl font-bold font-['Cinzel'] mb-6">Get In Touch</h1>
              <p className="text-xl md:text-2xl max-w-3xl mx-auto text-gray-100">
                Let's discuss how we can help transform your business
              </p>
            </div>
          </div>
        </section>

        {/* Contact Info Cards */}
        <section className="py-12 bg-white -mt-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {contactInfo.map((info, index) => (
                <Card key={index} className="hover:shadow-xl transition-shadow">
                  <CardContent className="p-6 text-center">
                    <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-[var(--corporate-secondary)]/10 mb-4">
                      <info.icon className="w-7 h-7 text-[var(--corporate-secondary)]" />
                    </div>
                    <h3 className="text-lg font-bold font-['Cinzel'] mb-3">{info.title}</h3>
                    {info.link ? (
                      <a href={info.link} className="text-gray-600 hover:text-[var(--corporate-primary)] transition-colors">
                        {info.details.map((detail, idx) => (
                          <p key={idx}>{detail}</p>
                        ))}
                      </a>
                    ) : (
                      info.details.map((detail, idx) => (
                        <p key={idx} className="text-gray-600 text-sm">{detail}</p>
                      ))
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Form Section */}
        <section className="py-20 bg-gray-50">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold font-['Cinzel'] text-[var(--corporate-primary)] mb-4">
                Request a Quote or Appointment
              </h2>
              <div className="w-20 h-1 bg-[var(--corporate-secondary)] mx-auto"></div>
            </div>

            <Card className="shadow-2xl">
              <CardContent className="p-8 md:p-12">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-3 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="name">Name *</Label>
                      <Input
                        id="name"
                        placeholder="Your full name"
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="referredBy">Referred by? Name / Contact</Label>
                      <Input
                        id="referredBy"
                        placeholder="Who referred you?"
                        value={formData.referredBy}
                        onChange={(e) => setFormData({...formData, referredBy: e.target.value})}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="service">Service Needed</Label>
                      <Select value={formData.service} onValueChange={(value) => setFormData({...formData, service: value})}>
                        <SelectTrigger id="service">
                          <SelectValue placeholder="Select a service" />
                        </SelectTrigger>
                        <SelectContent>
                          {services.map((service, index) => (
                            <SelectItem key={index} value={service}>
                              {service}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-3 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone Number *</Label>
                      <Input
                        id="phone"
                        type="tel"
                        placeholder="+256774486393"
                        value={formData.phone}
                        onChange={(e) => setFormData({...formData, phone: e.target.value})}
                        required
                      />
                    </div>

                    <div className="space-y-2 md:col-span-2">
                      <Label htmlFor="message">Message</Label>
                      <Input
                        id="message"
                        placeholder="Your message"
                        value={formData.message}
                        onChange={(e) => setFormData({...formData, message: e.target.value})}
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="date">Preferred Date (Optional)</Label>
                    <Input
                      id="date"
                      type="date"
                      value={formData.date}
                      onChange={(e) => setFormData({...formData, date: e.target.value})}
                    />
                  </div>

                  <div className="text-center pt-4">
                    <Button 
                      type="submit"
                      size="lg"
                      className="bg-[var(--corporate-secondary)] hover:bg-[var(--corporate-secondary)]/90 text-white px-12 py-6 text-lg"
                    >
                      <Send className="w-5 h-5 mr-2" />
                      Submit via WhatsApp
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Map Section */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold font-['Cinzel'] text-[var(--corporate-primary)] mb-4">
                Visit Our Office
              </h2>
              <div className="w-20 h-1 bg-[var(--corporate-secondary)] mx-auto mb-4"></div>
              <p className="text-lg text-gray-600">
                Head Office: Kampala, Uganda
              </p>
            </div>
            <Card className="overflow-hidden shadow-xl">
              <div className="h-96 bg-gray-200 flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="w-16 h-16 mx-auto mb-4 text-[var(--corporate-primary)]" />
                  <p className="text-xl font-['Cinzel'] text-gray-700">Kampala, Uganda</p>
                  <p className="text-gray-600 mt-2">Registration Number: 80034583739711</p>
                </div>
              </div>
            </Card>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}