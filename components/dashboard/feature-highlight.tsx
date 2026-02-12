'use client'

import { Check } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'

const leftFeatures = [
  'Goetnigern surt meatioros ao tloin card otting find aporaites attenting.',
  'Autoumatled thask stagnapim cesation at thas so flure automatists.',
  'Automets testras rifname rard) oo tinotes cenaset).',
  'Wellsets sestants conching- thneuses document negoosiations.',
  'Puturnemts management & approvas for eapring ard (apoele apponat).',
]

const rightFeatures = [
  'Seamallss dlampests convultion for incishehdanose.',
  'Autometted finclasilon errenedas than all sourfiey.',
  'Collectes ereation (lovermanes Cativoite ssing.',
  'Locomens section tiliate sppeamts turt section\' ssabalities.',
  'Bling automation & approvas commiine Franing & billing.',
]

export function FeatureHighlight() {
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {/* Left Card - Complete Client Service */}
      <Card className="overflow-hidden border-l-4 border-l-[#1e4d8c]">
        <CardContent className="flex gap-4 p-4">
          <div className="flex-1">
            <div className="mb-3 flex items-center gap-3">
              <div className="flex size-12 items-center justify-center rounded-full bg-[#1e4d8c]/10">
                <div className="size-8 rounded-full bg-[#1e4d8c] flex items-center justify-center">
                  <span className="text-white text-sm font-bold">CS</span>
                </div>
              </div>
              <h3 className="text-lg font-semibold text-foreground">
                Complete Client: Comprehen Service & Workflow
              </h3>
            </div>
            <ul className="flex flex-col gap-2">
              {leftFeatures.map((feature, index) => (
                <li key={index} className="flex items-start gap-2 text-sm text-muted-foreground">
                  <Check className="mt-0.5 size-4 shrink-0 text-[#1e4d8c]" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="hidden sm:block">
            <div className="relative h-32 w-32 rounded-lg bg-gradient-to-br from-amber-100 to-amber-200 p-2">
              <div className="absolute right-2 top-2 size-8 rounded bg-amber-300" />
              <div className="absolute bottom-2 left-2 size-16 rounded bg-[#e85d4c]/20" />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Right Card - Sercnyigates */}
      <Card className="overflow-hidden border-l-4 border-l-emerald-500">
        <CardContent className="p-4">
          <div className="mb-3">
            <h3 className="text-lg font-semibold text-foreground">Serchylgates</h3>
          </div>
          <ul className="flex flex-col gap-2">
            {rightFeatures.map((feature, index) => (
              <li key={index} className="flex items-start gap-2 text-sm text-muted-foreground">
                <Check className="mt-0.5 size-4 shrink-0 text-emerald-500" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </div>
  )
}
