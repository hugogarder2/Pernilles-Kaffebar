import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from 'motion/react';
import { 
  Coffee, 
  MapPin, 
  Clock, 
  ChevronRight, 
  Star, 
  Heart,
  CheckCircle2, 
  Menu, 
  X,
  Phone,
  Mail,
  Instagram,
  Facebook,
  Navigation,
  UtensilsCrossed,
  Wifi,
  Award
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { 
  Accordion, 
  AccordionContent, 
  AccordionItem, 
  AccordionTrigger 
} from '@/components/ui/accordion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';

// --- Utility Components ---

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

// --- Page Components ---

const Hero = () => (
  <section className="relative h-screen-safe flex items-center justify-center overflow-hidden" aria-label="Velkommen">
    <div className="absolute inset-0">
      <img 
        src="/cafe_hero_bg.png" 
        alt="Pernille's Kaffebar hyggelig indretning med træborde og kaffebrygger" 
        className="w-full h-full object-cover"
        referrerPolicy="no-referrer"
        crossOrigin="anonymous"
        fetchPriority="high"
        width={1920}
        height={1080}
      />
      <div className="absolute inset-0 bg-stone/50" aria-hidden="true" />
    </div>
    
    <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
      >
        <div className="flex flex-col items-center mb-8">
          <div className="bg-white/95 backdrop-blur-md p-6 rounded-none shadow-2xl mb-6 border border-white/20">
            <img src="/company_logo.png" alt="Pernille's Kaffebar logo" className="h-16 md:h-24 w-auto object-contain" />
          </div>
          <Badge variant="outline" className="text-white border-clay-accent/50 px-4 py-1 text-sm tracking-widest uppercase font-mono bg-stone/40 backdrop-blur-sm">
            Din Lokale Kaffebar & Smørrebrødshus i Islev
          </Badge>
        </div>
        <h1 className="text-5xl md:text-8xl text-white mb-8 leading-[1.1] font-serif">
          Pernille's <span className="italic text-clay-accent">Kaffebar</span>
        </h1>
        <p className="text-xl md:text-2xl text-white/95 mb-12 max-w-2xl mx-auto font-light leading-relaxed">
          Nyd fantastisk kaffe og lækkert smørrebrød på Jyllingevej 16. Perfekt til din morgenkaffe og frokostpause.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
          <Link to="/menu">
            <Button id="hero-menu-btn" size="lg" className="bg-clay-accent text-stone hover:bg-clay-accent/90 text-lg px-10 h-14 min-w-[44px] min-h-[44px] rounded-none transition-all hover:tracking-widest uppercase tracking-wider font-semibold">
              Se Menu
            </Button>
          </Link>
          <Link to="/kontakt">
            <Button id="hero-find-btn" variant="outline" size="lg" className="text-white border-white/30 hover:bg-white/10 text-lg px-10 h-14 min-w-[44px] min-h-[44px] rounded-none uppercase tracking-wider">
              Find Os
            </Button>
          </Link>
        </div>
      </motion.div>
    </div>
  </section>
);

const TrustMetrics = () => (
  <section className="py-24 bg-sand border-y border-stone/10" aria-label="Café fordele og værdier">
    <div className="container mx-auto px-4">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-stone" role="list">
        {[
          { icon: <Star className="w-8 h-8 clay-accent" aria-hidden="true" />, label: "5.0 på Google", sub: "Elsket af vores gæster" },
          { icon: <Coffee className="w-8 h-8 clay-accent" aria-hidden="true" />, label: "Friskbrygget Kaffe", sub: "Nøje udvalgte bønner" },
          { icon: <UtensilsCrossed className="w-8 h-8 clay-accent" aria-hidden="true" />, label: "Frisk Smørrebrød", sub: "Håndlavet hver dag" },
          { icon: <Wifi className="w-8 h-8 clay-accent" aria-hidden="true" />, label: "Gratis WiFi", sub: "Perfekt til arbejde & møder" }
        ].map((item, i) => (
          <div key={i} className="text-center" role="listitem">
            <div className="flex justify-center mb-4">{item.icon}</div>
            <h3 className="text-lg md:text-xl font-semibold mb-1 uppercase tracking-tight">{item.label}</h3>
            <p className="text-xs md:text-sm text-stone/60 font-mono italic">{item.sub}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const PopularFavorites = () => (
  <section className="py-32 bg-white" aria-label="Populære Favoritter">
    <div className="container mx-auto px-4 text-stone">
      <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
        <div className="max-w-2xl">
          <Badge variant="outline" className="mb-4 uppercase tracking-[0.2em] text-clay-accent border-clay-accent/30 py-1.5 px-4 font-mono text-[10px]">
            Det, vi er bedst til
          </Badge>
          <h2 className="text-4xl md:text-6xl mb-6 font-serif">Populære <span className="italic">Favoritter</span></h2>
          <p className="text-lg text-stone/70">
            Friskbrygget kaffe og lækkert smørrebrød – lavet med kærlighed hver dag.
          </p>
        </div>
        <Link to="/menu">
          <Button id="view-full-menu-btn" variant="link" className="text-lg uppercase tracking-widest gap-2 clay-accent hover:text-stone transition-colors">
            Se Fuld Menu <ChevronRight className="w-4 h-4" />
          </Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
        {[
          { 
            title: "Roastbeef", 
            description: "Med remoulade, tomat og ristet peberrod på rugbrød.", 
            image: "/smorrebrod_roastbeef.png",
            tag: "55 kr.",
            details: "Mørt roastbeef med hjemmerørt remoulade og kraftig peberrod."
          },
          { 
            title: "Røget Laks", 
            description: "Med creme cheese, dild og citron på frisk rugbrød.", 
            image: "/smorrebrod_laks.png",
            tag: "60 kr.",
            details: "Delikat røget laks med frisk dild og et friskt strejf af citron."
          },
          { 
            title: "Rejer", 
            description: "Med mayonnaise, dild og citron – en klassiker.", 
            image: "/smorrebrod_rejer.png",
            tag: "65 kr.",
            details: "Friske rejer med hjemmerørt mayonnaise og fransk dild."
          }
        ].map((project, i) => (
          <motion.div 
            key={i}
            whileHover={{ y: -10 }}
            className="group cursor-pointer border border-stone/10 bg-sand/10 p-4"
          >
            <div className="relative overflow-hidden mb-6 aspect-[4/3]">
              <img 
                src={project.image} 
                alt={`${project.title} smørrebrød med lækkert garniture`} 
                className="w-full h-full object-cover transition-transform duration-500 ease-out scale-105 group-hover:scale-100"
                referrerPolicy="no-referrer"
                crossOrigin="anonymous"
                loading="lazy"
                width={800}
                height={600}
              />
              <Badge className="absolute top-4 right-4 rounded-none bg-stone text-clay-accent border-none font-mono text-sm uppercase tracking-widest px-4 py-1.5 font-bold shadow-lg">
                {project.tag}
              </Badge>
            </div>
            <h3 className="text-2xl mb-2 font-serif font-bold group-hover:text-clay-accent transition-colors">{project.title}</h3>
            <p className="text-stone/60 leading-relaxed mb-4 text-justify-masonry">{project.description}</p>
            <p className="text-stone/80 text-xs italic font-light">{project.details}</p>
          </motion.div>
        ))}
      </div>
      
      <div className="mt-16 bg-sand p-8 border border-stone/10 text-center max-w-4xl mx-auto">
        <h4 className="text-xl font-serif mb-2 font-bold">Bland Din Egen Æske</h4>
        <p className="text-stone/70 mb-4 max-w-2xl mx-auto text-sm">Vælg dine favoritter! Sammensæt din egen æske med 4-6 stk. smørrebrød til frokost eller selskaber.</p>
        <div className="text-clay-accent font-mono text-lg font-bold mb-4">Fra 180 kr.</div>
        <p className="text-xs text-stone/50 italic">Ønsker du en personlig æske? Sig til – vi hjælper dig med at sammensætte den perfekte kombination!</p>
      </div>
    </div>
  </section>
);

const HistorySection = () => (
  <section className="py-32 bg-stone text-white overflow-hidden" aria-label="Historie">
    <div className="container mx-auto px-4">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        <div className="relative">
          <div className="absolute -top-10 -left-10 w-40 h-40 border border-white/10 z-0" />
          <img 
            src="/images/pernilles_kaffebar/IMG_8766.jpg" 
            alt="Historisk træskilt på væggen — Danmarks Ældste Kaffebar Siden 1927" 
            className="relative z-10 w-full rounded-none transition-all duration-1000 border border-white/5 shadow-2xl"
            referrerPolicy="no-referrer"
            crossOrigin="anonymous"
            loading="lazy"
            width={1000}
            height={1000}
          />
          <div className="absolute -bottom-6 -right-6 p-8 bg-clay-accent text-stone z-20 hidden md:block">
            <p className="text-xs uppercase tracking-widest font-mono text-stone/70 font-semibold">Siden 1927</p>
            <p className="text-2xl italic font-serif font-bold text-stone">"Danmarks Ældste Kaffebar"</p>
          </div>
        </div>
        
        <div>
          <Badge variant="outline" className="mb-6 uppercase tracking-[0.2em] text-clay-accent border-clay-accent/30 py-1.5 px-4 font-mono text-[10px]">
            Vores Historie
          </Badge>
          <h2 className="text-4xl md:text-6xl mb-10 leading-tight font-serif">
            Danmarks ældste <span className="italic text-clay-accent">kaffebar siden 1927</span>
          </h2>
          <p className="text-lg text-white/70 mb-8 leading-relaxed font-light font-sans">
            Pernille's Kaffebar er stolte af at bære titlen som Danmarks ældste fungerende kaffebar. Siden 1927 har vi budt gæster velkommen i de hyggelige rammer på Jyllingevej.
          </p>
          <p className="text-lg text-white/70 mb-8 leading-relaxed font-light font-sans">
            Gennem årene har vores stamkunder hovedsageligt været lokale håndværkere, der enten lægger vejen forbi hver evig eneste dag, eller når de har opgaver i nærområdet. Vi har den dybe ære af stadig at have loyale kunder, som har trådt over vores dørtærskel i over 60 år!
          </p>
          <p className="text-lg text-white/70 mb-8 leading-relaxed font-light font-sans">
            Kaffebaren har haft flere dedikerede ejere gennem tiden – fra Hansen og Sørensen, til at kaffebaren i dag drives med kærlighed af Pernille. Hver ejer har bragt sin egen historie til stedet, men ånden forbliver den samme: et folkeligt samlingspunkt med god kaffe, frisk smørrebrød og plads til alle.
          </p>
          <p className="text-lg text-white/70 mb-8 leading-relaxed font-light font-sans">
            I dag bruges kaffebaren også flittigt til uformelle møder – uanset om det er med mandskabet før arbejdsdagen starter, eller med kunder over en friskbrygget kop kaffe.
          </p>
          <div className="border-t border-white/10 pt-8 mt-8">
            <h4 className="font-serif text-lg mb-4 text-clay-accent">Praktisk Information</h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-white/5 p-4 border border-white/10 text-center">
                <p className="text-xs text-white/50 uppercase tracking-widest font-mono mb-1 font-bold">Historie</p>
                <p className="text-2xl font-serif text-clay-accent">Siden 1927</p>
              </div>
              <div className="bg-white/5 p-4 border border-white/10 text-center">
                <p className="text-xs text-white/50 uppercase tracking-widest font-mono mb-1 font-bold">Åben</p>
                <p className="text-2xl font-serif text-clay-accent">Kl. 6 - 14</p>
              </div>
              <div className="bg-white/5 p-4 border border-white/10 text-center">
                <p className="text-xs text-white/50 uppercase tracking-widest font-mono mb-1 font-bold">Dage</p>
                <p className="text-2xl font-serif text-clay-accent">Man - Fre</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const PricingTable = () => (
  <section className="py-32 bg-sand/30" aria-label="Café kombinationer">
    <div className="container mx-auto px-4 text-stone">
      <div className="text-center max-w-3xl mx-auto mb-20">
        <Badge variant="outline" className="mb-4 uppercase tracking-[0.2em] text-clay-accent border-clay-accent/30 py-1.5 px-4 font-mono text-[10px]">
          Frokost & morgenmad tilbud
        </Badge>
        <h2 className="text-4xl md:text-5xl mb-6 font-serif">Populære <span className="italic">Kombinationer</span></h2>
        <p className="text-lg text-stone/60 font-light">Vi gør det nemt at nyde vores specialiteter. Her er vores mest populære tilbud til den gode start på dagen eller den hyggelige frokost.</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          { title: "Morgentilbud", price: "50,-", desc: "1 kop friskbrygget filterkaffe eller americano serveret med en sprød og smørbagt croissant.", unit: "serveres alle åbne timer" },
          { title: "Frokosttilbud", price: "120,-", desc: "Vælg 2 valgfri stykker traditionelt smørrebrød serveret med en kold sodavand.", unit: "frokost special" },
          { title: "Bland Din Egen Æske", price: "fra 180,-", desc: "Vælg frit 4 eller 6 stykker af vores frisksmurte smørrebrød i en praktisk æske.", unit: "perfekt til deling" }
        ].map((p, i) => (
          <Card key={i} className="rounded-none border-stone/10 bg-white hover:shadow-2xl transition-all group overflow-hidden shadow-sm">
            <CardHeader className="text-center pt-10">
              <CardTitle className="text-xl uppercase tracking-widest mb-4 group-hover:text-clay-accent transition-colors font-sans font-bold">{p.title}</CardTitle>
              <div className="text-4xl font-mono mb-2 font-bold text-stone">{p.price}</div>
              <p className="text-xs text-clay-accent uppercase tracking-tighter font-mono font-semibold">{p.unit}</p>
            </CardHeader>
            <CardContent className="text-center pb-10">
              <Separator className="my-6 mx-auto w-12 bg-stone/10" />
              <p className="text-stone/60 px-6 font-light text-sm leading-relaxed">{p.desc}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  </section>
);

const MenuCategoryList = () => (
  <section className="py-32 bg-white" aria-label="Menukort">
    <div className="container mx-auto px-4 text-stone">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
        <div>
          <Badge variant="outline" className="mb-4 uppercase tracking-[0.2em] text-clay-accent border-clay-accent/30 py-1.5 px-4 font-mono text-[10px]">
            Menu
          </Badge>
          <h2 className="text-5xl mb-12 font-serif">Kaffe, Smørrebrød <span className="italic">& bagværk</span></h2>
          <div className="space-y-4">
            {[
              { 
                title: "Kaffedrikke", 
                desc: (
                  <ul className="space-y-4">
                    <li className="flex justify-between items-center border-b border-stone/5 pb-2">
                      <div>
                        <span className="font-bold">Friskbrygget kaffe</span>
                        <p className="text-xs text-stone/50">Klassisk filterkaffe brygget med omhu</p>
                      </div>
                      <span className="font-mono font-semibold">25 kr.</span>
                    </li>
                    <li className="flex justify-between items-center border-b border-stone/5 pb-2">
                      <div>
                        <span className="font-bold">Latte</span>
                        <p className="text-xs text-stone/50">Klassisk espresso med varm, cremet mælk</p>
                      </div>
                      <span className="font-mono font-semibold">35 kr.</span>
                    </li>
                    <li className="flex justify-between items-center border-b border-stone/5 pb-2">
                      <div>
                        <span className="font-bold">Cappuccino</span>
                        <p className="text-xs text-stone/50">Kraftig espresso med tykt, cremet mælkeskum</p>
                      </div>
                      <span className="font-mono font-semibold">30 kr.</span>
                    </li>
                    <li className="flex justify-between items-center border-b border-stone/5 pb-2">
                      <div>
                        <span className="font-bold">Americano</span>
                        <p className="text-xs text-stone/50">Dobbelt espresso forlænget med varmt vand</p>
                      </div>
                      <span className="font-mono font-semibold">25 kr.</span>
                    </li>
                    <li className="flex justify-between items-center pb-2">
                      <div>
                        <span className="font-bold">Kakao</span>
                        <p className="text-xs text-stone/50">Varm chokolade serveret med koldt flødeskum</p>
                      </div>
                      <span className="font-mono font-semibold">30 kr.</span>
                    </li>
                  </ul>
                )
              },
              { 
                title: "Andre Drikke", 
                desc: (
                  <ul className="space-y-4">
                    <li className="flex justify-between items-center border-b border-stone/5 pb-2">
                      <div>
                        <span className="font-bold">Chai Latte</span>
                        <p className="text-xs text-stone/50">Krydret te-ekstrakt med varm mælk</p>
                      </div>
                      <span className="font-mono font-semibold">35 kr.</span>
                    </li>
                    <li className="flex justify-between items-center border-b border-stone/5 pb-2">
                      <div>
                        <span className="font-bold">Te</span>
                        <p className="text-xs text-stone/50">Sort, grøn eller mild urtete - spørg i baren</p>
                      </div>
                      <span className="font-mono font-semibold">25 kr.</span>
                    </li>
                    <li className="flex justify-between items-center pb-2">
                      <div>
                        <span className="font-bold">Sodavand</span>
                        <p className="text-xs text-stone/50">Cola, Faxe Kondi, Fanta eller Sprite</p>
                      </div>
                      <span className="font-mono font-semibold">20 kr.</span>
                    </li>
                  </ul>
                )
              },
              { 
                title: "Smørrebrød (Vores Specialitet)", 
                desc: (
                  <ul className="space-y-4">
                    <li className="flex justify-between items-center border-b border-stone/5 pb-2">
                      <div>
                        <span className="font-bold">Roastbeef</span>
                        <p className="text-xs text-stone/50">Med remoulade, tomat og ristet peberrod på rugbrød</p>
                      </div>
                      <span className="font-mono font-semibold">55 kr.</span>
                    </li>
                    <li className="flex justify-between items-center border-b border-stone/5 pb-2">
                      <div>
                        <span className="font-bold">Fiskefilet med remoulade</span>
                        <p className="text-xs text-stone/50">Sprødstegt fiskefilet med klassisk remoulade, citron og karse på rugbrød</p>
                      </div>
                      <span className="font-mono font-semibold">55 kr.</span>
                    </li>
                    <li className="flex justify-between items-center border-b border-stone/5 pb-2">
                      <div>
                        <span className="font-bold">Fiskefilet med rejer</span>
                        <p className="text-xs text-stone/50">Luksus version med sprødstegt fiskefilet, håndpillede rejer, mayonnaise, citron og karse</p>
                      </div>
                      <span className="font-mono font-semibold">65 kr.</span>
                    </li>
                    <li className="flex justify-between items-center border-b border-stone/5 pb-2">
                      <div>
                        <span className="font-bold">Lune frikadeller</span>
                        <p className="text-xs text-stone/50">Hjemmelavede varme frikadeller med rødkål og surt på rugbrød</p>
                      </div>
                      <span className="font-mono font-semibold">50 kr.</span>
                    </li>
                    <li className="flex justify-between items-center border-b border-stone/5 pb-2">
                      <div>
                        <span className="font-bold">Røget laks</span>
                        <p className="text-xs text-stone/50">Med creme cheese, frisk dild og citron</p>
                      </div>
                      <span className="font-mono font-semibold">60 kr.</span>
                    </li>
                    <li className="flex justify-between items-center border-b border-stone/5 pb-2">
                      <div>
                        <span className="font-bold">Rejer</span>
                        <p className="text-xs text-stone/50">Håndpillede rejer med mayonnaise, dild og citron</p>
                      </div>
                      <span className="font-mono font-semibold">65 kr.</span>
                    </li>
                    <li className="flex justify-between items-center border-b border-stone/5 pb-2">
                      <div>
                        <span className="font-bold">Æg og rejer</span>
                        <p className="text-xs text-stone/50">Klassisk kombination med mayonnaise og purløg</p>
                      </div>
                      <span className="font-mono font-semibold">55 kr.</span>
                    </li>
                    <li className="flex justify-between items-center pb-2">
                      <div>
                        <span className="font-bold">Leverpostej</span>
                        <p className="text-xs text-stone/50">Med sprød bacon og syltede agurker på rugbrød</p>
                      </div>
                      <span className="font-mono font-semibold">45 kr.</span>
                    </li>
                  </ul>
                )
              },
              { 
                title: "Søde Sager", 
                desc: (
                  <ul className="space-y-4">
                    <li className="flex justify-between items-center border-b border-stone/5 pb-2">
                      <div>
                        <span className="font-bold">Kage</span>
                        <p className="text-xs text-stone/50">Friskbagt kage hver dag – spørg personalet efter udvalget</p>
                      </div>
                      <span className="font-mono font-semibold">40 kr.</span>
                    </li>
                    <li className="flex justify-between items-center border-b border-stone/5 pb-2">
                      <div>
                        <span className="font-bold">Croissant</span>
                        <p className="text-xs text-stone/50">Sprød butterdejs-croissant bagt med rent smør</p>
                      </div>
                      <span className="font-mono font-semibold">25 kr.</span>
                    </li>
                    <li className="flex justify-between items-center pb-2">
                      <div>
                        <span className="font-bold">Kanel Snegle</span>
                        <p className="text-xs text-stone/50">Varme og bløde kanelsnegle med hvid glasur</p>
                      </div>
                      <span className="font-mono font-semibold">20 kr.</span>
                    </li>
                  </ul>
                )
              }
            ].map((s, i) => (
              <Accordion type="single" collapsible key={i} className="w-full">
                <AccordionItem value={`item-${i}`} className="border-b border-stone/10 first:border-t-0 p-0">
                  <AccordionTrigger className="text-2xl font-serif py-6 hover:no-underline hover:text-clay-accent transition-colors">
                    {s.title}
                  </AccordionTrigger>
                  <AccordionContent className="text-lg text-stone/60 pb-8 leading-relaxed font-light">
                    {s.desc}
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            ))}
          </div>
          <div className="mt-8 text-xs text-stone/40 italic font-mono text-center md:text-left">
            * Alle priser er angivet i DKK. Smørrebrød smøres frisk hver dag.
          </div>
        </div>
        
        <div className="grid grid-cols-2 gap-6">
          <div className="space-y-6">
            <img src="/images/pernilles_kaffebar/IMG_8777.jpg" className="w-full h-[300px] object-cover border border-stone/10 shadow-md hover:scale-[1.02] transition-all duration-300" alt="Sprødstegt fiskefilet smørrebrød" referrerPolicy="no-referrer" crossOrigin="anonymous" loading="lazy" />
            <img src="/images/pernilles_kaffebar/IMG_8758.jpg" className="w-full h-[200px] object-cover border border-stone/10 shadow-md hover:scale-[1.02] transition-all duration-300" alt="Lune frikadeller i kaffebaren" referrerPolicy="no-referrer" crossOrigin="anonymous" loading="lazy" />
          </div>
          <div className="space-y-6 mt-12">
            <img src="/images/pernilles_kaffebar/IMG_8790.jpg" className="w-full h-[200px] object-cover border border-stone/10 shadow-md hover:scale-[1.02] transition-all duration-300" alt="Luksus fiskefilet med rejer smørrebrød" referrerPolicy="no-referrer" crossOrigin="anonymous" loading="lazy" />
            <img src="/images/pernilles_kaffebar/IMG_8745.jpg" className="w-full h-[400px] object-cover border border-stone/10 shadow-md hover:scale-[1.02] transition-all duration-300" alt="Pernille's Kaffebar facade skilt" referrerPolicy="no-referrer" crossOrigin="anonymous" loading="lazy" />
          </div>
        </div>
      </div>
    </div>
  </section>
);

const AreasCovered = () => (
  <section className="py-24 bg-stone text-white/90" aria-label="Lokalområde">
    <div className="container mx-auto px-4 text-center">
      <Badge variant="outline" className="mb-4 uppercase tracking-[0.2em] text-clay-accent border-clay-accent/30 py-1.5 px-4 font-mono text-[10px]">
        Lokalt i Islev
      </Badge>
      <h2 className="text-4xl mb-12 font-serif">Vi byder gæster velkommen fra hele <span className="italic text-clay-accent">området</span></h2>
      <p className="text-sm text-white/50 max-w-xl mx-auto mb-10 font-light">Besøg kaffebaren på Jyllingevej 16. Vi har mange glade stamgæster fra omegnen:</p>
      <div className="flex flex-wrap justify-center gap-x-8 gap-y-4 max-w-4xl mx-auto">
        {["Islev", "Vanløse", "Rødovre", "Herlev", "Brønshøj", "Husum", "København", "Frederiksberg"].map((area, i) => (
          <Link key={i} to={`/kontakt`} className="text-lg hover:text-clay-accent transition-colors font-mono">
            {area} <span className="text-white/20 ml-2">/</span>
          </Link>
        ))}
      </div>
    </div>
  </section>
);

const Testimonials = () => (
  <section className="py-32 bg-sand/50" aria-label="Gæstebog">
    <div className="container mx-auto px-4 text-stone">
      <div className="text-center max-w-3xl mx-auto mb-20">
        <Badge variant="outline" className="mb-6 uppercase tracking-[0.2em] text-clay-accent border-clay-accent/30 py-1.5 px-4 font-mono text-[10px]">
          Anmeldelser
        </Badge>
        <h2 className="text-4xl md:text-6xl mb-6 font-serif">Hvad vores <span className="italic">gæster siger</span></h2>
        <p className="text-lg text-stone/60 font-light">
          Hyggelig atmosfære og glad service – anmeldelser fra vores kaffebar.
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          {
            name: "Mads Clausen",
            location: "Islev",
            project: "Google anmeldelse",
            quote: "Elsker min nye lokale kaffebar! Halv pris af alle de andre og mindst samme kvalitet, hvis ikke bedre!",
            stars: 5,
            sub: "Mad: 5/5 | Service: 5/5 | Atmosfære: 5/5"
          },
          {
            name: "Alex Lysemose",
            location: "Vanløse",
            project: "Google anmeldelse",
            quote: "Fantastisk kaffe, lækkert brød og super god service. Fed vibe!",
            stars: 5,
            sub: "Mad: 5/5 | Service: 5/5 | Atmosfære: 5/5"
          },
          {
            name: "Jeppe Nymark",
            location: "Islev",
            project: "Google anmeldelse",
            quote: "Flot café, venligt personale og gode priser! Et af mine absolutte yndlings caféer i Islev.",
            stars: 5,
            sub: "Mad: 5/5 | Service: 5/5 | Atmosfære: 5/5"
          }
        ].map((review, i) => (
          <Card key={i} className="rounded-none border-stone/10 bg-white overflow-hidden shadow-sm hover:shadow-md transition-shadow">
            <CardContent className="p-8 md:p-10">
              <div className="flex gap-1 mb-6">
                {Array.from({ length: review.stars }).map((_, j) => (
                  <Star key={j} className="w-4 h-4 fill-clay-accent text-clay-accent" aria-hidden="true" />
                ))}
              </div>
              <p className="text-stone/75 leading-relaxed mb-8 font-light italic text-lg">
                "{review.quote}"
              </p>
              <Separator className="mb-6 bg-stone/10" />
              <div>
                <p className="font-bold text-stone">{review.name}</p>
                <p className="text-xs text-stone/40 font-mono mb-2">{review.location} — {review.project}</p>
                <p className="text-[10px] font-mono text-clay-accent font-bold uppercase tracking-wider">{review.sub}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
      
      <div className="text-center mt-12">
        <a 
          href="https://google.com" 
          target="_blank" 
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-sm uppercase tracking-widest font-mono clay-accent hover:underline underline-offset-8"
        >
          Google Reviews 5.0 rating ★
        </a>
      </div>
    </div>
  </section>
);

const HowWeWork = () => (
  <section className="py-32 bg-white" aria-label="Sådan gør vi">
    <div className="container mx-auto px-4 text-stone">
      <div className="max-w-3xl mx-auto text-center mb-20">
        <Badge variant="outline" className="mb-4 uppercase tracking-[0.2em] text-clay-accent border-clay-accent/30 py-1.5 px-4 font-mono text-[10px]">
          Processen
        </Badge>
        <h2 className="text-4xl md:text-6xl mb-6 font-serif">Sådan <span className="italic">gør vi</span></h2>
        <p className="text-lg text-stone/60 font-light">
          Kvalitet i hver kop og bid — vores daglige fokus på kaffebaren.
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8 max-w-6xl mx-auto">
        {[
          {
            step: "01",
            title: "Nøje udvalgt",
            desc: "Vi udvælger de bedste kaffebønner og friske råvarer fra anerkendte leverandører for at sikre optimal smag."
          },
          {
            step: "02",
            title: "Håndlavet",
            desc: "Alt vores smørrebrød smøres frisk i løbet af dagen med tradition og sans for detaljen."
          },
          {
            step: "03",
            title: "Hygge",
            desc: "Vi skaber rammerne for den perfekte pause. Dejlig atmosfære, venlig service og behagelig baggrundsmusik."
          },
          {
            step: "04",
            title: "Altid frisk",
            desc: "Nyt bagværk og friskbrygget kaffe hele dagen. Vi lukker først når dagens menukort er afsat kl. 14."
          }
        ].map((item, i) => (
          <div key={i} className="text-center md:text-left group border-t border-stone/10 pt-6">
            <div className="text-5xl font-mono clay-accent mb-6 font-light">{item.step}</div>
            <h3 className="text-xl font-serif mb-4 font-bold">{item.title}</h3>
            <p className="text-stone/60 font-light text-sm leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const SmileySection = () => (
  <section className="py-24 bg-sand border-y border-stone/10" aria-label="Elite Smiley ordning">
    <div className="container mx-auto px-4 text-stone">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center max-w-6xl mx-auto">
        <div>
          <Badge variant="outline" className="mb-6 uppercase tracking-[0.2em] text-stone/60 border-stone/20 py-1.5 px-4 font-mono text-[10px]">
            Hygiejne & Standard
          </Badge>
          <h2 className="text-4xl md:text-5xl mb-8 font-serif">Din garanti for <span className="italic text-clay-accent">renlighed</span></h2>
          <p className="text-lg text-stone/70 mb-8 font-light leading-relaxed">
            Hos Pernille's Kaffebar går vi ekstremt meget op i renlighed og korrekt fødevarehåndtering. Vi overholder alle Fødevarestyrelsens retningslinjer for at give dig den bedste og mest trygge smagsoplevelse.
          </p>
          <div className="space-y-4 mb-10">
            {[
              "100% overholdelse af fødevarestandarder",
              "Daglige egenkontroller i køkkenet",
              "Friske råvarer leveres under kontrollerede temperaturer",
              "Glade medarbejdere med hygiejnebevis"
            ].map((text, i) => (
              <div key={i} className="flex items-start gap-4">
                <CheckCircle2 className="w-5 h-5 text-clay-accent mt-0.5 shrink-0" aria-hidden="true" />
                <span className="text-stone/80 text-sm">{text}</span>
              </div>
            ))}
          </div>
          <a 
            href="https://www.foedevarestyrelsen.dk" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm uppercase tracking-widest font-mono clay-accent hover:underline underline-offset-8"
          >
            Se Fødevarestyrelsens kontrolrapporter <ChevronRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
        <div className="relative h-full min-h-[400px] flex items-center justify-center overflow-hidden border border-stone/10">
          <img 
            src="/coffee_beans_bg.png" 
            alt="Mørke ristede kaffebønner tæt på" 
            className="absolute inset-0 w-full h-full object-cover" 
            loading="lazy"
          />
          <div className="absolute inset-0 bg-stone/60 mix-blend-multiply"></div>
          <div className="relative z-10 bg-white/95 backdrop-blur p-10 md:p-12 text-center max-w-[80%] mx-auto shadow-2xl">
            <Award className="w-16 h-16 clay-accent mx-auto mb-6" aria-hidden="true" />
            <p className="text-2xl font-serif italic text-stone font-bold">Kvalitet du kan smage</p>
            <p className="text-xs font-mono text-stone/50 mt-4 uppercase tracking-widest font-bold">Glade Smileys hver gang</p>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const InstagramFeed = () => (
  <section className="py-24 bg-white" aria-label="Billeder fra caféen">
    <div className="container mx-auto px-4 text-stone">
      <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-8">
        <div>
          <Badge variant="outline" className="mb-4 uppercase tracking-[0.2em] text-stone/60 border-stone/20 py-1.5 px-4 font-mono text-[10px]">
            Hverdagsbilleder
          </Badge>
          <h2 className="text-4xl md:text-5xl mb-4 font-serif">Stemning fra <span className="italic clay-accent">kaffebaren</span></h2>
          <p className="text-lg text-stone/60 font-light">Kom indenfor på Jyllingevej og oplev den gode kaffestemning.</p>
        </div>
        <a 
          href="https://instagram.com" 
          target="_blank" 
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-sm uppercase tracking-widest font-mono clay-accent hover:underline underline-offset-8"
        >
          Følg os på Instagram <Instagram className="w-4 h-4" aria-hidden="true" />
        </a>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {[
          "/images/pernilles_kaffebar/IMG_8745.jpg",
          "/images/pernilles_kaffebar/IMG_8766.jpg",
          "/images/pernilles_kaffebar/IMG_8777.jpg",
          "/images/pernilles_kaffebar/IMG_8790.jpg",
          "/images/pernilles_kaffebar/IMG_8758.jpg",
          "/images/pernilles_kaffebar/IMG_8755.jpg"
        ].map((img, i) => {
          let altText = "Billede fra kaffebaren";
          if (img.includes("IMG_8745")) altText = "Pernille's Kaffebar skilt";
          if (img.includes("IMG_8766")) altText = "Danmarks Ældste Kaffebar skilt fra 1927";
          if (img.includes("IMG_8777")) altText = "Klassisk smørrebrød med sprødstegt fiskefilet";
          if (img.includes("IMG_8790")) altText = "Luksus smørrebrød med fiskefilet og rejer";
          if (img.includes("IMG_8758")) altText = "Traditionelle lune frikadeller";
          if (img.includes("IMG_8755")) altText = "Hyggelig stemning indenfor i kaffebaren";
          return (
            <div key={i} className="aspect-square relative group overflow-hidden bg-stone/5 border border-stone/10">
              <img src={img} alt={altText} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" width={400} height={400} />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <Instagram className="w-8 h-8 text-white" aria-hidden="true" />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="bg-sand pt-32 pb-16 border-t border-stone/10 text-stone" role="contentinfo">
    <div className="container mx-auto px-4">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-24">
        <div className="md:col-span-2">
          <Link to="/" className="text-3xl font-serif mb-8 block group font-bold" aria-label="Pernille's Kaffebar — Gå til forsiden">
            Pernille's <span className="clay-accent">Kaffebar</span>
          </Link>
          <p className="text-stone/60 text-lg mb-8 max-w-sm font-light">
            Hyggelig kaffebar og smørrebrødshus med kvalitet og god stemning på Jyllingevej 16 i Islev.
          </p>
          <div className="flex gap-6">
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-clay-accent transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center" aria-label="Følg os på Instagram"><Instagram className="w-6 h-6 shrink-0" aria-hidden="true" /></a>
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="hover:text-clay-accent transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center" aria-label="Følg os på Facebook"><Facebook className="w-6 h-6 shrink-0" aria-hidden="true" /></a>
          </div>
        </div>
        
        <div>
          <h4 className="text-xs uppercase tracking-[0.2em] font-mono text-stone/40 mb-8 font-bold">Kontakt</h4>
          <ul className="space-y-4 font-light">
            <li className="flex items-center gap-3 text-lg"><Phone className="w-4 h-4 text-clay-accent" /> +45 38 19 38 04</li>
            <li className="flex items-center gap-3 text-lg"><Mail className="w-4 h-4 text-clay-accent" /> hej@pernilleskaffebar.dk</li>
            <li className="flex items-start gap-3 text-lg">
              <MapPin className="w-4 h-4 text-clay-accent mt-2 shrink-0" /> 
              <span>Jyllingevej 16<br />2720 Vanløse / København</span>
            </li>
          </ul>
        </div>
        
        <div>
          <h4 className="text-xs uppercase tracking-[0.2em] font-mono text-stone/40 mb-8 font-bold">Genveje</h4>
          <ul className="space-y-4 font-light">
            <li><Link to="/menu" className="text-lg hover:text-clay-accent transition-colors">Menukort</Link></li>
            <li><Link to="/galleri" className="text-lg hover:text-clay-accent transition-colors">Galleri & Omtale</Link></li>
            <li><Link to="/om-os" className="text-lg hover:text-clay-accent transition-colors">Om Kaffebaren</Link></li>
            <li><Link to="/kontakt" className="text-lg hover:text-clay-accent transition-colors">Find Vej</Link></li>
          </ul>
        </div>
      </div>
      
      <div className="pt-8 border-t border-stone/10 flex flex-col md:flex-row justify-between items-center gap-4 text-stone/40 text-xs font-mono">
        <p>© 2026 Pernille's Kaffebar ApS. CVR: 98765432</p>
        <div className="flex gap-8">
          <a href="#" className="hover:text-stone transition-colors underline-offset-4 underline decoration-stone/20">Handelsbetingelser</a>
          <a href="#" className="hover:text-stone transition-colors underline-offset-4 underline decoration-stone/20">Privatlivspolitik</a>
        </div>
      </div>
    </div>
  </footer>
);

// --- Utils & Nav ---

const cn = (...classes: (string | undefined | null | false)[]) => classes.filter(Boolean).join(" ");

const navItems = [
  { name: "Forside", href: "/" },
  { name: "Menukort", href: "/menu" },
  { name: "Galleri", href: "/galleri" },
  { name: "Om os", href: "/om-os" },
  { name: "Kontakt", href: "/kontakt" },
];

const EXPAND_SCROLL_THRESHOLD = 80;

const containerVariants = {
  expanded: {
    y: 0,
    opacity: 1,
    width: "auto",
    transition: {
      y: { type: "spring", damping: 18, stiffness: 250 },
      opacity: { duration: 0.3 },
      type: "spring",
      damping: 20,
      stiffness: 300,
      staggerChildren: 0.07,
      delayChildren: 0.2,
    },
  },
  collapsed: {
    y: 0,
    opacity: 1,
    width: "3rem",
    transition: {
      type: "spring",
      damping: 20,
      stiffness: 300,
      when: "afterChildren",
      staggerChildren: 0.05,
      staggerDirection: -1,
    },
  },
};

const logoVariants = {
  expanded: { opacity: 1, x: 0, rotate: 0, transition: { type: "spring", damping: 15 } },
  collapsed: { opacity: 0, x: -25, rotate: -180, transition: { duration: 0.3 } },
};

const itemVariants = {
  expanded: { opacity: 1, x: 0, scale: 1, transition: { type: "spring", damping: 15 } },
  collapsed: { opacity: 0, x: -20, scale: 0.95, transition: { duration: 0.2 } },
};

const collapsedIconVariants = {
    expanded: { opacity: 0, scale: 0.8, transition: { duration: 0.2 } },
    collapsed: { 
      opacity: 1, 
      scale: 1,
      transition: {
        type: "spring",
        damping: 15,
        stiffness: 300,
        delay: 0.15,
      }
    },
};

const MotionLink = motion.create(Link);

export function AnimatedNavFramer() {
  const [isExpanded, setExpanded] = React.useState(true);
  
  const { scrollY } = useScroll();
  const lastScrollY = React.useRef(0);
  const scrollPositionOnCollapse = React.useRef(0);
  const location = useLocation();

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = lastScrollY.current;
    
    if (isExpanded && latest > previous && latest > 150) {
      setExpanded(false);
      scrollPositionOnCollapse.current = latest; 
    } 
    else if (!isExpanded && latest < previous && (scrollPositionOnCollapse.current - latest > EXPAND_SCROLL_THRESHOLD)) {
      setExpanded(true);
    }
    
    lastScrollY.current = latest;
  });

  const handleNavClick = (e: React.MouseEvent) => {
    if (!isExpanded) {
      e.preventDefault();
      setExpanded(true);
    }
  };

  return (
    <div className="fixed top-6 left-1/2 -translate-x-1/2 z-50">
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={isExpanded ? "expanded" : "collapsed"}
        variants={containerVariants}
        whileHover={!isExpanded ? { scale: 1.1 } : {}}
        whileTap={!isExpanded ? { scale: 0.95 } : {}}
        onClick={handleNavClick}
        className={cn(
          "flex items-center overflow-hidden rounded-full border border-stone/20 bg-white/90 shadow-lg backdrop-blur-md h-12 text-stone",
          !isExpanded && "cursor-pointer justify-center"
        )}
      >
        <motion.div
          variants={logoVariants}
          className="flex-shrink-0 flex items-center font-semibold pl-4 pr-2"
        >
          <Coffee className="h-5 w-5 text-clay-accent" />
        </motion.div>
        
        <motion.div
          className={cn(
            "flex items-center gap-1 sm:gap-4 pr-4",
            !isExpanded && "pointer-events-none"
          )}
        >
          {navItems.map((item) => {
            const isActive = location.pathname === item.href;
            return (
              <MotionLink
                key={item.name}
                to={item.href}
                variants={itemVariants}
                onClick={(e) => e.stopPropagation()}
                className={cn(
                  "text-xs uppercase tracking-widest font-semibold transition-colors px-2 py-1",
                  isActive ? "text-clay-accent" : "text-stone/60 hover:text-stone"
                )}
              >
                {item.name}
              </MotionLink>
            );
          })}
        </motion.div>
        
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <motion.div
            variants={collapsedIconVariants}
            animate={isExpanded ? "expanded" : "collapsed"}
          >
            <Menu className="h-5 w-5" />
          </motion.div>
        </div>
      </motion.nav>
    </div>
  );
}

// --- Layout Component ---

const Layout = ({ children }: { children: React.ReactNode }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen flex flex-col selection:bg-clay-accent selection:text-white bg-white">
      <ScrollToTop />
      
      {/* §1: skip-links — Skip to main content for keyboard users */}
      <a href="#main-content" className="skip-link">Spring til hovedindhold</a>
      
      {/* Navigation */}
      <AnimatedNavFramer />

      {/* Mobile Menu */}
      <AnimatePresence mode="wait">
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-[100] bg-white flex flex-col p-8 md:p-16"
            role="dialog"
            aria-modal="true"
            aria-label="Navigation"
          >
            <div className="flex justify-end mb-12">
              <button onClick={() => setIsMenuOpen(false)} aria-label="Luk navigation" className="min-w-[44px] min-h-[44px] flex items-center justify-center">
                <X className="w-10 h-10 text-stone" aria-hidden="true" />
              </button>
            </div>
            <nav className="flex flex-col gap-8" aria-label="Mobilnavigation">
              {['Menukort', 'Galleri', 'Om os', 'Kontakt'].map((item) => {
                const linkPath = item === 'Menukort' ? '/menu' : (item === 'Galleri' ? '/galleri' : `/${item.toLowerCase().replace(/ /g, '-')}`);
                return (
                  <Link 
                    key={item} 
                    to={linkPath}
                    className="text-5xl font-serif text-stone hover:text-clay-accent transition-colors"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item}
                  </Link>
                );
              })}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      <main id="main-content" className="flex-grow animate-fade-in" role="main">
        {children}
      </main>
      
      <Footer />
    </div>
  );
};

// --- Main Page ---

const HomePage = () => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ duration: 0.6 }}
  >
    {/* 1. HERO — First impression */}
    <Hero />
    
    {/* 2. TRUST — Instant credibility */}
    <TrustMetrics />
    
    {/* 3. POPULAR FAVORITES — High value menu items */}
    <PopularFavorites />
    
    {/* 4. PRICING COMBINATIONS — Popular deals */}
    <PricingTable />
    
    {/* 5. HISTORY — Din lokale kaffebar på Islev */}
    <HistorySection />

    {/* 6. FULL MENU SHORTCUT */}
    <MenuCategoryList />
    
    {/* 7. SOCIAL PROOF — Google Reviews */}
    <Testimonials />
    
    {/* 8. PROCESS — How we make coffee and food */}
    <HowWeWork />
    
    {/* 9. SMILEY ORG — Sanitation and security */}
    <SmileySection />
    
    {/* 10. GEOGRAPHY — Area covered */}
    <AreasCovered />
    
    {/* 11. INSTAGRAM FEED */}
    <InstagramFeed />
    
    {/* 12. FINAL CTA */}
    <section className="py-40 bg-sand text-center text-stone border-t border-stone/10" aria-label="Besøg Os">
      <div className="container mx-auto px-4 max-w-3xl">
        <h2 className="text-5xl md:text-7xl mb-8 font-serif leading-tight">Trænger du til en <span className="italic text-clay-accent">pause?</span></h2>
        <p className="text-xl text-stone/60 mb-12 font-light">Kom forbi Jyllingevej 16 og mærk den hyggelige stemning. Vi glæder os til at brygge din kaffe.</p>
        <Link to="/kontakt">
          <Button id="final-cta-btn" size="lg" className="bg-stone text-white hover:bg-stone/90 text-lg px-12 h-20 min-h-[44px] rounded-none w-full md:w-auto uppercase tracking-[0.2em] font-semibold">
            Find vej til kaffebaren
          </Button>
        </Link>
      </div>
    </section>
  </motion.div>
);

// --- Page Layout Template ---

const PageHeader = ({ title, subtitle }: { title: string, subtitle: string }) => (
  <div className="relative pt-48 pb-32 border-b border-stone/10 text-center bg-stone overflow-hidden">
    <div className="absolute inset-0 z-0">
      <img src="/coffee_beans_bg.png" alt="" className="w-full h-full object-cover opacity-20" aria-hidden="true" loading="lazy" />
      <div className="absolute inset-0 bg-stone/85 mix-blend-multiply"></div>
    </div>
    <div className="container mx-auto px-4 max-w-3xl relative z-10 text-white">
      <Badge variant="outline" className="mb-8 uppercase tracking-[0.2em] text-clay-accent border-clay-accent/30 py-1.5 px-4 font-mono text-[10px]">Underside / {title}</Badge>
      <h1 className="text-5xl md:text-7xl mb-6 font-serif">{title}</h1>
      <p className="text-xl text-white/70 font-light leading-relaxed">{subtitle}</p>
    </div>
  </div>
);

// --- Full Pages ---

const MenuPage = () => (
  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }}>
    <PageHeader title="Menukort" subtitle="Altid friskbrygget kaffe, lækkert traditionelt smørrebrød og friske croissanter." />
    <MenuCategoryList />
    <PricingTable />
    <HowWeWork />
  </motion.div>
);

const GalleryPage = () => (
  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }}>
    <PageHeader title="Galleri & Omtale" subtitle="Se billeder fra vores kaffebar og læs hvad vores dejlige gæster siger om os." />
    <InstagramFeed />
    <Testimonials />
    <SmileySection />
  </motion.div>
);

const AboutPage = () => (
  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }}>
    <PageHeader title="Om Kaffebaren" subtitle="Læs historien om Pernille's Kaffebar, som startede i 2020 med en passion for kaffe og smørrebrød." />
    <HistorySection />
    <SmileySection />
  </motion.div>
);

const ContactPage = () => (
  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }} className="pt-40 pb-32 container mx-auto px-4 text-stone">
    <div className="max-w-6xl mx-auto">
      <Badge variant="outline" className="mb-8 uppercase tracking-[0.2em] text-clay-accent border-clay-accent/30 py-1.5 px-4 font-mono text-[10px]">Kontakt Os</Badge>
      <h1 className="text-5xl md:text-7xl mb-6 font-serif font-bold">Planlæg dit <span className="italic clay-accent">besøg</span></h1>
      <p className="text-xl text-stone/60 font-light mb-16 max-w-2xl">Vi glæder os til at byde dig velkommen på Jyllingevej 16. Har du spørgsmål eller ønsker du at bestille smørrebrød ud af huset, kan du kontakte os her.</p>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        {/* Form */}
        <div className="bg-sand/30 p-8 md:p-12 border border-stone/10">
          <h2 className="text-2xl font-serif mb-6 font-bold">Skriv en besked</h2>
          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label htmlFor="navn" className="text-sm font-mono uppercase tracking-widest text-stone/70">Navn *</label>
                <input id="navn" type="text" required className="w-full bg-white border border-stone/20 p-4 min-h-[44px] focus:outline-none focus:border-clay-accent transition-colors" />
              </div>
              <div className="space-y-2">
                <label htmlFor="telefon" className="text-sm font-mono uppercase tracking-widest text-stone/70">Telefon *</label>
                <input id="telefon" type="tel" required className="w-full bg-white border border-stone/20 p-4 min-h-[44px] focus:outline-none focus:border-clay-accent transition-colors" />
              </div>
            </div>
            <div className="space-y-2">
              <label htmlFor="email" className="text-sm font-mono uppercase tracking-widest text-stone/70">Email *</label>
              <input id="email" type="email" required className="w-full bg-white border border-stone/20 p-4 min-h-[44px] focus:outline-none focus:border-clay-accent transition-colors" />
            </div>
            <div className="space-y-2">
              <label htmlFor="besked" className="text-sm font-mono uppercase tracking-widest text-stone/70">Spørgsmål eller bestilling *</label>
              <textarea id="besked" required rows={5} className="w-full bg-white border border-stone/20 p-4 min-h-[44px] focus:outline-none focus:border-clay-accent transition-colors" placeholder="F.eks. Jeg vil gerne bestille 10 stk smørrebrød til fredag kl. 11.30..."></textarea>
            </div>
            <Button id="contact-submit-btn" type="submit" size="lg" className="w-full bg-stone text-white hover:bg-stone/90 rounded-none h-16 uppercase tracking-[0.2em] transition-colors font-semibold">
              Send Besked
            </Button>
          </form>
        </div>
        
        {/* Contact info & Image */}
        <div className="space-y-12">
          <div className="relative h-64 md:h-80 w-full overflow-hidden border border-stone/10">
            <img 
              src="/cafe_hero_bg.png" 
              alt="Pernille's Kaffebar hyggelig atmosfære indenfor" 
              className="w-full h-full object-cover" 
              loading="lazy" 
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-2xl font-serif mb-6 font-bold">Direkte</h3>
              <ul className="space-y-6 font-light">
                <li className="flex items-center gap-4 text-lg">
                  <div className="w-10 h-10 bg-sand flex items-center justify-center shrink-0 rounded-full" aria-hidden="true"><Phone className="w-4 h-4 text-clay-accent" /></div>
                  <div>
                    <p className="text-xs text-stone/50 font-mono uppercase tracking-widest mb-1 font-bold">Telefon</p>
                    <p>+45 38 19 38 04</p>
                  </div>
                </li>
                <li className="flex items-center gap-4 text-lg">
                  <div className="w-10 h-10 bg-sand flex items-center justify-center shrink-0 rounded-full" aria-hidden="true"><Mail className="w-4 h-4 text-clay-accent" /></div>
                  <div>
                    <p className="text-xs text-stone/50 font-mono uppercase tracking-widest mb-1 font-bold">Email</p>
                    <p>hej@pernilleskaffebar.dk</p>
                  </div>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-serif text-xl mb-4 font-bold">Åbningstider</h4>
              <div className="flex justify-between py-2 border-b border-stone/10 font-light text-stone/80 text-sm"><span>Man-Fre</span><span>06:00 - 14:00</span></div>
              <div className="flex justify-between py-2 font-light text-stone/80 text-sm"><span>Lør-Søn & Helligdage</span><span>Lukket</span></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </motion.div>
);

// Fallback til 404/ukendte sider
const NotFoundPage = () => (
  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="pt-48 pb-40 container mx-auto px-4 text-center text-stone">
    <h1 className="text-8xl mb-8 font-serif">404</h1>
    <p className="text-2xl text-stone/60 font-light mb-12">Siden blev ikke fundet.</p>
    <Link to="/">
      <Button size="lg" className="bg-stone text-white rounded-none px-10 h-16 uppercase tracking-widest text-sm">Gå til forsiden</Button>
    </Link>
  </motion.div>
);

export default function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/menu" element={<MenuPage />} />
          <Route path="/galleri" element={<GalleryPage />} />
          <Route path="/om-os" element={<AboutPage />} />
          <Route path="/kontakt" element={<ContactPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Layout>
    </Router>
  );
}
