import { Link } from 'react-router'
import { isSpaRoute } from '../../lib/links'

interface SmartLinkProps extends Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> {
  href: string
}

/**
 * Client-side <Link> for routes inside the marketing SPA, plain <a> for
 * everything else (external URLs and the separate /app entry).
 */
export function SmartLink({ href, children, ...rest }: SmartLinkProps) {
  if (isSpaRoute(href)) {
    return (
      <Link to={href} {...rest}>
        {children}
      </Link>
    )
  }
  const external = /^https?:\/\//.test(href)
  return (
    <a href={href} {...(external ? { rel: 'noopener noreferrer' } : {})} {...rest}>
      {children}
    </a>
  )
}
