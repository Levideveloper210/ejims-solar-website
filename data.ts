import { Sun, Wrench, ShoppingBag, Zap, SearchCheck, Cpu } from 'lucide-react'
export const PHONE = '0907 145 9656'
export const TEL = 'tel:+2349071459656'
const WHATSAPP = '2349071459656'
export const wa = (text = "Hello EJIMS Solar Solutions, I visited your website and I'm interested in your solar services. I would like to make an enquiry and request a quotation.") =>
  `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`
export const waFor = (s: string) => wa(`Hello EJIMS Solar Solutions, I visited your website and I'm interested in ${s}. I would like to request a quotation.`)
export const MAP = 'https://www.google.com/maps/dir/?api=1&destination=F2JR%2B53+Owerri'
export const services = [
  { title: 'Solar installation', icon: Sun, text: 'Professional solar installation solutions for homes and businesses.', benefit: 'Tell us what you want to power and discuss a setup for your property.' },
  { title: 'Solar panel maintenance', icon: Wrench, text: 'Maintenance to help keep solar systems operating properly.', benefit: 'Useful when dust builds up or your system is not performing as it used to.' },
  { title: 'Solar equipment sales', icon: ShoppingBag, text: 'Solar equipment and related electrical products.', benefit: 'Ask about the items your system needs.' },
  { title: 'Electrical services', icon: Zap, text: 'Electrical solutions for residential and commercial needs.', benefit: 'One contact for your electrical and solar enquiries.' },
  { title: 'Solar system inspection', icon: SearchCheck, text: 'Assessment and inspection enquiries for existing installations.', benefit: 'Describe the fault or concern before you decide on next steps.' },
  { title: 'Automation solutions', icon: Cpu, text: 'Electrical automation and smart technology solutions.', benefit: 'Share what you would like to control and discuss the options.' },
]
export const reviews = [
  ['Ojukwu Samuel', 'He delivered awesome service installed solar in my 2 house and it has been great so far.'],
  ['Chialuka Miracle', "Professional, reliable, and delivers quality work. I'm very satisfied with the service. Highly recommended."],
  ['Ejimonye Cynthia Chisom', 'Quality work he delivered for me yesterday morning.'],
]
export const photos: string[] = []
