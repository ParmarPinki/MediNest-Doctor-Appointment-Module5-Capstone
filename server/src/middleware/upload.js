import multer from 'multer';

const permitted = new Set(['image/jpeg', 'image/png', 'image/webp', 'application/pdf']);
export const uploadReport = multer({
  storage: multer.memoryStorage(), limits: { fileSize: 3 * 1024 * 1024, files: 1 },
  fileFilter: (_req, file, cb) => permitted.has(file.mimetype) ? cb(null, true) : cb(new Error('Unsupported report format. Use PDF, JPG, PNG or WebP'))
}).single('report');

export const uploadAvatar = multer({
  storage: multer.memoryStorage(), limits: { fileSize: 2 * 1024 * 1024, files: 1 },
  fileFilter: (_req, file, cb) => ['image/jpeg', 'image/png', 'image/webp'].includes(file.mimetype) ? cb(null, true) : cb(new Error('Unsupported avatar format. Use JPG, PNG or WebP'))
}).single('avatar');
