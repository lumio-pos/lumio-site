import { TextField } from '@/components/ui/TextField'
import { howExamples } from '@/content/how'

export function RegisterVisual() {
  return howExamples.fields.map((field) => <TextField key={field.label} {...field} />)
}
