import pool from '../config/db.js';
import cloudinary from '../config/cloudinary.js';
import streamifier from 'streamifier';

export const getUsers = async (req, res) => {
  try {
    const { rows } = await pool.query(
      'SELECT id, username, email, role, avatar_url, created_at, updated_at FROM users ORDER BY created_at DESC'
    );
    res.json(rows);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching users', error: error.message });
  }
};

export const getUserById = async (req, res) => {
  try {
    const { id } = req.params;
    const { rows } = await pool.query(
      'SELECT id, username, email, role, avatar_url, created_at, updated_at FROM users WHERE id = $1',
      [id]
    );
    
    if (rows.length === 0) {
      return res.status(404).json({ message: 'User not found' });
    }
    
    res.json(rows[0]);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching user', error: error.message });
  }
};

export const updateUser = async (req, res) => {
  try {
    const { id } = req.params;
    const { username, email } = req.body;
    const requesterId = req.user.id;

    if (parseInt(id) !== requesterId) {
      return res.status(403).json({ message: 'You can only update your own profile' });
    }
 
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email && !emailRegex.test(email)) {
      return res.status(400).json({ message: 'Invalid email format' });
    }

    if (email) {
      const emailCheck = await pool.query(
        'SELECT id FROM users WHERE email = $1 AND id != $2',
        [email, id]
      );
      
      if (emailCheck.rows.length > 0) {
        return res.status(400).json({ message: 'Email already in use' });
      }
    }

    const updateQuery = `
      UPDATE users 
      SET username = COALESCE($1, username),
          email = COALESCE($2, email),
          updated_at = CURRENT_TIMESTAMP
      WHERE id = $3
      RETURNING id, username, email, role, avatar_url, updated_at
    `;
    
    const { rows } = await pool.query(updateQuery, [username, email, id]);
    
    res.json({ message: 'User updated successfully', user: rows[0] });
  } catch (error) {
    res.status(500).json({ message: 'Error updating user', error: error.message });
  }
};

export const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;
    const requesterId = req.user.id;

    if (parseInt(id) !== requesterId) {
      return res.status(403).json({ message: 'You can only delete your own account' });
    }

    const userQuery = await pool.query('SELECT avatar_url FROM users WHERE id = $1', [id]);
    
    if (userQuery.rows.length === 0) {
      return res.status(404).json({ message: 'User not found' });
    }

    const avatarUrl = userQuery.rows[0].avatar_url;
    if (avatarUrl) {
      const urlParts = avatarUrl.split('/');
      const filename = urlParts[urlParts.length - 1];
      const publicId = `avatars/${filename.split('.')[0]}`;
      
      try {
        await cloudinary.uploader.destroy(publicId);
      } catch (cloudinaryError) {
        console.error('Error deleting avatar from Cloudinary:', cloudinaryError);
      }
    }

    await pool.query('DELETE FROM users WHERE id = $1', [id]);
    
    res.json({ message: 'User deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting user', error: error.message });
  }
};

export const uploadAvatar = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'No file uploaded' });
    }

    const allowedTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
    if (!allowedTypes.includes(req.file.mimetype)) {
      return res.status(400).json({ message: 'Invalid file type. Only JPEG, PNG, GIF, and WebP are allowed' });
    }

    if (req.file.size > 5 * 1024 * 1024) {
      return res.status(400).json({ message: 'File size too large. Maximum 5MB allowed' });
    }

    const uploadStream = () =>
      new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
          { 
            folder: 'avatars',
            transformation: [
              { width: 500, height: 500, crop: 'limit' },
              { quality: 'auto' }
            ]
          },
          (err, result) => {
            if (err) reject(err);
            else resolve(result);
          }
        );
        streamifier.createReadStream(req.file.buffer).pipe(stream);
      });

    const { id } = req.user;
    const currentUser = await pool.query('SELECT avatar_url FROM users WHERE id = $1', [id]);
    const oldAvatarUrl = currentUser.rows[0]?.avatar_url;

    const result = await uploadStream();

    await pool.query(
      'UPDATE users SET avatar_url = $1, updated_at = CURRENT_TIMESTAMP WHERE id = $2',
      [result.secure_url, id]
    );

    if (oldAvatarUrl && oldAvatarUrl.includes('cloudinary')) {
      const urlParts = oldAvatarUrl.split('/');
      const filename = urlParts[urlParts.length - 1];
      const publicId = `avatars/${filename.split('.')[0]}`;
      
      try {
        await cloudinary.uploader.destroy(publicId);
      } catch (error) {
        console.error('Error deleting old avatar:', error);
      }
    }

    res.json({ 
      message: 'Avatar uploaded successfully', 
      url: result.secure_url 
    });
  } catch (error) {
    res.status(500).json({ message: 'Upload failed', error: error.message });
  }
};