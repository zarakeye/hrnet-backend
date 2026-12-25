-- Le cache chiffré côté serveur (/api/cache) n'était plus utilisé par le front : table supprimée.
-- DropTable
DROP TABLE "public"."encrypted_cache";
