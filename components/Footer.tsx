'use client'
import { motion } from 'framer-motion'
import { Badge } from '@/components/ui/badge'
import { Phone, Mail, MapPin, Snowflake, UserRoundCog } from 'lucide-react'
import Link from "next/link"

export default function Footer() {
  return (
    <motion.footer initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ duration: 0.6 }} className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 relative">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-3 mb-6">
              <motion.div >
               <img src="/logo-white.svg" alt="logo" className='w-[80%]'/>
              </motion.div>
               </div>
            <p className="text-gray-300 mb-6">Leading integrated cold chain solutions provider across Saudi Arabia, enabling smarter logistics through technology and service excellence.</p>
            <div className="flex flex-wrap gap-3">
              {['Jeddah HQ', 'Riyadh', 'Dammam'].map((loc) => (
                <Badge key={loc} className="bg-white/10 text-white border border-white/10">{loc}</Badge>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-bold mb-4 text-lg">Sub-Brands</h3>
            <ul className="space-y-3 text-gray-300">
              {['MS1 Thermo Care™', 'MS1 Box Craft™', 'MS1 Cool Care™'].map((brand) => (
                <li key={brand} className="hover:text-blue-400 transition-colors cursor-pointer">{brand}</li>
              ))}
            </ul>
          </div>

          <div >
            <h3 className="font-bold mb-4 text-lg">Contact Info</h3>
            <ul className="space-y-4 text-gray-300">
              <li className="flex items-center"><Phone className="h-4 w-4 mr-3 text-blue-400" /> <span className="text-white font-medium">+966 57 030 9983</span></li>
              <li className="flex items-center"><Mail className="h-4 w-4 mr-3 text-blue-400" /> <span>muhammadsaleef@markazsulaiman.com</span></li>
              <li className="flex items-center"><MapPin className="h-4 w-4 mr-3 text-blue-400" /> <span>Jeddah • Riyadh • Dammam</span></li>
            </ul>
          </div>

          <div >
            <h3 className="font-bold mb-4 text-lg">Other Links</h3>
            <ul className="space-y-4 text-gray-300">

              <li className="flex items-center">    
                <Link href="/admin-login" className="flex items-center">
                <UserRoundCog className="h-4 w-4 mr-3 text-blue-400" />
                <span>Admin Login</span>
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 text-sm text-gray-400">© {new Date().getFullYear()} MS1 Cold Chain Technologies. All rights reserved.</div>
      </div>
    </motion.footer>
  )
}
