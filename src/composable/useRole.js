import { ref } from 'vue'

const ROLE_KEY = 'birthday_role'
const VALID_ROLES = ['s', 'p']

function detectRole() {
  const params = new URLSearchParams(window.location.search)
  const fromUrl = params.get('rol')

  if (fromUrl && VALID_ROLES.includes(fromUrl)) {
    localStorage.setItem(ROLE_KEY, fromUrl)
    return fromUrl
  }

  const stored = localStorage.getItem(ROLE_KEY)
  if (stored && VALID_ROLES.includes(stored)) {
    return stored
  }

  return 'p' // default: si no hay nada, se asume "persona"
}

const role = ref(detectRole())

export function useRole() {
  return { role }
}