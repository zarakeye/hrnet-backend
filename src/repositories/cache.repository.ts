import { PrismaClient } from "@prisma/client";
import { EncryptedData } from "../services/encryption.service";

const prisma = new PrismaClient();

export interface CacheEntry {
  key: string;
  encryptedData: string;
  iv: string;
  authTag: string;
  expiresAt?: Date;
}

export const createCacheRepository = () => {
  const get = async (key: string): Promise<CacheEntry | null> => {
    try {
      const entry = await prisma.encryptedCache.findUnique({
        where: { key },
      });

      if (!entry) return null;

      if (entry.expiresAt && entry.expiresAt < new Date()) {
        await deleteEntry(key);
        return null;
      }

      return {
        key: entry.key,
        encryptedData: entry.encryptedData,
        iv: entry.iv,
        authTag: entry.authTag,
        expiresAt: entry.expiresAt || undefined,
      };
    } catch (error) {
      console.error('Error getting cache entry:', error);
      throw new Error('Could not retrieve cache entry');
    }
  };

  const set = async (key: string, data: EncryptedData, ttl?: number): Promise<void> => {
    try {
      const expiresAt = ttl ? new Date(Date.now() + ttl) : null;

      await prisma.encryptedCache.upsert({
        where: { key },
        update: {
          encryptedData: data.encrypted,
          iv: data.iv,
          authTag: data.authTag,
          expiresAt,
        },
        create: {
          key,
          encryptedData: data.encrypted,
          iv: data.iv,
          authTag: data.authTag,
          expiresAt,
        },
      });
    } catch (error) {
      console.error('Error setting cache entry:', error);
      throw new Error('Could not set cache entry');
    }
  };

  const deleteEntry = async (key: string): Promise<void> => {
    try {
      await prisma.encryptedCache.delete(
        {
          where: { key }
        });
    } catch (error) {
      console.error('Error deleting cache entry:', error);
      throw new Error('Could not delete cache entry');
    }
  };

  const cleanupExpired = async (): Promise<void> => {
    try {
      await prisma.encryptedCache.deleteMany({
        where: {
          expiresAt: {
            lt: new Date(),
          },
        },
      });
      console.log('Expired cache entries cleaned up');
    } catch (error) {
      console.error('Error cleaning up cache entry:', error);
      throw new Error('Failed to clean up expired cache entries');
    }
  }

  return {
    get,
    set,
    deleteEntry,
    cleanupExpired,
  };
}

export const cacheRepository = createCacheRepository();