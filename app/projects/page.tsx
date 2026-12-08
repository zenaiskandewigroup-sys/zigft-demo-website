import { clientConfig as c } from '@/data/clientConfig'
import { Eyebrow, ProjectFilter, SiteFrame } from '@/components/site'

export const metadata = { title: `Selected works — ${c.brand.name}` }
export default function ProjectsPage() { return <SiteFrame><main className="inner-page portfolio-page"><section className="listing-heading"><Eyebrow>Portfolio · A selection</Eyebrow><h1>{c.projects.heading}</h1><p>{c.projects.description}</p><span className="fictional-note">A fictional portfolio demonstration by ZIGFT Studio. Projects shown are not verified client work.</span></section><ProjectFilter/></main></SiteFrame> }
