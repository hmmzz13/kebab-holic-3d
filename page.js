'use client'

import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion'
import gsap from 'gsap'
import {
  Phone, MapPin, Clock, Star, Menu as MenuIcon, X, ArrowRight, ArrowUpRight,
  ChevronLeft, ChevronRight, Wheat, Flame, Leaf, ShieldCheck, UtensilsCrossed,
  Zap, Umbrella, Dog, Users, ShoppingBag, Timer, Instagram, Facebook, Quote,
  Navigation, FlaskConical, Plus, Beef, Sandwich, CupSoda, Drumstick, Cookie, Pizza,
} from 'lucide-react'

// Vraie vidéo HD (broche de viande qui tourne) + secours + poster réel
// Photo bannière fournie par le client (assortiment KEBAB HOLIC)
const HERO_IMG = 'https://customer-assets-gfyr7b9c.emergentagent.net/job_holic-3d-showcase/artifacts/bimbnftw_imgi_77_image.webp'

// Vraies photos produits du client
const PIMG = {
  p1: 'https://customer-assets-gfyr7b9c.emergentagent.net/job_holic-3d-showcase/artifacts/hlo85rcc_imgi_47_image.webp',
  p2: 'https://customer-assets-gfyr7b9c.emergentagent.net/job_holic-3d-showcase/artifacts/4bomexg7_imgi_46_image.webp',
  p3: 'https://customer-assets-gfyr7b9c.emergentagent.net/job_holic-3d-showcase/artifacts/gfwluovb_imgi_52_image.webp',
  p4: 'https://customer-assets-gfyr7b9c.emergentagent.net/job_holic-3d-showcase/artifacts/f3haf1zr_imgi_54_image.jpg',
  p5: 'https://customer-assets-gfyr7b9c.emergentagent.net/job_holic-3d-showcase/artifacts/ipdks6x5_imgi_125_image.jpg',
}

// Vraies photos des assiettes du client
const ASSIMG = {
  escalope: 'https://customer-assets-gfyr7b9c.emergentagent.net/job_holic-3d-showcase/artifacts/4qv9n0a2_imgi_142_image.webp',
  adana: 'https://customer-assets-gfyr7b9c.emergentagent.net/job_holic-3d-showcase/artifacts/83v6t4s8_imgi_138_image.webp',
  agneau: 'https://customer-assets-gfyr7b9c.emergentagent.net/job_holic-3d-showcase/artifacts/jiw4kpoy_imgi_139_image.webp',
  mix: 'https://customer-assets-gfyr7b9c.emergentagent.net/job_holic-3d-showcase/artifacts/oxs03of1_imgi_140_image.webp',
  cotelette: 'https://customer-assets-gfyr7b9c.emergentagent.net/job_holic-3d-showcase/artifacts/a89rjdqg_imgi_141_image.webp',
  poulet: 'https://customer-assets-gfyr7b9c.emergentagent.net/job_holic-3d-showcase/artifacts/h8mys7j5_imgi_147_image.webp',
  mixte: 'https://customer-assets-gfyr7b9c.emergentagent.net/job_holic-3d-showcase/artifacts/vnix5710_imgi_146_image%20%281%29.webp',
  kofte: 'https://customer-assets-gfyr7b9c.emergentagent.net/job_holic-3d-showcase/artifacts/mdcod8f1_imgi_145_image%20%281%29.webp',
}

// Spéciaux, hamburgers & sandwichs (photos client)
const SPIMG = {
  lahmacunMenu: 'https://customer-assets-gfyr7b9c.emergentagent.net/job_holic-3d-showcase/artifacts/t5rj0k8w_imgi_128_image.jpg',
  tacosMenu: 'https://customer-assets-gfyr7b9c.emergentagent.net/job_holic-3d-showcase/artifacts/9r21znl3_imgi_129_image.jpg',
  hamburgerMenu: 'https://customer-assets-gfyr7b9c.emergentagent.net/job_holic-3d-showcase/artifacts/2e8wr0q7_imgi_133_image.jpg',
  tacos: 'https://customer-assets-gfyr7b9c.emergentagent.net/job_holic-3d-showcase/artifacts/kptau3mu_imgi_130_image.webp',
  sandwichAdana: 'https://customer-assets-gfyr7b9c.emergentagent.net/job_holic-3d-showcase/artifacts/k46o53dy_imgi_134_image.webp',
  lahmacun: 'https://customer-assets-gfyr7b9c.emergentagent.net/job_holic-3d-showcase/artifacts/0kox553j_imgi_127_image.webp',
  hamburger: 'https://customer-assets-gfyr7b9c.emergentagent.net/job_holic-3d-showcase/artifacts/mkv143yj_imgi_132_image.webp',
  sandwichAgneau: 'https://customer-assets-gfyr7b9c.emergentagent.net/job_holic-3d-showcase/artifacts/avegxveg_imgi_135_image.webp',
  sandwichEscalope: 'https://customer-assets-gfyr7b9c.emergentagent.net/job_holic-3d-showcase/artifacts/j0dt6kjn_imgi_133_image%20%281%29.webp',
  menuEnfant: 'https://customer-assets-gfyr7b9c.emergentagent.net/job_holic-3d-showcase/artifacts/ak9lugvl_imgi_146_image.webp',
}

// Desserts (photos client)
const DESIMG = {
  rizaulait: 'https://customer-assets-gfyr7b9c.emergentagent.net/job_holic-3d-showcase/artifacts/7qak0riy_imgi_138_image%20%281%29.webp',
  trilece: 'https://customer-assets-gfyr7b9c.emergentagent.net/job_holic-3d-showcase/artifacts/phy3w8ik_imgi_139_image%20%281%29.webp',
}

// Nouveaux plats ajoutés par le client (photos fournies)
const NEWIMG = {
  bombeHeisenberg: '/menu-ajouts/bombe-heisenberg.webp',
  lahmacunViande: '/menu-ajouts/lahmacun-viande.webp',
  assietteFalafel: '/menu-ajouts/assiette-falafel.webp',
  blueBowl: '/menu-ajouts/the-blue-bowl.webp',
  brochetteAgneau: '/menu-ajouts/brochette-agneau.webp',
}

const LOGO = 'https://customer-assets.emergentagent.com/job_f829ae2d-0846-4b0a-8ac7-36a024f1f4a2/artifacts/tj4rtmfg_logo%20kebabholicc.jpg'
const PHONE_DISPLAY = '03 88 12 31 43'
const PHONE_TEL = 'tel:+33388123143'
const MAPS_DIR = 'https://www.google.com/maps/dir/?api=1&destination=279+Route+de+Schirmeck+67200+Strasbourg'
const MAPS_EMBED = 'https://www.google.com/maps?q=279%20Route%20de%20Schirmeck%2067200%20Strasbourg&output=embed'
const ELF_ID = '' // <- ID du widget Elfsight pour la synchro live des avis Google

const IMG = {
  spit: 'https://images.pexels.com/photos/30328049/pexels-photo-30328049.png?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
  sandwich: 'https://images.unsplash.com/photo-1554433607-66b5efe9d304?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzMjV8MHwxfHNlYXJjaHwxfHxrZWJhYiUyMHNhbmR3aWNofGVufDB8fHxibGFja3wxNzgxODgxOTA2fDA&ixlib=rb-4.1.0&q=85',
  wrap: 'https://images.unsplash.com/photo-1574343635105-4cf2ea136b8b?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzMjV8MHwxfHNlYXJjaHwzfHxrZWJhYiUyMHNhbmR3aWNofGVufDB8fHxibGFja3wxNzgxODgxOTA2fDA&ixlib=rb-4.1.0&q=85',
  plate: 'https://images.pexels.com/photos/32986491/pexels-photo-32986491.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
  rice: 'https://images.unsplash.com/photo-1576488489579-6967c02c56fc?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1NzB8MHwxfHNlYXJjaHwzfHxrZWJhYiUyMHBsYXRlfGVufDB8fHxibGFja3wxNzgxODgxOTA2fDA&ixlib=rb-4.1.0&q=85',
  fries: 'https://images.unsplash.com/photo-1541592391523-5ae8c2c88d10?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1MDZ8MHwxfHNlYXJjaHwxfHxmcmVuY2glMjBmcmllc3xlbnwwfHx8YmxhY2t8MTc4MTg4MTkwNnww&ixlib=rb-4.1.0&q=85',
  interior: 'https://images.unsplash.com/photo-1531973968078-9bb02785f13d',
  restaurant: 'https://images.pexels.com/photos/14803087/pexels-photo-14803087.jpeg',
  chefDark: 'https://images.unsplash.com/photo-1697659602792-31dcb2a5a4ec',
  chefSkewer: 'https://images.pexels.com/photos/5779778/pexels-photo-5779778.jpeg',
  grilled: 'https://images.unsplash.com/photo-1611354609291-69aba96e45df',
  street: 'https://images.unsplash.com/photo-1589778314823-d1c2bde0a31b',
}

const fadeUp = {
  hidden: { opacity: 0, y: 42 },
  show: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.7, delay: i * 0.07, ease: [0.21, 0.5, 0.32, 1] } }),
}

function Reveal({ children, i = 0, className = '' }) {
  return (
    <motion.div className={className} variants={fadeUp} custom={i} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.25 }}>
      {children}
    </motion.div>
  )
}

function SectionTag({ children }) {
  return (
    <div className="inline-flex items-center gap-2 font-mono-lab text-[11px] tracking-[0.35em] text-neon uppercase mb-5">
      <FlaskConical className="w-4 h-4" />{children}
    </div>
  )
}

function StatCounter({ to, decimals = 0, suffix = '' }) {
  const ref = useRef(null)
  const [val, setVal] = useState(0)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obj = { n: 0 }
    let tween
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          tween = gsap.to(obj, { n: to, duration: 2, ease: 'power2.out', onUpdate: () => setVal(obj.n) })
          io.disconnect()
        }
      })
    }, { threshold: 0.4 })
    io.observe(el)
    return () => { io.disconnect(); tween && tween.kill() }
  }, [to])
  return <span ref={ref}>{decimals ? val.toFixed(decimals) : Math.round(val)}{suffix}</span>
}

const CATEGORIES = [
  { name: 'Kebabs', label: 'Kebab', tag: 'Le Produit Pur 99,9%', img: PIMG.p1 },
  { name: 'Yufka / Wraps', label: 'Yufka', tag: 'Le Rouleau Ultime', img: PIMG.p3 },
  { name: 'Assiettes', label: 'Assiettes', tag: 'Grillades & côtelettes', img: ASSIMG.mix },
  { name: 'Spéciaux', label: 'Lahmacun & Tacos', tag: 'Les Spéciaux', img: SPIMG.tacos },
  { name: 'Pide / Pizza', label: 'Pide & Pizza', tag: 'Prochainement', img: SPIMG.lahmacun },
  { name: 'Hamburgers', label: 'Hamburgers', tag: 'Le classique gourmand', img: SPIMG.hamburgerMenu },
  { name: 'Sandwichs', label: 'Sandwichs', tag: 'Grillés à la commande', img: SPIMG.sandwichAdana },
  { name: 'Menus', label: 'Menus', tag: 'Frites + boisson 33cl', img: SPIMG.lahmacunMenu },
  { name: 'Desserts', label: 'Desserts', tag: 'La touche sucrée', img: DESIMG.trilece },
]

const MENU = {
  Kebabs: [
    { n: 'The Shelby', p: '8€', img: PIMG.p2, d: 'Döner poulet, crudités, salade, tomate, oignon, chou rouge, sauce blanche maison.' },
    { n: 'Heisenberg', p: '8€', img: PIMG.p2, d: 'Döner bœuf, crudités, salade, tomate, oignon, carotte, maïs, olive, sauce hot maison.' },
    { n: 'El Patron', p: '8€', img: PIMG.p1, d: 'Döner poulet, crudités, salade, tomate, oignon, chou rouge, maïs, sauce blanche + hot maison.' },
    { n: 'Don Corleon', p: '9€', img: PIMG.p1, d: 'Döner mixte, crudités complet, sauce cocktail + extra feta.' },
    { n: 'Bombe Heisenberg', p: '10€', img: NEWIMG.bombeHeisenberg, d: 'Pain façon bombe garni de döner bœuf effiloché et fromage fondant filant.' },
  ],
  'Yufka / Wraps': [
    { n: 'Small Heath Wrap', p: '8,50€', img: PIMG.p3, d: 'Yufka poulet, crudités, salade, carotte, chou rouge, olive, sauce blanche maison.' },
    { n: 'Montana Wrap', p: '8,50€', img: PIMG.p3, d: 'Yufka bœuf, crudités, salade, tomate, oignon, carotte, maïs, olive, sauce cocktail + hot.' },
    { n: "Cap'n Cook Wrap", p: '8,50€', img: PIMG.p3, d: 'Yufka mixte, crudités, salade, tomate, oignon, chou rouge, sauce cocktail maison.' },
    { n: 'Blue Crystal Wrap', p: '9,50€', img: PIMG.p3, d: 'Yufka mixte, crudités complet, sauce blanche + hot + extra feta.' },
  ],
  Assiettes: [
    { n: 'Assiette Escalope de poulet', p: '13€', img: ASSIMG.escalope, d: 'Émincé de poulet grillé, frites, salade fraîche et boulgour.' },
    { n: 'Assiette Poulet', p: '12€', img: ASSIMG.poulet, d: 'Émincé de poulet grillé, riz, salade fraîche et piment grillé.' },
    { n: 'Assiette Kofte', p: '13€', img: ASSIMG.kofte, d: 'Köfte grillées (boulettes de viande épicées), riz, salade et piment grillé.' },
    { n: 'Assiette Mixte', p: '12€', img: ASSIMG.mixte, d: 'Assortiment de viandes grillées, frites, salade fraîche et boulgour.' },
    { n: 'Assiette Adana', p: '16,90€', img: ASSIMG.adana, d: 'Adana grillé (viande hachée épicée), boulgour, salade et piment grillé.' },
    { n: 'Assiette Agneau', p: '16,90€', img: ASSIMG.agneau, d: 'Émincé d’agneau grillé, frites, salade et piment grillé.' },
    { n: 'Assiette Côtelette', p: '16,90€', img: ASSIMG.cotelette, d: 'Côtelettes d’agneau grillées, boulgour, salade et piment grillé.' },
    { n: 'Grillade Mix', p: '21,90€', img: ASSIMG.mix, d: 'Le grand plateau : assortiment de grillades, frites et boulgour, à partager.' },
    { n: 'Assiette Falafel', p: '11€', img: NEWIMG.assietteFalafel, d: 'Falafels maison, frites, salade fraîche et houmous.' },
    { n: 'Assiette Brochette d\u2019Agneau', p: '16,90€', img: NEWIMG.brochetteAgneau, d: 'Brochettes d\u2019agneau grillées, boulgour, crudités et pain pita.' },
  ],
  'Spéciaux': [
    { n: 'Lahmacun', p: '6€', img: SPIMG.lahmacun, d: 'La galette turque garnie, fine et croustillante.' },
    { n: 'Lahmacun Menu', p: '12,50€', img: SPIMG.lahmacunMenu, d: 'Formule menu avec frites et boisson 33cl.' },
    { n: 'Tacos', p: '8,50€', img: SPIMG.tacos, d: 'Viande au choix : döner, viande hachée ou escalope de poulet.' },
    { n: 'Tacos Menu', p: '12,50€', img: SPIMG.tacosMenu, d: 'Formule menu avec frites et boisson 33cl.' },
    { n: 'Lahmacun avec viande', p: '9€', img: NEWIMG.lahmacunViande, d: 'La galette turque garnie, généreusement recouverte de viande grillée.' },
    { n: 'The Blue Bowl', p: '12€', img: NEWIMG.blueBowl, d: 'Riz, poulet croustillant, sauce maison et herbes fraîches.' },
  ],
  'Pide / Pizza': [
    { n: 'Pide', p: 'Prochainement', d: 'La pide turque, pâte fine façon barquette, garnie et cuite au four.' },
    { n: 'Pizza', p: 'Prochainement', d: 'Notre pizza maison, bientôt à la carte.' },
  ],
  Hamburgers: [
    { n: 'Hamburger', p: '6,50€', img: SPIMG.hamburger, d: 'Steak haché grillé, cheddar, crudités fraîches et sauce maison.' },
    { n: 'Hamburger Menu', p: '10,50€', img: SPIMG.hamburgerMenu, d: 'Le hamburger + frites + boisson 33cl.' },
  ],
  Sandwichs: [
    { n: 'Sandwich Adana', p: '9€', img: SPIMG.sandwichAdana, d: 'Adana grillé (viande hachée épicée), crudités fraîches et sauces maison.' },
    { n: 'Sandwich Agneau', p: '9€', img: SPIMG.sandwichAgneau, d: 'Émincé d’agneau grillé, crudités fraîches et sauces maison.' },
    { n: 'Sandwich Escalope', p: '8,50€', img: SPIMG.sandwichEscalope, d: 'Escalope de poulet panée maison, crudités et sauces. Menu à 12,50€.' },
  ],
  Menus: [
    { n: 'Le Menu Kebab', p: '12€', img: PIMG.p5, d: 'Le kebab signature + 1 frites/boulgour/salade + 1 boisson 33cl.' },
    { n: 'Le Menu Yufka', p: '12,50€', img: PIMG.p4, d: 'Le wrap yufka + 1 frites/boulgour/salade + 1 boisson 33cl.' },
    { n: 'Menu Enfant', p: '7,50€', img: SPIMG.menuEnfant, d: 'Un menu pensé pour les plus petits : un plat au choix, frites et une boisson.' },
  ],
  Desserts: [
    { n: 'Riz au lait', p: '4,50€', img: DESIMG.rizaulait, d: 'Riz au lait maison gratiné, doux et réconfortant.' },
    { n: 'Trilece', p: '4,50€', img: DESIMG.trilece, d: 'Gâteau turc aux trois laits, moelleux et nappé de caramel.' },
  ],
}

const CAT_ICONS = {
  Kebabs: Beef,
  'Yufka / Wraps': Sandwich,
  Assiettes: Drumstick,
  'Spéciaux': Flame,
  'Pide / Pizza': Pizza,
  Hamburgers: Beef,
  Sandwichs: Sandwich,
  Menus: UtensilsCrossed,
  Desserts: Cookie,
}

const ENGAGEMENTS = [
  { icon: Wheat, t: 'Pain maison', d: 'Pétri et cuit sur place chaque jour pour un goût incomparable.' },
  { icon: Flame, t: 'Viande préparée sur place', d: 'Marinée et grillée maison, jamais industrielle.' },
  { icon: Leaf, t: 'Produits frais', d: 'Crudités et ingrédients sélectionnés avec exigence.' },
  { icon: ShieldCheck, t: 'Hygiène irréprochable', d: 'Une propreté de laboratoire à chaque étape.' },
  { icon: UtensilsCrossed, t: 'Portions généreuses', d: 'On ne compte pas la viande, on régale.' },
  { icon: Zap, t: 'Service rapide', d: 'La qualité premium, sans le temps d’attente.' },
]

const SERVICES = [
  { icon: Umbrella, t: 'Toit-terrasse' },
  { icon: Dog, t: 'Chiens autorisés à l’extérieur' },
  { icon: Users, t: 'Repas en famille' },
  { icon: UtensilsCrossed, t: 'Sur place' },
  { icon: ShoppingBag, t: 'À emporter' },
  { icon: Timer, t: 'Service rapide' },
]

const GALLERY = [
  { src: IMG.sandwich, tall: true }, { src: IMG.grilled, tall: false }, { src: IMG.plate, tall: false },
  { src: IMG.chefSkewer, tall: true }, { src: IMG.wrap, tall: false }, { src: IMG.fries, tall: true },
  { src: IMG.interior, tall: false }, { src: IMG.rice, tall: false }, { src: IMG.street, tall: true },
  { src: IMG.chefDark, tall: false }, { src: IMG.restaurant, tall: false }, { src: IMG.spit, tall: true },
]

const DAYS = ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi', 'Dimanche']
const NAV = [
  { label: 'Accueil', href: '#accueil' }, { label: 'À propos', href: '#apropos' },
  { label: 'Menu', href: '#produits' }, { label: 'Avis', href: '#avis' },
  { label: 'Contact', href: '#infos' },
]

function Stars({ n = 5, className = 'w-4 h-4' }) {
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className={`${className} ${i < n ? 'fill-[#9dff3c] text-[#9dff3c]' : 'text-zinc-700'}`} />
      ))}
    </div>
  )
}

function StatusPill({ open, className = '' }) {
  if (open === null || open === undefined) return null
  return (
    <span className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full ${open ? 'bg-[#9dff3c]/15 text-[#9dff3c]' : 'bg-red-500/15 text-red-400'} ${className}`}>
      <span className={`w-2 h-2 rounded-full ${open ? 'bg-[#9dff3c] animate-pulse' : 'bg-red-400'}`} />
      {open ? 'Ouvert · ferme à 23h00' : 'Fermé · ouvre à 11h30'}
    </span>
  )
}

export default function App() {
  const [scrolled, setScrolled] = useState(false)
  const [intro, setIntro] = useState(true)
  const [menuOpen, setMenuOpen] = useState(false)
  const [tab, setTab] = useState('Kebabs')
  const [lightbox, setLightbox] = useState(null)
  const [reviews, setReviews] = useState(null)
  const [rating, setRating] = useState(4.9)
  const [total, setTotal] = useState(240)
  const [rIndex, setRIndex] = useState(0)
  const [open, setOpen] = useState(null)
  const today = new Date().getDay() === 0 ? 6 : new Date().getDay() - 1

  const aboutRef = useRef(null)
  const { scrollYProgress } = useScroll({ target: aboutRef, offset: ['start end', 'end start'] })
  const aboutY = useTransform(scrollYProgress, [0, 1], ['-8%', '12%'])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = 'hidden'
    const t = setTimeout(() => {
      setIntro(false)
      document.body.style.overflow = ''
    }, 2300)
    return () => { clearTimeout(t); document.body.style.overflow = '' }
  }, [])

  useEffect(() => {
    const calc = () => {
      const n = new Date()
      const m = n.getHours() * 60 + n.getMinutes()
      setOpen(m >= 11 * 60 + 30 && m < 23 * 60)
    }
    calc()
    const id = setInterval(calc, 60000)
    return () => clearInterval(id)
  }, [])

  useEffect(() => {
    fetch('/api/google-reviews').then((r) => r.json()).then((d) => {
      if (d?.reviews?.length) { setReviews(d.reviews); setRating(d.rating); setTotal(d.total) }
    }).catch(() => {})
  }, [])

  useEffect(() => {
    if (ELF_ID) {
      const s = document.createElement('script')
      s.src = 'https://static.elfsight.com/platform/platform.js'
      s.async = true
      document.body.appendChild(s)
    }
  }, [])

  const revs = reviews || []
  useEffect(() => {
    if (!revs.length) return
    const id = setInterval(() => setRIndex((p) => (p + 1) % revs.length), 5000)
    return () => clearInterval(id)
  }, [revs.length])

  return (
    <div className="relative bg-[#050505] text-zinc-100">
      {/* INTRO CINÉMATOGRAPHIQUE */}
      <AnimatePresence>
        {intro && (
          <motion.div key="intro" initial={{ opacity: 1 }} exit={{ y: '-100%' }} transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }} className="fixed inset-0 z-[100] bg-black flex flex-col items-center justify-center overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(124,255,30,0.12),_transparent_60%)]" />
            <motion.img src={LOGO} alt="KEBAB HOLIC" initial={{ scale: 0.55, opacity: 0, filter: 'blur(10px)' }} animate={{ scale: 1, opacity: 1, filter: 'blur(0px)' }} transition={{ duration: 0.9, ease: 'easeOut' }} className="w-28 h-28 rounded-2xl object-cover ring-2 ring-[#9dff3c]/50 neon-glow relative" />
            <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, duration: 0.6 }} className="mt-6 font-display text-3xl md:text-4xl tracking-wide relative"><span className="text-white">KEBAB</span><span className="text-neon">HOLIC</span></motion.div>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.85, duration: 0.6 }} className="mt-3 font-mono-lab text-[10px] tracking-[0.42em] text-zinc-500 uppercase relative">Say my name. Eat my kebab.</motion.div>
            <div className="mt-7 h-[2px] w-52 bg-white/10 overflow-hidden rounded-full relative">
              <motion.div initial={{ width: '0%' }} animate={{ width: '100%' }} transition={{ duration: 2, ease: 'easeInOut' }} className="h-full bg-[#9dff3c]" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'bg-black/80 backdrop-blur-xl border-b border-white/5 py-3' : 'bg-transparent py-5'}`}>
        <nav className="container flex items-center justify-between">
          <a href="#accueil" className="flex items-center gap-3 group">
            <img src={LOGO} alt="KEBAB HOLIC" className="w-10 h-10 rounded-md object-cover ring-1 ring-[#9dff3c]/40 group-hover:ring-[#9dff3c] transition" />
            <span className="font-display text-xl tracking-wide"><span className="text-white">KEBAB</span><span className="text-neon">HOLIC</span></span>
          </a>
          <div className="hidden lg:flex items-center gap-8">
            {NAV.map((n) => (<a key={n.href} href={n.href} className="text-sm font-medium text-zinc-300 hover:text-[#9dff3c] transition relative after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:bg-[#9dff3c] hover:after:w-full after:transition-all">{n.label}</a>))}
          </div>
          <div className="hidden lg:flex items-center gap-3">
            <a href={PHONE_TEL} className="inline-flex items-center gap-2 text-sm font-semibold px-4 py-2.5 rounded-full bg-[#9dff3c] text-black hover:bg-white transition neon-glow"><Phone className="w-4 h-4" /> Commander</a>
          </div>
          <button className="lg:hidden text-white" onClick={() => setMenuOpen(true)} aria-label="Menu"><MenuIcon className="w-7 h-7" /></button>
        </nav>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[60] bg-black/95 backdrop-blur-xl lg:hidden flex flex-col">
            <div className="container flex items-center justify-between py-5">
              <span className="font-display text-xl"><span className="text-white">KEBAB</span><span className="text-neon">HOLIC</span></span>
              <button onClick={() => setMenuOpen(false)} aria-label="Fermer"><X className="w-7 h-7 text-white" /></button>
            </div>
            <div className="flex flex-col items-center justify-center gap-7 flex-1">
              {NAV.map((n) => (<a key={n.href} href={n.href} onClick={() => setMenuOpen(false)} className="font-display text-3xl text-zinc-200 hover:text-[#9dff3c] transition">{n.label}</a>))}
              <a href={PHONE_TEL} className="mt-4 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#9dff3c] text-black font-semibold"><Phone className="w-5 h-5" /> {PHONE_DISPLAY}</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <section id="accueil" className="relative min-h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src={HERO_IMG} alt="Assortiment KEBAB HOLIC : assiette grillades, frites, bowl et wrap" className="w-full h-full object-cover animate-kenburns" />
        </div>
        <div className="absolute inset-0 z-[1] pointer-events-none grain opacity-40" />
        <div className="absolute inset-0 z-[1] pointer-events-none bg-gradient-to-r from-black/90 via-black/55 to-black/25" />
        <div className="absolute inset-0 z-[1] pointer-events-none bg-gradient-to-b from-black/60 via-transparent to-black" />
        <div className="absolute inset-0 z-[1] pointer-events-none bg-[radial-gradient(circle_at_72%_45%,_rgba(124,255,30,0.16),_transparent_55%)]" />
        <div className="container relative z-10 pt-28 pb-20">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease: [0.21, 0.5, 0.32, 1] }} className="max-w-2xl">
            <div className="inline-flex items-center gap-2 font-mono-lab text-xs tracking-[0.3em] text-neon uppercase mb-6 glass px-4 py-2 rounded-full"><span className="w-2 h-2 rounded-full bg-[#9dff3c] animate-pulse" /> Say my name. Eat my kebab.</div>
            <h1 className="font-display leading-[0.92] tracking-tight">
              <span className="block text-6xl sm:text-7xl md:text-8xl text-white">KEBAB</span>
              <span className="block text-6xl sm:text-7xl md:text-8xl text-neon">HOLIC</span>
            </h1>
            <p className="mt-6 text-xl md:text-2xl text-zinc-200 font-medium">Le goût authentique du kebab fait maison à Strasbourg.</p>
            <p className="mt-4 text-zinc-400 max-w-xl leading-relaxed">Pain maison, viande préparée sur place, ingrédients frais et qualité premium.</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href="#infos" className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#9dff3c] text-black font-semibold hover:bg-white transition neon-glow">Commander <ArrowRight className="w-4 h-4" /></a>
              <a href={PHONE_TEL} className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-white/15 text-white font-semibold hover:border-[#9dff3c] hover:text-[#9dff3c] transition glass"><Phone className="w-4 h-4" /> Nous appeler</a>
              <a href="#produits" className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-white/15 text-white font-semibold hover:border-[#9dff3c] hover:text-[#9dff3c] transition glass">Voir le menu</a>
            </div>
            <div className="mt-10 flex flex-wrap items-center gap-4"><Stars n={5} /><span className="text-sm text-zinc-300"><span className="text-white font-bold">4,9/5</span> · +{total} avis Google</span><StatusPill open={open} /></div>
          </motion.div>
        </div>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }} className="absolute bottom-7 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2">
          <span className="font-mono-lab text-[10px] tracking-[0.3em] text-zinc-500 uppercase">Scroll</span>
          <motion.div animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 1.6 }} className="w-px h-10 bg-gradient-to-b from-[#9dff3c] to-transparent" />
        </motion.div>
      </section>

      <section id="apropos" ref={aboutRef} className="relative py-28 overflow-hidden">
        <div className="container max-w-3xl mx-auto text-center">
          <div>
            <Reveal><SectionTag>À propos</SectionTag></Reveal>
            <Reveal i={1}><h2 className="font-display text-4xl md:text-5xl leading-tight mb-6">Une passion pour le <span className="text-neon">vrai kebab</span></h2></Reveal>
            <Reveal i={2}>
              <div className="space-y-4 text-zinc-400 leading-relaxed">
                <p>Chez <span className="text-white font-semibold">KEBAB HOLIC</span>, nous préparons nos produits avec soin afin d’offrir une expérience authentique.</p>
                <p>Notre <span className="text-zinc-200">pain est préparé sur place</span>. Nos <span className="text-zinc-200">viandes sont sélectionnées</span> avec exigence. Nos recettes mettent en valeur des ingrédients frais et de qualité.</p>
                <p>Notre objectif est simple : proposer un kebab <span className="text-neon">généreux, savoureux et irréprochable</span>.</p>
              </div>
            </Reveal>
            <Reveal i={3}>
              <div className="mt-9 grid grid-cols-3 gap-4">
                {[{ v: 4.9, d: 1, s: '/5', l: 'Note Google' }, { v: total, d: 0, s: '+', l: 'Avis clients' }, { v: 7, d: 0, s: 'j/7', l: 'Ouvert' }].map((st, k) => (
                  <div key={k} className="glass rounded-2xl p-4 text-center">
                    <div className="font-display text-3xl text-white"><StatCounter to={st.v} decimals={st.d} suffix={st.s} /></div>
                    <div className="text-[11px] text-zinc-500 tracking-wide mt-1 uppercase">{st.l}</div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section id="produits" className="relative py-28">
        <div className="container">
          <div className="text-center mb-14">
            <Reveal><SectionTag>Nos produits phares</SectionTag></Reveal>
            <Reveal i={1}><h2 className="font-display text-4xl md:text-5xl">Le menu <span className="text-neon">#KEBABHOLIC</span></h2></Reveal>
            <Reveal i={2}><p className="text-zinc-500 mt-4 max-w-xl mx-auto">Des recettes signatures inventées au labo. Ou compose le tien au choix.</p></Reveal>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-5 mb-16">
            {CATEGORIES.map((c, i) => (
              <Reveal key={c.name} i={i % 3}>
                <button onClick={() => { setTab(c.name); setTimeout(() => document.getElementById('menu-list')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60) }} className="group relative rounded-2xl overflow-hidden ring-1 ring-white/10 h-56 md:h-64 w-full text-left block">
                  <img src={c.img} alt={c.label} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
                  <div className="absolute inset-0 group-hover:neon-border transition" />
                  <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition"><span className="text-[10px] font-mono-lab font-bold bg-[#9dff3c] text-black px-2.5 py-1 rounded-full">VOIR ›</span></div>
                  <div className="absolute bottom-0 left-0 right-0 p-5">
                    <div className="font-mono-lab text-[10px] tracking-[0.25em] text-neon uppercase mb-1">{c.tag}</div>
                    <h3 className="font-display text-2xl md:text-3xl text-white">{c.label}</h3>
                  </div>
                </button>
              </Reveal>
            ))}
          </div>

          <div id="menu-list" className="scroll-mt-24">
            <Reveal>
              <div className="flex gap-2 overflow-x-auto pb-2 mb-10 md:flex-wrap md:justify-center [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                {Object.keys(MENU).map((k) => {
                  const I = CAT_ICONS[k]
                  return (
                    <button key={k} onClick={() => setTab(k)} className={`inline-flex items-center gap-2 whitespace-nowrap px-5 py-2.5 rounded-full text-sm font-semibold transition ${tab === k ? 'bg-[#9dff3c] text-black neon-glow' : 'glass text-zinc-300 hover:text-white'}`}>
                      {I && <I className="w-4 h-4" />} {k}
                    </button>
                  )
                })}
              </div>
            </Reveal>
            <AnimatePresence mode="wait">
              <motion.div key={tab} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.35 }} className="grid md:grid-cols-2 gap-4 max-w-4xl mx-auto">
                {MENU[tab].map((item) => (
                  <div key={item.n} className="group glass rounded-2xl overflow-hidden hover:neon-border transition">
                    {item.img && (
                      <div className="h-44 overflow-hidden">
                        <img src={item.img} alt={item.n} loading="lazy" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                      </div>
                    )}
                    <div className="p-6">
                      <div className="flex items-baseline justify-between gap-4 mb-2">
                        <h3 className="font-display text-xl text-white group-hover:text-[#9dff3c] transition">{item.n}</h3>
                        <span className="font-display text-lg text-neon whitespace-nowrap">{item.p}</span>
                      </div>
                      <p className="text-sm text-zinc-400 leading-relaxed">{item.d}</p>
                    </div>
                  </div>
                ))}
              </motion.div>
            </AnimatePresence>
            <Reveal><p className="text-center text-zinc-500 text-sm mt-10 font-mono-lab tracking-wide"><Plus className="inline w-4 h-4 text-neon" /> Menu : 1 frites/boulgour/salade + 1 boisson 33cl — Extra frites ou feta +1€</p></Reveal>
          </div>
        </div>
      </section>

      <section id="restaurant" className="relative py-24">
        <div className="container">
          <div className="text-center mb-12">
            <Reveal><SectionTag>Le restaurant</SectionTag></Reveal>
            <Reveal i={1}><h2 className="font-display text-4xl md:text-5xl">Venez manger <span className="text-neon">sur place</span></h2></Reveal>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              { src: '/restaurant/salle-comptoir.webp', alt: 'Salle et comptoir du Kebab Holic' },
              { src: '/restaurant/salle-tables.webp', alt: 'Salle du restaurant Kebab Holic' },
              { src: '/restaurant/terrasse.webp', alt: 'Terrasse du Kebab Holic' },
            ].map((ph, k) => (
              <Reveal key={k} i={k}>
                <div className="glass rounded-2xl overflow-hidden aspect-[4/3] group">
                  <img src={ph.src} alt={ph.alt} loading="lazy" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="avis" className="relative py-28 bg-gradient-to-b from-transparent via-[#0a0d08] to-transparent">
        <div className="container">
          <div className="text-center mb-14">
            <Reveal><SectionTag>Avis Google</SectionTag></Reveal>
            <Reveal i={1}><h2 className="font-display text-4xl md:text-5xl">Excellent selon nos clients</h2></Reveal>
          </div>
          <div className="grid lg:grid-cols-3 gap-6 items-stretch">
            <Reveal>
              <div className="glass rounded-3xl p-8 h-full flex flex-col justify-center items-center text-center neon-border">
                <div className="flex items-center gap-2 mb-3">
                  <svg className="w-7 h-7" viewBox="0 0 48 48"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg>
                  <span className="text-zinc-300 font-medium">Google</span>
                </div>
                <div className="font-display text-7xl text-white leading-none"><StatCounter to={rating} decimals={1} /></div>
                <Stars n={5} className="w-5 h-5 my-3" />
                <div className="text-zinc-400 text-sm"><span className="text-neon font-semibold"><StatCounter to={total} />+</span> avis vérifiés</div>
                <div className="mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#9dff3c]/10 text-neon text-xs font-mono-lab tracking-wider">★★★★★ EXCELLENT</div>
              </div>
            </Reveal>
            <Reveal i={1} className="lg:col-span-2">
              <div className="glass rounded-3xl p-8 h-full flex flex-col justify-between relative overflow-hidden">
                <Quote className="absolute -top-2 -right-2 w-28 h-28 text-[#9dff3c]/5" />
                <div className="min-h-[200px] flex items-center">
                  <AnimatePresence mode="wait">
                    {revs.length > 0 && (
                      <motion.div key={rIndex} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} transition={{ duration: 0.5 }}>
                        <Stars n={revs[rIndex].rating} className="w-4 h-4 mb-4" />
                        <p className="text-lg md:text-xl text-zinc-200 leading-relaxed mb-6">&ldquo;{revs[rIndex].text}&rdquo;</p>
                        <div className="flex items-center gap-3">
                          <div className="w-11 h-11 rounded-full flex items-center justify-center font-display text-lg text-white" style={{ background: revs[rIndex].color }}>{revs[rIndex].initial}</div>
                          <div>
                            <div className="text-white font-semibold text-sm">{revs[rIndex].author}</div>
                            <div className="text-zinc-500 text-xs">{revs[rIndex].time} · Avis Google</div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
                <div className="flex items-center justify-between mt-6">
                  <div className="flex gap-1.5">{revs.map((_, i) => (<button key={i} onClick={() => setRIndex(i)} className={`h-1.5 rounded-full transition-all ${i === rIndex ? 'w-7 bg-[#9dff3c]' : 'w-1.5 bg-zinc-700'}`} aria-label={`Avis ${i + 1}`} />))}</div>
                  <div className="flex gap-2">
                    <button onClick={() => setRIndex((p) => (p - 1 + revs.length) % revs.length)} className="w-10 h-10 rounded-full glass flex items-center justify-center hover:text-[#9dff3c] transition" aria-label="Précédent"><ChevronLeft className="w-5 h-5" /></button>
                    <button onClick={() => setRIndex((p) => (p + 1) % revs.length)} className="w-10 h-10 rounded-full glass flex items-center justify-center hover:text-[#9dff3c] transition" aria-label="Suivant"><ChevronRight className="w-5 h-5" /></button>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
          {ELF_ID && (<div className="mt-10"><div className={`elfsight-app-${ELF_ID}`} data-elfsight-app-lazy /></div>)}
        </div>
      </section>

      <section className="relative py-24 bg-gradient-to-b from-transparent via-[#0a0d08] to-transparent">
        <div className="container">
          <div className="text-center mb-12">
            <Reveal><SectionTag>Services</SectionTag></Reveal>
            <Reveal i={1}><h2 className="font-display text-4xl md:text-5xl">Pensé pour vous</h2></Reveal>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {SERVICES.map((s, i) => {
              const Icon = s.icon
              return (<Reveal key={s.t} i={i % 6}><div className="glass rounded-2xl p-6 text-center h-full flex flex-col items-center justify-center gap-3 hover:neon-border transition"><Icon className="w-8 h-8 text-[#9dff3c]" /><span className="text-sm text-zinc-200 font-medium leading-tight">{s.t}</span></div></Reveal>)
            })}
          </div>
        </div>
      </section>

      <section id="infos" className="relative py-28">
        <div className="container grid lg:grid-cols-2 gap-10">
          <div>
            <Reveal><SectionTag>Informations</SectionTag></Reveal>
            <Reveal i={1}><h2 className="font-display text-4xl md:text-5xl mb-8">Venez nous voir</h2></Reveal>
            <Reveal i={2}>
              <div className="space-y-4">
                <div className="glass rounded-2xl p-5 flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-[#9dff3c]/10 flex items-center justify-center shrink-0"><MapPin className="w-5 h-5 text-[#9dff3c]" /></div>
                  <div><div className="text-xs text-zinc-500 uppercase tracking-wide mb-0.5">Adresse</div><div className="text-white font-medium">279 Route de Schirmeck<br />67200 Strasbourg</div></div>
                </div>
                <div className="glass rounded-2xl p-5 flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-[#9dff3c]/10 flex items-center justify-center shrink-0"><Phone className="w-5 h-5 text-[#9dff3c]" /></div>
                  <div><div className="text-xs text-zinc-500 uppercase tracking-wide mb-0.5">Téléphone</div><a href={PHONE_TEL} className="text-white font-medium hover:text-[#9dff3c] transition">{PHONE_DISPLAY}</a></div>
                </div>
              </div>
            </Reveal>
            <Reveal i={3}>
              <div className="flex flex-wrap gap-3 mt-5">
                <a href={MAPS_DIR} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#9dff3c] text-black font-semibold hover:bg-white transition neon-glow"><Navigation className="w-4 h-4" /> Itinéraire Google Maps</a>
                <a href={PHONE_TEL} className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-white/15 text-white font-semibold hover:border-[#9dff3c] hover:text-[#9dff3c] transition glass"><Phone className="w-4 h-4" /> Appeler maintenant</a>
              </div>
            </Reveal>
            <Reveal i={4}>
              <div className="glass rounded-2xl p-6 mt-6">
                <div className="flex items-center gap-2 mb-4"><Clock className="w-5 h-5 text-[#9dff3c]" /><h3 className="font-display text-xl text-white">Horaires d’ouverture</h3><StatusPill open={open} className="ml-auto" /></div>
                <ul className="divide-y divide-white/5">
                  {DAYS.map((d, i) => (
                    <li key={d} className={`flex items-center justify-between py-2.5 text-sm ${i === today ? 'text-[#9dff3c] font-semibold' : 'text-zinc-300'}`}>
                      <span className="flex items-center gap-2">{d}{i === today && <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#9dff3c]/15 font-mono-lab tracking-wider">AUJOURD&rsquo;HUI</span>}</span>
                      <span>11h30 – 23h00</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
          <Reveal i={2}>
            <div className="relative rounded-3xl overflow-hidden ring-1 ring-white/10 h-full min-h-[500px] neon-border">
              <iframe title="KEBAB HOLIC — 279 Route de Schirmeck, Strasbourg" src={MAPS_EMBED} width="100%" height="100%" className="absolute inset-0 w-full h-full" style={{ border: 0, filter: 'invert(92%) hue-rotate(180deg) brightness(0.95) contrast(0.92) saturate(0.7)' }} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
              <div className="absolute top-4 left-4 glass rounded-xl px-4 py-3 flex items-center gap-3 pointer-events-none">
                <img src={LOGO} alt="KEBAB HOLIC" className="w-9 h-9 rounded-md object-cover ring-1 ring-[#9dff3c]/50" />
                <div><div className="text-white font-display text-sm leading-none">KEBAB HOLIC</div><div className="text-zinc-400 text-[11px] mt-1">279 Rte de Schirmeck</div></div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <footer className="relative border-t border-white/5 bg-black pt-16 pb-8">
        <div className="container">
          <div className="grid md:grid-cols-4 gap-10 mb-12">
            <div>
              <div className="flex items-center gap-3 mb-4"><img src={LOGO} alt="KEBAB HOLIC" className="w-11 h-11 rounded-md object-cover ring-1 ring-[#9dff3c]/40" /><span className="font-display text-xl"><span className="text-white">KEBAB</span><span className="text-neon">HOLIC</span></span></div>
              <p className="text-sm text-zinc-500 leading-relaxed mb-4">Le goût authentique du kebab fait maison à Strasbourg. Say my name. Eat my kebab.</p>
              <div className="flex gap-3"><a href="#" className="w-10 h-10 rounded-full glass flex items-center justify-center hover:text-[#9dff3c] transition" aria-label="Instagram"><Instagram className="w-5 h-5" /></a><a href="#" className="w-10 h-10 rounded-full glass flex items-center justify-center hover:text-[#9dff3c] transition" aria-label="Facebook"><Facebook className="w-5 h-5" /></a></div>
            </div>
            <div>
              <h4 className="font-display text-lg text-white mb-4">Coordonnées</h4>
              <ul className="space-y-3 text-sm text-zinc-400">
                <li className="flex items-start gap-2"><MapPin className="w-4 h-4 text-[#9dff3c] mt-0.5 shrink-0" /> 279 Route de Schirmeck, 67200 Strasbourg</li>
                <li className="flex items-center gap-2"><Phone className="w-4 h-4 text-[#9dff3c] shrink-0" /> <a href={PHONE_TEL} className="hover:text-[#9dff3c]">{PHONE_DISPLAY}</a></li>
                <li className="flex items-center gap-2"><Clock className="w-4 h-4 text-[#9dff3c] shrink-0" /> 7j/7 · 11h30 – 23h00</li>
              </ul>
            </div>
            <div>
              <h4 className="font-display text-lg text-white mb-4">Liens rapides</h4>
              <ul className="space-y-2.5 text-sm text-zinc-400">{NAV.map((n) => (<li key={n.href}><a href={n.href} className="hover:text-[#9dff3c] transition">{n.label}</a></li>))}</ul>
            </div>
            <div>
              <h4 className="font-display text-lg text-white mb-4">Nous trouver</h4>
              <a href={MAPS_DIR} target="_blank" rel="noreferrer" className="block rounded-xl overflow-hidden ring-1 ring-white/10 group relative">
                <iframe title="Carte footer" src={MAPS_EMBED} width="100%" height="140" style={{ border: 0, filter: 'invert(92%) hue-rotate(180deg) brightness(0.95) contrast(0.92) saturate(0.7)', pointerEvents: 'none' }} loading="lazy" />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition bg-black/40"><span className="inline-flex items-center gap-1 text-[#9dff3c] text-sm font-semibold">Ouvrir <ArrowUpRight className="w-4 h-4" /></span></div>
              </a>
            </div>
          </div>
          <div className="border-t border-white/5 pt-6 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-zinc-600">
            <p>© {new Date().getFullYear()} KEBAB HOLIC · Tous droits réservés.</p>
            <p className="font-mono-lab tracking-wider">Kebab · Strasbourg · Route de Schirmeck</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
