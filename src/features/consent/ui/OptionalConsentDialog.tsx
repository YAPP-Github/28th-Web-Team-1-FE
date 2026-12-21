'use client'
import { useState } from 'react'
import { useUpdateOptionalConsents } from '@entities/user'
import { Button } from '@shared/ui'
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@shared/ui/dialog'
import { OPTIONAL_CONSENTS, OPTIONAL_INITIAL_CHECKS } from '../model/consents'
import { ConsentCheckList } from './ConsentCheckList'

/**
 * 기존 가입자에게 홈에서 한 번 띄우는 선택 동의 시트. 열리는 순간 노출 기록을 남겨 다시 뜨지 않는다.
 * 노출 여부(consentSheetRequired, 인터뷰 모달과의 우선순위)는 호출부가 판단한다.
 */
export const OptionalConsentDialog = () => {
  const [isOpen, setIsOpen] = useState(true)
  const [checked, setChecked] = useState(OPTIONAL_INITIAL_CHECKS)
  const { mutate, isPending } = useUpdateOptionalConsents()

  const handleSave = () => mutate({ ...checked, source: 'EXISTING_USER_SHEET' }, { onSuccess: () => setIsOpen(false) })

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent showCloseButton={false} onOpenAutoFocus={(event) => event.preventDefault()} className={'bg-bg-white flex w-102.5 flex-col gap-5 rounded-2xl p-6'}>
        <div className={'flex flex-col gap-1'}>
          <DialogTitle className={'text-heading2 text-text-bolder font-semibold'}>받아 볼 안내를 골라 주세요</DialogTitle>
          <DialogDescription className={'text-body2 text-text-subtler'}>동의하지 않아도 지금처럼 이용할 수 있어요.</DialogDescription>
        </div>

        <div className={'flex flex-col gap-4'}>
          <div className={'border-border-subtler flex flex-col gap-5 rounded-lg border p-4'}>
            <ConsentCheckList consents={OPTIONAL_CONSENTS} checked={checked} onCheckedChange={(field, value) => setChecked((prev) => ({ ...prev, [field]: value }))} />
          </div>
          <div className={'flex gap-2'}>
            <Button variant={'tertiary'} className={'flex-1'} onClick={() => setIsOpen(false)}>
              괜찮아요
            </Button>
            <Button className={'flex-1'} disabled={!OPTIONAL_CONSENTS.some(({ field }) => checked[field]) || isPending} onClick={handleSave}>
              저장하기
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
