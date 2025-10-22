import swaggerJsdoc from 'swagger-jsdoc';

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'User Management API',
      version: '1.0.0',
      description: 'API untuk manajemen pengguna dengan autentikasi JWT, CRUD data user, dan upload avatar ke Cloudinary',
      contact: {
        name: 'API Support',
        email: 'support@example.com'
      }
    },
    servers: [
      {
        url: 'http://localhost:5000',
        description: 'Development server'
      }
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT'
        }
      },
      schemas: {
        User: {
          type: 'object',
          properties: {
            id: { type: 'integer' },
            username: { type: 'string' },
            email: { type: 'string' },
            role: { type: 'string' },
            avatar_url: { type: 'string' },
            created_at: { type: 'string', format: 'date-time' },
            updated_at: { type: 'string', format: 'date-time' }
          }
        },
        RegisterInput: {
          type: 'object',
          required: ['username', 'email', 'password'],
          properties: {
            username: { 
              type: 'string',
              minLength: 3,
              maxLength: 50,
              example: 'johndoe'
            },
            email: { 
              type: 'string',
              format: 'email',
              example: 'john@example.com'
            },
            password: { 
              type: 'string',
              minLength: 6,
              example: 'Password123'
            }
          }
        },
        LoginInput: {
          type: 'object',
          required: ['email', 'password'],
          properties: {
            email: { 
              type: 'string',
              format: 'email',
              example: 'john@example.com'
            },
            password: { 
              type: 'string',
              example: 'Password123'
            }
          }
        },
        UpdateUserInput: {
          type: 'object',
          properties: {
            username: { 
              type: 'string',
              minLength: 3,
              maxLength: 50
            },
            email: { 
              type: 'string',
              format: 'email'
            }
          }
        },
        ErrorResponse: {
          type: 'object',
          properties: {
            message: { type: 'string' },
            error: { type: 'string' }
          }
        }
      }
    }
  },
  apis: ['./src/routes/*.js', './src/swagger-docs/*.js']
};

export const specs = swaggerJsdoc(options);
export default specs;