const ALGORITHM = 'AES-GCM'
const KEY_LENGTH = 256
const ITERATIONS = 600000
const SALT_LENGTH = 32
const IV_LENGTH = 12

function getPasswordKey(password: string): Uint8Array<ArrayBuffer> {
  return new TextEncoder().encode(password.normalize('NFKC')) as Uint8Array<ArrayBuffer>
}

async function deriveKey(password: string, salt: Uint8Array<ArrayBuffer>): Promise<CryptoKey> {
  const keyMaterial = await crypto.subtle.importKey(
    'raw',
    getPasswordKey(password),
    'PBKDF2',
    false,
    ['deriveKey']
  )
  const pbkdf2Params: Pbkdf2Params = { name: 'PBKDF2', salt: salt as BufferSource, iterations: ITERATIONS, hash: 'SHA-512' }
  return crypto.subtle.deriveKey(
    pbkdf2Params,
    keyMaterial,
    { name: ALGORITHM, length: KEY_LENGTH },
    false,
    ['encrypt', 'decrypt']
  )
}

export async function encrypt(text: string, password: string): Promise<string> {
  const salt = crypto.getRandomValues(new Uint8Array(SALT_LENGTH)) as Uint8Array<ArrayBuffer>
  const iv = crypto.getRandomValues(new Uint8Array(IV_LENGTH)) as Uint8Array<ArrayBuffer>
  const key = await deriveKey(password, salt)
  const encoded = new TextEncoder().encode(text)
  const encrypted = await crypto.subtle.encrypt({ name: ALGORITHM, iv }, key, encoded)
  const combined = new Uint8Array(salt.length + iv.length + encrypted.byteLength) as Uint8Array<ArrayBuffer>
  combined.set(salt, 0)
  combined.set(iv, salt.length)
  combined.set(new Uint8Array(encrypted), salt.length + iv.length)
  return btoa(String.fromCharCode(...combined))
}

export async function decrypt(encryptedData: string, password: string): Promise<string> {
  const combined = new Uint8Array(atob(encryptedData).split('').map(c => c.charCodeAt(0))) as Uint8Array<ArrayBuffer>
  const salt = combined.slice(0, SALT_LENGTH)
  const iv = combined.slice(SALT_LENGTH, SALT_LENGTH + IV_LENGTH)
  const data = combined.slice(SALT_LENGTH + IV_LENGTH)
  const key = await deriveKey(password, salt)
  const decrypted = await crypto.subtle.decrypt({ name: ALGORITHM, iv }, key, data)
  return new TextDecoder().decode(decrypted)
}

async function deriveBits(password: string, salt: Uint8Array<ArrayBuffer>): Promise<Uint8Array<ArrayBuffer>> {
  const keyMaterial = await crypto.subtle.importKey(
    'raw',
    getPasswordKey(password),
    'PBKDF2',
    false,
    ['deriveBits']
  )
  const pbkdf2Params: Pbkdf2Params = { name: 'PBKDF2', salt: salt as BufferSource, iterations: ITERATIONS, hash: 'SHA-512' }
  const bits = await crypto.subtle.deriveBits(pbkdf2Params, keyMaterial, 256)
  return new Uint8Array(bits) as Uint8Array<ArrayBuffer>
}

export async function hashPassword(password: string): Promise<string> {
  const salt = crypto.getRandomValues(new Uint8Array(SALT_LENGTH)) as Uint8Array<ArrayBuffer>
  const derived = await deriveBits(password, salt)
  const hash = await crypto.subtle.digest('SHA-256', derived)
  const combined = new Uint8Array(salt.length + hash.byteLength) as Uint8Array<ArrayBuffer>
  combined.set(salt, 0)
  combined.set(new Uint8Array(hash), salt.length)
  return btoa(String.fromCharCode(...combined))
}

export async function verifyPassword(password: string, stored: string): Promise<boolean> {
  const combined = new Uint8Array(atob(stored).split('').map(c => c.charCodeAt(0))) as Uint8Array<ArrayBuffer>
  const salt = combined.slice(0, SALT_LENGTH) as Uint8Array<ArrayBuffer>
  const storedHash = combined.slice(SALT_LENGTH)
  const derived = await deriveBits(password, salt)
  const hash = await crypto.subtle.digest('SHA-256', derived)
  const hashArray = new Uint8Array(hash)
  if (hashArray.length !== storedHash.length) return false
  return hashArray.every((v, i) => v === storedHash[i])
}

export function generateEncryptionKey(): string {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+-=[]{}|;:,.<>?'
  let result = ''
  const array = crypto.getRandomValues(new Uint8Array(32))
  array.forEach(byte => {
    result += chars[byte % chars.length]
  })
  return result
}
