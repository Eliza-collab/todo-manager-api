export const validateRequest = (schema) => (req, res, next) => {
  const result = schema.safeParse(req.body ?? {});

  if (!result.success) {
    const errors = result.error.issues.map((issue) => ({
      key: issue.path.join(".") || "body",
      message: issue.message,
    }));

    return res.status(400).json({ errors });
  }

  req.body = result.data; // cleaned data: trimmed, and unknown fields removed
  next();
};