export const validate = (schema) => async (req, res, next) => {
  try {
    const parsed = await schema.parseAsync(req.body);
    req.body = parsed;
    return next();
  } catch (err) {
    return res.status(400).json({ error: 'Validation failed', details: err.errors || err.message });
  }
};
