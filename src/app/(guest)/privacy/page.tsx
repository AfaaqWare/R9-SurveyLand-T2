import PrivacyTopSection from '@/modules/guest/components/organisms/PricacyTopSection'
import PrivacyHero from '@/modules/guest/components/organisms/PrivacysHero'
import DataRights from '@/modules/guest/components/organisms/DataRights'
import PrivacyAccordion from '@/modules/guest/components/organisms/PrivacyAccordion'

export default function Privacy() {
  return (
    <>
	    <PrivacyHero namespace='privacy'/>
	    <PrivacyTopSection/>
	    <main className="w-full container">
	      <PrivacyAccordion />
	      <DataRights />
	    </main>
    </>
  )
}
