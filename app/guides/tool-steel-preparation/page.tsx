import { Metadata } from 'next'
import Image from 'next/image'
import ProductLink from '@/components/ProductLink'
import GuideSideNav from '@/components/GuideSideNav'
import MaterialTooltip from '@/components/MaterialTooltip'
import Link from 'next/link'
import { getGuideMetadata, getGuideStructuredData, getGuideBySlug } from '@/lib/guide-seo'

const guide = getGuideBySlug('tool-steel-preparation')!

export const metadata: Metadata = getGuideMetadata(guide)

const sections = [
  { id: 'introduction', label: 'Introduction' },
  { id: 'sectioning', label: 'Sectioning' },
  { id: 'mounting', label: 'Mounting' },
  { id: 'grinding', label: 'Grinding' },
  { id: 'polishing', label: 'Polishing' },
  { id: 'etching', label: 'Etching' },
  { id: 'troubleshooting', label: 'Troubleshooting' },
]

export default function ToolSteelGuide() {
  const { articleStructuredData, courseStructuredData, breadcrumbStructuredData } = getGuideStructuredData(guide)

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleStructuredData) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(courseStructuredData) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbStructuredData) }}
      />
      <article className="py-12">
      <GuideSideNav sections={sections} />
      <div className="container-custom lg:pl-0 xl:pl-0">
        <div className="max-w-4xl mx-auto">
          {/* Breadcrumb */}
          <nav className="text-sm text-gray-600 mb-6">
            <Link href="/">Home</Link> / <Link href="/guides">Guides</Link> / Tool Steel and Hardened Steel Preparation
          </nav>

          {/* Header */}
          <header className="mb-8">
            <span className="text-sm font-semibold text-primary-600 uppercase tracking-wide mb-2 block">
              Material-Specific Guide
            </span>
            <h1 className="text-4xl font-bold mb-4">Tool Steel and Hardened Steel Sample Preparation</h1>
            <p className="text-xl text-gray-600">
              A comprehensive guide to preparing very hard tool steels and hardened steels for metallographic analysis, 
              with emphasis on preserving carbides and revealing complex microstructures.
            </p>
          </header>

          {/* Table of Contents - Mobile/Tablet (below lg/1024px) */}
          <div className="lg:hidden bg-gray-50 border-l-4 border-primary-600 p-6 mb-8 rounded">
            <h2 className="text-xl font-semibold mb-4">Table of Contents</h2>
            <ul className="space-y-2">
              <li><a href="#introduction" className="text-primary-600 hover:underline">Introduction</a></li>
              <li><a href="#sectioning" className="text-primary-600 hover:underline">Sectioning</a></li>
              <li><a href="#mounting" className="text-primary-600 hover:underline">Mounting</a></li>
              <li><a href="#grinding" className="text-primary-600 hover:underline">Grinding</a></li>
              <li><a href="#polishing" className="text-primary-600 hover:underline">Polishing</a></li>
              <li><a href="#etching" className="text-primary-600 hover:underline">Etching</a></li>
              <li><a href="#troubleshooting" className="text-primary-600 hover:underline">Troubleshooting</a></li>
            </ul>
          </div>

          {/* Content */}
          <div className="prose prose-lg max-w-none">
            <section id="introduction" className="scroll-mt-24">
              <h2>Introduction</h2>
              <p>
                Tool steels and hardened steels are among the most challenging materials to prepare for metallographic 
                analysis. These materials are very hard (commonly 45-65 HRC in the hardened condition, with
                high-speed steels at the top of that range and beyond — fully hardened M42 can reach 68 HRC) and contain complex carbide
                structures that must be preserved throughout preparation. The high hardness requires extended grinding 
                and polishing times, while the presence of carbides demands careful techniques to avoid pullout or damage.
              </p>
              <div className="bg-red-50 border-l-4 border-red-500 p-4 my-6 rounded">
                <p className="text-sm text-red-900">
                  <strong>Critical Principle:</strong> Carbide preservation is essential. Carbides are hard, brittle 
                  phases that can be pulled out during grinding and polishing, leaving voids in the microstructure. 
                  Extended preparation times and careful monitoring are required.
                </p>
              </div>
              <div className="my-6 rounded-lg overflow-hidden max-w-2xl mx-auto">
                <Image
                  src="/images/microstructures/1095 Steel water quenched, martensite, Vilellas, 1000X.JPG"
                  alt="Tool steel microstructure showing martensite structure, properly prepared and etched"
                  width={600}
                  height={450}
                  className="w-full h-auto"
                />
                <p className="text-sm text-gray-600 mt-2 italic text-center">1095 Steel water quenched to martensite, Vilella's reagent, 1000X magnification. Tool steels and hardened steels typically show martensitic structures with carbides. Proper preparation preserves carbides while revealing the matrix microstructure.</p>
              </div>
              <p>
                This guide covers several categories of very hard materials:
              </p>
              <ul>
                <li><strong>Tool Steels:</strong> Air-hardening (<MaterialTooltip materialName="A2 Air-Hardening Tool Steel">A2</MaterialTooltip>, <MaterialTooltip materialName="A4 Air-Hardening Tool Steel">A4</MaterialTooltip>, <MaterialTooltip materialName="A6 Air-Hardening Tool Steel">A6</MaterialTooltip>), oil-hardening (O1), high-speed steels (<MaterialTooltip materialName="M2 High-Speed Steel">M2</MaterialTooltip>, <MaterialTooltip materialName="M42 High-Speed Steel">M42</MaterialTooltip>), hot-work (<MaterialTooltip materialName="H11 Hot-Work Tool Steel">H11</MaterialTooltip>, <MaterialTooltip materialName="H13 Hot-Work Tool Steel">H13</MaterialTooltip>, <MaterialTooltip materialName="H21 Hot-Work Tool Steel">H21</MaterialTooltip>), and cold-work (<MaterialTooltip materialName="D2 Tool Steel">D2</MaterialTooltip>) tool steels</li>
                <li><strong>Through-Hardened Steels:</strong> Steels like <MaterialTooltip materialName="AISI 1080 High Carbon Steel">1080</MaterialTooltip>, <MaterialTooltip materialName="AISI 52100 Bearing Steel">52100</MaterialTooltip>, and <MaterialTooltip materialName="AISI 4340 Nickel-Chromium-Molybdenum Steel">4340</MaterialTooltip> in their hardened condition</li>
                <li><strong>Case-Hardened Steels:</strong> Carburized or nitrided steels like <MaterialTooltip materialName="AISI 8620 Case-Hardening Steel">8620</MaterialTooltip> and <MaterialTooltip materialName="AISI 9310 Case-Hardening Steel">9310</MaterialTooltip> with hardened surface layers</li>
              </ul>
              <p>
                All of these materials share common preparation challenges: very high hardness, presence of carbides, 
                and the need for extended preparation times. The techniques described here apply to all of them, with 
                specific notes for particular material types.
              </p>
            </section>

            <section id="sectioning" className="scroll-mt-24">
              <h2>Sectioning</h2>
              <p>
                Section tool steels and hardened steels on a standard abrasive cutoff saw at typical
                metallographic surface speeds (~2,500-4,500 SFM). The right answer for hardness is
                <strong> blade selection</strong>, not a slower wheel — a blade whose bond does not
                suit the material glazes and burns rather than cutting. For HRC &gt; 45, use a <strong>harder-bond
                Al₂O₃ blade</strong> (the hardened-steel blade category). For very brittle, very-high-carbide
                grades — fully hardened <MaterialTooltip materialName="M42 High-Speed Steel">M42</MaterialTooltip>,
                <MaterialTooltip materialName="D2 Tool Steel">D2</MaterialTooltip>, T-grades — escalate to a
                <strong> precision (low-speed) saw with a diamond wafering blade</strong> to avoid micro-crack
                damage from the abrasive cutoff. Coolant flood is non-negotiable on hardened material.
              </p>
              <div className="my-6 rounded-lg overflow-hidden max-w-xl mx-auto">
                <Link 
                  href="https://shop.metallographic.com/collections/abrasive-blades"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block hover:opacity-90 transition-opacity"
                >
                  <Image
                    src="/images/consumables/maxcut-vhs.webp"
                    alt="Hard-bond Al₂O₃ abrasive cut-off blade for tool steel and hardened steel sectioning"
                    width={500}
                    height={375}
                    className="w-full h-auto"
                  />
                </Link>
                <p className="text-sm text-gray-600 mt-2 italic text-center">Hard-bond Al₂O₃ abrasive cut-off blades designed for very hard and case-hardened steels. This blade category is essential for tool steels and hardened steels.</p>
              </div>
              <ul>
                <li>Use a <strong>hard-bond Al₂O₃ abrasive blade</strong> (the hardened/case-hardened steel category) for hardened tool steels and case-hardened components</li>
                <li>For fully hardened high-carbide grades (M42, D2, T-grades), prefer a <strong>precision saw with a diamond wafering blade</strong></li>
                <li>Use a thin abrasive cut-off wheel (0.5-1.0 mm thickness)</li>
                <li>Apply steady, moderate pressure - avoid forcing</li>
                <li>Use <strong>flood coolant</strong> — surface rehardening from sectioning is a real artifact and coolant is the lever that controls it</li>
                <li>Allow the wheel to do the cutting - these materials are very hard</li>
              </ul>
              <p>
                <strong>Important:</strong> For case-hardened steels, cut perpendicular to the case to preserve the
                case-core interface. For through-hardened steels, standard cutting techniques apply with the harder
                bond blade noted above.
              </p>
              <ProductLink 
                productName="Hardened-Steel Abrasive Blades"
                href="https://shop.metallographic.com/collections/abrasive-blades"
                description="Hard-bond Al₂O₃ abrasive blades formulated for very hard and case-hardened steels — the right category for tool steels"
              />
            </section>

            <section id="mounting" className="scroll-mt-24">
              <h2>Mounting</h2>
              <p>
                Mounting provides edge retention and easier handling. For tool steels and hardened steels, the
                canonical choice is a <strong>glass-filled epoxy compression mount</strong>. Plain phenolic
                (Bakelite-style) is the wrong move on hardened material: the resin wears 2-3× faster than the
                steel and rounds the sample-mount boundary, which is the primary cause of poor edge retention
                on hardened low-alloy and tool steels — exactly when edge retention matters most (case-depth
                measurement on carburized 8620/9310, surface-decarb checks, near-edge carbide distribution).
              </p>
              <h3>Compression Mounting</h3>
              <p>
                Glass-filled epoxy gives the edge-retention performance phenolic is sometimes credited with,
                without the differential-wear problem. Use it for fully hardened tool steels (HRC &gt; 50),
                high-speed steels, and all case-hardened components.
              </p>
              <ol>
                <li>Clean the sample thoroughly to remove cutting fluid and debris</li>
                <li>Place sample in mounting press with <strong>glass-filled epoxy</strong> (preferred for hardened steels) or plain epoxy</li>
                <li>Apply pressure: 3000-4000 psi for glass-filled epoxy, 2000-3000 psi for plain epoxy</li>
                <li>Heat to 150-180°C and hold for 5-8 minutes</li>
                <li>Cool under pressure to room temperature</li>
              </ol>
              <p>
                <strong>For Case-Hardened Steels:</strong> Mount with the case edge exposed if you need to
                measure case depth. Glass-filled epoxy is what makes that measurement defensible — plain
                phenolic will round the case boundary by 20-50 µm and bias the reading.
              </p>
            </section>

            <section id="grinding" className="scroll-mt-24">
              <h2>Grinding</h2>
              <p>
                Grinding removes sectioning damage and prepares the surface for polishing. For tool steels and hardened
                steels, use <strong>extended grinding sequences</strong> with <strong>longer times per step</strong> due
                to the very high hardness. The presence of carbides demands careful abrasive choice to avoid pullout.
              </p>
              <div className="bg-red-50 border-l-4 border-red-500 p-4 my-6 rounded">
                <p className="text-sm text-red-900">
                  <strong>Abrasive choice — this is the lever for carbide pullout.</strong> SiC papers (~9.5 Mohs)
                  have little hardness margin over the M₆C, MC, and M₂C carbides in high-speed steels and
                  high-carbide cold-work grades — vanadium-rich MC carbides are actually harder than SiC — so
                  the abrasive plows the carbide instead of cutting it, which is what produces the
                  pullout the rest of this section warns about. For carbide-rich tool steels — <MaterialTooltip materialName="M2 High-Speed Steel">M2</MaterialTooltip>,
                  <MaterialTooltip materialName="M42 High-Speed Steel">M42</MaterialTooltip>, <MaterialTooltip materialName="D2 Tool Steel">D2</MaterialTooltip>,
                  T-grades — use a <strong>diamond grinding ladder</strong> (75 → 30 → 15 → 9 µm on diamond-impregnated
                  discs or films). Lighter pressure on SiC mitigates the symptom; diamond removes the cause. SiC is
                  acceptable for lower-carbide-volume hardened grades like A2, O1, S7, H11/H13, and through-hardened
                  4140/4340/52100.
                </p>
              </div>
              <div className="bg-yellow-50 border-l-4 border-yellow-500 p-4 my-6 rounded">
                <p className="text-sm text-yellow-900">
                  <strong>Time per step:</strong> These materials are very hard and require extended grinding times.
                  Expect 60-120 seconds per grit, significantly longer than softer materials. Use consistent, moderate
                  pressure — excessive force pulls carbides regardless of abrasive type.
                </p>
              </div>
              <div className="my-6 rounded-lg overflow-hidden max-w-xl mx-auto">
                <Link 
                  href="https://shop.metallographic.com/collections/sic-grinding"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block hover:opacity-90 transition-opacity"
                >
                  <Image
                    src="/images/consumables/abrasive grinding-SiC papers.webp"
                    alt="Silicon carbide grinding papers in various grit sizes for progressive grinding of tool steels"
                    width={500}
                    height={375}
                    className="w-full h-auto"
                  />
                </Link>
                <p className="text-sm text-gray-600 mt-2 italic text-center">Silicon carbide (SiC) grinding papers in various grit sizes (120, 240, 400, 600, 800, 1200) for progressive grinding. Extended sequences and longer times are required for very hard tool steels.</p>
              </div>
              <h3>Grinding Sequence — Diamond Ladder (canonical for high-carbide tool steels)</h3>
              <p>
                For high-speed steels (<MaterialTooltip materialName="M2 High-Speed Steel">M2</MaterialTooltip>,
                <MaterialTooltip materialName="M42 High-Speed Steel">M42</MaterialTooltip>),
                <MaterialTooltip materialName="D2 Tool Steel">D2</MaterialTooltip>, T-grades, and any hardened
                grade where carbide volume fraction is appreciable, use diamond-impregnated grinding discs or
                diamond films:
              </p>
              <ol>
                <li><strong>75 µm diamond disc / film:</strong> plane grinding, ~1 min, 30 N</li>
                <li><strong>30 µm diamond film:</strong> ~2 min</li>
                <li><strong>15 µm diamond film:</strong> ~2 min</li>
                <li><strong>9 µm diamond film:</strong> ~2 min — the surface entering rough polish</li>
              </ol>
              <p>
                <strong>For nitrided cases:</strong> skip the 75 µm step and plane-grind at <strong>30 µm
                diamond film with light force</strong>, then 15 and 9 µm. The compound layer is brittle, and
                chipping and cracking of the case are introduced almost entirely at the first grinding step —
                light force here is what preserves the case-core interface.
              </p>
              <h3>Grinding Sequence — SiC Ladder (acceptable for lower-carbide hardened grades)</h3>
              <p>
                Use this for A2, O1, S7, H11/H13, and through-hardened 4140/4340/52100 — grades where carbide
                volume fraction is modest enough that SiC can cut the matrix without plowing carbides. Avoid
                this ladder for M-series, D2, and T-grades.
              </p>
              <ol>
                <li><strong>120 grit:</strong> Remove sectioning damage (60-120 seconds per step, moderate pressure)</li>
                <li><strong>240 grit:</strong> Remove previous scratches (60-120 seconds, moderate pressure)</li>
                <li><strong>320 grit:</strong> Further refinement (60-120 seconds, moderate pressure)</li>
                <li><strong>400 grit:</strong> Additional refinement (60-120 seconds, moderate pressure)</li>
                <li><strong>600 grit:</strong> Final grinding step (60-120 seconds, moderate pressure)</li>
                <li><strong>800 grit (optional):</strong> For high-quality work (60-120 seconds, moderate pressure)</li>
                <li><strong>1200 grit (optional):</strong> For very high-quality work (60-120 seconds, moderate pressure)</li>
              </ol>
              <p>
                <strong>Critical Guidelines:</strong>
              </p>
              <ul>
                <li>Use <strong>extended times</strong> (60-120 seconds per grit) - these materials are very hard</li>
                <li>Use <strong>consistent, moderate pressure</strong> - avoid excessive pressure that could pull out carbides</li>
                <li>Rotate the sample 90° between each grit to ensure complete removal of previous scratches</li>
                <li>Use water as a lubricant and maintain consistent pressure</li>
                <li>Monitor the surface - if carbides start to pull out, reduce pressure slightly</li>
                <li>For case-hardened steels, be especially careful near the case-core interface</li>
              </ul>
              <p>
                <strong>Note:</strong> The optional 800 and 1200 grit steps are recommended for high-quality work, 
                especially for carbide-rich materials like high-speed steels (<MaterialTooltip materialName="M2 High-Speed Steel">M2</MaterialTooltip>, <MaterialTooltip materialName="M42 High-Speed Steel">M42</MaterialTooltip>) and <MaterialTooltip materialName="D2 Tool Steel">D2</MaterialTooltip> tool steel.
              </p>
              <ProductLink 
                productName="Silicon Carbide Grinding Papers"
                href="https://shop.metallographic.com/collections/sic-grinding"
                description="Premium SiC papers in all grit sizes for consistent grinding"
              />
            </section>

            <section id="polishing" className="scroll-mt-24">
              <h2>Polishing</h2>
              <p>
                Polishing removes grinding scratches and prepares a mirror-like surface. For tool steels and hardened 
                steels, use <strong>extended polishing sequences</strong> with <strong>longer times per step</strong> due 
                to the very high hardness. Carbide preservation is critical - use appropriate cloths and techniques to 
                avoid pullout.
              </p>
              <div className="bg-primary-50 border-l-4 border-primary-500 p-4 my-6 rounded">
                <p className="text-sm text-primary-900">
                  <strong>Key Principle:</strong> Carbides are hard, brittle phases that can be pulled out during 
                  polishing, leaving voids in the microstructure. Use appropriate cloth hardness and extended times 
                  to preserve carbides while achieving a good surface finish.
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-6 max-w-2xl mx-auto">
                <div className="rounded-lg overflow-hidden">
                  <Link 
                    href="https://shop.metallographic.com/collections/diamond-abrasives"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block hover:opacity-90 transition-opacity"
                  >
                    <Image
                      src="/images/consumables/polycrystalline-diamond-high-viscosity.webp"
                      alt="Polycrystalline diamond polishing compound for tool steels"
                      width={300}
                      height={225}
                      className="w-full h-auto"
                    />
                  </Link>
                  <p className="text-xs text-gray-600 mt-2 italic text-center">Polycrystalline diamond compound for polishing tool steels. Extended times are required due to high hardness.</p>
                </div>
                <div className="rounded-lg overflow-hidden">
                  <Link 
                    href="https://shop.metallographic.com/collections/polishing-pads"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block hover:opacity-90 transition-opacity"
                  >
                    <Image
                      src="/images/consumables/polishing-pads.webp"
                      alt="Polishing pads for different polishing stages"
                      width={300}
                      height={225}
                      className="w-full h-auto"
                    />
                  </Link>
                  <p className="text-xs text-gray-600 mt-2 italic text-center">Various polishing pads and cloths. Use appropriate cloth hardness to preserve carbides while achieving good surface finish.</p>
                </div>
              </div>
              <h3>Diamond Polishing</h3>
              <p>
                Use an extended diamond polishing sequence with longer times:
              </p>
              <ol>
                <li><strong>9 μm diamond (only if coming off the SiC ladder):</strong> ~4 minutes on a hard woven pad, moderate pressure — skip if grinding ended on the 9 µm diamond film</li>
                <li><strong>6 μm diamond:</strong> ~4 minutes on a hard pad, moderate pressure</li>
                <li><strong>3 μm diamond:</strong> ~4 minutes on a hard pad, moderate pressure — keep this step on a hard surface; a napped cloth here creates relief around carbides</li>
                <li><strong>1 μm diamond:</strong> ~3 minutes on a medium napped cloth, lighter pressure</li>
              </ol>
              <h3>Final Polishing</h3>
              <ol>
                <li><strong>0.05 μm colloidal silica:</strong> ~2 minutes on a soft napped cloth, light pressure</li>
                <li>Flush with water for the final 30-60 seconds while still polishing — this removes silica residue that otherwise dries into stains — then rinse and dry with compressed air</li>
              </ol>
              <p>
                <strong>Critical Guidelines:</strong>
              </p>
              <ul>
                <li>Use <strong>extended times</strong> (3-4 minutes per diamond step) - these materials are very hard</li>
                <li>Use <strong>appropriate cloth hardness</strong> - hard pads through 3 µm, napped cloths only for the final steps</li>
                <li>Use <strong>moderate pressure</strong> for diamond steps, lighter for final polishing</li>
                <li>Monitor the surface - carbides should remain intact, not pulled out</li>
                <li>Avoid over-polishing - extended times can cause relief around carbides</li>
                <li>For case-hardened steels, be especially careful near the case-core interface</li>
              </ul>
              <p>
                <strong>For High-Speed Steels (<MaterialTooltip materialName="M2 High-Speed Steel">M2</MaterialTooltip>, <MaterialTooltip materialName="M42 High-Speed Steel">M42</MaterialTooltip>):</strong> These contain complex carbides (M₆C, MC, M₂C) that 
                are particularly prone to pullout. Keep the intermediate diamond steps on <strong>hard pads with lighter
                pressure</strong> — a soft napped cloth digs around the carbides and levers them out. Reserve napped
                cloths for the brief 1 µm and final steps.
              </p>
              <p>
                <strong>For Case-Hardened Steels:</strong> Use <strong>light force</strong> — a nitrided compound
                layer is hard but brittle, and chips or cracks under heavy load. Avoid prolonged polishing on soft
                cloths: it rounds the edge, and since case evaluation is done at high magnification, even slight
                rounding throws off case-depth measurement. Preserve the case-core interface.
              </p>
            </section>

            <section id="etching" className="scroll-mt-24">
              <h2>Etching</h2>
              <p>
                Etching reveals the microstructure by selectively attacking grain boundaries and phases. For tool steels 
                and hardened steels, the choice of etchant depends on the material type, heat treatment, and what features 
                you want to reveal. Nital and Vilella's Reagent are the most common etchants.
              </p>
              <div className="my-6 rounded-lg overflow-hidden max-w-2xl mx-auto">
                <Image
                  src="/images/microstructures/High-alloy-tool-steel.jpg"
                  alt="High-alloy tool steel microstructure after proper etching, showing carbides and acicular matrix structure"
                  width={600}
                  height={450}
                  className="w-full h-auto"
                />
                <p className="text-sm text-gray-600 mt-2 italic text-center">High-alloy tool steel after proper etching. The acicular matrix structure and carbides are revealed by appropriate etching.</p>
              </div>
              <h3>Common Etchants for Tool Steels and Hardened Steels</h3>
              <div className="bg-red-50 border-l-4 border-red-500 p-4 my-4 rounded">
                <p className="text-sm text-red-900">
                  <strong>Picric acid safety (applies to Picral and Vilella's both):</strong> Picric acid must
                  be stored <em>wetted</em> at all times — water- or ethanol-saturated — because dry picric acid
                  is friction- and shock-sensitive (effectively a primary explosive). Keep stock bottles topped
                  up; never let them dry out. Mixed reagents (Picral, Vilella's) are stable in solution; the
                  hazard is in the dry crystalline form.
                </p>
              </div>
              <ul>
                <li><strong>2% Nital:</strong> General purpose for most tool steels and hardened steels. Reveals martensite structure and grain boundaries (2 mL HNO₃ in 98 mL ethanol). Swab 5-30 s.</li>
                <li><strong>3-5% Nital:</strong> For very hard materials, higher concentrations may be needed (3-5 mL HNO₃ in 95-97 mL ethanol). Mix fresh as needed — do not store ethanolic nital above 3% HNO₃.</li>
                <li><strong>4% Picral:</strong> The handbook etch for cementite and carbide imaging — matrix transparent, carbides dark. Strong choice for through-hardened bearing/spring steels and pearlitic structures (4 g picric acid in 100 mL ethanol). Swab 10-60 s.</li>
                <li><strong>Vilella's Reagent:</strong> Martensite + carbide structure for tool steels and martensitic stainless. More aggressive than Picral. Particularly useful for high-speed steels with complex carbides (1 g picric acid + 5 mL HCl + 95 mL ethanol). Swab 5-60 s.</li>
                <li><strong>Murakami's Reagent:</strong> Selective carbide attack — the standard for distinguishing carbide types in high-alloy tool steels and high-speed steels (10 g K₃[Fe(CN)₆] + <strong>10 g NaOH</strong> + 100 mL H₂O). Use freshly mixed; activity decays. Swab 5-30 s. <strong>Never acidify</strong> — acidified ferricyanide solutions release hydrogen cyanide gas.</li>
              </ul>
              <div className="my-6 rounded-lg overflow-hidden max-w-xl mx-auto">
                <Link 
                  href="https://shop.metallographic.com/collections/etchants"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block hover:opacity-90 transition-opacity"
                >
                  <Image
                    src="/images/consumables/etching.webp"
                    alt="Etching solutions and reagents for tool steels"
                    width={500}
                    height={375}
                    className="w-full h-auto"
                  />
                </Link>
                <p className="text-sm text-gray-600 mt-2 italic text-center">Etching solutions and reagents for tool steels and hardened steels. Common etchants include Nital, Vilella's Reagent, and Murakami's Reagent.</p>
              </div>
              <h3>Etching Procedure</h3>
              <ol>
                <li>Ensure sample is clean and dry after polishing</li>
                <li>Apply etchant with cotton swab or immerse sample</li>
                <li>Etch for 10-30 seconds (time varies by material type and hardness)</li>
                <li>Immediately rinse with water, then alcohol</li>
                <li>Dry with compressed air</li>
              </ol>
              <p>
                <strong>Important Notes:</strong>
              </p>
              <ul>
                <li>Start with shorter etching times (10-15 seconds) and increase if needed</li>
                <li>For very hard materials, longer etching times (20-30 seconds) may be needed</li>
                <li><strong>Vilella's Reagent</strong> is particularly useful for tool steels and high-speed steels with complex carbides</li>
                <li><strong>Murakami's Reagent</strong> is excellent for revealing carbides in high-speed steels (<MaterialTooltip materialName="M2 High-Speed Steel">M2</MaterialTooltip>, <MaterialTooltip materialName="M42 High-Speed Steel">M42</MaterialTooltip>)</li>
                <li>For case-hardened steels, etching reveals the case microstructure and case depth</li>
                <li>Over-etching can obscure fine details - start with shorter times</li>
              </ul>
              <p>
                <strong>For High-Speed Steels (<MaterialTooltip materialName="M2 High-Speed Steel">M2</MaterialTooltip>, <MaterialTooltip materialName="M42 High-Speed Steel">M42</MaterialTooltip>):</strong> These contain complex carbides that may require 
                specialized etchants like Murakami's Reagent to reveal properly. Vilella's Reagent is also effective.
              </p>
              <p>
                <strong>For Case-Hardened Steels:</strong> Etching reveals the case microstructure and allows
                measurement of case depth. In carburized cases etched with 2% Nital, martensite plates etch dark
                and any retained austenite stays white between them. For <strong>nitrided</strong> steels, 2% Nital
                leaves the compound layer white (the &quot;white layer&quot;) and darkens the diffusion zone in alloy
                steels; Beraha&apos;s tint etch gives color contrast between the compound-layer phases
                (gamma-prime Fe₄N vs. epsilon Fe₂₋₃N).
              </p>
              <ProductLink 
                productName="Etchants"
                href="https://shop.metallographic.com/collections/etchants"
                description="Pre-mixed and custom etching solutions for tool steels, including Nital, Vilella's Reagent, and Murakami's Reagent"
              />
            </section>

            <section id="troubleshooting" className="scroll-mt-24">
              <h2>Troubleshooting</h2>
              <h3>Common Issues and Solutions</h3>
              <ul>
                <li><strong>Carbide pullout:</strong> Too much pressure during grinding or polishing, or too soft a cloth. Reduce pressure and keep the intermediate diamond steps on hard pads — soft napped cloths dig around carbides and lever them out. Monitor the surface carefully; carbides are hard and brittle and can be pulled out easily.</li>
                <li><strong>Scratches remaining:</strong> Insufficient grinding/polishing time. These materials are very hard and require extended times (60-120 seconds per grit, 3-4 minutes per polishing step). Ensure complete scratch removal at each step.</li>
                <li><strong>Relief around carbides:</strong> Over-polishing or too soft a cloth. Reduce polishing time or use slightly harder cloth, but still maintain moderate pressure to avoid carbide pullout.</li>
                <li><strong>Contamination:</strong> Clean between steps, use fresh abrasives, and ensure proper sample cleaning.</li>
                <li><strong>Poor edge retention:</strong> Switch to a glass-filled epoxy mount — plain phenolic wears faster than hardened steel and rounds the sample-mount boundary. For case-hardened steels, edge retention is critical for case depth measurement.</li>
                <li><strong>Over-etching:</strong> Reduce etching time or use lower etchant concentration. Start with shorter times (10-15 seconds).</li>
                <li><strong>Under-etching:</strong> Increase etching time or use higher etchant concentration. These materials are very hard and may require longer etching times (20-30 seconds).</li>
                <li><strong>Phase transformation during cutting:</strong> Increase coolant flood, reduce feed rate, and verify the blade bond suits the hardness — a bond that is too hard for the material glazes and burns instead of cutting. These materials are sensitive to heat.</li>
                <li><strong>Case-core interface not visible:</strong> For case-hardened steels, ensure proper mounting with edge exposed, use appropriate etching, and preserve edge retention throughout preparation.</li>
              </ul>
              <div className="bg-yellow-50 border-l-4 border-yellow-500 p-4 my-6 rounded">
                <p className="text-sm text-yellow-900">
                  <strong>Remember:</strong> Tool steels and hardened steels are very hard and require extended 
                  preparation times. The most common mistakes are insufficient time per step and excessive pressure 
                  that causes carbide pullout. Always err on the side of longer times and careful monitoring.
                </p>
              </div>
            </section>

            {/* CTA Section */}
            <div className="bg-primary-50 border-l-4 border-primary-600 p-6 mt-12 rounded">
              <h2 className="text-2xl font-semibold mb-4">Explore More Procedures</h2>
              <p className="mb-4">
                Browse our comprehensive procedure guides for material-specific preparation methods and get personalized recommendations.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link 
                  href="/guides?category=Material-Specific"
                  className="btn-primary text-center"
                >
                  Browse Procedure Guides
                </Link>
                <Link 
                  href="https://shop.metallographic.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary text-center"
                >
                  View Example Products
                </Link>
                <Link 
                  href="https://metallographic.com/equipment"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary text-center"
                >
                  Browse Equipment Examples
                </Link>
              </div>
            </div>

            {/* Related Guides */}
            <div className="mt-12 pt-8 border-t border-gray-200">
              <h2 className="text-2xl font-semibold mb-4">Related Guides</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Link href="/guides/carbon-steel-preparation" className="text-primary-600 hover:underline font-semibold">
                  → Carbon Steel Preparation
                </Link>
                <Link href="/guides/grinding-techniques" className="text-primary-600 hover:underline font-semibold">
                  → Grinding Techniques
                </Link>
                <Link href="/guides/polishing-methods" className="text-primary-600 hover:underline font-semibold">
                  → Polishing Methods
                </Link>
                <Link href="/guides/etching-procedures" className="text-primary-600 hover:underline font-semibold">
                  → Etching Procedures
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
      </article>
    </>
  )
}

