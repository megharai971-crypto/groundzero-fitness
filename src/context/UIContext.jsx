import { useCallback, useMemo, useState } from 'react'
import { UIContext } from './ui-context'

export function UIProvider({ children }) {
  const [membershipOpen, setMembershipOpen] = useState(false)
  const [trialOpen, setTrialOpen] = useState(false)

  const openMembership = useCallback(() => setMembershipOpen(true), [])
  const closeMembership = useCallback(() => setMembershipOpen(false), [])
  const openTrial = useCallback(() => setTrialOpen(true), [])
  const closeTrial = useCallback(() => setTrialOpen(false), [])

  const value = useMemo(
    () => ({
      membershipOpen,
      trialOpen,
      openMembership,
      closeMembership,
      openTrial,
      closeTrial,
    }),
    [
      membershipOpen,
      trialOpen,
      openMembership,
      closeMembership,
      openTrial,
      closeTrial,
    ],
  )

  return <UIContext.Provider value={value}>{children}</UIContext.Provider>
}
