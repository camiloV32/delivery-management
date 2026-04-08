import * as joi from 'joi';

export const envVarsSchema: joi.ObjectSchema = joi.object({
  PORT: joi.number().default(3000),
  DB_HOST: joi.string().hostname().required(),
  DB_PORT: joi.number().port().required(),
  DB_USERNAME: joi.string().required(),
  DB_PASSWORD: joi.string().allow('').required(),
  DB_NAME: joi.string().required(),
  DB_LOGGING: joi.boolean().default(false),
});
