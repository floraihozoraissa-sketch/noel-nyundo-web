import type { FormEvent } from 'react'
import { useState } from 'react'
import { Fieldset, FileUpload } from '../../../components/ui/FormElements'

type DocumentUploads = {
  birthCertificate: File[]
  previousSchoolReport: File[]
  immunizationRecord: File[]
  passportPhotos: File[]
  baptismCertificate: File[]
  parentId: File[]
  transferCertificate: File[]
}

type DocumentUploadStepProps = {
  data: DocumentUploads
  onChange: (field: keyof DocumentUploads, files: File[]) => void
  errors: Partial<Record<keyof DocumentUploads, string>>
  touchedFields: Record<string, boolean>
  stepSubmitted: boolean
  onBlur: (fieldName: string) => void
  onSubmit: (e: FormEvent) => void
  applyingForClass: string
}

const DOCUMENT_CONFIG = {
  birthCertificate: {
    label: 'Birth Certificate *',
    accept: 'application/pdf,image/jpeg,image/png',
    maxSizeMB: 5,
    required: true,
    hint: 'Official birth certificate showing date of birth',
  },
  previousSchoolReport: {
    label: 'Previous School Report / Transcript *',
    accept: 'application/pdf,image/jpeg,image/png',
    maxSizeMB: 5,
    required: true,
    hint: 'Most recent academic report or transcript from previous school',
  },
  immunizationRecord: {
    label: 'Immunization Record *',
    accept: 'application/pdf,image/jpeg,image/png',
    maxSizeMB: 5,
    required: true,
    hint: 'Up-to-date vaccination/immunization record',
  },
  passportPhotos: {
    label: 'Passport Photos (2 recent) *',
    accept: 'image/jpeg,image/png',
    maxSizeMB: 2,
    required: true,
    hint: 'Two recent passport-sized photographs (white background)',
    multiple: true,
  },
  baptismCertificate: {
    label: 'Baptism Certificate (Catholic applicants)',
    accept: 'application/pdf,image/jpeg,image/png',
    maxSizeMB: 5,
    required: false,
    hint: 'Required for Catholic applicants only',
  },
  parentId: {
    label: 'Parent/Guardian ID Copy *',
    accept: 'application/pdf,image/jpeg,image/png',
    maxSizeMB: 5,
    required: true,
    hint: 'Valid national ID or passport of parent/guardian',
  },
  transferCertificate: {
    label: 'Transfer Certificate (P2-P6 only)',
    accept: 'application/pdf,image/jpeg,image/png',
    maxSizeMB: 5,
    required: false,
    hint: 'Required for students applying to Primary 2 and above',
  },
} as const

const PRIMARY_CLASSES = ['p2', 'p3', 'p4', 'p5', 'p6']

export function DocumentUploadStep({ data, onChange, errors, touchedFields, stepSubmitted, onBlur, onSubmit, applyingForClass }: DocumentUploadStepProps) {
  const [fileErrors, setFileErrors] = useState<Record<string, string[]>>({})

  const handleChange = (field: keyof DocumentUploads) => (files: File[], fileErrorsList?: string[]) => {
    onChange(field, files)
    if (fileErrorsList && fileErrorsList.length > 0) {
      setFileErrors(prev => ({ ...prev, [field]: fileErrorsList }))
    } else {
      setFileErrors(prev => {
        const next = { ...prev }
        delete next[field]
        return next
      })
    }
  }

  const handleFieldBlur = (field: keyof DocumentUploads) => () => {
    onBlur(field as string)
  }

  const shouldShowError = (field: keyof DocumentUploads) => {
    if (!stepSubmitted) return false
    return !touchedFields[field as string]
  }

  const isPrimaryClass = applyingForClass && PRIMARY_CLASSES.includes(applyingForClass)

  return (
    <form onSubmit={onSubmit} className="space-y-6" noValidate>
      <div className="rounded-lg bg-slate-50 p-4 border border-slate-200">
        <h3 className="text-lg font-semibold text-school-navy mb-2">Required Documents</h3>
        <p className="text-sm text-slate-600 mb-4">
          Please upload clear, legible copies of the following documents. Maximum file size: 5MB per document (2MB for photos).
          Accepted formats: PDF, JPEG, PNG. {applyingForClass && isPrimaryClass && <span className="text-school-gold font-medium">*Transfer certificate required for Primary 2+ applicants.</span>}
        </p>
      </div>

      <Fieldset legend="Mandatory Documents">
        <div className="space-y-6">
          <FileUpload
            {...DOCUMENT_CONFIG.birthCertificate}
            value={data.birthCertificate}
            onChange={handleChange('birthCertificate')}
            onBlur={handleFieldBlur('birthCertificate')}
            error={shouldShowError('birthCertificate') ? (errors.birthCertificate || fileErrors.birthCertificate?.[0]) : undefined}
          />

          <FileUpload
            {...DOCUMENT_CONFIG.previousSchoolReport}
            value={data.previousSchoolReport}
            onChange={handleChange('previousSchoolReport')}
            onBlur={handleFieldBlur('previousSchoolReport')}
            error={shouldShowError('previousSchoolReport') ? (errors.previousSchoolReport || fileErrors.previousSchoolReport?.[0]) : undefined}
          />

          <FileUpload
            {...DOCUMENT_CONFIG.immunizationRecord}
            value={data.immunizationRecord}
            onChange={handleChange('immunizationRecord')}
            onBlur={handleFieldBlur('immunizationRecord')}
            error={shouldShowError('immunizationRecord') ? (errors.immunizationRecord || fileErrors.immunizationRecord?.[0]) : undefined}
          />

          <FileUpload
            {...DOCUMENT_CONFIG.passportPhotos}
            value={data.passportPhotos}
            onChange={handleChange('passportPhotos')}
            onBlur={handleFieldBlur('passportPhotos')}
            error={shouldShowError('passportPhotos') ? (errors.passportPhotos || fileErrors.passportPhotos?.[0]) : undefined}
          />

          <FileUpload
            {...DOCUMENT_CONFIG.parentId}
            value={data.parentId}
            onChange={handleChange('parentId')}
            onBlur={handleFieldBlur('parentId')}
            error={shouldShowError('parentId') ? (errors.parentId || fileErrors.parentId?.[0]) : undefined}
          />
        </div>
      </Fieldset>

      <Fieldset legend="Conditional Documents">
        <div className="space-y-6">
          <FileUpload
            {...DOCUMENT_CONFIG.baptismCertificate}
            value={data.baptismCertificate}
            onChange={handleChange('baptismCertificate')}
            onBlur={handleFieldBlur('baptismCertificate')}
            error={shouldShowError('baptismCertificate') ? (errors.baptismCertificate || fileErrors.baptismCertificate?.[0]) : undefined}
          />

          <FileUpload
            {...DOCUMENT_CONFIG.transferCertificate}
            value={data.transferCertificate}
            onChange={handleChange('transferCertificate')}
            onBlur={handleFieldBlur('transferCertificate')}
            error={shouldShowError('transferCertificate') ? (errors.transferCertificate || fileErrors.transferCertificate?.[0]) : undefined}
          />
        </div>
      </Fieldset>

      <div className="rounded-lg bg-amber-50 border border-amber-200 p-4">
        <h4 className="font-medium text-amber-900 mb-2">Document Requirements Notice</h4>
        <ul className="text-sm text-amber-800 space-y-1 list-disc list-inside">
          <li>All documents must be clear, complete, and legible.</li>
          <li>Certified copies are preferred for official documents.</li>
          <li>Incomplete applications will not be processed.</li>
          <li>Original documents must be presented for verification upon admission.</li>
          <li className="text-amber-600"><strong>Unverified placeholder:</strong> Specific document requirements should be confirmed with the school administration.</li>
        </ul>
      </div>
    </form>
  )
}