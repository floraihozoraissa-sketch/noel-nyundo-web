import type { ChangeEvent, FormEvent } from 'react'
import { Fieldset, Input, Select, Textarea } from '../../../components/ui/FormElements'

type StudentInfo = {
  firstName: string
  middleName: string
  lastName: string
  dateOfBirth: string
  gender: string
  nationality: string
  religion: string
  currentSchool: string
  currentClass: string
  applyingForClass: string
  residentialAddress: string
}

type StudentInfoStepProps = {
  data: StudentInfo
  onChange: (field: keyof StudentInfo, value: string) => void
  errors: Partial<Record<keyof StudentInfo, string>>
  touchedFields: Record<string, boolean>
  stepSubmitted: boolean
  onBlur: (fieldName: string) => void
  onSubmit: (e: FormEvent) => void
}

const GENDER_OPTIONS = [
  { value: 'male', label: 'Male' },
  { value: 'female', label: 'Female' },
]

const CLASS_OPTIONS = [
  { value: 'n1', label: 'Nursery 1 (N1)' },
  { value: 'n2', label: 'Nursery 2 (N2)' },
  { value: 'n3', label: 'Nursery 3 (N3)' },
  { value: 'p1', label: 'Primary 1 (P1)' },
  { value: 'p2', label: 'Primary 2 (P2)' },
  { value: 'p3', label: 'Primary 3 (P3)' },
  { value: 'p4', label: 'Primary 4 (P4)' },
  { value: 'p5', label: 'Primary 5 (P5)' },
  { value: 'p6', label: 'Primary 6 (P6)' },
]

const NATIONALITY_OPTIONS = [
  { value: 'rwandan', label: 'Rwandan' },
  { value: 'other', label: 'Other' },
]

const RELIGION_OPTIONS = [
  { value: 'catholic', label: 'Catholic' },
  { value: 'protestant', label: 'Protestant' },
  { value: 'muslim', label: 'Muslim' },
  { value: 'other', label: 'Other' },
  { value: 'none', label: 'None / Prefer not to say' },
]

export function StudentInfoStep({ data, onChange, errors, touchedFields, stepSubmitted, onBlur, onSubmit }: StudentInfoStepProps) {
  const handleChange = (field: keyof StudentInfo) => (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    onChange(field, e.target.value)
  }

  const handleFieldBlur = (field: keyof StudentInfo) => () => {
    onBlur(field as string)
  }

  const shouldShowError = (field: keyof StudentInfo) => {
    if (!stepSubmitted) return false
    return !touchedFields[field as string]
  }

  return (
    <form onSubmit={onSubmit} className="space-y-6" noValidate>
      <Fieldset legend="Personal Information">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <Input
            label="First Name *"
            value={data.firstName}
            onChange={handleChange('firstName')}
            onBlur={handleFieldBlur('firstName')}
            error={shouldShowError('firstName') ? errors.firstName : undefined}
            required
            autoComplete="given-name"
          />
          <Input
            label="Middle Name"
            value={data.middleName}
            onChange={handleChange('middleName')}
            onBlur={handleFieldBlur('middleName')}
            error={shouldShowError('middleName') ? errors.middleName : undefined}
            autoComplete="additional-name"
          />
          <Input
            label="Last Name *"
            value={data.lastName}
            onChange={handleChange('lastName')}
            onBlur={handleFieldBlur('lastName')}
            error={shouldShowError('lastName') ? errors.lastName : undefined}
            required
            autoComplete="family-name"
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Input
            label="Date of Birth *"
            type="date"
            value={data.dateOfBirth}
            onChange={handleChange('dateOfBirth')}
            onBlur={handleFieldBlur('dateOfBirth')}
            error={shouldShowError('dateOfBirth') ? errors.dateOfBirth : undefined}
            required
            max={new Date().toISOString().split('T')[0]}
            autoComplete="bday"
          />
          <Select
            label="Gender *"
            value={data.gender}
            onChange={handleChange('gender')}
            onBlur={handleFieldBlur('gender')}
            error={shouldShowError('gender') ? errors.gender : undefined}
            options={GENDER_OPTIONS}
            required
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <Select
            label="Nationality *"
            value={data.nationality}
            onChange={handleChange('nationality')}
            onBlur={handleFieldBlur('nationality')}
            error={shouldShowError('nationality') ? errors.nationality : undefined}
            options={NATIONALITY_OPTIONS}
            required
          />
          <Select
            label="Religion"
            value={data.religion}
            onChange={handleChange('religion')}
            onBlur={handleFieldBlur('religion')}
            error={shouldShowError('religion') ? errors.religion : undefined}
            options={RELIGION_OPTIONS}
          />
        </div>
      </Fieldset>

      <Fieldset legend="Academic Information">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Input
            label="Current School"
            value={data.currentSchool}
            onChange={handleChange('currentSchool')}
            onBlur={handleFieldBlur('currentSchool')}
            error={shouldShowError('currentSchool') ? errors.currentSchool : undefined}
            placeholder="Name of current/previous school"
            autoComplete="organization"
          />
          <Select
            label="Current Class"
            value={data.currentClass}
            onChange={handleChange('currentClass')}
            onBlur={handleFieldBlur('currentClass')}
            error={shouldShowError('currentClass') ? errors.currentClass : undefined}
            options={CLASS_OPTIONS}
          />
        </div>

        <Select
          label="Applying for Class *"
          value={data.applyingForClass}
          onChange={handleChange('applyingForClass')}
          onBlur={handleFieldBlur('applyingForClass')}
          error={shouldShowError('applyingForClass') ? errors.applyingForClass : undefined}
          options={CLASS_OPTIONS}
          required
        />
      </Fieldset>

      <Fieldset legend="Contact Information">
        <Textarea
          label="Residential Address *"
          value={data.residentialAddress}
          onChange={handleChange('residentialAddress')}
          onBlur={handleFieldBlur('residentialAddress')}
          error={shouldShowError('residentialAddress') ? errors.residentialAddress : undefined}
          placeholder="Physical address where the student resides"
          required
          rows={3}
        />
      </Fieldset>

      <p className="text-sm text-slate-500">
        * Required fields. All information provided will be kept confidential and used solely for admission purposes.
      </p>
    </form>
  )
}