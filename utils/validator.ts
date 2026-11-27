import * as yup from "yup"

export type PropertySchemaType =
  | yup.StringSchema
  | yup.NumberSchema
  | yup.DateSchema
  | yup.BooleanSchema

export type PrimitiveDataType = string | number | boolean | Date

export interface PropertyValidationResult {
  isError: boolean
  message: string[]
}

export interface IPropertyValidator {
  validate(data: PrimitiveDataType, schema: PropertySchemaType): Promise<PropertyValidationResult>
}
export interface PropertySchemaProvider {
  getSchema(): PropertySchemaType
}
export class PropertyValidator implements IPropertyValidator {
  async validate(
    data: yup.InferType<typeof schema>,
    schema: PropertySchemaType,
  ): Promise<PropertyValidationResult> {
    if (!schema) throw new Error("Schema is not set")
    try {
      await schema.validate(data, { abortEarly: false })
      return { isError: false, message: [] }
    } catch (validationError) {
      const errorMessages: string[] = []
      if (validationError instanceof yup.ValidationError) {
        validationError.inner.forEach((error) => {
          return errorMessages.push(error.message)
        })
        return { isError: true, message: errorMessages }
      }
      throw validationError
    }
  }
}
export class PropertySchemaFactory implements PropertySchemaProvider {
  private _schema: PropertySchemaType

  constructor(schema: PropertySchemaType) {
    this._schema = schema
  }

  getSchema(): PropertySchemaType {
    return this._schema
  }
}

// Validator for Object

export interface ObjectValidationResult {
  isError: boolean
  message: { [key: string]: string[] }
}

export interface ObjectSchemaProvider {
  getObjectSchema(): yup.AnyObjectSchema
}

export class ObjectSchemaFactory implements ObjectSchemaProvider {
  private _schema: yup.AnyObjectSchema

  constructor(schema: yup.AnyObjectSchema) {
    this._schema = schema
  }

  getObjectSchema(): yup.AnyObjectSchema {
    return this._schema
  }
}

export interface IObjectValidator {
  validate(
    data: yup.InferType<typeof schema>,
    schema: yup.AnyObjectSchema,
  ): Promise<ObjectValidationResult>
}

export class ObjectValidator implements IObjectValidator {
  async validate(
    data: yup.InferType<typeof schema>,
    schema: yup.AnyObjectSchema,
  ): Promise<ObjectValidationResult> {
    if (!schema) throw new Error("Object Schema is not set")
    try {
      await schema.validate(data, { abortEarly: false })
      return { isError: false, message: {} }
    } catch (validationError) {
      const errorMessages: { [key: string]: string[] } = {}
      if (validationError instanceof yup.ValidationError) {
        validationError.inner.forEach((error) => {
          if (error.path) {
            if (!errorMessages[error.path]) return (errorMessages[error.path] = [error.message])
            return errorMessages[error.path].push(error.message)
          }
        })
        return { isError: true, message: errorMessages }
      }
      throw validationError
    }
  }
}

export const propertyValidator = new PropertyValidator()
export const objectValidator = new ObjectValidator()
