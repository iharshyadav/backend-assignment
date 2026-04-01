import { Router } from "express";
import { createUser, getUsers, updateUser } from "../data/store";
import { HttpError } from "../errors/httpError";
import { allowRoles } from "../middleware/authorize";
import { createUserSchema, updateUserSchema } from "../validators/schemas";

const router = Router();

router.get("/", allowRoles(["Admin"]), async (_req, res) => {
  const users = await getUsers();
  res.json({ data: users });
});

router.post("/", allowRoles(["Admin"]), async (req, res, next) => {
  try {
    const payload = createUserSchema.parse(req.body);
    const user = await createUser(payload);
    res.status(201).json({ data: user });
  } catch (error) {
    next(error);
  }
});

router.patch("/:id", allowRoles(["Admin"]), async (req, res, next) => {
  try {
    const payload = updateUserSchema.parse(req.body);
    const updated = await updateUser(req.params.id, payload);

    if (!updated) {
      throw new HttpError(404, "User not found");
    }

    res.json({ data: updated });
  } catch (error) {
    next(error);
  }
});

export default router;
