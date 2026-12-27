import { profile } from '../data/profile'

function Footer() {
  return (
    <footer className="border-t border-accent-2/20 px-6 py-6 text-center text-sm text-muted">
      <p>
        © {new Date().getFullYear()} {profile.name}. All rights reserved.
      </p>
    </footer>
  )
}

export default Footer
