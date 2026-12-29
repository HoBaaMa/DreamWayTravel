import { Link as RouterLink, type LinkProps } from 'react-router'
import { useLocalePath } from './locale'

/** Drop-in `Link` that keeps the visitor in their language. */
export default function Link({ to, ...props }: LinkProps) {
  const localize = useLocalePath()
  return <RouterLink to={typeof to === 'string' ? localize(to) : to} {...props} />
}
