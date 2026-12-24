import { Request, Response } from 'express';
import { encryptionService } from '../services/encryption.service';
import { cacheRepository } from '../repositories/cache.repository';

export const getCache = async (req: Request, res: Response) => {
  try {
    const { key } = req.params;

    const cachedData = await cacheRepository.get(key);

    if (!cachedData) {
      return res.status(404).json({ message: 'Data not found' });
    }

    res.json({
      encrypted: cachedData.encryptedData,
      iv: cachedData.iv,
      authTag: cachedData.authTag
    });
  } catch (error) {
    console.error('Error retrieving cached data:', error);
    res.status(500).json({ message: 'Failed to retrieve data' });
  }
}

export const setCache = async (req: Request, res: Response) => {
  try {
    const { key } = req.params;
    const { data, ttl } = req.body;

    if (!data) {
      return res.status(400).json({ message: 'Data is required' });
    }

    // Chiffrer les données
    // const encrypted = encryptionService.encrypt(JSON.stringify(data));

    // Stocker les données chiffrées dans la base de données
    await cacheRepository.set(key, data, ttl);

    res.json({ success: true });
  } catch (error) {
    console.error('Error storing cached data:', error);
    res.status(500).json({ message: 'Failed to store data' });
  }
}

export const deleteCache = async (req: Request, res: Response) => {
  try {
    const { key } = req.params;

    await cacheRepository.deleteEntry(key);

    res.json({ success: true });
  } catch (error) {
    console.error('Error deleting cached data:', error);
    res.status(500).json({ error: 'Failed to delete data' });
  }
}

export const cleanupCache = async (req: Request, res: Response) => {
  try {
    await cacheRepository.cleanupExpired();

    res.json({ success: true, message: 'Expired cache entries cleaned up' });
  } catch (error) {
    console.error('Error cleaning up cache:', error);
    res.status(500).json({ error: 'Failed to clean up cache' });
  }
}

// Endpoint de santé pour vérifier que le cache fonctionne
export const healthCheck = async (req: Request, res: Response) => {
  try {
    // Vérifier que la connexion à la base de données fonctionne
    await cacheRepository.get('health-check');
    res.json({ status: 'OK', message: 'Cache service is healthy' });
  } catch (error) {
    res.status(500).json({ error: 'Cache service is unavailable' });
  }
};