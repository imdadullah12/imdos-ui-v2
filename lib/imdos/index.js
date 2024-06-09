import { z } from 'zod';
import { decryptJSON } from './encryption';

const imdos = {
  async request(query, params = [], first) {
    const request = await fetch('/imdos/' + btoa(Math.random()), {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        token: btoa(query),
        params: params,
      }),
    });

    const response = decryptJSON(await request.json());
    if (first) {
      return response[0];
    }
    return response;
  },

  createSchema(payloads) {
    const validation = {};
    const fields = [];

    Object.keys(payloads).forEach((key) => {
      const { validation: validationRule, ...fieldParams } = payloads[key];
      validation[key] = validationRule;
      fields.push({ ...fieldParams, uid: key });
    });

    return { validation: z.object(validation), fields };
  },
};

export default imdos;
