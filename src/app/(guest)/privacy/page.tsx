import PrivacyTopSection from '@/modules/guest/components/organisms/privacy/PricacyTopSection'
import PrivacyHero from '@/modules/guest/components/organisms/privacy/PrivacysHero'
import DataRights from '@/modules/guest/components/organisms/privacy/DataRights'
import PrivacyAccordion from '@/modules/guest/components/organisms/privacy/PrivacyAccordion'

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
