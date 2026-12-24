import crypto from 'crypto';

export interface EncryptedData {
  encrypted: string;
  iv: string;
  authTag: string;
}

export const EncryptionService = () => {
  const algorithm = 'aes-256-gcm';
  // Clé stockée de manière sécurisée côté serveur
  const encryptioney = process.env.ENCRYPTION_KEY;

  if (!encryptioney) {
    throw new Error('ENCRYPTION_KEY env var is not defined');
  }

  const key = Buffer.from(encryptioney, 'hex');

  if (key.length !== 32) {
    throw new Error('Encryption key must be 32 bytes long (256 bits)');
  }

  const encrypt = (data: string): EncryptedData => {
    const iv = crypto.randomBytes(16)
    const cipher = crypto.createCipheriv(algorithm, key, iv);

    let encrypted = cipher.update(data, 'utf8', 'hex');
    encrypted += cipher.final('hex');

    return {
      encrypted,
      iv: iv.toString('hex'),
      authTag: (cipher as any).getAuthTag().toString('hex'),
    };
  }

  const decrypt = (encrypted: string, iv: string, authTag: string): string => {
    try {
      const decipher = crypto.createDecipheriv(
        algorithm,
        key,
        Buffer.from(iv, 'hex')
      );

      (decipher as any).setAuthTag(Buffer.from(authTag, 'hex'));

      let decrypted = decipher.update(encrypted, 'hex', 'utf8');
      decrypted += decipher.final('utf8');

      return decrypted;
    } catch (error) {
      console.error('Error decrypting data:', error);
      throw new Error('Could not decrypt data');
    }
  }

  return {
    encrypt,
    decrypt
  }
}

export const encryptionService = EncryptionService();