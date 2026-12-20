"""مشغّل المزامنة: يركّب الإصلاحات دون تعديل sync_backend.py الأصلي."""
import sync_backend
import sync_patches

sync_patches.install(sync_backend.EnterpriseMultiSourceSyncEngine)

if __name__ == "__main__":
    sync_backend.EnterpriseMultiSourceSyncEngine().sync()
