import { AboutHero } from '../sections/about/AboutHero'
import { HeritageSection } from '../sections/about/HeritageSection'
import { MissionVisionSection } from '../sections/about/MissionVisionSection'
import { CatholicIdentitySection } from '../sections/about/CatholicIdentitySection'
import { CoreValuesSection } from '../sections/about/CoreValuesSection'
import { LeadershipSection } from '../sections/about/LeadershipSection'
import { FacilitiesSection } from '../sections/about/FacilitiesSection'
import { FinalCtaBanner } from '../sections/FinalCtaBanner'
import {
  aboutFinalCta,
  aboutHero,
  catholicIdentity,
  coreValues,
  facilities,
  heritage,
  leadership,
  missionVision,
} from '../data/about'

export function AboutPage() {
  return (
    <div>
      <AboutHero {...aboutHero} />
      <HeritageSection {...heritage} />
      <MissionVisionSection
        mission={missionVision.mission}
        vision={missionVision.vision}
      />
      <CatholicIdentitySection
        title={catholicIdentity.title}
        description={catholicIdentity.description}
        values={catholicIdentity.values}
      />
      <CoreValuesSection
        title={coreValues.title}
        description={coreValues.description}
        values={coreValues.values}
      />
      <LeadershipSection
        title="Our Leadership Team"
        description="Guided by wisdom and experience, our leaders are dedicated to maintaining the school's high standards of education and character."
        leaders={leadership}
      />
      <FacilitiesSection
        title={facilities.title}
        description={facilities.description}
        images={facilities.images}
        ctaLabel={facilities.ctaLabel}
        ctaTo={facilities.ctaTo}
      />
      <FinalCtaBanner {...aboutFinalCta} />
      <div className="h-12 sm:h-20" />
    </div>
  )
}

export default AboutPage