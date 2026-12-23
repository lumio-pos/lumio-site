import { cashModule, offlineModule, recipeModule, staffModule } from '@/content/modules'
import { CashPanel } from './CashPanel'
import styles from './FeatureModules.module.css'
import { ModuleCard } from './ModuleCard'
import { OfflineReceipts } from './OfflineReceipts'
import { RecipeCup } from './RecipeCup'
import { StaffSignIn } from './StaffSignIn'

/** The grid of four cards. The section around it belongs to Features. */
export function FeatureModules() {
  return (
    <div className={styles.grid}>
      <ModuleCard title={offlineModule.title} body={offlineModule.body} example={offlineModule.example} wide className={styles.offline}>
        <OfflineReceipts />
      </ModuleCard>
      <ModuleCard title={cashModule.title} body={cashModule.body} example={cashModule.example} className={styles.cash}>
        <CashPanel />
      </ModuleCard>
      <ModuleCard title={recipeModule.title} body={recipeModule.body} example={recipeModule.example} className={styles.recipe}>
        <RecipeCup />
      </ModuleCard>
      <ModuleCard title={staffModule.title} body={staffModule.body} wide className={styles.staff}>
        <StaffSignIn />
      </ModuleCard>
    </div>
  )
}
