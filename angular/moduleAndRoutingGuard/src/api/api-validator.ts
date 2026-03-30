// api-validator.ts
export type SchemaField = {
    type: 'string' | 'number' | 'boolean' | 'object' | 'array';
    required?: boolean;
    default?: any;
    schema?: SchemaDefinition; // สำหรับ Nested Object
};

export type SchemaDefinition = { [key: string]: SchemaField };

export function validate<T>(data: any, schema: SchemaDefinition): T {
    if (!data || typeof data !== 'object') throw new Error('Data must be an object');

    const sanitizedData = { ...data };

    Object.keys(schema).forEach((key) => {
        const rules = schema[key];
        let value = sanitizedData[key];
        const isMissing = value === undefined || value === null;

        if (isMissing) {
            if (rules.required) throw new Error(`Missing Required Field: "${key}"`);
            // เติมค่า Default ถ้าไม่มีข้อมูลส่งมา
            sanitizedData[key] = rules.default !== undefined ? rules.default : (rules.type === 'array' ? [] : null);
        } else if (rules.type === 'object' && rules.schema) {
            validate(value, rules.schema);
        } else if (typeof value !== rules.type && rules.type !== 'array') {
            throw new Error(`Invalid Type: "${key}" expected ${rules.type}`);
        }
    });

    return sanitizedData as T;
}