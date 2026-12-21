'use client'
import { Checkbox } from '@shared/ui/checkbox'
import { Text } from '@shared/ui'
import type { Consent, ConsentField } from '../model/consents'

interface ConsentCheckListProps {
  consents: Consent[]
  checked: Partial<Record<ConsentField, boolean>>
  onCheckedChange: (field: ConsentField, value: boolean) => void
}

/** 동의 항목 체크 리스트. 가입 동의 시트와 기존 가입자 선택 동의 시트가 함께 쓴다. */
export const ConsentCheckList = ({ consents, checked, onCheckedChange }: ConsentCheckListProps) => (
  <>
    {consents.map((consent) => (
      <div key={consent.type} className={'flex w-full items-start gap-2.5'}>
        <label className={'flex min-w-0 flex-1 cursor-pointer items-start gap-2.5'}>
          <span className={'flex h-4.5 w-4 shrink-0 items-end'}>
            <Checkbox checked={checked[consent.field] ?? false} onCheckedChange={(value) => onCheckedChange(consent.field, value === true)} />
          </span>
          <span className={'flex min-w-0 flex-1 flex-col gap-1'}>
            <span className={'text-body2 flex items-center gap-1.5'}>
              <span className={consent.isRequired ? 'text-text-primary-basic font-semibold' : 'text-text-subtle font-semibold'}>{consent.isRequired ? '필수' : '선택'}</span>
              <span className={'text-text-basic'}>{consent.title}</span>
            </span>
            <Text variant={'caption1'} color={'text-subtler'} className={'whitespace-pre-line'}>
              {consent.description}
            </Text>
          </span>
        </label>
        <a href={consent.url} target={'_blank'} rel={'noopener noreferrer'} className={'text-label2 text-text-subtle shrink-0 underline'}>
          보기
        </a>
      </div>
    ))}
  </>
)
