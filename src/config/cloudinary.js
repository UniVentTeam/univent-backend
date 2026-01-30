const cloudinary = require('cloudinary').v2;
const { CloudinaryStorage } = require('multer-storage-cloudinary');
const multer = require('multer');

cloudinary.config({
    cloud_name: 'dcbezix37',
    api_key: '163575242439853',
    api_secret: '69_KSMHq8ta7b0RtNSd0gXqz7rs',
});

const storage = new CloudinaryStorage({
    cloudinary: cloudinary,
    params: async (req, file) => {
        let resource_type = 'image';
        let allowed_formats = ['jpg', 'png', 'jpeg', 'webp'];

        if (file.mimetype === 'application/pdf' ||
            file.mimetype === 'application/msword' ||
            file.mimetype === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document') {
            resource_type = 'raw';
            allowed_formats = ['pdf', 'doc', 'docx'];
        }

        return {
            folder: 'univent_events',
            resource_type: resource_type,
            format: file.originalname.split('.').pop(), // cloudinay 'raw' needs explicit format or just extension match
            public_id: file.fieldname + '-' + Date.now()
        };
    },
});

const upload = multer({ storage: storage });

module.exports = upload;
