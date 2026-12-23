import { Illustration } from '@/components/illustration'
import { Text } from '@/components/ui/Text'
import { howExamples } from '@/content/how'
import styles from './ProductsVisual.module.css'

export function ProductsVisual() {
  return (
    <ul className={styles.list}>
      {howExamples.products.map((product) => (
        <li key={product.name} className={styles.row}>
          <Illustration name={product.illustration} className={styles.thumbnail} />
          <Text as="span" variant="title-s" className={styles.name}>
            {product.name}
          </Text>
          <Text as="span" variant="body-m" className={styles.price}>
            {product.price}
          </Text>
        </li>
      ))}
    </ul>
  )
}
