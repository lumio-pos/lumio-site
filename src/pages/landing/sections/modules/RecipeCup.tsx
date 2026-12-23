import { Illustration } from '@/components/illustration'
import { useScene } from '@/components/motion'
import { Text } from '@/components/ui/Text'
import { recipeModule } from '@/content/modules'
import { classNames } from '@/lib/classNames'
import styles from './RecipeCup.module.css'

const ice = [styles.ice1, styles.ice2, styles.ice3, styles.ice4].map((order) => classNames(styles.ice, order))

/** One glass, and what it takes from the stock. */
export function RecipeCup() {
  const { ref, scene } = useScene({ threshold: 0.3 })
  return (
    <div ref={ref} className={styles.root} data-scene={scene}>
      <Illustration
        name="recipe-cup"
        className={styles.cup}
        layerClassName={{ layers: styles.coffee, 'ice-1': ice[0], 'ice-2': ice[1], 'ice-3': ice[2], 'ice-4': ice[3] }}
      />
      <ul className={styles.ingredients}>
        {recipeModule.ingredients.map(({ name, left }) => (
          <li key={name} className={styles.ingredient}>
            <Text variant="label">{name}</Text>
            <Text variant="body-m">{left}</Text>
          </li>
        ))}
      </ul>
    </div>
  )
}
