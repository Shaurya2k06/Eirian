import CryptoJS from 'crypto-js'

const ENCRYPTION_KEY = import.meta.env.VITE_ENCRYPTION_SECRET || 'default-secret-key-change-in-production'

export const encryption = {
  encrypt: (text: string): string => {
    try {
      const encrypted = CryptoJS.AES.encrypt(text, ENCRYPTION_KEY).toString()
      return encrypted
    } catch (error) {
      console.error('Encryption failed:', error)
      throw new Error('Failed to encrypt data')
    }
  },

  decrypt: (encryptedText: string): string => {
    try {
      const decrypted = CryptoJS.AES.decrypt(encryptedText, ENCRYPTION_KEY)
      const originalText = decrypted.toString(CryptoJS.enc.Utf8)
      
      if (!originalText) {
        throw new Error('Decryption resulted in empty string')
      }
      
      return originalText
    } catch (error) {
      console.error('Decryption failed:', error)
      throw new Error('Failed to decrypt data')
    }
  },

  // Generate a secure hash for verification
  hash: (text: string): string => {
    return CryptoJS.SHA256(text).toString()
  }
}

// Utility to check if text is encrypted (basic check)
export const isEncrypted = (text: string): boolean => {
  try {
    // Try to decrypt - if it fails, it's likely not encrypted with our key
    encryption.decrypt(text)
    return true
  } catch {
    return false
  }
}
