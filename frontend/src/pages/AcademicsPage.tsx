import { AcademicsHero } from '../sections/academics/AcademicsHero'
import { AcademicPhilosophySection } from '../sections/academics/AcademicPhilosophySection'
import { StandardizedExcellenceSection } from '../sections/academics/StandardizedExcellenceSection'
import { SubjectsOfferedSection } from '../sections/academics/SubjectsOfferedSection'
import { AlumniTestimonialSection } from '../sections/academics/AlumniTestimonial'
import { LearningFacilitiesSection } from '../sections/academics/LearningFacilitiesSection'
import { BeyondClassroomSection } from '../sections/academics/BeyondClassroomSection'
import { AcademicResourcesSection } from '../sections/academics/AcademicResourcesSection'
import { FinalCtaBanner } from '../sections/FinalCtaBanner'
import { PromotionsSection } from '../sections/academics/PromotionsSection'
import {
  academicResources,
  academicsFinalCta,
  academicsHero,
  academicPhilosophy,
  alumniTestimonial,
  beyondClassroom,
  curriculumHighlights,
  continuousAssessment,
  gradeLevels,
  learningFacilities,
  promotions,
  standardizedExcellence,
  subjects,
} from '../data/academics'

export function AcademicsPage() {
  return (
    <div>
      <AcademicsHero {...academicsHero} />
      <AcademicPhilosophySection {...academicPhilosophy} />
      <StandardizedExcellenceSection
        title={standardizedExcellence.title}
        description={standardizedExcellence.description}
        highlightsTitle={standardizedExcellence.imageCaption}
        highlights={curriculumHighlights}
        continuousAssessment={continuousAssessment}
        gradeLevels={gradeLevels}
      />
      <SubjectsOfferedSection
        title="Subjects Offered"
        description="A comprehensive range of core and elective subjects designed for a well-rounded education."
        subjects={subjects}
      />
      <PromotionsSection {...promotions} />
      <AlumniTestimonialSection {...alumniTestimonial} />
      <LearningFacilitiesSection {...learningFacilities} />
      <BeyondClassroomSection {...beyondClassroom} />
      <AcademicResourcesSection
        title={academicResources.title}
        description={academicResources.description}
        documents={academicResources.documents}
        ctaLabel={academicResources.ctaLabel}
        ctaTo={academicResources.ctaTo}
      />
      <FinalCtaBanner {...academicsFinalCta} />
    </div>
  )
}

export default AcademicsPage